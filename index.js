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
 *   routes: [provider, model][]                        interned route table
 *   turns:  [turn, routeId, input, cacheRead, cacheWrite, output][]
 *   totals: [routeId, input, cacheRead, cacheWrite, output][]
 *
 * `input` excludes cache reads and cache writes, matching the token meter's
 * provider-reported buckets. A route the log never identified stays `['', '']`
 * and is priced by the Client's `*` default.
 *
 * Events below the Session's `inheritedEventCount` are fork-seeded history and
 * are ignored, so a forked child's totals contain only its own billed attempts.
 */

const KEY = 'tokenCost'
const STATE_VERSION = 2
const ZERO = [0, 0, 0, 0]
const UNKNOWN_ROUTE = ['', '']
const viewCache = new WeakMap()

/** Accept only safe non-negative integer counts. */
function count(value) {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : undefined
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

/** Apply one signed bucket row to a route-keyed map, dropping empty rows. */
function shift(target, routeId, buckets, sign) {
  if (routeId < 0 || !buckets) return
  const id = String(routeId)
  const current = target[id] || ZERO
  const next = [
    Math.max(0, current[0] + sign * buckets[0]),
    Math.max(0, current[1] + sign * buckets[1]),
    Math.max(0, current[2] + sign * buckets[2]),
    Math.max(0, current[3] + sign * buckets[3]),
  ]
  if (next[0] === 0 && next[1] === 0 && next[2] === 0 && next[3] === 0) delete target[id]
  else target[id] = next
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
  if (event.type === 'request/header') {
    const header = data.header
    const config = header && header.config
    if (!config) return state
    const next = routeOf(config.provider, config.model)
    if (state.route[0] === next[0] && state.route[1] === next[1]) return state
    return { ...state, route: next }
  }
  if (event.type === 'llm/retry-started') {
    const slot = state.slot
    if (!slot || slot.turn !== data.turn || slot.step !== data.step) return state
    return { ...state, slot: null }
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
  const previous = slot !== null && slot.turn === turn && slot.step === step ? slot : null
  if (previous !== null && previous.routeId === routeId && sameBuckets(previous.buckets, buckets)) {
    return state
  }

  const totals = { ...state.totals }
  if (previous !== null) shift(totals, previous.routeId, previous.buckets, -1)
  shift(totals, routeId, buckets, 1)

  const turnKey = String(turn)
  const turnRow = { ...(state.turns[turnKey] || {}) }
  if (previous !== null) shift(turnRow, previous.routeId, previous.buckets, -1)
  shift(turnRow, routeId, buckets, 1)
  const turns = { ...state.turns }
  if (Object.keys(turnRow).length === 0) delete turns[turnKey]
  else turns[turnKey] = turnRow

  return {
    routes,
    route: state.route,
    turns,
    totals,
    slot: { turn, step, routeId, buckets },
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
      const buckets = row[routeKey]
      turns.push([Number(turnKey), Number(routeKey), buckets[0], buckets[1], buckets[2], buckets[3]])
    }
  }
  const totals = Object.keys(state.totals)
    .sort(byNumber)
    .map((routeKey) => [Number(routeKey), ...state.totals[routeKey]])
  const value = { routes: state.routes, turns, totals }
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

function isRowMap(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  for (const row of Object.values(value)) if (!isBuckets(row)) return false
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
      || !Object.values(value.turns).every(isRowMap)) {
      throw new TypeError('tokenCost: state.turns must map turns to route rows')
    }
    if (!isRowMap(value.totals)) throw new TypeError('tokenCost: state.totals must map routes to buckets')
    if (value.floor !== undefined && (!Number.isSafeInteger(value.floor) || value.floor < 0)) {
      throw new TypeError('tokenCost: state.floor must be a non-negative integer')
    }
    const slot = value.slot
    if (slot !== null) {
      if (!slot || typeof slot !== 'object' || !Number.isSafeInteger(slot.turn) || !Number.isSafeInteger(slot.step)
        || !Number.isSafeInteger(slot.routeId) || !isBuckets(slot.buckets)) {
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
      Array.isArray(row) && row.length === 6
      && Number.isSafeInteger(row[0]) && Number.isSafeInteger(row[1]) && isBuckets(row.slice(2)))) {
      throw new TypeError('tokenCost: view.turns must be turn rows')
    }
    if (!Array.isArray(value.totals) || !value.totals.every((row) =>
      Array.isArray(row) && row.length === 5
      && Number.isSafeInteger(row[0]) && isBuckets(row.slice(1)))) {
      throw new TypeError('tokenCost: view.totals must be route totals')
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
    slot: null,
    floor: Number.isSafeInteger(inheritedEventCount) && inheritedEventCount >= 0 ? inheritedEventCount : 0,
  }),
  apply: fold,
  wire: { viewSchema, view: viewOf, summary: false },
}

export const inject = ['sessionProjections']

/**
 * Register the unit. The mounting fiber releases it on unload; returning the
 * registration from an async apply would be read as an invalid effect, so the
 * handle stays unreturned.
 * @param ctx - owning plugin context.
 */
export async function apply(ctx) {
  await ctx.sessionProjections.register(tokenCostProjection)
}
