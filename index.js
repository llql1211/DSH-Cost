/**
 * Host half of the token-cost bundle.
 *
 * Registers the `tokenCost` session projection: billed token buckets per
 * completed turn, attributed to the exact provider/model route of each request
 * attempt — including attempts that failed before committing a message. The
 * Client half owns unit prices and computes money; no price or cost value is
 * stored on the Host.
 *
 * Wire value (whole current value, pushed on change):
 *   routes: [provider, model][]                               interned route table
 *   turns:  [turn, routeId, billedAt, input, cacheRead, cacheWrite, output][]
 *   totals: [routeId, billedAt, input, cacheRead, cacheWrite, output][]
 *   reviews: [turn, routeId, billedAt, input, cacheRead, cacheWrite, output][]
 *
 * `input` excludes cache reads and cache writes, matching the token meter's
 * provider-reported buckets. A route the log never identified stays `['', '']`
 * and is priced by the Client's `*` default.
 *
 * `billedAt` is Unix epoch milliseconds of the request that billed the row:
 * the matching `step/start` event's time (updated by `llm/retry-started`),
 * otherwise the usage event's time, otherwise 0. `request/header` is emitted
 * only when the request shape changes, not per request, so it cannot carry
 * the time. The Client maps `billedAt` to a pricing band; the Host never
 * interprets a band or price. Rows are keyed by (turn, route, billedAt) so a
 * retry that crosses a band boundary remains a separate billed attempt.
 *
 * Events below the Session's `inheritedEventCount` are fork-seeded history and
 * are ignored, so a forked child's totals contain only its own billed attempts.
 *
 * Automatic-review calls are billed through the LLM runtime without producing
 * an assistant message. The Host listens to `llm/stream` for `auto-review`
 * requests and appends a `plugin:token-cost/auto-review` record with the actual
 * route and request time. `reviews` is separate from `totals` so the Client
 * can show one aggregate review row without folding it into model dialogue
 * rows. A review with no open step keeps `turn = -1`: it belongs to the
 * session but to no turn.
 */

const KEY = 'tokenCost'
const STATE_VERSION = 5
const REVIEW_RECORD = 'plugin:token-cost/auto-review'
const ZERO = [0, 0, 0, 0]
const UNKNOWN_ROUTE = ['', '']
const viewCache = new WeakMap()

/** Accept only safe non-negative integer counts. */
function count(value) {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : undefined
}

/** Non-negative integer epoch milliseconds; 0 marks an unknown time. */
function timeOf(value) {
  return Number.isSafeInteger(value) && value >= 0 ? value : 0
}

/** An optional provider counter: absent means zero, malformed means unsafe. */
function optionalCount(value) {
  if (value === undefined || value === null) return 0
  return count(value)
}

/** Provider-reported buckets of one usage sample, or undefined when unsafe. */
function bucketsOf(usage) {
  if (!usage || typeof usage !== 'object') return undefined
  const input = count(usage.inputTokens)
  const output = count(usage.outputTokens)
  const cacheRead = optionalCount(usage.cacheReadTokens)
  const cacheWrite = optionalCount(usage.cacheWriteTokens)
  if (input === undefined || output === undefined || cacheRead === undefined || cacheWrite === undefined) {
    return undefined
  }
  return [input, cacheRead, cacheWrite, output]
}

/** Validated payload of one auto-review plugin record, or undefined. */
function reviewOf(data) {
  if (!data || typeof data !== 'object') return undefined
  const input = count(data.input)
  const output = count(data.output)
  const cacheRead = optionalCount(data.cacheRead)
  const cacheWrite = optionalCount(data.cacheWrite)
  if (input === undefined || output === undefined || cacheRead === undefined || cacheWrite === undefined) {
    return undefined
  }
  const turn = Number.isSafeInteger(data.turn) && data.turn >= -1 ? data.turn : -1
  return {
    turn,
    route: routeOf(data.provider, data.model),
    billedAt: timeOf(data.billedAt),
    buckets: [input, cacheRead, cacheWrite, output],
  }
}

