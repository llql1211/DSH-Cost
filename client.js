window.__ModuleLoader__.load({
  id: '@local/dsh-token-cost',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    let createPortal = null;
    try {
      createPortal = require('react-dom').createPortal;
    } catch {
      /* without react-dom the detail card renders inline instead of in a portal */
    }

    const STORAGE_KEY = 'dsh-token-cost.prices.v2';
    const LEGACY_STORAGE_KEY = 'dsh-token-cost.prices.v1';
    const DEFAULT_CURRENCY = '￥';
    const LOCALE_NS = 'tokenCost';
    const PROJECTION_KEY = 'tokenCost';
    const K_TOKEN_DECIMALS = 1;
    const PILL_M_TOKEN_DECIMALS = 1;
    const TABLE_M_TOKEN_DECIMALS = 3;

    const EN = {
      cost: '{amount}',
      configure: 'Set prices',
      unitCompact: '{price}/M',
      'pill.hit': 'Hit {percent}%',
      'pill.unpriced': 'Unpriced',
      'pill.summary': 'Session: {tokens}, {hit}, {amount}, {unit}. Click for details and price settings.',
      'pill.summaryTurn': 'This turn: {tokens}, {hit}, {amount}, {unit}. Click for details and price settings.',
      'pill.subagents': 'Subagents {count} · {tokens} · {amount}',
      'pill.subagentsA11y': 'Subagents: {value}',
      'popover.session': 'This session',
      'popover.turn': 'Turn {turn}',
      'popover.hint': 'Cache writes are folded into Input and billed at the input price',
      'popover.settings': 'Set prices',
      'table.model': 'Model',
      'table.cacheInput': 'Cached input',
      'table.input': 'Input',
      'table.output': 'Output',
      'table.amount': 'Amount',
      'table.unit': 'Avg price',
      'table.total': 'Total usage',
      'table.unpriced': 'Not priced: {models}',
      'table.allModels': 'all models',
      'detail.subagents': 'Subagents ({count})',
      'detail.turns': '{count} turns',
      'detail.subtotal': 'Subagent subtotal',
      'detail.grandTotal': 'Including subagents {amount}',
      'dialog.title': 'Model pricing',
      'dialog.hint':
        'Prices are per 1M tokens. Cached input means prompt tokens served from the cache; input means uncached prompt tokens (cache writes are charged at the input price); output means generated tokens. A model row left blank is not priced.',
      'dialog.models': 'Models used in this session',
      'dialog.model': 'Model',
      'dialog.cachedInput': 'Cached',
      'dialog.input': 'Input',
      'dialog.output': 'Output',
      'dialog.usage': 'Usage / cost',
      'dialog.default': 'Default (*)',
      'dialog.defaultHint': 'The default prices every model without its own row.',
      'dialog.add': 'Add model',
      'dialog.addPlaceholder': 'provider/model or model id',
      'dialog.addAction': 'Add',
      'dialog.remove': 'Remove',
      'dialog.currency': 'Currency',
      'dialog.perMillion': 'per 1M tokens',
      'dialog.total': 'Session estimate',
      'dialog.tokens': 'tokens',
      'dialog.unpriced': 'Not priced: {models}',
      'dialog.noProjection':
        'Per-model usage appears after DSH restarts with the updated plugin. Saved prices still apply to the fallback totals.',
      'dialog.empty': 'No models yet. Add one below.',
      'dialog.reset': 'Clear',
      'dialog.cancel': 'Cancel',
      'dialog.save': 'Save',
      'dialog.close': 'Close',
      'dialog.invalidKey': 'Enter a model key.',
      'dialog.duplicate': 'That model key already has a row.',
      'dialog.invalidPrice': 'Prices must be zero or greater.',
    };

    const ZH = {
      cost: '{amount}',
      configure: '设置单价',
      unitCompact: '{price}/M',
      'pill.hit': '命中 {percent}%',
      'pill.unpriced': '未定价',
      'pill.summary': '本次会话：{tokens}，{hit}，{amount}，{unit}。点击查看详情与设置单价。',
      'pill.summaryTurn': '本轮：{tokens}，{hit}，{amount}，{unit}。点击查看详情与设置单价。',
      'pill.subagents': '子代理 {count} · {tokens} · {amount}',
      'pill.subagentsA11y': '子代理：{value}',
      'popover.session': '本次会话',
      'popover.turn': '第 {turn} 轮',
      'popover.hint': '缓存写入并入输入列，按输入价计费',
      'popover.settings': '设置单价',
      'table.model': '模型',
      'table.cacheInput': '缓存输入',
      'table.input': '输入',
      'table.output': '输出',
      'table.amount': '金额',
      'table.unit': '均价',
      'table.total': '总消耗',
      'table.unpriced': '未定价：{models}',
      'table.allModels': '全部模型',
      'detail.subagents': '子代理（{count}）',
      'detail.turns': '{count} 轮',
      'detail.subtotal': '子代理小计',
      'detail.grandTotal': '含子代理合计 {amount}',
      'dialog.title': '模型单价设置',
      'dialog.hint':
        '单价按每 1M tokens 计。缓存输入指命中缓存的输入 token；输入指未命中缓存的输入 token（缓存写入按输入价计）；输出指生成的 token。留空的行表示未定价。',
      'dialog.models': '本会话使用过的模型',
      'dialog.model': '模型',
      'dialog.cachedInput': '缓存输入',
      'dialog.input': '输入',
      'dialog.output': '输出',
      'dialog.usage': '用量 / 金额',
      'dialog.default': '默认（*）',
      'dialog.defaultHint': '默认单价作用于所有没有单独定价的模型。',
      'dialog.add': '添加模型',
      'dialog.addPlaceholder': 'provider/model 或模型 ID',
      'dialog.addAction': '添加',
      'dialog.remove': '删除',
      'dialog.currency': '货币',
      'dialog.perMillion': '每 1M tokens',
      'dialog.total': '本会话预估',
      'dialog.tokens': 'tokens',
      'dialog.unpriced': '未定价：{models}',
      'dialog.noProjection': '重启 DSH 加载新插件后即可看到分模型用量；已保存的单价仍会用于回退估算。',
      'dialog.empty': '还没有模型，可在下方添加。',
      'dialog.reset': '清空',
      'dialog.cancel': '取消',
      'dialog.save': '保存',
      'dialog.close': '关闭',
      'dialog.invalidKey': '请输入模型键。',
      'dialog.duplicate': '该模型键已存在。',
      'dialog.invalidPrice': '单价必须大于或等于 0。',
    };

    const CSS = `
.dsh-token-cost { display: inline-flex; min-width: 0; }
.dsh-token-cost-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  height: calc(22px + var(--dsh-content-font-delta-secondary, 0px));
  padding: 0 4px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font: inherit;
  font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px);
  font-variant-numeric: tabular-nums;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}
.dsh-token-cost-pill:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary); }
.dsh-token-cost[data-variant="turn"] .dsh-token-cost-pill:hover { color: var(--dsw-alias-label-tertiary); }
.dsh-token-cost-pill:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }
.dsh-token-cost-label { overflow: hidden; text-overflow: ellipsis; }
.dsh-token-cost-dot { color: inherit; opacity: 1; }
.dsh-token-cost-hit, .dsh-token-cost-unit, .dsh-token-cost-amount { color: inherit; }
.dsh-token-cost[data-variant="turn"] .dsh-token-cost-pill {
  height: calc(28px + var(--dsh-content-font-delta, 0px));
  padding: 6px 8px;
  font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px);
  line-height: calc(24px + var(--dsh-content-font-delta, 0px));
}
.dsh-token-cost svg { flex: none; }
.dsh-token-cost-subagents { display: inline-flex; align-items: center; gap: 5px; min-width: 0; }
.dsh-token-cost-subagents-divider { flex: none; width: 1px; height: 12px; margin: 0 1px; background: currentColor; opacity: .4; }
.dsh-token-cost-subagents-label { color: inherit; }
/* The subagent rollup is the first segment to collapse when space runs out. */
@media (width <= 880px) {
  .dsh-token-cost-subagents { display: none; }
}
@media (width <= 720px) {
  .dsh-token-cost-unit, .dsh-token-cost-dot-unit { display: none; }
}
@media (width <= 600px) {
  .dsh-token-cost-hit, .dsh-token-cost-dot-hit { display: none; }
}
@media (width <= 460px) {
  .dsh-token-cost-tokens { display: none; }
}

/* Detail card (hover preview / pinned), portaled to body */
.dsh-token-cost-card {
  box-sizing: border-box;
  padding: 12px 14px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-lg, 12px);
  background: var(--dsw-specific-menu, #262626);
  box-shadow: var(--dsw-elevation-prominent, 0 24px 64px rgba(0, 0, 0, .28));
  backdrop-filter: var(--dsw-menu-backdrop-filter, none);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, system-ui, sans-serif);
  font-size: 12px;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
  overflow: hidden;
  z-index: 2147483000;
}
.dsh-token-cost-card-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  font-weight: 600;
}
.dsh-token-cost-card-head svg { width: 15px; height: 15px; }
.dsh-token-cost-card-scroll { overflow: auto; max-height: 320px; }
.dsh-token-cost-card-table { min-width: 660px; }
.dsh-token-cost-card-row {
  display: grid;
  grid-template-columns: minmax(96px, 1fr) repeat(3, minmax(118px, 1fr)) minmax(66px, auto) minmax(78px, auto);
  gap: 4px 8px;
  align-items: baseline;
  padding: 3px 0;
}
.dsh-token-cost-card-row-head {
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--dsw-specific-menu, #262626);
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  padding-bottom: 2px;
  text-align: center;
}
.dsh-token-cost-card-model { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; }
.dsh-token-cost-card-row-total {
  margin-top: 4px;
  padding-top: 7px;
  border-top: .5px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.dsh-token-cost-share { display: block; text-align: right; white-space: nowrap; }
.dsh-token-cost-share-int {
  display: inline-block;
  min-width: 2ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.dsh-token-cost-card-num { display: block; width: 100%; text-align: right; white-space: nowrap; }
.dsh-token-cost-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: .5px solid var(--dsw-alias-border-l1);
}
.dsh-token-cost-card-note { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-tertiary); font-size: 11px; }
.dsh-token-cost-card-settings {
  flex: none;
  height: 26px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dsh-token-cost-card-settings:hover { filter: brightness(1.06); }
.dsh-token-cost-card-settings:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }

/* Subagent section inside the detail card */
.dsh-token-cost-subagent-section { margin-top: 10px; padding-top: 8px; border-top: .5px solid var(--dsw-alias-border-l1); }
.dsh-token-cost-subagent-head { display: flex; align-items: center; gap: 8px; color: var(--dsw-alias-label-secondary); font-weight: 600; }
.dsh-token-cost-subagent-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 88px 92px 12px;
  gap: 8px;
  align-items: center;
  width: 100%;
  padding: 4px 2px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}
.dsh-token-cost-subagent-row:disabled { cursor: default; }
.dsh-token-cost-subagent-row:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-token-cost-subagent-row:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }
.dsh-token-cost-subagent-name { min-width: 0; overflow: hidden; }
.dsh-token-cost-subagent-title { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-token-cost-subagent-meta { display: block; color: var(--dsw-alias-label-tertiary); font-size: 11px; }
.dsh-token-cost-subagent-num { text-align: right; white-space: nowrap; }
.dsh-token-cost-subagent-chevron { color: var(--dsw-alias-label-tertiary); font-size: 10px; text-align: center; }
.dsh-token-cost-subagent-models { margin: 0 0 4px 14px; padding-left: 8px; border-left: 1px solid var(--dsw-alias-border-l1); }
.dsh-token-cost-subagent-subtotal {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 88px 92px 12px;
  gap: 8px;
  margin-top: 4px;
  padding-top: 6px;
  border-top: .5px solid var(--dsw-alias-border-l1);
  font-weight: 600;
}
.dsh-token-cost-subagent-grand { margin-top: 6px; color: var(--dsw-alias-label-secondary); font-size: 11px; }

/* Pricing page (modal dialog) */
.dsh-token-cost-dialog {
  box-sizing: border-box;
  width: min(880px, calc(100vw - 32px));
  max-height: calc(100vh - 32px);
  padding: 0;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-lg, 12px);
  background: var(--dsw-specific-menu, #262626);
  box-shadow: var(--dsw-elevation-prominent, 0 24px 64px rgba(0, 0, 0, .28));
  backdrop-filter: var(--dsw-menu-backdrop-filter, none);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, system-ui, sans-serif);
  font-size: 13px;
  line-height: 1.5;
  overflow: auto;
}
.dsh-token-cost-dialog::backdrop { background: rgba(0, 0, 0, .36); }
.dsh-token-cost-dialog[open] { display: block; }
.dsh-token-cost-inner { padding: 20px; }
.dsh-token-cost-head { display: flex; align-items: flex-start; gap: 12px; }
.dsh-token-cost-title { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 16px; font-weight: 600; line-height: 24px; }
.dsh-token-cost-title svg { width: 18px; height: 18px; }
.dsh-token-cost-close {
  width: 28px;
  height: 28px;
  margin-left: auto;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font: inherit;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}
.dsh-token-cost-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dsh-token-cost-hint { margin: 8px 0 14px; color: var(--dsw-alias-label-tertiary); font-size: 12px; }
.dsh-token-cost-section { margin-top: 14px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.dsh-token-cost-table-wrap { overflow-x: auto; margin-top: 8px; }
.dsh-token-cost-table { min-width: 620px; }
.dsh-token-cost-row {
  display: grid;
  grid-template-columns: minmax(150px, 1.4fr) repeat(3, minmax(84px, 1fr)) minmax(120px, auto) 24px;
  gap: 6px 8px;
  align-items: center;
  padding: 2px 0;
}
.dsh-token-cost-row-head { color: var(--dsw-alias-label-tertiary); font-size: 11px; padding-bottom: 4px; }
.dsh-token-cost-model { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; }
.dsh-token-cost-input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: 32px;
  padding: 0 9px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm, 6px);
  outline: none;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-variant-numeric: tabular-nums;
}
.dsh-token-cost-input:focus { border-color: var(--dsw-alias-state-business-primary); box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 20%, transparent); }
.dsh-token-cost-cell { height: 28px; padding: 0 7px; font-size: 12px; }
.dsh-token-cost-usage { color: var(--dsw-alias-label-tertiary); font-size: 11px; font-variant-numeric: tabular-nums; text-align: right; white-space: nowrap; }
.dsh-token-cost-remove {
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}
.dsh-token-cost-remove:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dsh-token-cost-add { display: flex; gap: 8px; margin-top: 10px; }
.dsh-token-cost-add input { flex: 1; }
.dsh-token-cost-note { margin-top: 8px; color: var(--dsw-alias-label-tertiary); font-size: 11px; }
.dsh-token-cost-currency-row { display: flex; align-items: flex-end; gap: 10px; margin-top: 14px; }
.dsh-token-cost-currency { width: 92px; }
.dsh-token-cost-price-unit { color: var(--dsw-alias-label-tertiary); font-size: 11px; }
.dsh-token-cost-preview {
  margin-top: 18px;
  padding: 12px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-md, 8px);
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
}
.dsh-token-cost-preview-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.dsh-token-cost-preview-title { color: var(--dsw-alias-label-secondary); font-size: 12px; }
.dsh-token-cost-preview-total { font-size: 16px; font-weight: 600; font-variant-numeric: tabular-nums; }
.dsh-token-cost-preview-meta { margin-top: 6px; color: var(--dsw-alias-label-tertiary); font-size: 12px; font-variant-numeric: tabular-nums; }
.dsh-token-cost-error { margin-top: 12px; color: var(--dsw-alias-state-error-primary); font-size: 12px; }
.dsh-token-cost-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-top: 18px; }
.dsh-token-cost-button {
  height: 30px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dsh-token-cost-button:hover { filter: brightness(1.06); }
.dsh-token-cost-button[data-primary="true"] { background: var(--dsw-alias-button-info-fill); color: #fff; }
.dsh-token-cost-button[data-primary="true"]:hover { background: var(--dsw-alias-button-info-hover); filter: none; }
.dsh-token-cost-button[data-reset="true"] { margin-right: auto; background: transparent; color: var(--dsw-alias-label-tertiary); }
.dsh-token-cost-button[data-reset="true"]:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }

/* Hide the host's built-in usage readings; our combined pill replaces them. */
[data-composer-stat="usage"] { display: none !important; }
[data-turn-tail] [data-clock="end"] > span:last-child > span:has(> button) { display: none !important; }
@supports not selector(:has(*)) {
  [data-turn-tail] [data-clock="end"] > span:last-child > span > button { display: none !important; }
}
@media (max-width: 520px) {
  .dsh-token-cost-inner { padding: 16px; }
}
`;

    // ---------- store (unchanged) ----------

    function emptyStore() {
      return { version: 2, currency: DEFAULT_CURRENCY, models: {} };
    }

    function nonNegative(value) {
      const number = typeof value === 'number' ? value : Number(value);
      return Number.isFinite(number) && number >= 0 ? number : 0;
    }

    function normalizeStore(raw) {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return emptyStore();
      const models = {};
      const source = raw.models && typeof raw.models === 'object' ? raw.models : {};
      for (const [key, value] of Object.entries(source)) {
        if (typeof key !== 'string' || key.length === 0 || !value || typeof value !== 'object') continue;
        models[key] = {
          input: nonNegative(value.input),
          cacheRead: nonNegative(value.cacheRead),
          output: nonNegative(value.output),
        };
      }
      const currency =
        typeof raw.currency === 'string' && raw.currency.trim() !== ''
          ? raw.currency.trim().slice(0, 4).replace(/^¥$/, '￥')
          : DEFAULT_CURRENCY;
      return { version: 2, currency, models };
    }

    function readStored(key) {
      try {
        const text = window.localStorage.getItem(key);
        return text ? JSON.parse(text) : null;
      } catch {
        return null;
      }
    }

    function loadStore() {
      const current = readStored(STORAGE_KEY);
      if (current) return normalizeStore(current);
      const legacy = readStored(LEGACY_STORAGE_KEY);
      return legacy ? normalizeStore(legacy) : emptyStore();
    }

    let store = loadStore();
    const storeListeners = new Set();

    function getStore() {
      return store;
    }

    function notifyStore() {
      for (const listener of [...storeListeners]) {
        try {
          listener();
        } catch {
          /* a slot subscriber must not break the others */
        }
      }
    }

    function onStorage(event) {
      if (event.key !== null && event.key !== STORAGE_KEY && event.key !== LEGACY_STORAGE_KEY) return;
      store = loadStore();
      notifyStore();
    }

    function subscribeStore(listener) {
      storeListeners.add(listener);
      if (storeListeners.size === 1) window.addEventListener('storage', onStorage);
      return () => {
        storeListeners.delete(listener);
        if (storeListeners.size === 0) window.removeEventListener('storage', onStorage);
      };
    }

    function saveStore(next) {
      store = normalizeStore(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      } catch {
        /* keep the in-memory value usable when storage is unavailable */
      }
      notifyStore();
    }

    function useStore() {
      return React.useSyncExternalStore(subscribeStore, getStore, getStore);
    }

    // ---------- model display-name catalog (from the Host, shared by all sessions) ----------

    let catalog = null;
    const catalogListeners = new Set();

    function getCatalog() {
      return catalog;
    }

    function subscribeCatalog(listener) {
      catalogListeners.add(listener);
      return () => catalogListeners.delete(listener);
    }

    function setCatalog(value) {
      catalog = value;
      for (const listener of [...catalogListeners]) {
        try {
          listener();
        } catch {
          /* a subscriber must not break the others */
        }
      }
    }

    function useCatalog() {
      return React.useSyncExternalStore(subscribeCatalog, getCatalog, getCatalog);
    }

    // ---------- forced child projection reads ----------
    // SessionManager.refreshProjections short-circuits once a Session's load is
    // marked `ready`, even if that read happened before the child's tokenCost
    // rows existed. A parent-only view therefore asks the Host directly so a
    // finished child's per-model usage does not require opening its UI.
    let childProjections = Object.create(null);
    const childProjectionListeners = new Set();
    const CHILD_READ_THROTTLE_MS = 1000;
    const CHILD_EMPTY_RETRY_MS = 2000;
    const CHILD_MAX_EMPTY_RETRIES = 5; // covers a child finishing shortly after a read
    const CHILD_MAX_ERROR_RETRIES = 2; // initial read plus two retries

    function getChildProjections() {
      return childProjections;
    }

    function subscribeChildProjections(listener) {
      childProjectionListeners.add(listener);
      return () => childProjectionListeners.delete(listener);
    }

    function useChildProjections() {
      return React.useSyncExternalStore(subscribeChildProjections, getChildProjections, getChildProjections);
    }

    function projectionHasRows(projection) {
      return Boolean(projection && Array.isArray(projection.totals) && projection.totals.length > 0);
    }

    function setChildProjection(id, projection) {
      if (!projectionHasRows(projection)) return false;
      if (childProjections[id] === projection) return true;
      childProjections = { ...childProjections, [id]: projection };
      for (const listener of [...childProjectionListeners]) {
        try {
          listener();
        } catch {
          /* one subscriber must not break the others */
        }
      }
      return true;
    }

    function clearChildProjections() {
      if (Object.keys(childProjections).length === 0) return;
      childProjections = Object.create(null);
      for (const listener of [...childProjectionListeners]) {
        try {
          listener();
        } catch {
          /* one subscriber must not break the others */
        }
      }
    }

    /**
     * Direct Host read; returns the projection for the caller to cache after
     * checking that its parent view is still current. This intentionally uses
     * the generated `remote.session.projections` RPC (the same internal
     * namespace DSH's SessionManager calls) to bypass its `ready`
     * short-circuit. If DSH changes that envelope, reads fail as 'error' and
     * the token-only fallback still applies — no guessed amounts.
     */
    async function readChildProjection(remoteSession, id) {
      if (!remoteSession || typeof remoteSession.projections !== 'function') return { status: 'error' };
      let result;
      try {
        result = await remoteSession.projections({ sessionId: id });
      } catch {
        return { status: 'error' };
      }
      if (!result || !result.ok || !result.value) return { status: 'error' };
      const envelope = result.value;
      if (envelope.kind && envelope.kind !== 'sequenced' && envelope.kind !== 'migration-required') {
        return { status: 'error' };
      }
      const values = envelope.values;
      const projection = values && values[PROJECTION_KEY];
      return projectionHasRows(projection)
        ? { status: 'ok', projection }
        : { status: 'empty' };
    }

    function useLocaleRevision(locale) {
      const [, bump] = React.useReducer((value) => value + 1, 0);
      React.useEffect(() => {
        if (!locale || typeof locale.subscribe !== 'function') return undefined;
        return locale.subscribe(() => bump());
      }, [locale]);
    }

    // ---------- route keys and price resolution (unchanged) ----------

    function routeCandidates(route) {
      const candidates = [];
      const provider = route && typeof route.provider === 'string' ? route.provider : '';
      const model = route && typeof route.model === 'string' ? route.model : '';
      if (provider && model) candidates.push(`${provider}/${model}`);
      if (model) candidates.push(model);
      if (provider && model) candidates.push(`${provider}:${model}`);
      candidates.push('*');
      return candidates;
    }

    function resolvePrice(table, route) {
      const candidates = routeCandidates(route);
      for (const key of candidates) {
        const price = table.get(key);
        if (price) return { key, price };
      }
      return { key: candidates[0], price: null };
    }

    const storeTableCache = new WeakMap();

    function priceTableOf(currentStore) {
      let table = storeTableCache.get(currentStore);
      if (table === undefined) {
        table = new Map(Object.entries(currentStore.models));
        storeTableCache.set(currentStore, table);
      }
      return table;
    }

    // ---------- bucket math (unchanged) ----------

    function normalizeBuckets(raw) {
      if (!raw || typeof raw !== 'object') return null;
      return {
        uncachedInputTokens: nonNegative(raw.uncachedInputTokens),
        cacheReadTokens: nonNegative(raw.cacheReadTokens),
        cacheWriteTokens: nonNegative(raw.cacheWriteTokens),
        outputTokens: nonNegative(raw.outputTokens),
      };
    }

    function totalTokens(buckets) {
      if (!buckets) return 0;
      return (
        buckets.uncachedInputTokens +
        buckets.cacheReadTokens +
        buckets.cacheWriteTokens +
        buckets.outputTokens
      );
    }

    /** Cache writes carry no separate price: they bill at the input price. */
    function costOfBuckets(buckets, price) {
      if (!buckets || !price) return 0;
      return (
        (buckets.uncachedInputTokens + buckets.cacheWriteTokens) * price.input +
        buckets.cacheReadTokens * price.cacheRead +
        buckets.outputTokens * price.output
      ) / 1e6;
    }

    function bucketsFromRow(row, offset) {
      return {
        uncachedInputTokens: row[offset],
        cacheReadTokens: row[offset + 1],
        cacheWriteTokens: row[offset + 2],
        outputTokens: row[offset + 3],
      };
    }

    // ---------- projection reads (unchanged) ----------

    function turnEntries(projection, turn) {
      const entries = [];
      if (!projection || !Array.isArray(projection.turns)) return entries;
      for (const row of projection.turns) {
        if (row[0] !== turn) continue;
        entries.push({ routeId: row[1], buckets: bucketsFromRow(row, 2) });
      }
      return entries;
    }

    function totalEntries(projection) {
      const entries = [];
      if (!projection || !Array.isArray(projection.totals)) return entries;
      for (const row of projection.totals) {
        entries.push({ routeId: row[0], buckets: bucketsFromRow(row, 1) });
      }
      return entries;
    }

    function routeAt(projection, routeId) {
      const pair = projection && Array.isArray(projection.routes) ? projection.routes[routeId] : undefined;
      return Array.isArray(pair) ? { provider: pair[0] || '', model: pair[1] || '' } : { provider: '', model: '' };
    }

    /** Look up a catalog entry by provider/model id. Returns its display name or undefined. */
    function catalogName(provider, model, catalogValue) {
      if (!catalogValue || !Array.isArray(catalogValue.groups)) return undefined;
      for (const group of catalogValue.groups) {
        if (!group || group.id !== provider || !Array.isArray(group.models)) continue;
        for (const entry of group.models) {
          if (entry && entry.id === model && typeof entry.name === 'string' && entry.name !== '') {
            return entry.name;
          }
        }
      }
      return undefined;
    }

    /** Provider display name from the catalog, falling back to its id. */
    function providerLabel(provider, catalogValue) {
      if (catalogValue && Array.isArray(catalogValue.groups)) {
        for (const group of catalogValue.groups) {
          if (group && group.id === provider && typeof group.name === 'string' && group.name !== '') {
            return group.name;
          }
        }
      }
      return provider;
    }

    /** Display name for a route; falls back to the call name when the catalog has no entry. */
    function modelLabel(route, t, catalogValue) {
      if (!route || typeof route !== 'object') return t('table.allModels');
      const provider = typeof route.provider === 'string' ? route.provider : '';
      const model = typeof route.model === 'string' ? route.model : '';
      if (provider && model) {
        const name = catalogName(provider, model, catalogValue);
        if (name) return `${providerLabel(provider, catalogValue)}/${name}`;
        return `${provider}/${model}`;
      }
      if (model) {
        return catalogName('', model, catalogValue) || model;
      }
      return t('table.allModels');
    }

    /** Display label for a pricing key (`provider/model`, bare model id, or `*`). */
    function keyLabel(key, t, catalogValue) {
      if (key === '*') return t('dialog.default');
      const route = routeFromKey(key);
      if (route.provider && route.model) {
        const name = catalogName(route.provider, route.model, catalogValue);
        if (name) return `${providerLabel(route.provider, catalogValue)}/${name}`;
        return key;
      }
      // Bare model id: find it in any provider group.
      if (catalogValue && Array.isArray(catalogValue.groups)) {
        for (const group of catalogValue.groups) {
          if (!group || !Array.isArray(group.models)) continue;
          for (const entry of group.models) {
            if (entry && entry.id === route.model && typeof entry.name === 'string' && entry.name !== '') {
              return entry.name;
            }
          }
        }
      }
      return key;
    }

    const turnByMessage = new Map();

    function readTurnForMessage(snapshot, messageId) {
      if (!snapshot || !snapshot.nodes || typeof snapshot.nodes.values !== 'function') return undefined;
      const cached = turnByMessage.get(messageId);
      if (cached !== undefined) return cached;
      for (const node of snapshot.nodes.values()) {
        if (!node || node.kind !== 'assistant-step') continue;
        const data = node.data;
        if (!data || !data.finalNode || typeof data.finalNode.messageId !== 'string') continue;
        turnByMessage.set(data.finalNode.messageId, data.turn);
      }
      return turnByMessage.get(messageId);
    }

    function readTurnUsage(snapshot, messageId) {
      const turn = readTurnForMessage(snapshot, messageId);
      if (turn === undefined) return undefined;
      const keys = snapshot.locations ? snapshot.locations.getTurn(turn) : undefined;
      if (!keys) return undefined;
      for (const key of keys) {
        const node = snapshot.nodes.get(key);
        if (!node || node.kind !== 'turn-tail') continue;
        const closing = node.data ? node.data.closing : undefined;
        if (closing && closing.finalNode && closing.finalNode.messageId === messageId) {
          return node.data.tokenUsage;
        }
      }
      return undefined;
    }

    function useTurnUsage(useChat, messageId) {
      return useChat((snapshot) => readTurnUsage(snapshot, messageId));
    }

    function useTurnOfMessage(useChat, messageId) {
      return useChat((snapshot) => readTurnForMessage(snapshot, messageId));
    }

    // ---------- formatting ----------

    function formatCurrencyAmount(value, currency) {
      const number = Number.isFinite(value) && value > 0 ? value : 0;
      if (number === 0) return `${currency}0.000`;
      if (number < 0.001) return `<${currency}0.001`;
      return `${currency}${number.toFixed(3)}`;
    }

    /**
     * Adaptive token count: M for millions, K for thousands, plain integer
     * below 1K. K always keeps one decimal; M keeps `millionDecimals` (1 in
     * the pill, 3 in the detail table), so small values never collapse to
     * "0.0M" / "0.000M".
     */
    function compactTokens(value, millionDecimals = PILL_M_TOKEN_DECIMALS) {
      const count = nonNegative(value);
      if (count >= 1e6) return `${(count / 1e6).toFixed(millionDecimals)}M`;
      if (count >= 1e3) return `${(count / 1e3).toFixed(K_TOKEN_DECIMALS)}K`;
      return String(count);
    }

    /** Whole-percent cache hit; never rounds a partial hit up to 100. */
    function hitPercent(cacheReadTokens, promptTokens) {
      if (!(promptTokens > 0)) return null;
      const percent = (cacheReadTokens / promptTokens) * 100;
      const rounded = Math.round(percent);
      if (rounded >= 100 && cacheReadTokens < promptTokens) return '99.9';
      return String(rounded);
    }

    function effectiveUnitPrice(tokens, amount) {
      return tokens > 0 ? (amount / tokens) * 1e6 : null;
    }

    // ---------- icons ----------

    function CoinIcon({ size = 14 }) {
      return h(
        'svg',
        {
          viewBox: '0 0 16 16',
          width: size,
          height: size,
          'aria-hidden': true,
          focusable: false,
        },
        h('circle', { cx: 8, cy: 8, r: 6.3, fill: 'none', stroke: 'currentColor', strokeWidth: 1.3 }),
        h('path', {
          d: 'M8 4.6v6.8M9.65 6.15c-.4-.55-1.05-.85-1.8-.85-1.05 0-1.8.55-1.8 1.35 0 .85.7 1.15 1.8 1.4 1.1.25 1.8.55 1.8 1.4 0 .8-.75 1.35-1.8 1.35-.75 0-1.4-.3-1.8-.85',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinecap: 'round',
        }),
      );
    }

    function DiskIcon({ size = 14 }) {
      return h(
        'svg',
        {
          viewBox: '0 0 16 16',
          width: size,
          height: size,
          'aria-hidden': true,
          focusable: false,
        },
        h('ellipse', { cx: 8, cy: 4.2, rx: 5.4, ry: 2, fill: 'none', stroke: 'currentColor', strokeWidth: 1.2 }),
        h('path', {
          d: 'M2.6 4.2v3.8c0 1.1 2.42 2 5.4 2s5.4-.9 5.4-2V4.2',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinecap: 'round',
        }),
        h('path', {
          d: 'M2.6 8v3.8c0 1.1 2.42 2 5.4 2s5.4-.9 5.4-2V8',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinecap: 'round',
        }),
      );
    }

    // ---------- data aggregation ----------

    function addAggregate(map, routeId, buckets) {
      const current = map.get(routeId) || { input: 0, cacheRead: 0, cacheWrite: 0, output: 0 };
      current.input += buckets.uncachedInputTokens;
      current.cacheRead += buckets.cacheReadTokens;
      current.cacheWrite += buckets.cacheWriteTokens;
      current.output += buckets.outputTokens;
      map.set(routeId, current);
    }

    /** Rows from the Host projection, one per provider/model route. */
    function rowsFromProjection(projection, scope, table, t, catalogValue) {
      const map = new Map();
      if (scope.kind === 'session') {
        for (const entry of totalEntries(projection)) addAggregate(map, entry.routeId, entry.buckets);
      } else {
        for (const entry of turnEntries(projection, scope.turn)) addAggregate(map, entry.routeId, entry.buckets);
      }
      const rows = [];
      for (const [routeId, agg] of map) {
        const route = routeAt(projection, routeId);
        const price = resolvePrice(table, route).price;
        const buckets = {
          cacheRead: agg.cacheRead,
          input: agg.input + agg.cacheWrite, // cache writes bill at the input price
          output: agg.output,
          cacheWrite: agg.cacheWrite, // reported separately so the hint is shown only when relevant
        };
        const total = buckets.cacheRead + buckets.input + buckets.output;
        if (total === 0) continue;
        const cost = price
          ? costOfBuckets(
              {
                uncachedInputTokens: agg.input,
                cacheReadTokens: agg.cacheRead,
                cacheWriteTokens: agg.cacheWrite,
                outputTokens: agg.output,
              },
              price,
            )
          : null;
        rows.push({
          label: modelLabel(route, t, catalogValue),
          buckets,
          total,
          cost,
          unit: cost === null ? null : effectiveUnitPrice(total, cost),
          priced: price !== null,
        });
      }
      return rows;
    }

    /** Fallback row when the Host projection has no rows for this scope. */
    function rowsFromFallback(usage, route, table, t, catalogValue) {
      if (!usage || typeof usage !== 'object') return [];
      const raw = normalizeBuckets(usage);
      if (!raw) return [];
      const buckets = {
        cacheRead: raw.cacheReadTokens,
        input: raw.uncachedInputTokens + raw.cacheWriteTokens,
        output: raw.outputTokens,
        cacheWrite: raw.cacheWriteTokens,
      };
      const total = buckets.cacheRead + buckets.input + buckets.output;
      if (total === 0) return [];
      const price = resolvePrice(table, route).price;
      const cost = price ? costOfBuckets(raw, price) : null;
      return [
        {
          label: price ? modelLabel(route, t, catalogValue) : t('table.allModels'),
          buckets,
          total,
          cost,
          unit: cost === null ? null : effectiveUnitPrice(total, cost),
          priced: price !== null,
        },
      ];
    }

    function summarizeRows(rows, t, currency) {
      const sorted = [...rows].sort((left, right) => {
        const a = left.cost;
        const b = right.cost;
        if (a === null && b !== null) return 1;
        if (a !== null && b === null) return -1;
        if (a !== null && b !== null && a !== b) return b - a;
        return right.total - left.total;
      });
      const buckets = { cacheRead: 0, input: 0, output: 0, cacheWrite: 0 };
      let tokens = 0;
      let amount = 0;
      let pricedCount = 0;
      const unpriced = [];
      for (const row of sorted) {
        buckets.cacheRead += row.buckets.cacheRead;
        buckets.input += row.buckets.input;
        buckets.output += row.buckets.output;
        buckets.cacheWrite += row.buckets.cacheWrite || 0;
        tokens += row.total;
        if (row.cost === null) unpriced.push(row.label);
        else {
          amount += row.cost;
          pricedCount += 1;
        }
      }
      const totalRow = {
        label: t('table.total'),
        buckets,
        total: tokens,
        cost: amount,
        unit: tokens > 0 ? (amount / tokens) * 1e6 : null,
        isTotal: true,
      };
      return {
        rows: sorted,
        totalRow,
        tokens,
        amount,
        unpriced,
        currency,
        anyPriced: pricedCount > 0,
      };
    }

    function buildData(projection, scope, usage, route, table, t, currency, catalogValue) {
      const hasProjectionRows =
        projection !== undefined &&
        (scope.kind === 'session' || turnEntries(projection, scope.turn).length > 0);
      const rows = hasProjectionRows
        ? rowsFromProjection(projection, scope, table, t, catalogValue)
        : rowsFromFallback(usage, route, table, t, catalogValue);
      if (rows.length === 0) return null;
      return summarizeRows(rows, t, currency);
    }

    function sessionData(projection, table, t, currency, catalogValue) {
      if (!projection) return null;
      const rows = rowsFromProjection(projection, { kind: 'session' }, table, t, catalogValue);
      return rows.length ? summarizeRows(rows, t, currency) : null;
    }

    // ---------- subagent rollup ----------

    /** Walk the subagent catalog tree; external tasks have no local Session. */
    function collectSubagentEntries(catalog, projectionsBySession) {
      const seen = new Set();
      const queue = Array.isArray(catalog) ? [...catalog] : [];
      const entries = [];
      while (queue.length > 0) {
        const entry = queue.shift();
        if (!entry || typeof entry !== 'object' || entry.mode === 'external') continue;
        if (typeof entry.id !== 'string' || seen.has(entry.id)) continue;
        seen.add(entry.id);
        entries.push(entry);
        const state = projectionsBySession[entry.id];
        const children = state && state.state === 'ready' && state.values
          ? state.values.subagentCatalog
          : undefined;
        if (Array.isArray(children)) queue.push(...children);
      }
      return entries;
    }

    /** Distinct turn numbers in a Host projection, for the child row subtitle. */
    function turnCountOf(projection) {
      if (!projection || !Array.isArray(projection.turns)) return 0;
      const turns = new Set();
      for (const row of projection.turns) {
        if (Array.isArray(row) && Number.isSafeInteger(row[0])) turns.add(row[0]);
      }
      return turns.size;
    }

    /**
     * Sum the descendants' own `tokenCost` projections. A child whose full
     * projections have not been read yet falls back to its summary `tokenUsage`
     * for the token count only; it is never assigned a guessed amount.
     */
    function subagentRollup(entries, projectionsBySession, sessionsById, table, currency, catalogValue, t, childProjections) {
      let count = 0;
      let tokens = 0;
      let amount = 0;
      let anyPriced = false;
      let anyUnpriced = false;
      const children = [];
      for (const entry of entries) {
        const state = projectionsBySession[entry.id];
        const shared = state && state.state === 'ready' && state.values
          ? state.values[PROJECTION_KEY]
          : undefined;
        const direct = childProjections ? childProjections[entry.id] : undefined;
        let projection = shared;
        let data = projection ? sessionData(projection, table, t, currency, catalogValue) : null;
        // Shared values arrive through live frames; a forced direct read is the
        // fallback when the manager marked the Session ready without tokenCost.
        if (!data && direct) {
          projection = direct;
          data = sessionData(direct, table, t, currency, catalogValue);
        }
        let childTokens = 0;
        let childAmount = null;
        let childUnpriced = false;
        if (data) {
          childTokens = data.tokens;
          childAmount = data.anyPriced ? data.amount : null;
          childUnpriced = data.unpriced.length > 0;
        } else {
          const summary = sessionsById[entry.id];
          const usage = summary && summary.projectionValues ? summary.projectionValues.tokenUsage : undefined;
          const raw = normalizeBuckets(usage);
          if (raw) {
            childTokens =
              raw.uncachedInputTokens + raw.cacheReadTokens + raw.cacheWriteTokens + raw.outputTokens;
          }
        }
        if (childTokens <= 0) continue;
        count += 1;
        tokens += childTokens;
        if (childAmount !== null) {
          amount += childAmount;
          anyPriced = true;
        }
        if (childUnpriced) anyUnpriced = true;
        children.push({
          id: entry.id,
          label: entry.label || entry.name || entry.id,
          turns: turnCountOf(projection),
          tokens: childTokens,
          amount: childAmount,
          unpriced: childUnpriced,
          data,
        });
      }
      children.sort((left, right) => {
        if (left.amount === null && right.amount !== null) return 1;
        if (left.amount !== null && right.amount === null) return -1;
        if (left.amount !== null && left.amount !== right.amount) return right.amount - left.amount;
        return right.tokens - left.tokens;
      });
      return { count, tokens, amount, anyPriced, anyUnpriced, children };
    }

    // ---------- detail card ----------

    /** Token cell: compact count plus a share of this row's own total. */
    function TokenShare({ value, total }) {
      const percent = total > 0 ? (value / total) * 100 : 0;
      const text = percent.toFixed(2);
      const dot = text.indexOf('.');
      return h(
        'span',
        { className: 'dsh-token-cost-share' },
        `${compactTokens(value, TABLE_M_TOKEN_DECIMALS)}（`,
        h('span', { className: 'dsh-token-cost-share-int' }, text.slice(0, dot)),
        `${text.slice(dot)}%）`,
      );
    }

    function CardRow({ row, total, currency, partial, anyPriced, t }) {
      const amount =
        row.cost === null || (row.isTotal && !anyPriced)
          ? '—'
          : `${partial && row.isTotal ? '≈' : ''}${formatCurrencyAmount(row.cost, currency)}`;
      const unit =
        row.unit === null || (row.isTotal && !anyPriced)
          ? '—'
          : `${formatCurrencyAmount(row.unit, currency)}/M`;
      return h(
        'div',
        {
          className: 'dsh-token-cost-card-row' + (row.isTotal ? ' dsh-token-cost-card-row-total' : ''),
        },
        h('span', { className: 'dsh-token-cost-card-model', title: row.label }, row.label),
        h(TokenShare, { value: row.buckets.cacheRead, total }),
        h(TokenShare, { value: row.buckets.input, total }),
        h(TokenShare, { value: row.buckets.output, total }),
        h('span', { className: 'dsh-token-cost-card-num' }, amount),
        h('span', { className: 'dsh-token-cost-card-num' }, unit),
      );
    }

    /** Per-child rows inside the detail card; per-model rows stay collapsed. */
    function SubagentSection({ subagent, session, t }) {
      const [expanded, setExpanded] = React.useState(() => new Set());
      const toggle = (id) =>
        setExpanded((previous) => {
          const next = new Set(previous);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          return next;
        });
      const subtotal = subagent.anyPriced
        ? `${subagent.anyUnpriced ? '≈' : ''}${formatCurrencyAmount(subagent.amount, session.currency)}`
        : t('pill.unpriced');
      const grand =
        subagent.anyPriced && session.anyPriced
          ? t('detail.grandTotal', {
              amount: `${
                subagent.anyUnpriced || session.unpriced.length > 0 ? '≈' : ''
              }${formatCurrencyAmount(session.amount + subagent.amount, session.currency)}`,
            })
          : null;
      return h(
        'div',
        { className: 'dsh-token-cost-subagent-section' },
        h(
          'div',
          { className: 'dsh-token-cost-subagent-head' },
          h('span', null, t('detail.subagents', { count: subagent.count })),
        ),
        ...subagent.children.map((child) => {
          const canExpand = Boolean(child.data && child.data.rows.length > 0);
          const isOpen = canExpand && expanded.has(child.id);
          return h(
            React.Fragment,
            { key: child.id },
            h(
              'button',
              {
                type: 'button',
                className: 'dsh-token-cost-subagent-row' + (isOpen ? ' is-open' : ''),
                disabled: !canExpand,
                'aria-expanded': canExpand ? isOpen : undefined,
                onClick: () => {
                  if (canExpand) toggle(child.id);
                },
              },
              h(
                'span',
                { className: 'dsh-token-cost-subagent-name' },
                h('span', { className: 'dsh-token-cost-subagent-title', title: child.label }, child.label),
                child.turns > 0
                  ? h(
                      'span',
                      { className: 'dsh-token-cost-subagent-meta' },
                      t('detail.turns', { count: child.turns }),
                    )
                  : null,
              ),
              h('span', { className: 'dsh-token-cost-subagent-num' }, `${compactTokens(child.tokens)} tok`),
              h(
                'span',
                { className: 'dsh-token-cost-subagent-num' },
                child.amount === null ? '—' : formatCurrencyAmount(child.amount, session.currency),
              ),
              h(
                'span',
                { className: 'dsh-token-cost-subagent-chevron', 'aria-hidden': true },
                canExpand ? (isOpen ? '▾' : '▸') : '',
              ),
            ),
            isOpen
              ? h(
                  'div',
                  { className: 'dsh-token-cost-card-table dsh-token-cost-subagent-models' },
                  ...child.data.rows.map((row) =>
                    h(CardRow, {
                      key: row.label,
                      row,
                      total: child.data.tokens,
                      currency: child.data.currency,
                      partial: child.data.unpriced.length > 0,
                      anyPriced: child.data.anyPriced,
                      t,
                    }),
                  ),
                  h(CardRow, {
                    row: child.data.totalRow,
                    total: child.data.tokens,
                    currency: child.data.currency,
                    partial: child.data.unpriced.length > 0,
                    anyPriced: child.data.anyPriced,
                    t,
                  }),
                )
              : null,
          );
        }),
        h(
          'div',
          { className: 'dsh-token-cost-subagent-subtotal' },
          h('span', null, t('detail.subtotal')),
          h('span', { className: 'dsh-token-cost-subagent-num' }, `${compactTokens(subagent.tokens)} tok`),
          h('span', { className: 'dsh-token-cost-subagent-num' }, subtotal),
          h('span', null),
        ),
        grand ? h('div', { className: 'dsh-token-cost-subagent-grand' }, grand) : null,
      );
    }

    function DetailCard({ title, data, subagent, t, onSettings, style, cardRef }) {
      return h(
        'div',
        {
          ref: cardRef,
          className: 'dsh-token-cost-card',
          role: 'dialog',
          'aria-label': title,
          style,
        },
        h('div', { className: 'dsh-token-cost-card-head' }, h(DiskIcon, { size: 15 }), title),
        h(
          'div',
          { className: 'dsh-token-cost-card-scroll' },
          h(
            'div',
            { className: 'dsh-token-cost-card-table' },
            h(
              'div',
              { className: 'dsh-token-cost-card-row dsh-token-cost-card-row-head' },
              h('span', null, t('table.model')),
              h('span', null, t('table.cacheInput')),
              h('span', null, t('table.input')),
              h('span', null, t('table.output')),
              h('span', null, t('table.amount')),
              h('span', null, t('table.unit')),
            ),
            ...data.rows.map((row) =>
              h(CardRow, {
                key: row.label,
                row,
                total: row.total,
                currency: data.currency,
                partial: false,
                anyPriced: data.anyPriced,
                t,
              }),
            ),
            h(CardRow, {
              row: data.totalRow,
              total: data.tokens,
              currency: data.currency,
              partial: data.unpriced.length > 0,
              anyPriced: data.anyPriced,
              t,
            }),
          ),
          subagent && subagent.children.length > 0
            ? h(SubagentSection, { subagent, session: data, t })
            : null,
        ),
        h(
          'div',
          { className: 'dsh-token-cost-card-foot' },
          h(
            'span',
            { className: 'dsh-token-cost-card-note' },
            data.unpriced.length > 0
              ? t('table.unpriced', { models: data.unpriced.join(', ') })
              : data.totalRow.buckets.cacheWrite > 0
                ? t('popover.hint')
                : null,
          ),
          h(
            'button',
            { type: 'button', className: 'dsh-token-cost-card-settings', onClick: onSettings },
            t('popover.settings'),
          ),
        ),
      );
    }

    // ---------- pricing page (replaces the old compact dialog) ----------

    function draftRow(key, price) {
      return {
        key,
        input: price ? String(price.input) : '',
        cacheRead: price ? String(price.cacheRead) : '',
        output: price ? String(price.output) : '',
      };
    }

    function priceOfRow(row) {
      const values = [row.input, row.cacheRead, row.output];
      if (values.every((value) => String(value).trim() === '')) return null;
      return {
        input: nonNegative(row.input),
        cacheRead: nonNegative(row.cacheRead),
        output: nonNegative(row.output),
      };
    }

    function tableOfDraft(rows) {
      const table = new Map();
      for (const row of rows) {
        const key = row.key.trim();
        if (!key) continue;
        const price = priceOfRow(row);
        if (price) table.set(key, price);
      }
      return table;
    }

    function routeFromKey(key) {
      if (!key || key === '*') return { provider: '', model: '' };
      const index = key.indexOf('/');
      if (index > 0 && index < key.length - 1) {
        return { provider: key.slice(0, index), model: key.slice(index + 1) };
      }
      return { provider: '', model: key };
    }

    function makeDraft(currentStore, projection) {
      const rows = [];
      const seen = new Set();
      if (projection && Array.isArray(projection.routes)) {
        const labels = [];
        for (const pair of projection.routes) {
          if (!Array.isArray(pair) || !pair[0] || !pair[1]) continue;
          labels.push(`${pair[0]}/${pair[1]}`);
        }
        for (const key of labels.sort()) {
          if (seen.has(key)) continue;
          seen.add(key);
          rows.push(draftRow(key, currentStore.models[key]));
        }
      }
      for (const key of Object.keys(currentStore.models).sort()) {
        if (key === '*' || seen.has(key)) continue;
        rows.push(draftRow(key, currentStore.models[key]));
      }
      rows.push(draftRow('*', currentStore.models['*']));
      return { currency: currentStore.currency, rows };
    }

    function usageByRouteKey(projection) {
      const usage = new Map();
      if (!projection || !Array.isArray(projection.totals)) return usage;
      for (const row of projection.totals) {
        const route = routeAt(projection, row[0]);
        if (!route.provider || !route.model) continue;
        const key = `${route.provider}/${route.model}`;
        const buckets = bucketsFromRow(row, 1);
        const current = usage.get(key);
        if (!current) {
          usage.set(key, buckets);
          continue;
        }
        usage.set(key, {
          uncachedInputTokens: current.uncachedInputTokens + buckets.uncachedInputTokens,
          cacheReadTokens: current.cacheReadTokens + buckets.cacheReadTokens,
          cacheWriteTokens: current.cacheWriteTokens + buckets.cacheWriteTokens,
          outputTokens: current.outputTokens + buckets.outputTokens,
        });
      }
      return usage;
    }

    function PricePage({ projection, currentStore, t, locale, onClose }) {
      useLocaleRevision(locale);
      const catalogValue = useCatalog();
      const [draft, setDraft] = React.useState(() => makeDraft(currentStore, projection));
      const [newKey, setNewKey] = React.useState('');
      const [error, setError] = React.useState(null);
      const dialogRef = React.useRef(null);
      const titleId = React.useId();
      const usage = React.useMemo(() => usageByRouteKey(projection), [projection]);
      const table = React.useMemo(() => tableOfDraft(draft.rows), [draft.rows]);
      const currency = draft.currency.trim() || currentStore.currency;
      const preview = React.useMemo(
        () => sessionData(projection, table, t, currency, catalogValue),
        [projection, table, t, currency, catalogValue],
      );

      React.useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return undefined;
        if (!dialog.open) {
          try {
            dialog.showModal();
          } catch {
            dialog.setAttribute('open', '');
          }
        }
        return () => {
          if (dialog.open) {
            try {
              dialog.close();
            } catch {
              /* already detached */
            }
          }
        };
      }, []);

      const setCurrency = (value) => {
        setDraft((current) => ({ ...current, currency: value }));
        setError(null);
      };

      const setField = (index, field, value) => {
        setDraft((current) => ({
          ...current,
          rows: current.rows.map((row, rowIndex) => (rowIndex === index ? { ...row, [field]: value } : row)),
        }));
        setError(null);
      };

      const removeRow = (index) => {
        setDraft((current) => ({
          ...current,
          rows: current.rows.filter((row, rowIndex) => rowIndex !== index || row.key === '*'),
        }));
        setError(null);
      };

      const addRow = () => {
        const key = newKey.trim();
        if (!key) {
          setError(t('dialog.invalidKey'));
          return;
        }
        if (draft.rows.some((row) => row.key === key)) {
          setError(t('dialog.duplicate'));
          return;
        }
        setDraft((current) => {
          const rows = current.rows.filter((row) => row.key !== '*');
          rows.push(draftRow(key, currentStore.models[key]));
          const fallback = current.rows.find((row) => row.key === '*') || draftRow('*', currentStore.models['*']);
          rows.push(fallback);
          return { ...current, rows };
        });
        setNewKey('');
        setError(null);
      };

      const reset = () => {
        setDraft((current) => ({
          ...current,
          rows: current.rows.map((row) => ({ ...row, input: '', cacheRead: '', output: '' })),
        }));
        setError(null);
      };

      const save = () => {
        const models = {};
        for (const row of draft.rows) {
          const key = row.key.trim();
          if (!key) continue;
          const values = [row.input, row.cacheRead, row.output];
          const invalid = values.some((value) => {
            const text = String(value).trim();
            if (text === '') return false;
            const number = Number(text);
            return !Number.isFinite(number) || number < 0;
          });
          if (invalid) {
            setError(t('dialog.invalidPrice'));
            return;
          }
          const price = priceOfRow(row);
          if (!price) continue;
          models[key] = price;
        }
        saveStore({
          version: 2,
          currency: draft.currency.trim().slice(0, 4) || DEFAULT_CURRENCY,
          models,
        });
        onClose();
      };

      const closeOnBackdrop = (event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const outside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;
        if (outside) onClose();
      };

      const cellInput = (index, field, label) =>
        h('input', {
          className: 'dsh-token-cost-input dsh-token-cost-cell',
          type: 'number',
          min: '0',
          step: 'any',
          inputMode: 'decimal',
          'aria-label': label,
          value: draft.rows[index][field],
          onChange: (event) => setField(index, field, event.target.value),
        });

      const rows = draft.rows.map((row, index) => {
        const route = routeFromKey(row.key);
        const price = resolvePrice(table, route).price;
        const buckets = usage.get(row.key);
        const cost = buckets && price ? costOfBuckets(buckets, price) : null;
        const usageText = buckets
          ? `${compactTokens(totalTokens(buckets), TABLE_M_TOKEN_DECIMALS)} · ${cost === null ? '—' : formatCurrencyAmount(cost, currency)}`
          : '—';
        const isDefault = row.key === '*';
        return h(
          'div',
          { className: 'dsh-token-cost-row', key: row.key },
          h(
            'span',
            { className: 'dsh-token-cost-model', title: row.key },
            isDefault ? t('dialog.default') : keyLabel(row.key, t, catalogValue),
          ),
          cellInput(index, 'cacheRead', `${row.key} ${t('dialog.cachedInput')}`),
          cellInput(index, 'input', `${row.key} ${t('dialog.input')}`),
          cellInput(index, 'output', `${row.key} ${t('dialog.output')}`),
          h('span', { className: 'dsh-token-cost-usage' }, usageText),
          isDefault
            ? h('span', null)
            : h(
                'button',
                {
                  type: 'button',
                  className: 'dsh-token-cost-remove',
                  'aria-label': t('dialog.remove'),
                  title: t('dialog.remove'),
                  onClick: () => removeRow(index),
                },
                '×',
              ),
        );
      });

      return h(
        'dialog',
        {
          ref: dialogRef,
          className: 'dsh-token-cost-dialog',
          'aria-labelledby': titleId,
          onCancel: (event) => {
            event.preventDefault();
            onClose();
          },
          onClick: closeOnBackdrop,
        },
        h(
          'div',
          { className: 'dsh-token-cost-inner' },
          h(
            'div',
            { className: 'dsh-token-cost-head' },
            h(
              'h2',
              { className: 'dsh-token-cost-title', id: titleId },
              h(CoinIcon, { size: 18 }),
              t('dialog.title'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dsh-token-cost-close',
                'aria-label': t('dialog.close'),
                onClick: onClose,
              },
              '×',
            ),
          ),
          h('p', { className: 'dsh-token-cost-hint' }, t('dialog.hint')),
          h(
            'div',
            { className: 'dsh-token-cost-currency-row' },
            h(
              'label',
              { className: 'dsh-token-cost-field dsh-token-cost-currency' },
              h('span', null, t('dialog.currency')),
              h('input', {
                className: 'dsh-token-cost-input',
                type: 'text',
                maxLength: 4,
                value: draft.currency,
                onChange: (event) => setCurrency(event.target.value),
              }),
            ),
            h('span', { className: 'dsh-token-cost-price-unit' }, t('dialog.perMillion')),
          ),
          projection ? h('div', { className: 'dsh-token-cost-section' }, t('dialog.models')) : null,
          h(
            'div',
            { className: 'dsh-token-cost-table-wrap' },
            h(
              'div',
              { className: 'dsh-token-cost-table' },
              h(
                'div',
                { className: 'dsh-token-cost-row dsh-token-cost-row-head' },
                h('span', null, t('dialog.model')),
                h('span', null, t('dialog.cachedInput')),
                h('span', null, t('dialog.input')),
                h('span', null, t('dialog.output')),
                h('span', null, t('dialog.usage')),
                h('span', null),
              ),
              rows,
            ),
          ),
          h('div', { className: 'dsh-token-cost-note' }, t('dialog.defaultHint')),
          h(
            'div',
            { className: 'dsh-token-cost-add' },
            h('input', {
              className: 'dsh-token-cost-input',
              type: 'text',
              spellCheck: false,
              autoCapitalize: 'off',
              autoCorrect: 'off',
              placeholder: t('dialog.addPlaceholder'),
              'aria-label': t('dialog.add'),
              value: newKey,
              onChange: (event) => {
                setNewKey(event.target.value);
                setError(null);
              },
              onKeyDown: (event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  addRow();
                }
              },
            }),
            h(
              'button',
              { type: 'button', className: 'dsh-token-cost-button', onClick: addRow },
              t('dialog.addAction'),
            ),
          ),
          projection === undefined
            ? h('div', { className: 'dsh-token-cost-note' }, t('dialog.noProjection'))
            : null,
          h(
            'div',
            { className: 'dsh-token-cost-preview' },
            h(
              'div',
              { className: 'dsh-token-cost-preview-head' },
              h('span', { className: 'dsh-token-cost-preview-title' }, t('dialog.total')),
              h(
                'strong',
                { className: 'dsh-token-cost-preview-total' },
                preview ? formatCurrencyAmount(preview.amount, currency) : formatCurrencyAmount(0, currency),
              ),
            ),
            preview
              ? h(
                  'div',
                  { className: 'dsh-token-cost-preview-meta' },
                  `${compactTokens(preview.tokens)} ${t('dialog.tokens')} · ${
                    preview.totalRow.unit === null
                      ? '—'
                      : `${formatCurrencyAmount(preview.totalRow.unit, currency)}/M`
                  }`,
                  preview.unpriced.length > 0
                    ? ` · ${t('table.unpriced', { models: preview.unpriced.join(', ') })}`
                    : '',
                )
              : null,
          ),
          error ? h('div', { className: 'dsh-token-cost-error' }, error) : null,
          h(
            'div',
            { className: 'dsh-token-cost-actions' },
            h(
              'button',
              { type: 'button', className: 'dsh-token-cost-button', 'data-reset': 'true', onClick: reset },
              t('dialog.reset'),
            ),
            h(
              'button',
              { type: 'button', className: 'dsh-token-cost-button', onClick: onClose },
              t('dialog.cancel'),
            ),
            h(
              'button',
              { type: 'button', className: 'dsh-token-cost-button', 'data-primary': 'true', onClick: save },
              t('dialog.save'),
            ),
          ),
        ),
      );
    }

    // ---------- combined pill ----------

    function CostPill({ projection, scope, usage, route, variant, t, locale, subagent }) {
      const currentStore = useStore();
      const catalogValue = useCatalog();
      useLocaleRevision(locale);
      const [open, setOpen] = React.useState(false);
      const [settingsOpen, setSettingsOpen] = React.useState(false);
      const [pos, setPos] = React.useState(null);
      const anchorRef = React.useRef(null);
      const cardRef = React.useRef(null);
      const table = priceTableOf(currentStore);
      const scopeKind = scope.kind;
      const scopeTurn = scope.turn;
      const data = React.useMemo(
        () => buildData(projection, scope, usage, route, table, t, currentStore.currency, catalogValue),
        [projection, scopeKind, scopeTurn, usage, route, table, t, currentStore.currency, catalogValue],
      );

      const computePos = () => {
        const rect = anchorRef.current && anchorRef.current.getBoundingClientRect();
        if (!rect) return null;
        const width = Math.min(740, window.innerWidth - 24);
        const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12));
        const maxHeight = Math.min(360, Math.max(140, rect.top - 24));
        // Keep the card inside the viewport even if the anchor is scrolled past
        // the top edge; otherwise a fixed `bottom` would push it off-screen.
        const bottom = Math.min(window.innerHeight - 12, window.innerHeight - rect.top + 8);
        return { left, bottom, width, maxHeight };
      };

      const applyPos = () => {
        const next = computePos();
        if (!next) return;
        setPos((prev) =>
          prev && prev.left === next.left && prev.bottom === next.bottom
            && prev.width === next.width && prev.maxHeight === next.maxHeight
            ? prev
            : next,
        );
      };

      const toggle = () => {
        if (open) {
          setOpen(false);
        } else {
          setPos(computePos());
          setOpen(true);
        }
      };

      React.useEffect(() => {
        if (!open) return undefined;
        const onKey = (event) => {
          if (event.key === 'Escape' && !settingsOpen) setOpen(false);
        };
        const onDown = (event) => {
          if (settingsOpen) return;
          if (anchorRef.current && anchorRef.current.contains(event.target)) return;
          if (cardRef.current && cardRef.current.contains(event.target)) return;
          setOpen(false);
        };
        // The card is fixed-positioned and portaled to body. Scrolling the
        // conversation (e.g. new messages arriving) used to dismiss it; instead
        // keep it glued to the pill. Scrolls inside the card's own overflow
        // area must be left alone — it is exactly how a wide table is read on
        // a narrow page. Only Escape and pointerdown outside still close it.
        const onScroll = (event) => {
          if (settingsOpen) return;
          if (cardRef.current && event.target instanceof Node && cardRef.current.contains(event.target)) return;
          applyPos();
        };
        const onResize = () => {
          if (!settingsOpen) applyPos();
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onDown);
        window.addEventListener('scroll', onScroll, true);
        window.addEventListener('resize', onResize);
        return () => {
          document.removeEventListener('keydown', onKey);
          document.removeEventListener('pointerdown', onDown);
          window.removeEventListener('scroll', onScroll, true);
          window.removeEventListener('resize', onResize);
        };
      }, [open, settingsOpen]);

      if (!data) return null;

      const hit = hitPercent(
        data.totalRow.buckets.cacheRead,
        data.totalRow.buckets.cacheRead + data.totalRow.buckets.input,
      );
      const moneyText = data.anyPriced
        ? `${data.unpriced.length > 0 ? '≈' : ''}${formatCurrencyAmount(data.amount, data.currency)}`
        : t('pill.unpriced');
      const unitText =
        data.anyPriced && data.totalRow.unit !== null
          ? `${formatCurrencyAmount(data.totalRow.unit, data.currency)}/M`
          : null;
      const tokensText = `${compactTokens(data.tokens)} tok`;
      const hitText = hit === null ? null : t('pill.hit', { percent: hit });
      const subagentText = subagent && subagent.tokens > 0
        ? t('pill.subagents', {
            count: subagent.count,
            tokens: `${compactTokens(subagent.tokens)} tok`,
            amount: subagent.anyPriced
              ? `${subagent.anyUnpriced ? '≈' : ''}${formatCurrencyAmount(subagent.amount, data.currency)}`
              : t('pill.unpriced'),
          })
        : null;
      const baseSummary = t(variant === 'turn' ? 'pill.summaryTurn' : 'pill.summary', {
        tokens: tokensText,
        hit: hitText || '—',
        amount: moneyText,
        unit: unitText || '—',
      });
      const summary = subagentText
        ? `${baseSummary} ${t('pill.subagentsA11y', { value: subagentText })}`
        : baseSummary;
      const title = variant === 'turn' ? t('popover.turn', { turn: scopeTurn }) : t('popover.session');
      const card =
        createPortal && pos
          ? createPortal(
              h(DetailCard, {
                title,
                data,
                subagent,
                t,
                cardRef,
                style: {
                  position: 'fixed',
                  left: pos.left,
                  bottom: pos.bottom,
                  width: pos.width,
                  maxHeight: pos.maxHeight,
                },
                onSettings: () => setSettingsOpen(true),
              }),
              document.body,
            )
          : open
            ? h(DetailCard, {
                title,
                data,
                subagent,
                t,
                cardRef,
                style: {},
                onSettings: () => setSettingsOpen(true),
              })
            : null;

      return h(
        React.Fragment,
        null,
        h(
          'span',
          { className: 'dsh-token-cost', 'data-variant': variant, 'data-dsh-cost-pill': 'true' },
          h(
            'button',
            {
              ref: anchorRef,
              type: 'button',
              className: 'dsh-token-cost-pill',
              'aria-label': summary,
              'aria-expanded': open,
              onClick: toggle,
            },
            h(DiskIcon, { size: 14 }),
            h('span', { className: 'dsh-token-cost-label dsh-token-cost-tokens' }, tokensText),
            hitText
              ? h(
                  React.Fragment,
                  null,
                  h('span', { className: 'dsh-token-cost-dot dsh-token-cost-dot-hit', 'aria-hidden': true }, '·'),
                  h('span', { className: 'dsh-token-cost-label dsh-token-cost-hit' }, hitText),
                )
              : null,
            h(CoinIcon, { size: 14 }),
            h('span', { className: 'dsh-token-cost-label dsh-token-cost-amount' }, moneyText),
            unitText
              ? h(
                  React.Fragment,
                  null,
                  h('span', { className: 'dsh-token-cost-dot dsh-token-cost-dot-unit', 'aria-hidden': true }, '·'),
                  h('span', { className: 'dsh-token-cost-label dsh-token-cost-unit' }, unitText),
                )
              : null,
            subagentText
              ? h(
                  'span',
                  { className: 'dsh-token-cost-subagents' },
                  h('span', { className: 'dsh-token-cost-subagents-divider', 'aria-hidden': true }),
                  h('span', { className: 'dsh-token-cost-subagents-label' }, subagentText),
                )
              : null,
          ),
        ),
        open && card,
        settingsOpen
          ? h(PricePage, {
              projection,
              currentStore,
              t,
              locale,
              onClose: () => setSettingsOpen(false),
            })
          : null,
      );
    }

    // ---------- slots ----------

    function DockCost({ useProjection, useSessions, sessionId, refreshSubagent, remoteSession, t, locale }) {
      const projection = useProjection(PROJECTION_KEY);
      const usage = useProjection('tokenUsage');
      const catalog = useProjection('subagentCatalog');
      const sessionsById = useSessions((state) => state.byId);
      const projectionsBySession = useSessions((state) => state.projectionsBySession);
      const currentStore = useStore();
      const catalogValue = useCatalog();
      const childProjections = useChildProjections();
      const [refreshTick, setRefreshTick] = React.useState(0);
      const readState = React.useRef(new Map());
      const inflight = React.useRef(new Set());
      const generation = React.useRef(0);

      React.useEffect(() => {
        generation.current += 1;
        readState.current.clear();
        inflight.current.clear();
        clearChildProjections();
      }, [sessionId]);

      const entries = React.useMemo(
        () => collectSubagentEntries(catalog, projectionsBySession),
        [catalog, projectionsBySession],
      );

      // The shared read seeds each child's catalog (and can reveal the next
      // level). When it comes back `ready` without tokenCost rows, force a
      // direct Host read — SessionManager would otherwise short-circuit every
      // later refresh and leave the rollup stuck on token-only fallback.
      // An empty read must NOT consume the retry budget: a child that starts
      // billing later still needs a read after it finishes.
      React.useEffect(() => {
        for (const entry of entries) {
          if (inflight.current.has(entry.id)) continue;
          const state = projectionsBySession[entry.id];
          const shared = state && state.state === 'ready' && state.values
            ? state.values[PROJECTION_KEY]
            : undefined;
          if (projectionHasRows(shared) || projectionHasRows(childProjections[entry.id])) {
            readState.current.set(entry.id, { done: true });
            continue;
          }
          const existing = readState.current.get(entry.id);
          // A previously complete child can lose its rows on reconnect; allow
          // one fresh read instead of staying stamped `done` forever.
          const rec = existing && !existing.done ? existing : {
            errors: 0, emptyRetries: 0, lastAt: 0, force: Boolean(existing),
          };
          if (!rec.force && Date.now() - rec.lastAt < CHILD_READ_THROTTLE_MS) continue;
          rec.force = false;
          rec.lastAt = Date.now();
          readState.current.set(entry.id, rec);
          const gen = generation.current;
          inflight.current.add(entry.id);
          void Promise.resolve()
            .then(() => {
              // Catalog discovery does not depend on the forced read succeeding.
              void Promise.resolve().then(() => refreshSubagent(entry.id)).catch(() => {});
              return readChildProjection(remoteSession, entry.id);
            })
            .then((result) => {
              if (gen !== generation.current) return;
              if (result.status === 'ok') {
                setChildProjection(entry.id, result.projection);
                return;
              }
              if (result.status === 'error') {
                if (rec.errors < CHILD_MAX_ERROR_RETRIES) {
                  rec.errors += 1;
                  rec.force = true;
                  setRefreshTick((value) => value + 1);
                }
                return;
              }
              if (rec.emptyRetries < CHILD_MAX_EMPTY_RETRIES) {
                rec.emptyRetries += 1;
                setTimeout(() => {
                  if (gen === generation.current) setRefreshTick((value) => value + 1);
                }, CHILD_EMPTY_RETRY_MS);
              }
            })
            .catch(() => {
              if (gen !== generation.current) return;
              if (rec.errors < CHILD_MAX_ERROR_RETRIES) {
                rec.errors += 1;
                rec.force = true;
                setRefreshTick((value) => value + 1);
              }
            })
            .finally(() => {
              if (gen === generation.current) inflight.current.delete(entry.id);
            });
        }
      }, [entries, refreshSubagent, refreshTick, projectionsBySession, childProjections, remoteSession]);

      const subagent = React.useMemo(
        () =>
          subagentRollup(
            entries,
            projectionsBySession,
            sessionsById,
            priceTableOf(currentStore),
            currentStore.currency,
            catalogValue,
            t,
            childProjections,
          ),
        [entries, projectionsBySession, sessionsById, currentStore, catalogValue, t, childProjections, refreshTick],
      );

      return h(CostPill, {
        projection,
        scope: { kind: 'session' },
        usage,
        variant: 'dock',
        t,
        locale,
        subagent,
      });
    }

    function TurnCost({ messageId, useProjection, useChat, t, locale }) {
      const projection = useProjection(PROJECTION_KEY);
      const turn = useTurnOfMessage(useChat, messageId);
      const usage = useTurnUsage(useChat, messageId);
      if (usage === undefined && turn === undefined) return null;
      const routes = Array.isArray(usage && usage.routes) ? usage.routes : [];
      const route = routes.length > 0 ? routes[routes.length - 1] : undefined;
      return h(CostPill, {
        projection,
        scope: { kind: 'turn', turn },
        usage,
        route,
        variant: 'turn',
        t,
        locale,
      });
    }

    function createTranslator(ctx) {
      const locale = ctx.get('locale');
      if (!locale || typeof locale.register !== 'function' || typeof locale.bind !== 'function') {
        return {
          locale: undefined,
          t: (key, params) => {
            const dictionary = typeof navigator !== 'undefined' && /^zh/i.test(navigator.language) ? ZH : EN;
            return interpolate(dictionary[key] || key, params);
          },
        };
      }
      ctx.effect(
        () =>
          locale.register(LOCALE_NS, {
            en: EN,
            zh: ZH,
          }),
        'token-cost: locale',
      );
      return { locale, t: locale.bind(LOCALE_NS) };
    }

    function interpolate(template, params) {
      if (!params) return template;
      return template.replace(/\{(\w+)\}/g, (match, name) =>
        Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match,
      );
    }

    function installStyle(ctx) {
      ctx.effect(() => {
        const tag = document.createElement('style');
        tag.dataset.plugin = '@local/dsh-token-cost';
        tag.dataset.pluginCss = '@local/dsh-token-cost/client.css';
        tag.textContent = CSS;
        document.head.appendChild(tag);
        return () => tag.remove();
      }, 'token-cost: styles');
    }

    function installCatalog(ctx) {
      const remote = ctx.get('remote');
      const session = remote && remote.session;
      if (!session || typeof session.modelCatalog !== 'function') return;
      let disposed = false;
      const load = () => {
        Promise.resolve()
          .then(() => session.modelCatalog())
          .then((response) => {
            if (disposed || !response || !response.ok || !response.value) return;
            setCatalog(response.value);
          })
          .catch(() => {
            /* keep the last known catalog when a refresh fails */
          });
      };
      load();
      const offs = [];
      if (remote && typeof remote.$on === 'function') {
        for (const event of ['llm/models-updated', 'llm/adapters-updated', 'settings/document-updated']) {
          offs.push(remote.$on(event, load));
        }
      }
      ctx.effect(() => () => {
        disposed = true;
        for (const off of offs) {
          if (typeof off === 'function') off();
        }
      }, 'token-cost: model catalog');
    }

    function apply(ctx) {
      installStyle(ctx);
      installCatalog(ctx);
      const { locale, t } = createTranslator(ctx);
      const sessions = ctx.get('sessions');
      const remote = ctx.get('remote');
      const remoteSession = remote && remote.session;
      const refreshSubagent = sessions && typeof sessions.refreshProjections === 'function'
        ? (id) => Promise.resolve(sessions.refreshProjections(id))
        : () => Promise.resolve();

      ctx.slots.inject('conversation.composer.dock', () =>
        ctx.slots.register(
          {
            name: 'conversation.composer.dock',
            id: 'token-cost',
            order: 1,
            label: () => t('dialog.title'),
          },
          (props) => h(DockCost, { ...props, t, locale, refreshSubagent, remoteSession }),
        ),
      );

      ctx.slots.inject('conversation.chat.assistant-actions', () =>
        ctx.slots.register(
          {
            name: 'conversation.chat.assistant-actions',
            id: 'token-cost',
            order: 90,
          },
          (props) => h(TurnCost, { ...props, t, locale }),
        ),
      );
    }

    return {
      inject: ['slots', 'remote', 'remote.session', 'sessions'],
      apply,
    };
  },
});