/** The last `usage` chunk of one durable attempt stream, mirroring the meter. */
function lastStreamUsage(stream) {
  if (!Array.isArray(stream)) return undefined
  for (let index = stream.length - 1; index >= 0; index -= 1) {
    const record = stream[index]
    if (record && record.type === 'chunk' && record.chunk && record.chunk.type === 'usage') {
      return record.chunk.usage
    }
  }
  return undefined
}

/** One attempt's usage: the message's own report, else its embedded stream. */
function usageOf(event) {
  const data = event.data
  if (!data || typeof data !== 'object') return undefined
  if (event.type === 'assistant/message' && data.usage !== undefined) return data.usage
  return lastStreamUsage(data.stream)
}

/** Interned route pair; an unidentified route is the empty pair. */
function routeOf(provider, model) {
  return typeof provider === 'string' && provider !== ''
    && typeof model === 'string' && model !== ''
    ? [provider, model]
    : UNKNOWN_ROUTE
}

function routeIndex(routes, route) {
  for (let id = 0; id < routes.length; id += 1) {
    const pair = routes[id]
    if (pair[0] === route[0] && pair[1] === route[1]) return id
  }
  return -1
}

function sameBuckets(left, right) {
  return left[0] === right[0] && left[1] === right[1] && left[2] === right[2] && left[3] === right[3]
}

/** Apply one signed bucket row to a keyed bucket map, dropping empty rows. */
function shiftKeyed(target, key, buckets, sign) {
  if (key === undefined || !buckets) return target
  const current = target[key] || ZERO
  const next = [
    Math.max(0, current[0] + sign * buckets[0]),
    Math.max(0, current[1] + sign * buckets[1]),
    Math.max(0, current[2] + sign * buckets[2]),
    Math.max(0, current[3] + sign * buckets[3]),
  ]
  if (sameBuckets(next, ZERO)) {
    if (!(key in target)) return target
    const copy = { ...target }
    delete copy[key]
    return copy
  }
  if (sameBuckets(current, next)) return target
  return { ...target, [key]: next }
}

/** Shift a route-keyed map of time-keyed bucket rows (state.totals). */
function shiftTotals(totals, routeId, time, buckets, sign) {
  if (routeId < 0 || !buckets) return totals
  const routeKey = String(routeId)
  const existing = totals[routeKey] || {}
  const inner = shiftKeyed(existing, String(time), buckets, sign)
  if (inner === existing) return totals
  if (Object.keys(inner).length === 0) {
    const next = { ...totals }
    delete next[routeKey]
    return next
  }
  return { ...totals, [routeKey]: inner }
}

/** Shift a turn → route → time bucket tree (state.turns). */
function shiftTurns(turns, turn, routeId, time, buckets, sign) {
  if (routeId < 0 || !buckets) return turns
  const turnKey = String(turn)
  const routeKey = String(routeId)
  const row = turns[turnKey] || {}
  const existing = row[routeKey] || {}
  const inner = shiftKeyed(existing, String(time), buckets, sign)
  if (inner === existing) return turns
  let nextRow = row
  if (Object.keys(inner).length === 0) {
    nextRow = { ...row }
    delete nextRow[routeKey]
  } else {
    nextRow = { ...row, [routeKey]: inner }
  }
  if (Object.keys(nextRow).length === 0) {
    const next = { ...turns }
    delete next[turnKey]
    return next
  }
  return { ...turns, [turnKey]: nextRow }
}

/**
 * Pure transition. A retried attempt is a new billed attempt: `llm/retry-started`
 * closes the replacement slot so its next usage sample adds instead of replacing.
 * Repeated samples inside one attempt (streaming, then final) replace each other.
 */
function fold(state, event) {
  const data = event.data
  if (!data || typeof data !== 'object') return state
  // Fork children replay the parent's completed-turn prefix in their own log;
  // only events at or past the inherited cut belong to this Session.
  if (Number.isSafeInteger(event.seq) && event.seq < state.floor) return state
  if (event.type === REVIEW_RECORD) {
    const review = reviewOf(data)
    if (review === undefined) return state
    let routeId = routeIndex(state.routes, review.route)
    let routes = state.routes
    if (routeId < 0) {
      routeId = state.routes.length
      routes = [...state.routes, review.route]
    }
    const reviews = shiftTurns(state.reviews || {}, review.turn, routeId, review.billedAt, review.buckets, 1)
    if (routes === state.routes && reviews === state.reviews) return state
    return { ...state, routes, reviews }
  }
  if (event.type === 'request/header') {
    const header = data.header
    const config = header && header.config
    if (!config) return state
    const next = routeOf(config.provider, config.model)
    if (state.route[0] === next[0] && state.route[1] === next[1]) return state
    return { ...state, route: next }
  }
  if (event.type === 'step/start') {
    if (!Number.isSafeInteger(data.turn) || !Number.isSafeInteger(data.step)) return state
    const next = { turn: data.turn, step: data.step, time: timeOf(event.time) }
    const current = state.step
    if (current && current.turn === next.turn && current.step === next.step && current.time === next.time) {
      return state
    }
    return { ...state, step: next }
  }
  if (event.type === 'step/end') {
    const current = state.step
    if (!current || current.turn !== data.turn || current.step !== data.step) return state
    return { ...state, step: null }
  }
  if (event.type === 'llm/retry-started') {
    const slot = state.slot
    const current = state.step
    const sameStep = current && current.turn === data.turn && current.step === data.step
    if ((!slot || slot.turn !== data.turn || slot.step !== data.step) && !sameStep) return state
    return {
      ...state,
      slot: null,
      step: Number.isSafeInteger(data.turn) && Number.isSafeInteger(data.step)
        ? { turn: data.turn, step: data.step, time: timeOf(event.time) }
        : state.step,
    }
  }
  if (event.type !== 'assistant/message' && event.type !== 'assistant/attempt') return state
  if (!Number.isSafeInteger(data.turn) || !Number.isSafeInteger(data.step)) return state

  const buckets = bucketsOf(usageOf(event))
  if (buckets === undefined) return state

  const message = event.type === 'assistant/message' ? data.message : undefined
  const source = message && typeof message === 'object' ? message.source : undefined
  const route = source && source.provider && source.model
    ? routeOf(source.provider, source.model)
    : state.route

  let routeId = routeIndex(state.routes, route)
  let routes = state.routes
  if (routeId < 0) {
    routeId = state.routes.length
    routes = [...state.routes, route]
  }

  const turn = data.turn
  const step = data.step
  const slot = state.slot
  // The step opened this request; a usage event without a matching open step
  // falls back to its own time (0 if malformed).
  const stepTime = state.step && state.step.turn === turn && state.step.step === step
    ? state.step.time : 0
  const time = stepTime || timeOf(event.time)
  const previous = slot !== null && slot.turn === turn && slot.step === step && slot.time === time
    ? slot
    : null
  if (previous !== null && previous.routeId === routeId && sameBuckets(previous.buckets, buckets)) {
    return state
  }

  let totals = state.totals
  if (previous !== null) totals = shiftTotals(totals, previous.routeId, previous.time, previous.buckets, -1)
  totals = shiftTotals(totals, routeId, time, buckets, 1)

  let turns = state.turns
  if (previous !== null) turns = shiftTurns(turns, turn, previous.routeId, previous.time, previous.buckets, -1)
  turns = shiftTurns(turns, turn, routeId, time, buckets, 1)

  return {
    routes,
    route: state.route,
    turns,
    totals,
    reviews: state.reviews,
    slot: { turn, step, routeId, time, buckets },
    step: state.step,
    floor: state.floor,
  }
}

function byNumber(left, right) {
  return Number(left) - Number(right)
}

/** Stable whole-value view; one reference per state so unchanged work is free. */
function viewOf(state) {
  const cached = viewCache.get(state)
  if (cached !== undefined) return cached
  const turns = []
  for (const turnKey of Object.keys(state.turns).sort(byNumber)) {
    const row = state.turns[turnKey]
    for (const routeKey of Object.keys(row).sort(byNumber)) {
      const times = row[routeKey]
      for (const timeKey of Object.keys(times).sort(byNumber)) {
        const buckets = times[timeKey]
        turns.push([
          Number(turnKey), Number(routeKey), Number(timeKey),
          buckets[0], buckets[1], buckets[2], buckets[3],
        ])
      }
    }
  }
  const totals = []
  for (const routeKey of Object.keys(state.totals).sort(byNumber)) {
    const times = state.totals[routeKey]
    for (const timeKey of Object.keys(times).sort(byNumber)) {
      totals.push([Number(routeKey), Number(timeKey), ...times[timeKey]])
    }
  }
  const reviews = []
  const reviewTurns = state.reviews || {}
  for (const turnKey of Object.keys(reviewTurns).sort(byNumber)) {
    const row = reviewTurns[turnKey]
    for (const routeKey of Object.keys(row).sort(byNumber)) {
      const times = row[routeKey]
      for (const timeKey of Object.keys(times).sort(byNumber)) {
        const buckets = times[timeKey]
        reviews.push([
          Number(turnKey), Number(routeKey), Number(timeKey),
          buckets[0], buckets[1], buckets[2], buckets[3],
        ])
      }
    }
  }
  const value = { routes: state.routes, turns, totals, reviews }
  viewCache.set(state, value)
  return value
}

function isBuckets(value) {
  return Array.isArray(value) && value.length === 4
    && value.every((member) => Number.isSafeInteger(member) && member >= 0)
}

function isRoute(value) {
  return Array.isArray(value) && value.length === 2
    && value.every((member) => typeof member === 'string')
}

/** Map with numeric string keys whose values are bucket rows. */
function isTimeMap(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  for (const [key, row] of Object.entries(value)) {
    if (!/^\d+$/.test(key) || !isBuckets(row)) return false
  }
  return true
}

/** Map with numeric string keys whose values are time-keyed bucket maps. */
function isRouteMap(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  for (const [key, row] of Object.entries(value)) {
    if (!/^\d+$/.test(key) || !isTimeMap(row)) return false
  }
  return true
}

/** Map of turn keys to route-keyed time maps. */
function isTurns(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  for (const [key, row] of Object.entries(value)) {
    if (!/^\d+$/.test(key) || !isRouteMap(row)) return false
  }
  return true
}

/** Map of turn keys to route-keyed time maps; -1 is the unknown-turn bucket. */
function isReviews(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  for (const [key, row] of Object.entries(value)) {
    if (!/^-?\d+$/.test(key) || !isRouteMap(row)) return false
  }
  return true
}

/**
 * State schema. The projection registry only calls `parse`; this unit owns its
 * state shape, so the check validates the persisted checkpoint row directly
 * instead of pulling a schema library into the plugin bundle.
 */
const stateSchema = {
  parse(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new TypeError('tokenCost: state must be an object')
    }
    if (!Array.isArray(value.routes) || !value.routes.every(isRoute)) {
      throw new TypeError('tokenCost: state.routes must be route pairs')
    }
    if (!isRoute(value.route)) throw new TypeError('tokenCost: state.route must be a route pair')
    if (!value.turns || typeof value.turns !== 'object' || Array.isArray(value.turns)
      || !isTurns(value.turns)) {
      throw new TypeError('tokenCost: state.turns must map turns to routes to times')
    }
    if (!isRouteMap(value.totals)) throw new TypeError('tokenCost: state.totals must map routes to times')
    if (!isReviews(value.reviews)) {
      throw new TypeError('tokenCost: state.reviews must map turns to routes to times')
    }
    if (value.step !== null) {
      const step = value.step
      if (!step || typeof step !== 'object' || !Number.isSafeInteger(step.turn)
        || !Number.isSafeInteger(step.step) || !Number.isSafeInteger(step.time) || step.time < 0) {
        throw new TypeError('tokenCost: state.step must be an open step or null')
      }
    }
    if (value.floor !== undefined && (!Number.isSafeInteger(value.floor) || value.floor < 0)) {
      throw new TypeError('tokenCost: state.floor must be a non-negative integer')
    }
    const slot = value.slot
    if (slot !== null) {
      if (!slot || typeof slot !== 'object' || !Number.isSafeInteger(slot.turn) || !Number.isSafeInteger(slot.step)
        || !Number.isSafeInteger(slot.routeId) || !Number.isSafeInteger(slot.time) || !isBuckets(slot.buckets)) {
        throw new TypeError('tokenCost: state.slot must be a closed attempt sample')
      }
    }
    return value
  },
}

/** Wire schema: the same validation as the published whole value. */
const viewSchema = {
  parse(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new TypeError('tokenCost: view must be an object')
    }
    if (!Array.isArray(value.routes) || !value.routes.every(isRoute)) {
      throw new TypeError('tokenCost: view.routes must be route pairs')
    }
    if (!Array.isArray(value.turns) || !value.turns.every((row) =>
      Array.isArray(row) && row.length === 7
      && Number.isSafeInteger(row[0]) && Number.isSafeInteger(row[1]) && Number.isSafeInteger(row[2])
      && row[2] >= 0 && isBuckets(row.slice(3)))) {
      throw new TypeError('tokenCost: view.turns must be turn rows')
    }
    if (!Array.isArray(value.totals) || !value.totals.every((row) =>
      Array.isArray(row) && row.length === 6
      && Number.isSafeInteger(row[0]) && Number.isSafeInteger(row[1]) && row[1] >= 0
      && isBuckets(row.slice(2)))) {
      throw new TypeError('tokenCost: view.totals must be route totals')
    }
    if (!Array.isArray(value.reviews) || !value.reviews.every((row) =>
      Array.isArray(row) && row.length === 7
      && Number.isSafeInteger(row[0]) && row[0] >= -1
      && Number.isSafeInteger(row[1]) && row[1] >= 0
      && Number.isSafeInteger(row[2]) && row[2] >= 0
      && isBuckets(row.slice(3)))) {
      throw new TypeError('tokenCost: view.reviews must be review rows')
    }
    return value
  },
}

/** The client-visible projection unit registered on this fiber. */
export const tokenCostProjection = {
  key: KEY,
  stateVersion: STATE_VERSION,
  stateSchema,
  init: (header, inheritedEventCount) => ({
    routes: [],
    route: UNKNOWN_ROUTE,
    turns: {},
    totals: {},
    reviews: {},
    slot: null,
    step: null,
    floor: Number.isSafeInteger(inheritedEventCount) && inheritedEventCount >= 0 ? inheritedEventCount : 0,
  }),
  apply: fold,
  wire: { viewSchema, view: viewOf, summary: false },
}

export const inject = ['sessionProjections', 'sessions', 'llm']

/**
 * Register the unit. The mounting fiber releases it on unload; returning the
 * registration from an async apply would be read as an invalid effect, so the
 * handle stays unreturned.
 * @param ctx - owning plugin context.
 */
export async function apply(ctx) {
  const projection = await ctx.sessionProjections.register(tokenCostProjection)
  let appendPluginRecord
  try {
    ;({ appendPluginRecord } = await import('@deepseek-ai/dsh-session-store'))
  } catch (error) {
    ctx.logger?.warn?.(`[token-cost] auto-review capture disabled: ${error?.message || error}`)
  }
  if (typeof appendPluginRecord !== 'function') return
  ctx.on('llm/stream', (options, next) => {
    if (!options || options.purpose !== 'auto-review') return next()
    const sessionId = options.sessionId
    if (typeof sessionId !== 'string' || sessionId === '') return next()
    const session = ctx.sessions.get(sessionId)
    if (!session) return next()
    const provider = typeof options.provider === 'string' ? options.provider : ''
    const model = typeof options.model === 'string' ? options.model : ''
    return (async function* () {
      let turn = -1
      let step = -1
      let billedAt = 0
      let lastUsage
      let sawUsage = false
      try {
        const state = projection.stateOf(session)
        if (state && state.step) {
          turn = state.step.turn
          step = state.step.step
        }
      } catch {
        /* fall back to session-level review attribution */
      }
      // This is the request time, not the step's start: a long step can cross
      // a pricing-band boundary while the review request starts in the next one.
      billedAt = Date.now()
      try {
        for await (const chunk of next()) {
          if (chunk && chunk.type === 'usage') {
            lastUsage = chunk.usage
            sawUsage = true
          }
          yield chunk
        }
      } finally {
        const buckets = sawUsage ? bucketsOf(lastUsage) : undefined
        if (buckets !== undefined) {
          try {
            appendPluginRecord(session, REVIEW_RECORD, {
              turn,
              step,
              provider,
              model,
              billedAt,
              input: buckets[0],
              cacheRead: buckets[1],
              cacheWrite: buckets[2],
              output: buckets[3],
            })
          } catch (error) {
            ctx.logger?.warn?.(`[token-cost] auto-review record failed: ${error?.message || error}`)
          }
        }
      }
    })()
  })
}
