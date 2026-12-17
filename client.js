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

    const STORAGE_KEY = 'dsh-token-cost.prices.v3';
    const LEGACY_STORAGE_KEYS = ['dsh-token-cost.prices.v2', 'dsh-token-cost.prices.v1'];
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
      'pill.autoReview': 'Includes auto-review calls.',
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
      'table.totalTokens': 'Total tokens',
      'table.amount': 'Amount',
      'table.unit': 'Avg price',
      'table.total': 'Total usage',
      'table.unpriced': 'Not priced: {models}',
      'table.allModels': 'all models',
      'table.autoReview': 'Auto-review',
      'table.autoReviewNote': 'Each call is priced by its actual model and time rule, then summed',
      'detail.subagents': 'Subagents ({count})',
      'detail.turns': '{count} turns',
      'detail.subtotal': 'Subagent subtotal',
      'detail.grandTotal': 'Including subagents {amount}',
      'dialog.title': 'Model pricing',
      'dialog.hint':
        'Prices are per 1M tokens. Cached input means prompt tokens served from the cache; input means uncached prompt tokens (cache writes are charged at the input price); output means generated tokens. A model with no saved row at all is not priced.',
      'dialog.models': 'Models used in this session',
      'dialog.model': 'Model',
      'dialog.cachedInput': 'Cached',
      'dialog.input': 'Input',
      'dialog.output': 'Output',
      'dialog.usage': 'Usage / cost',
      'dialog.default': 'Default (*)',
      'dialog.defaultHint': 'The default (*) prices models without their own row. A model row is the fallback for its own rules.',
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
      'dialog.rules': 'Rules',
      'dialog.addRule': 'Add rule',
      'dialog.ruleName': 'Mode name',
      'dialog.rulePresetPeak': 'Peak',
      'dialog.rulePresetOffPeak': 'Off-peak',
      'dialog.applyDeepseek': 'Apply DeepSeek peak template',
      'dialog.ruleWeekly': 'Repeat weekly',
      'dialog.ruleDays': 'Weekdays',
      'dialog.ruleWindows': 'Hours (HH:MM-HH:MM, comma separated; empty means all day)',
      'dialog.ruleSkipHolidays': 'Skip holidays (try next rule)',
      'dialog.ruleEnabled': 'Enabled',
      'dialog.rulePriority': 'Priority {index}',
      'dialog.rulePrices': 'Rule prices (blank inherits row default)',
      'dialog.ruleShadowed': 'Fully covered by a rule above; never matches',
      'dialog.dragRule': 'Drag to reorder',
      'dialog.editRule': 'Edit rule conditions',
      'dialog.edit': 'Edit',
      'dialog.editRuleTitle': 'Edit rule · {model}',
      'dialog.confirm': 'OK',
      'dialog.dayNames': 'Sun Mon Tue Wed Thu Fri Sat',
      'dialog.ruleDaysAll': 'Every day',
      'dialog.ruleDaysRange': '{from}–{to}',
      'dialog.ruleDaysSeparator': ', ',
      'dialog.ruleAllDay': 'all day',
      'dialog.ruleSkipHolidaysShort': 'skip holidays',
      'dialog.ruleDisabled': 'disabled',
      'dialog.holidaysToggle': 'Holidays ({count})',
      'dialog.holidays': 'Holidays (YYYY-MM-DD or YYYY-MM-DD~YYYY-MM-DD, one per line)',
      'dialog.currentRule': 'Now matches: {rule}',
      'dialog.defaultPrice': 'Row default',
      'dialog.ruleNote':
        'Rules are checked top to bottom and the first match wins. Skipping a holiday only skips that rule and matching continues. A blank rule price inherits the row default; a blank row default counts as 0. Drag rules or use the arrows to change priority.',
      'dialog.copyFrom': 'Copy prices from',
      'dialog.copyNone': 'No other rule has prices',
      'dialog.moveUp': 'Move up',
      'dialog.moveDown': 'Move down',
      'dialog.invalidHoliday': 'Use YYYY-MM-DD or YYYY-MM-DD~YYYY-MM-DD for holidays.',
      'dialog.invalidWindow': 'Use HH:MM-HH:MM for time windows.',
      'pill.bandPricing': 'Priced by the rule matched at each request time.',
      'table.bandSubtotal': '{band} subtotal',
      'dialog.daysShort': 'SMTWTFS',
      'dialog.ruleRemove': 'Remove rule',
      'dialog.bandsCount': '{count} rules',
      'dialog.baseHint': 'The row above is the fallback price: it applies when no rule matches.',
    };

    const ZH = {
      cost: '{amount}',
      configure: '设置单价',
      unitCompact: '{price}/M',
      'pill.hit': '命中 {percent}%',
      'pill.unpriced': '未定价',
      'pill.summary': '本次会话：{tokens}，{hit}，{amount}，{unit}。点击查看详情与设置单价。',
      'pill.summaryTurn': '本轮：{tokens}，{hit}，{amount}，{unit}。点击查看详情与设置单价。',
      'pill.autoReview': '包含自动审查调用。',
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
      'table.totalTokens': '总 token',
      'table.amount': '金额',
      'table.unit': '均价',
      'table.total': '总消耗',
      'table.unpriced': '未定价：{models}',
      'table.allModels': '全部模型',
      'table.autoReview': '自动审查',
      'table.autoReviewNote': '按每次实际模型与时段规则分别计价后汇总',
      'detail.subagents': '子代理（{count}）',
      'detail.turns': '{count} 轮',
      'detail.subtotal': '子代理小计',
      'detail.grandTotal': '含子代理合计 {amount}',
      'dialog.title': '模型单价设置',
      'dialog.hint':
        '单价按每 1M tokens 计。缓存输入指命中缓存的输入 token；输入指未命中缓存的输入 token（缓存写入按输入价计）；输出指生成的 token。没有保存任何价格行的模型视为未定价。',
      'dialog.models': '本会话使用过的模型',
      'dialog.model': '模型',
      'dialog.cachedInput': '缓存输入',
      'dialog.input': '输入',
      'dialog.output': '输出',
      'dialog.usage': '用量 / 金额',
      'dialog.default': '默认（*）',
      'dialog.defaultHint': '底部默认（*）作用于没有单独价格行的模型；模型行内的价格是该模型所有规则的兜底价。',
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
      'dialog.rules': '规则',
      'dialog.addRule': '添加规则',
      'dialog.ruleName': '模式名称',
      'dialog.rulePresetPeak': '峰时',
      'dialog.rulePresetOffPeak': '谷时',
      'dialog.applyDeepseek': '套用 DeepSeek 峰谷预设',
      'dialog.ruleWeekly': '每周循环',
      'dialog.ruleDays': '循环星期',
      'dialog.ruleWindows': '循环时间（HH:MM-HH:MM，逗号分隔；留空表示全天）',
      'dialog.ruleSkipHolidays': '跳过节假日（继续匹配下一条）',
      'dialog.ruleEnabled': '启用',
      'dialog.rulePriority': '优先级 {index}',
      'dialog.rulePrices': '规则单价（留空继承行内默认价）',
      'dialog.ruleShadowed': '被上方规则完全覆盖，永远不会命中',
      'dialog.dragRule': '拖动排序',
      'dialog.editRule': '点击编辑规则条件',
      'dialog.edit': '编辑',
      'dialog.editRuleTitle': '编辑规则 · {model}',
      'dialog.confirm': '确定',
      'dialog.dayNames': '周日 周一 周二 周三 周四 周五 周六',
      'dialog.ruleDaysAll': '每天',
      'dialog.ruleDaysRange': '{from}至{to}',
      'dialog.ruleDaysSeparator': '、',
      'dialog.ruleAllDay': '全天',
      'dialog.ruleSkipHolidaysShort': '跳过节假日',
      'dialog.ruleDisabled': '已停用',
      'dialog.holidaysToggle': '节假日（{count}）',
      'dialog.holidays': '节假日（YYYY-MM-DD 或 YYYY-MM-DD~YYYY-MM-DD，每行一条）',
      'dialog.currentRule': '当前命中：{rule}',
      'dialog.defaultPrice': '行内默认价',
      'dialog.ruleNote':
        '规则从上到下依次匹配，首个命中生效；跳过节假日只跳过这一条，继续匹配下一条。规则价格留空继承行内默认价，行内默认价留空按 0 计。可拖拽规则或用箭头调整优先级。',
      'dialog.copyFrom': '从其他规则复制单价',
      'dialog.copyNone': '其他规则还没有单价',
      'dialog.moveUp': '上移',
      'dialog.moveDown': '下移',
      'dialog.invalidHoliday': '节假日请写 YYYY-MM-DD 或 YYYY-MM-DD~YYYY-MM-DD。',
      'dialog.invalidWindow': '时间窗请写 HH:MM-HH:MM。',
      'pill.bandPricing': '按每次请求命中的规则分别计价。',
      'table.bandSubtotal': '{band} 小计',
      'dialog.daysShort': '日一二三四五六',
      'dialog.ruleRemove': '删除规则',
      'dialog.bandsCount': '{count} 条规则',
      'dialog.baseHint': '上方行内单价是兜底价：没有任何规则命中时使用。',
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
.dsh-token-cost-card-head svg { flex: none; width: 15px; height: 15px; }
.dsh-token-cost-card-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-token-cost-card-scroll { overflow: auto; max-height: 320px; }
.dsh-token-cost-card-table { min-width: 740px; }
.dsh-token-cost-card-row {
  display: grid;
  grid-template-columns: minmax(96px, 1fr) repeat(3, minmax(118px, 1fr)) minmax(48px, max-content) minmax(46px, max-content) minmax(56px, max-content) 12px;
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
.dsh-token-cost-card-row-head > span { text-align: center; }
.dsh-token-cost-card-model { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; }
.dsh-token-cost-card-row-total {
  margin-top: 4px;
  padding-top: 7px;
  border-top: .5px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.dsh-token-cost-card-row-review {
  width: 100%;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dsh-token-cost-card-row-review:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-token-cost-card-row-review:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}
.dsh-token-cost-card-row-review .dsh-token-cost-card-model { font-weight: 600; }
.dsh-token-cost-card-row-review-child { color: var(--dsw-alias-label-tertiary); }
.dsh-token-cost-review-chevron { color: var(--dsw-alias-label-tertiary); font-size: 10px; text-align: center; }
.dsh-token-cost-card-row-review-child .dsh-token-cost-card-model { padding-left: 14px; }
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
  margin-top: 8px;
  padding-top: 8px;
  border-top: .5px solid var(--dsw-alias-border-l1);
}
.dsh-token-cost-card-note { min-width: 0; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-tertiary); font-size: 11px; }
.dsh-token-cost-card-settings {
  flex: none;
  margin-left: auto;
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
.dsh-token-cost-subagent-models .dsh-token-cost-card-row { color: var(--dsw-alias-label-tertiary); }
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
  grid-template-columns: minmax(150px, 1.4fr) repeat(3, minmax(84px, 1fr)) minmax(120px, auto) minmax(72px, auto) 24px;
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
/* Legacy band controls (kept while the inline-rule stylesheet below overrides them) */
.dsh-token-cost-mode { display: flex; flex-wrap: wrap; gap: 16px; margin: 12px 0 2px; }
.dsh-token-cost-mode label { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
.dsh-token-cost-schedule {
  margin-top: 12px; padding: 12px;
  border: .5px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-md, 8px);
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
}
.dsh-token-cost-fields { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px; }
.dsh-token-cost-field { display: flex; flex-direction: column; gap: 4px; font-size: 11px; color: var(--dsw-alias-label-tertiary); }
.dsh-token-cost-field input, .dsh-token-cost-field textarea {
  box-sizing: border-box; min-width: 0;
  border: .5px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-sm, 6px);
  outline: none; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit;
}
.dsh-token-cost-field input { height: 32px; padding: 0 9px; }
.dsh-token-cost-field textarea { width: 100%; min-height: 60px; padding: 7px 9px; resize: vertical; font-size: 12px; }
.dsh-token-cost-field input:focus, .dsh-token-cost-field textarea:focus { border-color: var(--dsw-alias-state-business-primary); }
.dsh-token-cost-preset { width: 240px; }
.dsh-token-cost-zone { width: 180px; }
.dsh-token-cost-band {
  margin-top: 8px; padding: 9px 10px;
  border: .5px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-sm, 6px);
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-token-cost-band-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.dsh-token-cost-band-name { width: 132px; }
.dsh-token-cost-band-head input[type="checkbox"] { accent-color: var(--dsw-alias-state-business-primary); }
.dsh-token-cost-band-head label { display: inline-flex; align-items: center; gap: 4px; color: var(--dsw-alias-label-tertiary); font-size: 11px; }
.dsh-token-cost-days { display: flex; gap: 3px; }
.dsh-token-cost-day {
  width: 24px; height: 26px; padding: 0;
  border: .5px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-sm, 6px);
  background: transparent; color: var(--dsw-alias-label-tertiary); font: inherit; font-size: 11px; cursor: pointer;
}
.dsh-token-cost-day[data-on="true"] { background: var(--dsw-alias-button-info-fill); border-color: transparent; color: #fff; }
.dsh-token-cost-windows { width: 280px; }
.dsh-token-cost-mini {
  width: 24px; height: 24px; padding: 0;
  border: 0; border-radius: var(--dsw-radius-sm, 6px); background: transparent;
  color: var(--dsw-alias-label-tertiary); font: inherit; font-size: 13px; cursor: pointer;
}
.dsh-token-cost-mini:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dsh-token-cost-mini:disabled { opacity: .35; cursor: default; }
.dsh-token-cost-holidays { margin-top: 10px; }
.dsh-token-cost-current { margin-top: 8px; color: var(--dsw-alias-label-secondary); font-size: 11px; }
.dsh-token-cost-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin: 12px 0 4px; }
.dsh-token-cost-tab {
  height: 28px; padding: 0 12px;
  border: .5px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-sm, 6px);
  background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer;
}
.dsh-token-cost-tab[aria-selected="true"] { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dsh-token-cost-band-toggle { height: 26px; padding: 0 8px; font-size: 11px; }
.dsh-token-cost-row-detail {
  padding: 8px 10px 12px;
  border-bottom: .5px solid var(--dsw-alias-border-l1);
}
.dsh-token-cost-schedule-toggle { display: inline-flex; align-items: center; gap: 6px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.dsh-token-cost-band-prices { margin-top: 10px; }

/* Inline rules (row default + ordered exceptions) */
.dsh-token-cost-row-detail { padding: 2px 0 8px; border-bottom: .5px solid var(--dsw-alias-border-l1); }
.dsh-token-cost-rules { display: flex; flex-direction: column; gap: 2px; }
.dsh-token-cost-rule { padding: 3px 0; border: 0; border-radius: 0; background: transparent; }
.dsh-token-cost-rule + .dsh-token-cost-rule { border-top: .5px dashed var(--dsw-alias-border-l1); }
.dsh-token-cost-rule[data-dragging="true"] { opacity: .45; }
.dsh-token-cost-rule[data-drag-over="true"] { box-shadow: inset 0 2px 0 var(--dsw-alias-state-business-primary); }
.dsh-token-cost-rule[data-enabled="false"] { opacity: .6; }
.dsh-token-cost-rule-summary { display: flex; align-items: center; gap: 4px; min-height: 26px; }
.dsh-token-cost-rule-summary-btn {
  display: flex; flex: 1; align-items: center; gap: 6px; min-width: 0;
  padding: 2px 6px 2px 18px; border: 0; border-radius: var(--dsw-radius-sm, 6px);
  background: transparent; color: inherit; font: inherit; font-size: 12px;
  text-align: left; cursor: pointer; overflow: hidden;
}
.dsh-token-cost-rule-summary-btn:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-token-cost-rule-summary-btn[aria-expanded="true"] { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-token-cost-rule-title { flex: none; font-weight: 600; white-space: nowrap; }
.dsh-token-cost-rule-desc {
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  color: var(--dsw-alias-label-tertiary); font-size: 11px;
}
.dsh-token-cost-rule-form label {
  display: inline-flex; align-items: center; gap: 4px; color: var(--dsw-alias-label-tertiary); font-size: 11px; white-space: nowrap;
}
.dsh-token-cost-rule-form label.dsh-token-cost-field {
  display: flex; flex-direction: column; align-items: stretch; gap: 4px;
}
.dsh-token-cost-rule-form input[type="checkbox"] { accent-color: var(--dsw-alias-state-business-primary); }
.dsh-token-cost-drag {
  display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; border-radius: var(--dsw-radius-sm, 6px);
  cursor: grab; color: var(--dsw-alias-label-tertiary); font-size: 14px; user-select: none;
}
.dsh-token-cost-drag:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dsh-token-cost-priority { flex: none; color: var(--dsw-alias-label-tertiary); font-size: 11px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dsh-token-cost-rule-name { width: 96px; }
.dsh-token-cost-rule-windows { width: 250px; }
.dsh-token-cost-rule-prices { margin-top: 0; }
.dsh-token-cost-rule-prices .dsh-token-cost-copy { width: 140px; }
.dsh-token-cost-rule-edit {
  height: 22px; padding: 0 8px;
  border: .5px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-sm, 6px);
  background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary);
  font: inherit; font-size: 11px; line-height: 20px; cursor: pointer;
}
.dsh-token-cost-rule-edit:hover { filter: brightness(1.08); color: var(--dsw-alias-label-primary); }
.dsh-token-cost-rule-edit:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }
.dsh-token-cost-rule-warning { margin: 0 0 2px 18px; color: var(--dsw-alias-state-warning-primary, #e5a50a); font-size: 11px; }
.dsh-token-cost-rule-controls { display: inline-flex; align-items: center; gap: 2px; }
.dsh-token-cost-band-toggle { width: 24px; height: 24px; padding: 0; font-size: 16px; line-height: 1; }
.dsh-token-cost-rule .dsh-token-cost-usage { padding-right: 4px; }
.dsh-token-cost-rule-dialog { width: min(620px, calc(100vw - 32px)); }
.dsh-token-cost-rule-dialog-inner { padding: 18px; }
.dsh-token-cost-rule-dialog-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.dsh-token-cost-rule-dialog-title { margin: 0; font-size: 15px; font-weight: 600; line-height: 22px; }
.dsh-token-cost-rule-form { display: flex; flex-direction: column; gap: 10px; }
.dsh-token-cost-rule-form-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.dsh-token-cost-rule-form .dsh-token-cost-rule-name { width: 100%; }
.dsh-token-cost-rule-form .dsh-token-cost-rule-windows { flex: 1; width: auto; min-width: 180px; }
.dsh-token-cost-rule-form .dsh-token-cost-copy { width: 100%; }
.dsh-token-cost-rule-form .dsh-token-cost-field { flex: 1; min-width: 90px; }
.dsh-token-cost-rule-dialog-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 16px; }
.dsh-token-cost-rule-dialog-note { margin-top: 10px; color: var(--dsw-alias-label-tertiary); font-size: 11px; }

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

    // ---------- store (v3: row default + ordered rules per model) ----------

    const PRICE_FIELDS = ['input', 'cacheRead', 'output'];
    const FIXED_TIMEZONE = 'Asia/Shanghai';

    function emptyStore() {
      return { version: 3, currency: DEFAULT_CURRENCY, models: {} };
    }

    function nonNegative(value) {
      const number = typeof value === 'number' ? value : Number(value);
      return Number.isFinite(number) && number >= 0 ? number : 0;
    }

    /** Blank fields stay absent so a rule can inherit them from the row default. */
    function parsePrice(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
      const price = {};
      let any = false;
      for (const field of PRICE_FIELDS) {
        const raw = value[field];
        if (raw === undefined || raw === null || (typeof raw === 'string' && raw.trim() === '')) continue;
        const number = nonNegative(raw);
        if (!Number.isFinite(number)) continue;
        price[field] = number;
        any = true;
      }
      return any ? price : null;
    }

    /** Fill missing price fields from the fallback, then with 0. */
    function completePrice(price, fallback) {
      const result = {};
      for (const field of PRICE_FIELDS) {
        const value = price && price[field] !== undefined
          ? price[field]
          : fallback && fallback[field] !== undefined ? fallback[field] : 0;
        result[field] = value;
      }
      return result;
    }

    function normalizeRule(raw, index) {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
      const days = Array.isArray(raw.days)
        ? raw.days.filter((day) => Number.isInteger(day) && day >= 0 && day <= 6) : [];
      const windows = Array.isArray(raw.windows)
        ? raw.windows.filter((w) => typeof w === 'string' && /^\d{2}:\d{2}-\d{2}:\d{2}$/.test(w)).slice(0, 12)
        : [];
      const weekly = raw.weekly === true || (raw.weekly === undefined && days.length > 0);
      return {
        id: typeof raw.id === 'string' && raw.id !== '' ? raw.id : `b${index + 1}`,
        label: typeof raw.label === 'string' ? raw.label.trim().slice(0, 24) : '',
        weekly,
        days: weekly ? days : [],
        windows,
        excludeHolidays: raw.excludeHolidays === true,
        enabled: raw.enabled !== false,
      };
    }

    function normalizeSchedule(raw) {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
      const bands = [];
      const seen = new Set();
      const source = Array.isArray(raw.bands) ? raw.bands : [];
      for (const band of source) {
        if (!band || typeof band !== 'object' || Array.isArray(band)) continue;
        // The old "default band" is now the model row's inline default price.
        if (band.isDefault === true) continue;
        const rule = normalizeRule(band, bands.length);
        if (!rule) continue;
        let id = rule.id;
        if (seen.has(id)) id = `b${bands.length + 1}`;
        while (seen.has(id)) id += 'x';
        seen.add(id);
        bands.push({ ...rule, id });
      }
      if (bands.length === 0) return null;
      const holidays = Array.isArray(raw.holidays)
        ? raw.holidays.filter((h) => typeof h === 'string'
          && /^\d{4}-\d{2}-\d{2}(~\d{4}-\d{2}-\d{2})?$/.test(h)).slice(0, 200)
        : [];
      return { timezone: FIXED_TIMEZONE, bands, holidays };
    }

    function normalizeStore(raw) {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return emptyStore();
      const models = {};
      const source = raw.models && typeof raw.models === 'object' ? raw.models : {};
      // An older draft used one global schedule for every model; migrate it.
      const inheritedSchedule = raw.schedule && typeof raw.schedule === 'object' ? raw.schedule : null;
      for (const [key, value] of Object.entries(source)) {
        if (typeof key !== 'string' || key.length === 0 || !value || typeof value !== 'object') continue;
        const nested = value.base && typeof value.base === 'object' && !Array.isArray(value.base);
        const rawBase = nested ? value.base : value;
        const rawSchedule = value.schedule && typeof value.schedule === 'object'
          ? value.schedule : inheritedSchedule;
        const rawBandPrices = value.bandPrices && typeof value.bandPrices === 'object' && !Array.isArray(value.bandPrices)
          ? value.bandPrices
          : (value.bands && typeof value.bands === 'object' && !Array.isArray(value.bands) ? value.bands : {});
        let base = parsePrice(rawBase);
        // The old "default band" was the active fallback while a schedule was
        // enabled, so its price becomes the new row default.
        if (rawSchedule && Array.isArray(rawSchedule.bands)) {
          const defaultBand = rawSchedule.bands.find((band) =>
            band && typeof band === 'object' && band.isDefault === true);
          const defaultPrice = defaultBand ? parsePrice(rawBandPrices[defaultBand.id]) : null;
          if (defaultPrice) base = { ...(base || {}), ...defaultPrice };
        }
        const schedule = normalizeSchedule(rawSchedule);
        const bandPrices = {};
        if (schedule) {
          for (const band of schedule.bands) {
            const parsed = parsePrice(rawBandPrices[band.id]);
            if (parsed) bandPrices[band.id] = parsed;
          }
        }
        if (!base && Object.keys(bandPrices).length === 0 && !schedule) continue;
        models[key] = { base, schedule, bandPrices };
      }
      const currency =
        typeof raw.currency === 'string' && raw.currency.trim() !== ''
          ? raw.currency.trim().slice(0, 4).replace(/^¥$/, '￥')
          : DEFAULT_CURRENCY;
      return { version: 3, currency, models };
    }

    function hasSchedule(store) {
      return Boolean(store && Object.values(store.models || {}).some((entry) => entry && entry.schedule));
    }

    function hasPriceValues(price) {
      return Boolean(price) && PRICE_FIELDS.some((field) =>
        typeof price[field] === 'number' && price[field] > 0);
    }

    function storeHasPriceValues(currentStore) {
      return Object.values(currentStore.models || {}).some((entry) => {
        if (!entry) return false;
        if (hasPriceValues(entry.base)) return true;
        return Object.values(entry.bandPrices || {}).some(hasPriceValues);
      });
    }

    /**
     * Fill prices lost from a v3 store that was saved while the settings page
     * failed to populate its draft (the 2026-12 v3 draft bug). Once any real
     * v3 price exists, v3 is authoritative and legacy keys are not consulted.
     */
    function mergeLegacyPrices(currentStore, legacyStore, includeMissing) {
      const models = { ...currentStore.models };
      for (const [key, legacy] of Object.entries(legacyStore.models)) {
        if (!legacy || !legacy.base) continue;
        const existing = models[key];
        if (!existing) {
          if (includeMissing) models[key] = legacy;
          continue;
        }
        const currentBase = existing.base || {};
        if (!hasPriceValues(currentBase)) {
          models[key] = { ...existing, base: { ...legacy.base } };
          continue;
        }
        const mergedBase = { ...currentBase };
        for (const field of PRICE_FIELDS) {
          if (mergedBase[field] === undefined && legacy.base[field] !== undefined) {
            mergedBase[field] = legacy.base[field];
          }
        }
        models[key] = { ...existing, base: mergedBase };
      }
      return { ...currentStore, models };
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
      if (current) {
        const currentStore = normalizeStore(current);
        const hasCurrentPrices = storeHasPriceValues(currentStore);
        let merged = null;
        for (const key of LEGACY_STORAGE_KEYS) {
          const legacy = readStored(key);
          if (!legacy) continue;
          merged = mergeLegacyPrices(
            merged || currentStore, normalizeStore(legacy), !hasCurrentPrices,
          );
        }
        return merged || currentStore;
      }
      for (const key of LEGACY_STORAGE_KEYS) {
        const legacy = readStored(key);
        if (legacy) return normalizeStore(legacy);
      }
      return emptyStore();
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
      if (event.key !== null && event.key !== STORAGE_KEY && !LEGACY_STORAGE_KEYS.includes(event.key)) return;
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
        for (const key of LEGACY_STORAGE_KEYS) window.localStorage.removeItem(key);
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
      return Boolean(projection && (
        (Array.isArray(projection.totals) && projection.totals.length > 0)
        || (Array.isArray(projection.reviews) && projection.reviews.length > 0)
      ));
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

    // ---------- route keys, pricing rules and price resolution ----------

    const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const RULE_PRESETS = {
      peak: {
        days: [1, 2, 3, 4, 5], windows: ['09:00-12:00', '14:00-18:00'],
        excludeHolidays: true, weekly: true,
      },
      offpeak: {
        days: [1, 2, 3, 4, 5], windows: ['00:00-09:00', '12:00-14:00', '18:00-00:00'],
        excludeHolidays: true, weekly: true,
      },
    };
    const DEEPSEEK_PRESET = {
      timezone: FIXED_TIMEZONE,
      bands: [
        { id: 'peak', label: '峰时', ...RULE_PRESETS.peak },
      ],
      // Starting template only: verify against the provider's holiday calendar.
      holidays: ['2026-09-25~2026-09-27', '2026-10-01~2026-10-07'],
    };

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

    /**
     * Pick the first matching pricing entry (route keys, then `*`), then let
     * that entry's own rules decide the price. A matched rule with blank price
     * fields inherits the row default; a blank row default counts as 0.
     */
    function priceForBand(entry, bandId) {
      if (!entry) return null;
      const rulePrice = bandId && bandId !== 'default' && entry.bandPrices
        ? entry.bandPrices[bandId] : null;
      return completePrice(rulePrice, entry.base);
    }

    function resolveEntry(table, route, time) {
      const candidates = routeCandidates(route);
      for (const key of candidates) {
        const entry = table.get(key);
        if (!entry) continue;
        if (entry.schedule) {
          const bandId = bandForTime(entry.schedule, time);
          return {
            key, entry, schedule: entry.schedule, bandId,
            price: priceForBand(entry, bandId),
          };
        }
        return { key, entry, schedule: null, bandId: 'default', price: priceForBand(entry, 'default') };
      }
      return { key: candidates[candidates.length - 1], entry: null, schedule: null, bandId: 'default', price: null };
    }

    function resolvePrice(table, route, time) {
      const resolved = resolveEntry(table, route, time);
      return { key: resolved.key, price: resolved.price };
    }

    function parseWindow(text) {
      const parts = /^(\d{2}):(\d{2})-(\d{2}):(\d{2})$/.exec(String(text || ''));
      if (!parts) return null;
      const hours = [Number(parts[1]), Number(parts[3])];
      const minutes = [Number(parts[2]), Number(parts[4])];
      if (hours[0] > 23 || hours[1] > 23 || minutes[0] > 59 || minutes[1] > 59) return null;
      return [hours[0] * 60 + minutes[0], hours[1] * 60 + minutes[1]];
    }

    function windowMatches(range, minutes) {
      const [start, end] = range;
      if (start === end) return true;
      if (start < end) return minutes >= start && minutes < end;
      return minutes >= start || minutes < end; // crosses midnight
    }

    /**
     * Resolve one billed timestamp to a rule id. All windows are interpreted
     * in Asia/Shanghai and are left-closed / right-open. A missing timestamp
     * goes to the row default, never to "now", so historical amounts cannot
     * drift as the clock moves.
     */
    function bandForTime(schedule, time) {
      if (!schedule || !Array.isArray(schedule.bands) || schedule.bands.length === 0) return 'default';
      if (!Number.isSafeInteger(time) || time <= 0) return 'default';
      let parts;
      try {
        parts = new Intl.DateTimeFormat('en-US', {
          timeZone: schedule.timezone || FIXED_TIMEZONE,
          weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit',
          hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
        }).formatToParts(new Date(time));
      } catch {
        return 'default';
      }
      const part = (type) => {
        const found = parts.find((entry) => entry.type === type);
        return found ? found.value : '';
      };
      const weekday = Math.max(0, WEEKDAYS.indexOf(part('weekday')));
      const date = `${part('year')}-${part('month')}-${part('day')}`;
      const minutes = Number(part('hour')) * 60 + Number(part('minute'));
      const holiday = (schedule.holidays || []).some((entry) => {
        if (entry === date) return true;
        const split = entry.split('~');
        return split.length === 2 && date >= split[0] && date <= split[1];
      });
      for (const band of schedule.bands) {
        if (band.enabled === false) continue;
        if (band.excludeHolidays && holiday) continue;
        if (band.weekly && Array.isArray(band.days) && band.days.length > 0 && !band.days.includes(weekday)) continue;
        if (Array.isArray(band.windows) && band.windows.length > 0) {
          const ranges = band.windows.map(parseWindow).filter(Boolean);
          if (ranges.length > 0 && !ranges.some((range) => windowMatches(range, minutes))) continue;
        }
        return band.id;
      }
      return 'default';
    }

    function bandLabelOf(schedule, bandId) {
      if (!bandId || bandId === 'default') return null;
      const band = schedule && Array.isArray(schedule.bands)
        ? schedule.bands.find((entry) => entry.id === bandId) : null;
      return band ? band.label : null;
    }

    /** Human-readable weekday set, e.g. `周一至周五` / `Mon–Fri`. */
    function ruleDaysText(days, t) {
      const names = t('dialog.dayNames').split(' ');
      const selected = [...new Set(Array.isArray(days) ? days : [])]
        .filter((day) => Number.isInteger(day) && day >= 0 && day <= 6)
        .sort((left, right) => left - right);
      if (selected.length === 0 || selected.length === 7) return t('dialog.ruleDaysAll');
      const ranges = [];
      let start = selected[0];
      let previous = selected[0];
      for (let index = 1; index < selected.length; index += 1) {
        const day = selected[index];
        if (day === previous + 1) {
          previous = day;
          continue;
        }
        ranges.push([start, previous]);
        start = day;
        previous = day;
      }
      ranges.push([start, previous]);
      return ranges.map(([from, to]) =>
        (from === to ? names[from] : t('dialog.ruleDaysRange', { from: names[from], to: names[to] })),
      ).join(t('dialog.ruleDaysSeparator'));
    }

    function displayWindow(text) {
      const match = /^(\d{2}):(\d{2})-(\d{2}):(\d{2})$/.exec(String(text || ''));
      if (!match) return String(text || '');
      return `${Number(match[1])}:${match[2]}-${Number(match[3])}:${match[4]}`;
    }

    /** Compact condition line shown above each rule's price inputs. */
    function ruleConditionsText(band, t) {
      const parts = [];
      if (band.weekly) parts.push(ruleDaysText(band.days, t));
      const windows = (Array.isArray(band.windows) ? band.windows : []).map(displayWindow);
      parts.push(windows.length > 0 ? windows.join(', ') : t('dialog.ruleAllDay'));
      if (band.excludeHolidays === true) parts.push(t('dialog.ruleSkipHolidaysShort'));
      if (band.enabled === false) parts.push(t('dialog.ruleDisabled'));
      return parts.join(' · ');
    }

    function segmentsOf(range) {
      const [start, end] = range;
      if (start === end) return [[0, 1440]]; // 00:00-00:00 means all day
      return start < end ? [[start, end]] : [[start, 1440], [0, end]];
    }

    /** Warn when an earlier rule matches every instant a later rule could. */
    function shadowedRuleIds(schedule) {
      const result = new Set();
      const bands = schedule && Array.isArray(schedule.bands) ? schedule.bands : [];
      for (let i = 0; i < bands.length; i += 1) {
        const later = bands[i];
        if (later.enabled === false) continue;
        for (let j = 0; j < i; j += 1) {
          const earlier = bands[j];
          if (earlier.enabled === false) continue;
          // A holiday-skipping earlier rule cannot cover the later rule on holidays.
          if (earlier.excludeHolidays && !later.excludeHolidays) continue;
          if (earlier.weekly
            && (!later.weekly || !later.days.every((day) => earlier.days.includes(day)))) continue;
          const wide = earlier.windows.length > 0
            ? earlier.windows.map(parseWindow).filter(Boolean) : [[0, 0]];
          const narrow = later.windows.length > 0
            ? later.windows.map(parseWindow).filter(Boolean) : [[0, 0]];
          if (wide.length === 0 || narrow.length === 0) continue;
          const covered = narrow.every((target) => wide.some((source) =>
            segmentsOf(target).every(([start, end]) =>
              segmentsOf(source).some(([from, to]) => from <= start && end <= to))));
          if (!covered) continue;
          result.add(later.id);
          break;
        }
      }
      return result;
    }

    function pricingOf(currentStore) {
      return { currency: currentStore.currency, table: priceTableOf(currentStore) };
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
        entries.push({ routeId: row[1], billedAt: row[2], buckets: bucketsFromRow(row, 3) });
      }
      return entries;
    }

    function totalEntries(projection) {
      const entries = [];
      if (!projection || !Array.isArray(projection.totals)) return entries;
      for (const row of projection.totals) {
        entries.push({ routeId: row[0], billedAt: row[1], buckets: bucketsFromRow(row, 2) });
      }
      return entries;
    }

    function reviewEntries(projection) {
      const entries = [];
      if (!projection || !Array.isArray(projection.reviews)) return entries;
      for (const row of projection.reviews) {
        if (!Array.isArray(row) || row.length < 7) continue;
        entries.push({ turn: row[0], routeId: row[1], billedAt: row[2], buckets: bucketsFromRow(row, 3) });
      }
      return entries;
    }

    function reviewEntriesInScope(projection, scope) {
      const entries = reviewEntries(projection);
      if (scope.kind === 'session') return entries;
      return entries.filter((entry) => entry.turn === scope.turn);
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

    /**
     * Whole-percent cache hit below 99%; above 99% keep one decimal so a
     * near-full hit stays distinguishable. A partial hit never rounds to 100.
     */
    function hitPercent(cacheReadTokens, promptTokens) {
      if (!(promptTokens > 0)) return null;
      const percent = (cacheReadTokens / promptTokens) * 100;
      if (cacheReadTokens >= promptTokens) return '100';
      if (percent > 99) {
        const text = percent.toFixed(1);
        return text === '100.0' ? '99.9' : text;
      }
      return String(Math.round(percent));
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

    function addAggregate(map, key, routeId, meta, buckets) {
      const current = map.get(key) || {
        routeId, ...meta, input: 0, cacheRead: 0, cacheWrite: 0, output: 0,
      };
      current.input += buckets.uncachedInputTokens;
      current.cacheRead += buckets.cacheReadTokens;
      current.cacheWrite += buckets.cacheWriteTokens;
      current.output += buckets.outputTokens;
      map.set(key, current);
    }

    /**
     * Per-band rows for the given entries. The settings preview uses these for
     * per-rule subtotals; the detail table collapses them with
     * `mergeRowsByRoute`.
     */
    function rowsFromEntries(projection, entries, pricing, t, catalogValue) {
      const map = new Map();
      for (const entry of entries) {
        const route = routeAt(projection, entry.routeId);
        const resolved = resolveEntry(pricing.table, route, entry.billedAt);
        const bandLabel = bandLabelOf(resolved.schedule, resolved.bandId);
        addAggregate(map, `${entry.routeId}|${resolved.bandId}`, entry.routeId, {
          bandId: resolved.bandId,
          bandGroup: resolved.bandId === 'default' ? 'default' : `${resolved.key}|${resolved.bandId}`,
          bandLabel,
          price: resolved.price,
        }, entry.buckets);
      }
      const rows = [];
      for (const agg of map.values()) {
        const route = routeAt(projection, agg.routeId);
        const price = agg.price;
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
          routeId: agg.routeId,
          bandId: agg.bandId,
          bandGroup: agg.bandGroup,
          bandLabel: agg.bandLabel,
          buckets,
          total,
          cost,
          unit: cost === null ? null : effectiveUnitPrice(total, cost),
          priced: price !== null,
        });
      }
      return rows;
    }

    /**
     * Collapse per-band rows into one row per provider/model route. Each band's
     * amount is still computed with its own rule price before being summed.
     */
    function mergeRowsByRoute(rows) {
      const grouped = new Map();
      for (const row of rows) {
        const key = row.routeId === undefined ? `label:${row.label}` : `route:${row.routeId}`;
        let acc = grouped.get(key);
        if (!acc) {
          acc = {
            routeId: row.routeId,
            label: row.label,
            buckets: { cacheRead: 0, input: 0, output: 0, cacheWrite: 0 },
            total: 0,
            cost: 0,
            pricedCount: 0,
            unpricedCount: 0,
          };
          grouped.set(key, acc);
        }
        acc.buckets.cacheRead += row.buckets.cacheRead;
        acc.buckets.input += row.buckets.input;
        acc.buckets.output += row.buckets.output;
        acc.buckets.cacheWrite += row.buckets.cacheWrite || 0;
        acc.total += row.total;
        if (row.cost === null) acc.unpricedCount += 1;
        else {
          acc.cost += row.cost;
          acc.pricedCount += 1;
        }
      }
      return [...grouped.values()].map((acc) => {
        const anyPriced = acc.pricedCount > 0;
        const anyUnpriced = acc.unpricedCount > 0;
        const cost = anyPriced ? acc.cost : null;
        return {
          routeId: acc.routeId,
          label: acc.label,
          buckets: acc.buckets,
          total: acc.total,
          cost,
          unit: cost === null ? null : effectiveUnitPrice(acc.total, cost),
          priced: anyPriced && !anyUnpriced,
          partial: anyPriced && anyUnpriced,
          anyPriced,
          anyUnpriced,
        };
      });
    }

    /** Per-band projection rows for the given scope. */
    function bandRowsFromProjection(projection, scope, pricing, t, catalogValue) {
      const entries = scope.kind === 'session'
        ? totalEntries(projection)
        : turnEntries(projection, scope.turn);
      return rowsFromEntries(projection, entries, pricing, t, catalogValue);
    }

    /** Fallback row when the Host projection has no rows for this scope. */
    function rowsFromFallback(usage, route, pricing, t, catalogValue) {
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
      // The turn-tail usage has no billing timestamp; use the row default
      // rather than "now" so a historical reading cannot drift over time.
      const price = resolvePrice(pricing.table, route, 0).price;
      const cost = price ? costOfBuckets(raw, price) : null;
      return [
        {
          bandId: 'default',
          bandGroup: 'default',
          bandLabel: null,
          label: price ? modelLabel(route, t, catalogValue) : t('table.allModels'),
          buckets,
          total,
          cost,
          unit: cost === null ? null : effectiveUnitPrice(total, cost),
          priced: price !== null,
        },
      ];
    }

    function compareRows(left, right) {
      const a = left.cost;
      const b = right.cost;
      if (a === null && b !== null) return 1;
      if (a !== null && b === null) return -1;
      if (a !== null && b !== null && a !== b) return b - a;
      return right.total - left.total;
    }

    /**
     * Auto-review total plus one child per actual provider/model route. The
     * route children combine that model's pricing bands into a single amount;
     * the band rows are kept separately for subtotals.
     */
    function reviewDataOf(projection, bandRows, t, catalogValue) {
      if (!Array.isArray(bandRows) || bandRows.length === 0) return null;
      const createAcc = (routeId) => ({
        routeId,
        buckets: { cacheRead: 0, input: 0, output: 0, cacheWrite: 0 },
        total: 0,
        cost: 0,
        pricedCount: 0,
        unpricedCount: 0,
      });
      const addRow = (acc, row) => {
        acc.buckets.cacheRead += row.buckets.cacheRead;
        acc.buckets.input += row.buckets.input;
        acc.buckets.output += row.buckets.output;
        acc.buckets.cacheWrite += row.buckets.cacheWrite || 0;
        acc.total += row.total;
        if (row.cost === null) acc.unpricedCount += 1;
        else {
          acc.cost += row.cost;
          acc.pricedCount += 1;
        }
      };
      const finish = (acc, label, key) => {
        const anyPriced = acc.pricedCount > 0;
        const anyUnpriced = acc.unpricedCount > 0;
        const cost = anyPriced ? acc.cost : null;
        return {
          key,
          routeId: acc.routeId,
          label,
          buckets: acc.buckets,
          total: acc.total,
          cost,
          unit: cost === null ? null : effectiveUnitPrice(acc.total, cost),
          priced: anyPriced && !anyUnpriced,
          partial: anyPriced && anyUnpriced,
          anyPriced,
          anyUnpriced,
        };
      };
      const summaryAcc = createAcc(undefined);
      const byRoute = new Map();
      for (const row of bandRows) {
        addRow(summaryAcc, row);
        let acc = byRoute.get(row.routeId);
        if (!acc) {
          acc = createAcc(row.routeId);
          byRoute.set(row.routeId, acc);
        }
        addRow(acc, row);
      }
      const summary = finish(summaryAcc, t('table.autoReview'), 'auto-review');
      const children = [...byRoute.values()]
        .map((acc) => {
          const child = finish(
            acc,
            modelLabel(routeAt(projection, acc.routeId), t, catalogValue),
            `auto-review-${acc.routeId}`,
          );
          child.isReviewChild = true;
          return child;
        })
        .sort(compareRows);
      return { summary, children, anyPriced: summary.anyPriced, anyUnpriced: summary.anyUnpriced };
    }

    function summarizeRows(rows, t, currency, pricing, extraRows, review, bandRows) {
      const sorted = [...rows].sort(compareRows);
      const extra = Array.isArray(extraRows) ? extraRows : [];
      const buckets = { cacheRead: 0, input: 0, output: 0, cacheWrite: 0 };
      let tokens = 0;
      let amount = 0;
      let pricedCount = 0;
      const unpriced = [];
      for (const row of [...sorted, ...extra]) {
        buckets.cacheRead += row.buckets.cacheRead;
        buckets.input += row.buckets.input;
        buckets.output += row.buckets.output;
        buckets.cacheWrite += row.buckets.cacheWrite || 0;
        tokens += row.total;
        if (row.cost === null) unpriced.push(row.label);
        else {
          amount += row.cost;
          pricedCount += 1;
          if (row.partial) unpriced.push(row.label);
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
      const bandMap = new Map();
      for (const row of [...(Array.isArray(bandRows) ? bandRows : rows), ...extra]) {
        const group = row.bandGroup || 'default';
        const sub = bandMap.get(group) || {
          bandId: group, bandLabel: row.bandLabel || null, tokens: 0, amount: 0, pricedCount: 0,
          buckets: { cacheRead: 0, input: 0, output: 0, cacheWrite: 0 },
          unpriced: [],
        };
        sub.tokens += row.total;
        sub.buckets.cacheRead += row.buckets.cacheRead;
        sub.buckets.input += row.buckets.input;
        sub.buckets.output += row.buckets.output;
        sub.buckets.cacheWrite += row.buckets.cacheWrite || 0;
        if (row.cost === null) sub.unpriced.push(row.label);
        else {
          sub.amount += row.cost;
          sub.pricedCount += 1;
        }
        bandMap.set(group, sub);
      }
      const bandSummaries = [...bandMap.values()]
        .map((sub) => {
          return {
            bandId: sub.bandId,
            bandLabel: sub.bandLabel,
            label: sub.bandLabel ? t('table.bandSubtotal', { band: sub.bandLabel }) : t('dialog.defaultPrice'),
            buckets: sub.buckets,
            total: sub.tokens,
            cost: sub.pricedCount > 0 ? sub.amount : null,
            unit: sub.tokens > 0 && sub.pricedCount > 0 ? (sub.amount / sub.tokens) * 1e6 : null,
            unpriced: sub.unpriced,
            anyPriced: sub.pricedCount > 0,
          };
        });
      return {
        rows: sorted,
        totalRow,
        bandSummaries,
        tokens,
        amount,
        unpriced,
        currency,
        anyPriced: pricedCount > 0,
        review: review || null,
      };
    }

    function buildData(projection, scope, usage, route, pricing, t, catalogValue) {
      const hasProjectionRows =
        projection !== undefined &&
        (scope.kind === 'session' || turnEntries(projection, scope.turn).length > 0);
      const bandRows = hasProjectionRows
        ? bandRowsFromProjection(projection, scope, pricing, t, catalogValue)
        : rowsFromFallback(usage, route, pricing, t, catalogValue);
      const rows = hasProjectionRows ? mergeRowsByRoute(bandRows) : bandRows;
      const reviewBandRows = projection
        ? rowsFromEntries(projection, reviewEntriesInScope(projection, scope), pricing, t, catalogValue)
        : [];
      const review = projection ? reviewDataOf(projection, reviewBandRows, t, catalogValue) : null;
      if (rows.length === 0 && !review) return null;
      return summarizeRows(rows, t, pricing.currency, pricing, reviewBandRows, review, bandRows);
    }

    function sessionData(projection, pricing, t, catalogValue) {
      if (!projection) return null;
      const bandRows = bandRowsFromProjection(projection, { kind: 'session' }, pricing, t, catalogValue);
      const rows = mergeRowsByRoute(bandRows);
      const reviewBandRows = rowsFromEntries(projection, reviewEntries(projection), pricing, t, catalogValue);
      const review = reviewDataOf(projection, reviewBandRows, t, catalogValue);
      if (rows.length === 0 && !review) return null;
      return summarizeRows(rows, t, pricing.currency, pricing, reviewBandRows, review, bandRows);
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
    function subagentRollup(entries, projectionsBySession, sessionsById, pricing, catalogValue, t, childProjections) {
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
        let data = projection ? sessionData(projection, pricing, t, catalogValue) : null;
        // Shared values arrive through live frames; a forced direct read is the
        // fallback when the manager marked the Session ready without tokenCost.
        if (!data && direct) {
          projection = direct;
          data = sessionData(direct, pricing, t, catalogValue);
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

    function rowAmountText(row, currency, partial, anyPriced) {
      if (row.cost === null || (row.isTotal && !anyPriced)) return '—';
      const approx = row.partial || (partial && row.isTotal);
      return `${approx ? '≈' : ''}${formatCurrencyAmount(row.cost, currency)}`;
    }

    function rowUnitText(row, currency, anyPriced) {
      if (row.unit === null || (row.isTotal && !anyPriced)) return '—';
      return `${formatCurrencyAmount(row.unit, currency)}/M`;
    }

    function CardRow({ row, total, currency, partial, anyPriced, t }) {
      const amount = rowAmountText(row, currency, partial, anyPriced);
      const unit = rowUnitText(row, currency, anyPriced);
      return h(
        'div',
        {
          className: 'dsh-token-cost-card-row'
            + (row.isTotal ? ' dsh-token-cost-card-row-total' : '')
            + (row.isReviewChild ? ' dsh-token-cost-card-row-review-child' : ''),
        },
        h('span', { className: 'dsh-token-cost-card-model', title: row.label }, row.label),
        h(TokenShare, { value: row.buckets.cacheRead, total }),
        h(TokenShare, { value: row.buckets.input, total }),
        h(TokenShare, { value: row.buckets.output, total }),
        h('span', { className: 'dsh-token-cost-card-num' }, compactTokens(row.total, TABLE_M_TOKEN_DECIMALS)),
        h('span', { className: 'dsh-token-cost-card-num' }, amount),
        h('span', { className: 'dsh-token-cost-card-num' }, unit),
      );
    }

    /** One collapsed category row; expanding shows review usage per model. */
    function ReviewSection({ review, currency, t, shareTotal }) {
      const [expanded, setExpanded] = React.useState(false);
      if (!review) return null;
      const summary = review.summary;
      const tokenBase = Number.isFinite(shareTotal) ? shareTotal : summary.total;
      const amount = rowAmountText(summary, currency, summary.partial, summary.anyPriced);
      const unit = rowUnitText(summary, currency, summary.anyPriced);
      return h(
        React.Fragment,
        null,
        h(
          'button',
          {
            type: 'button',
            className: 'dsh-token-cost-card-row dsh-token-cost-card-row-review',
            'aria-expanded': expanded,
            title: t('table.autoReviewNote'),
            onClick: () => setExpanded((value) => !value),
          },
          h('span', { className: 'dsh-token-cost-card-model' }, summary.label),
          h(TokenShare, { value: summary.buckets.cacheRead, total: tokenBase }),
          h(TokenShare, { value: summary.buckets.input, total: tokenBase }),
          h(TokenShare, { value: summary.buckets.output, total: tokenBase }),
          h('span', { className: 'dsh-token-cost-card-num' }, compactTokens(summary.total, TABLE_M_TOKEN_DECIMALS)),
          h('span', { className: 'dsh-token-cost-card-num' }, amount),
          h('span', { className: 'dsh-token-cost-card-num' }, unit),
          h('span', { className: 'dsh-token-cost-review-chevron', 'aria-hidden': true }, expanded ? '▾' : '▸'),
        ),
        expanded
          ? review.children.map((row) =>
              h(CardRow, {
                key: row.key,
                row,
                total: Number.isFinite(shareTotal) ? shareTotal : row.total,
                currency,
                partial: row.partial,
                anyPriced: row.anyPriced,
                t,
              }))
          : null,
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
                  child.data.review
                    ? h(ReviewSection, {
                        review: child.data.review,
                        currency: child.data.currency,
                        t,
                        shareTotal: child.data.tokens,
                      })
                    : null,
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
      const note =
        data.unpriced.length > 0
          ? t('table.unpriced', { models: data.unpriced.join(', ') })
          : data.totalRow.buckets.cacheWrite > 0
            ? t('popover.hint')
            : null;
      return h(
        'div',
        {
          ref: cardRef,
          className: 'dsh-token-cost-card',
          role: 'dialog',
          'aria-label': title,
          style,
        },
        h(
          'div',
          { className: 'dsh-token-cost-card-head' },
          h(DiskIcon, { size: 15 }),
          h('span', { className: 'dsh-token-cost-card-title' }, title),
          h(
            'button',
            { type: 'button', className: 'dsh-token-cost-card-settings', onClick: onSettings },
            t('popover.settings'),
          ),
        ),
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
              h('span', null, t('table.totalTokens')),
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
            data.review
              ? h(ReviewSection, { review: data.review, currency: data.currency, t })
              : null,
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
        note
          ? h(
              'div',
              { className: 'dsh-token-cost-card-foot' },
              h('span', { className: 'dsh-token-cost-card-note' }, note),
            )
          : null,
      );
    }

    // ---------- pricing page (replaces the old compact dialog) ----------

    function emptyPriceDraft() {
      return { input: '', cacheRead: '', output: '' };
    }

    function draftFromPrice(price) {
      if (!price) return emptyPriceDraft();
      return {
        input: price.input === undefined ? '' : String(price.input),
        cacheRead: price.cacheRead === undefined ? '' : String(price.cacheRead),
        output: price.output === undefined ? '' : String(price.output),
      };
    }

    function clonePriceDraft(row) {
      return { input: row.input, cacheRead: row.cacheRead, output: row.output };
    }

    function isEmptyPriceDraft(row) {
      return [row.input, row.cacheRead, row.output].every((value) => String(value).trim() === '');
    }

    function priceOfRow(row) {
      if (isEmptyPriceDraft(row)) return null;
      const price = {};
      for (const field of PRICE_FIELDS) {
        const text = String(row[field]).trim();
        if (text !== '') price[field] = nonNegative(text);
      }
      return price;
    }

    function hasInvalidPriceDraft(row) {
      return [row.input, row.cacheRead, row.output].some((value) => {
        const text = String(value).trim();
        if (text === '') return false;
        const number = Number(text);
        return !Number.isFinite(number) || number < 0;
      });
    }

    function cloneSchedule(schedule) {
      if (!schedule) return null;
      return {
        timezone: FIXED_TIMEZONE,
        holidays: [...(schedule.holidays || [])],
        bands: (schedule.bands || []).map((band) => ({
          ...band, days: [...(band.days || [])], windows: [...(band.windows || [])],
        })),
      };
    }

    function nextBandId(bands) {
      const used = new Set(bands.map((band) => band.id));
      let index = bands.length + 1;
      while (used.has(`b${index}`)) index += 1;
      return `b${index}`;
    }

    function newRule(id, presetId, t) {
      const preset = presetId ? RULE_PRESETS[presetId] : null;
      return {
        id,
        label: presetId === 'peak' ? t('dialog.rulePresetPeak')
          : presetId === 'offpeak' ? t('dialog.rulePresetOffPeak') : '',
        weekly: preset ? preset.weekly : false,
        days: preset ? [...preset.days] : [],
        windows: preset ? [...preset.windows] : [],
        windowsText: preset ? preset.windows.join(', ') : '',
        excludeHolidays: preset ? preset.excludeHolidays : false,
        enabled: true,
      };
    }

    function routeFromKey(key) {
      if (!key || key === '*') return { provider: '', model: '' };
      const index = key.indexOf('/');
      if (index > 0 && index < key.length - 1) {
        return { provider: key.slice(0, index), model: key.slice(index + 1) };
      }
      return { provider: '', model: key };
    }

    function RuleEditorDialog({
      modelLabel, band, index, bands, schedule, priceDraft, bandPrices, now, t, onApply, onMove, onClose,
    }) {
      const dialogRef = React.useRef(null);
      const titleId = React.useId();
      const [draftBand, setDraftBand] = React.useState(() => ({
        ...band,
        label: band.label || '',
        weekly: band.weekly === true,
        days: [...(band.days || [])],
        windows: [...(band.windows || [])],
        windowsText: band.windowsText !== undefined ? band.windowsText : (band.windows || []).join(', '),
        excludeHolidays: band.excludeHolidays === true,
        enabled: band.enabled !== false,
      }));
      const [holidaysText, setHolidaysText] = React.useState(() => (schedule.holidays || []).join('\n'));
      const [price, setPrice] = React.useState(() => clonePriceDraft(priceDraft || emptyPriceDraft()));
      const [error, setError] = React.useState(null);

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

      const patchBand = (patch) => {
        setDraftBand((current) => ({ ...current, ...patch }));
        setError(null);
      };

      const applyPreset = (presetId, holidays) => {
        const preset = RULE_PRESETS[presetId];
        if (!preset) return;
        patchBand({
          label: presetId === 'peak' ? t('dialog.rulePresetPeak') : t('dialog.rulePresetOffPeak'),
          weekly: preset.weekly,
          days: [...preset.days],
          windows: [...preset.windows],
          windowsText: preset.windows.join(', '),
          excludeHolidays: preset.excludeHolidays,
        });
        if (holidays) {
          setHolidaysText((current) =>
            current.trim() === '' ? (DEEPSEEK_PRESET.holidays || []).join('\n') : current);
        }
      };

      const submit = () => {
        if (hasInvalidPriceDraft(price)) {
          setError(t('dialog.invalidPrice'));
          return;
        }
        if (draftBand.windows.some((window) => !parseWindow(window))) {
          setError(t('dialog.invalidWindow'));
          return;
        }
        const holidays = holidaysText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
        if (holidays.some((holiday) => !/^\d{4}-\d{2}-\d{2}(~\d{4}-\d{2}-\d{2})?$/.test(holiday))) {
          setError(t('dialog.invalidHoliday'));
          return;
        }
        const nextBand = {
          ...draftBand,
          label: draftBand.label.trim().slice(0, 24),
          days: [...draftBand.days].sort((left, right) => left - right),
        };
        delete nextBand.windowsText;
        onApply({ band: nextBand, holidays, price });
      };

      const validHolidays = holidaysText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
        .filter((holiday) => /^\d{4}-\d{2}-\d{2}(~\d{4}-\d{2}-\d{2})?$/.test(holiday));
      const previewSchedule = {
        ...schedule,
        holidays: validHolidays,
        bands: bands.map((item) => (item.id === draftBand.id ? draftBand : item)),
      };
      const matchedId = bandForTime(previewSchedule, now);
      const matchedBand = matchedId === 'default'
        ? null : previewSchedule.bands.find((item) => item.id === matchedId);
      const matchedLabel = matchedBand
        ? matchedBand.label || `${t('dialog.ruleName')} ${previewSchedule.bands.indexOf(matchedBand) + 1}`
        : t('dialog.defaultPrice');
      const otherBands = bands.filter((item) => item.id !== draftBand.id);
      const closeOnBackdrop = (event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const outside =
          event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom;
        if (outside) onClose();
      };

      return h(
        'dialog',
        {
          ref: dialogRef,
          className: 'dsh-token-cost-dialog dsh-token-cost-rule-dialog',
          'aria-labelledby': titleId,
          onCancel: (event) => {
            event.preventDefault();
            onClose();
          },
          onClick: closeOnBackdrop,
        },
        h(
          'div',
          { className: 'dsh-token-cost-rule-dialog-inner' },
          h(
            'div',
            { className: 'dsh-token-cost-rule-dialog-head' },
            h('h2', { className: 'dsh-token-cost-rule-dialog-title', id: titleId },
              t('dialog.editRuleTitle', { model: modelLabel })),
            h('button', {
              type: 'button', className: 'dsh-token-cost-close',
              'aria-label': t('dialog.close'), onClick: onClose,
            }, '×'),
          ),
          h(
            'div',
            { className: 'dsh-token-cost-rule-form' },
            h(
              'label',
              { className: 'dsh-token-cost-field' },
              h('span', null, t('dialog.ruleName')),
              h('input', {
                className: 'dsh-token-cost-input dsh-token-cost-rule-name',
                type: 'text', maxLength: 24, list: 'dsh-cost-rule-modes',
                value: draftBand.label, placeholder: t('dialog.ruleName'),
                onChange: (event) => {
                  const value = event.target.value;
                  patchBand({ label: value });
                  if (value === t('dialog.rulePresetPeak')) applyPreset('peak');
                  else if (value === t('dialog.rulePresetOffPeak')) applyPreset('offpeak');
                },
              }),
              h('datalist', { id: 'dsh-cost-rule-modes' },
                h('option', { value: t('dialog.rulePresetPeak') }),
                h('option', { value: t('dialog.rulePresetOffPeak') }),
              ),
            ),
            h(
              'div',
              { className: 'dsh-token-cost-rule-form-row' },
              h('label', null,
                h('input', {
                  type: 'checkbox', checked: draftBand.weekly === true,
                  onChange: (event) => patchBand({
                    weekly: event.target.checked,
                    days: event.target.checked && draftBand.days.length === 0
                      ? [1, 2, 3, 4, 5] : draftBand.days,
                  }),
                }),
                t('dialog.ruleWeekly'),
              ),
              draftBand.weekly
                ? h('div', { className: 'dsh-token-cost-days' },
                    ...Array.from(t('dialog.daysShort')).map((mark, day) =>
                      h('button', {
                        type: 'button', key: day, className: 'dsh-token-cost-day',
                        'data-on': draftBand.days.includes(day) ? 'true' : 'false',
                        'aria-label': `${t('dialog.ruleDays')} ${day}`,
                        onClick: () => patchBand({
                          days: draftBand.days.includes(day)
                            ? draftBand.days.filter((item) => item !== day)
                            : [...draftBand.days, day].sort(),
                        }),
                      }, mark),
                    ),
                  )
                : null,
            ),
            h(
              'label',
              { className: 'dsh-token-cost-field' },
              h('span', null, t('dialog.ruleWindows')),
              h('input', {
                className: 'dsh-token-cost-input dsh-token-cost-rule-windows',
                type: 'text',
                value: draftBand.windowsText !== undefined
                  ? draftBand.windowsText : draftBand.windows.join(', '),
                placeholder: '09:00-12:00, 14:00-18:00',
                onChange: (event) => patchBand({
                  windows: event.target.value.split(',').map((item) => item.trim()).filter(Boolean),
                  windowsText: event.target.value,
                }),
              }),
            ),
            h(
              'div',
              { className: 'dsh-token-cost-rule-form-row' },
              h('label', null,
                h('input', {
                  type: 'checkbox', checked: draftBand.excludeHolidays === true,
                  onChange: (event) => patchBand({ excludeHolidays: event.target.checked }),
                }),
                t('dialog.ruleSkipHolidays'),
              ),
              h('label', null,
                h('input', {
                  type: 'checkbox', checked: draftBand.enabled !== false,
                  onChange: (event) => patchBand({ enabled: event.target.checked }),
                }),
                t('dialog.ruleEnabled'),
              ),
              h('button', {
                type: 'button', className: 'dsh-token-cost-button',
                onClick: () => applyPreset('peak', true),
              }, t('dialog.applyDeepseek')),
              h('button', {
                type: 'button', className: 'dsh-token-cost-mini',
                disabled: index === 0, 'aria-label': t('dialog.moveUp'), title: t('dialog.moveUp'),
                onClick: () => onMove(-1),
              }, '↑'),
              h('button', {
                type: 'button', className: 'dsh-token-cost-mini',
                disabled: index === bands.length - 1,
                'aria-label': t('dialog.moveDown'), title: t('dialog.moveDown'),
                onClick: () => onMove(1),
              }, '↓'),
            ),
            h(
              'label',
              { className: 'dsh-token-cost-field' },
              h('span', null, t('dialog.holidays')),
              h('textarea', {
                rows: 3,
                placeholder: '2026-10-01~2026-10-07',
                value: holidaysText,
                onChange: (event) => {
                  setHolidaysText(event.target.value);
                  setError(null);
                },
              }),
            ),
            h(
              'div',
              { className: 'dsh-token-cost-rule-form-row' },
              ...['cacheRead', 'input', 'output'].map((field) =>
                h(
                  'label',
                  { className: 'dsh-token-cost-field', key: field },
                  h('span', null, field === 'input' ? t('dialog.input')
                    : field === 'cacheRead' ? t('dialog.cachedInput') : t('dialog.output')),
                  h('input', {
                    className: 'dsh-token-cost-input', type: 'number',
                    min: '0', step: 'any', inputMode: 'decimal',
                    placeholder: t('dialog.defaultPrice'),
                    value: price[field],
                    onChange: (event) => {
                      const value = event.target.value;
                      setPrice((current) => ({ ...current, [field]: value }));
                      setError(null);
                    },
                  }),
                ),
              ),
              otherBands.length > 0
                ? h(
                    'label',
                    { className: 'dsh-token-cost-field' },
                    h('span', null, t('dialog.copyFrom')),
                    h('select', {
                      className: 'dsh-token-cost-input dsh-token-cost-copy', value: '',
                      onChange: (event) => {
                        const source = bands.find((item) => item.id === event.target.value);
                        setPrice(clonePriceDraft(source && bandPrices[source.id]
                          ? bandPrices[source.id] : emptyPriceDraft()));
                        setError(null);
                      },
                    },
                    h('option', { value: '' }, t('dialog.copyFrom')),
                    ...otherBands.map((item) =>
                      h('option', { key: item.id, value: item.id },
                        item.label || `${t('dialog.ruleName')} ${bands.indexOf(item) + 1}`)),
                    ),
                  )
                : null,
            ),
            h('div', { className: 'dsh-token-cost-current' },
              t('dialog.currentRule', { rule: matchedLabel })),
          ),
          error ? h('div', { className: 'dsh-token-cost-error', role: 'alert' }, error) : null,
          h('div', { className: 'dsh-token-cost-rule-dialog-note' }, t('dialog.ruleNote')),
          h(
            'div',
            { className: 'dsh-token-cost-rule-dialog-actions' },
            h('button', { type: 'button', className: 'dsh-token-cost-button', onClick: onClose },
              t('dialog.cancel')),
            h('button', {
              type: 'button', className: 'dsh-token-cost-button', 'data-primary': 'true',
              onClick: submit,
            }, t('dialog.confirm')),
          ),
        ),
      );
    }

    function makeDraft(currentStore, projection) {
      const entries = {};
      const seen = new Set();
      const addKey = (key) => {
        if (seen.has(key)) return;
        seen.add(key);
        const stored = currentStore.models[key];
        const schedule = cloneSchedule(stored && stored.schedule);
        const bandPrices = {};
        if (schedule) {
          for (const band of schedule.bands) {
            bandPrices[band.id] = draftFromPrice(stored && stored.bandPrices && stored.bandPrices[band.id]);
          }
        }
        entries[key] = { base: draftFromPrice(stored && stored.base), schedule, bandPrices };
      };
      if (projection && Array.isArray(projection.routes)) {
        const keys = [];
        for (const pair of projection.routes) {
          if (!Array.isArray(pair) || !pair[0] || !pair[1]) continue;
          keys.push(`${pair[0]}/${pair[1]}`);
        }
        for (const key of keys.sort()) addKey(key);
      }
      for (const key of Object.keys(currentStore.models).sort()) addKey(key);
      addKey('*');
      return { currency: currentStore.currency, entries };
    }

    function storeFromDraft(draft) {
      const models = {};
      for (const [key, entry] of Object.entries(draft.entries)) {
        const base = priceOfRow(entry.base);
        const bandPrices = {};
        for (const [bandId, row] of Object.entries(entry.bandPrices)) {
          const price = priceOfRow(row);
          if (price) bandPrices[bandId] = price;
        }
        if (!base && Object.keys(bandPrices).length === 0 && !entry.schedule) continue;
        models[key] = {
          base: base || { input: 0, cacheRead: 0, output: 0 },
          schedule: cloneSchedule(entry.schedule),
          bandPrices,
        };
      }
      return normalizeStore({
        version: 3,
        currency: draft.currency.trim().slice(0, 4) || DEFAULT_CURRENCY,
        models,
      });
    }

    function sumBuckets(left, right) {
      return {
        uncachedInputTokens: left.uncachedInputTokens + right.uncachedInputTokens,
        cacheReadTokens: left.cacheReadTokens + right.cacheReadTokens,
        cacheWriteTokens: left.cacheWriteTokens + right.cacheWriteTokens,
        outputTokens: left.outputTokens + right.outputTokens,
      };
    }

    /**
     * Per resolved pricing key, then per matched rule id. The settings page
     * uses this both for the model row total and for each rule's own line.
     */
    function usageByResolved(projection, table) {
      const usage = new Map();
      if (!projection) return usage;
      const add = (routeId, billedAt, buckets) => {
        const route = routeAt(projection, routeId);
        const resolved = resolveEntry(table, route, billedAt);
        let bands = usage.get(resolved.key);
        if (!bands) {
          bands = new Map();
          usage.set(resolved.key, bands);
        }
        const current = bands.get(resolved.bandId);
        bands.set(resolved.bandId, current ? sumBuckets(current, buckets) : buckets);
      };
      if (Array.isArray(projection.totals)) {
        for (const row of projection.totals) add(row[0], row[1], bucketsFromRow(row, 2));
      }
      if (Array.isArray(projection.reviews)) {
        for (const row of projection.reviews) add(row[1], row[2], bucketsFromRow(row, 3));
      }
      return usage;
    }

    function totalOfBands(bands) {
      if (!bands || bands.size === 0) return null;
      let total = {
        uncachedInputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, outputTokens: 0,
      };
      for (const buckets of bands.values()) total = sumBuckets(total, buckets);
      return total;
    }

    function PricePage({ projection, currentStore, t, locale, onClose }) {
      useLocaleRevision(locale);
      const catalogValue = useCatalog();
      const [draft, setDraft] = React.useState(() => makeDraft(currentStore, projection));
      const [newKey, setNewKey] = React.useState('');
      const [error, setError] = React.useState(null);
      const dialogRef = React.useRef(null);
      const titleId = React.useId();
      const [now, setNow] = React.useState(() => Date.now());
      const currency = draft.currency.trim() || DEFAULT_CURRENCY;
      const [expanded, setExpanded] = React.useState(() => new Set(
        Object.entries(draft.entries)
          .filter(([, entry]) => entry.schedule && entry.schedule.bands.length > 0)
          .map(([key]) => key),
      ));
      const [ruleEditor, setRuleEditor] = React.useState(null);
      const [drag, setDrag] = React.useState(null);
      const [dragOver, setDragOver] = React.useState(null);
      const previewPricing = React.useMemo(() => pricingOf(storeFromDraft(draft)), [draft]);
      const usage = React.useMemo(
        () => usageByResolved(projection, previewPricing.table),
        [projection, previewPricing],
      );
      const preview = React.useMemo(
        () => sessionData(projection, previewPricing, t, catalogValue),
        [projection, previewPricing, t, catalogValue],
      );

      React.useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 30000);
        return () => clearInterval(timer);
      }, []);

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

      const updateEntry = (key, updater) => {
        setDraft((current) => {
          const entry = current.entries[key];
          if (!entry) return current;
          const next = updater(entry);
          if (next === entry) return current;
          return { ...current, entries: { ...current.entries, [key]: next } };
        });
        setError(null);
      };

      const setPriceField = (key, target, field, value) => {
        updateEntry(key, (entry) => {
          if (target === 'base') {
            return { ...entry, base: { ...entry.base, [field]: value } };
          }
          return {
            ...entry,
            bandPrices: {
              ...entry.bandPrices,
              [target]: { ...(entry.bandPrices[target] || emptyPriceDraft()), [field]: value },
            },
          };
        });
      };

      const addRule = (key, presetId) => {
        const current = draft.entries[key];
        const currentSchedule = current && current.schedule;
        const id = nextBandId(currentSchedule ? currentSchedule.bands : []);
        updateEntry(key, (entry) => {
          const schedule = entry.schedule || { timezone: FIXED_TIMEZONE, bands: [], holidays: [] };
          const band = newRule(id, presetId, t);
          return {
            ...entry,
            schedule: { ...schedule, bands: [...schedule.bands, band] },
            bandPrices: { ...entry.bandPrices, [id]: emptyPriceDraft() },
          };
        });
        setExpanded((current) => new Set(current).add(key));
        setRuleEditor({ key, id });
        setError(null);
      };

      const removeRule = (key, index) => {
        updateEntry(key, (entry) => {
          if (!entry.schedule) return entry;
          const band = entry.schedule.bands[index];
          const bands = entry.schedule.bands.filter((_, i) => i !== index);
          const bandPrices = { ...entry.bandPrices };
          if (band) delete bandPrices[band.id];
          return {
            ...entry,
            schedule: bands.length > 0 ? { ...entry.schedule, bands } : null,
            bandPrices,
          };
        });
        setError(null);
      };

      const moveRule = (key, from, to) => {
        if (from === to || from < 0 || to < 0) return;
        updateEntry(key, (entry) => {
          if (!entry.schedule) return entry;
          const bands = [...entry.schedule.bands];
          if (from >= bands.length || to >= bands.length) return entry;
          const [moved] = bands.splice(from, 1);
          bands.splice(to, 0, moved);
          return { ...entry, schedule: { ...entry.schedule, bands } };
        });
      };

      const toggleRules = (key) => {
        setExpanded((current) => {
          const next = new Set(current);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        });
        setError(null);
      };

      const applyRuleEdit = (key, id, next) => {
        updateEntry(key, (entry) => {
          if (!entry.schedule) return entry;
          return {
            ...entry,
            schedule: {
              ...entry.schedule,
              holidays: next.holidays,
              bands: entry.schedule.bands.map((band) => band.id === id ? next.band : band),
            },
            bandPrices: { ...entry.bandPrices, [id]: next.price },
          };
        });
        setRuleEditor(null);
        setError(null);
      };

      const onRuleDragStart = (event, key, id) => {
        setDrag({ key, id });
        try {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', id);
        } catch {
          /* drag payload is optional */
        }
      };

      const onRuleDragOver = (event, key, id) => {
        if (!drag || drag.key !== key || drag.id === id) return;
        event.preventDefault();
        setDragOver({ key, id });
      };

      const onRuleDrop = (event, key, index) => {
        event.preventDefault();
        if (drag && drag.key === key) {
          const entry = draft.entries[key];
          const from = entry && entry.schedule
            ? entry.schedule.bands.findIndex((band) => band.id === drag.id) : -1;
          moveRule(key, from, index);
        }
        setDrag(null);
        setDragOver(null);
      };

      const onRuleDragEnd = () => {
        setDrag(null);
        setDragOver(null);
      };

      const removeRow = (key) => {
        if (key === '*') return;
        setDraft((current) => {
          const entries = { ...current.entries };
          delete entries[key];
          return { ...current, entries };
        });
        setExpanded((current) => {
          if (!current.has(key)) return current;
          const next = new Set(current);
          next.delete(key);
          return next;
        });
        if (ruleEditor && ruleEditor.key === key) setRuleEditor(null);
        setError(null);
      };

      const addRow = () => {
        const key = newKey.trim();
        if (!key) {
          setError(t('dialog.invalidKey'));
          return;
        }
        if (draft.entries[key]) {
          setError(t('dialog.duplicate'));
          return;
        }
        const stored = currentStore.models[key];
        const schedule = cloneSchedule(stored && stored.schedule);
        const bandPrices = {};
        if (schedule) {
          for (const band of schedule.bands) {
            bandPrices[band.id] = draftFromPrice(stored.bandPrices && stored.bandPrices[band.id]);
          }
        }
        setDraft((current) => ({
          ...current,
          entries: { ...current.entries, [key]: { base: draftFromPrice(stored && stored.base), schedule, bandPrices } },
        }));
        setNewKey('');
        setError(null);
      };

      const reset = () => {
        setDraft((current) => {
          const entries = {};
          for (const [key, entry] of Object.entries(current.entries)) {
            entries[key] = {
              ...entry, base: emptyPriceDraft(), schedule: null, bandPrices: {},
            };
          }
          return { ...current, entries };
        });
        setExpanded(new Set());
        setRuleEditor(null);
        setError(null);
      };

      const save = () => {
        for (const entry of Object.values(draft.entries)) {
          const prices = [entry.base, ...Object.values(entry.bandPrices)];
          if (prices.some((row) => hasInvalidPriceDraft(row))) {
            setError(t('dialog.invalidPrice'));
            return;
          }
          if (entry.schedule) {
            if (entry.schedule.bands.some((band) => band.windows.some((w) => !parseWindow(w)))) {
              setError(t('dialog.invalidWindow'));
              return;
            }
            if (entry.schedule.holidays.some((h) => !/^\d{4}-\d{2}-\d{2}(~\d{4}-\d{2}-\d{2})?$/.test(h))) {
              setError(t('dialog.invalidHoliday'));
              return;
            }
          }
        }
        saveStore(storeFromDraft(draft));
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

      const cellInput = (key, field, label) =>
        h('input', {
          className: 'dsh-token-cost-input dsh-token-cost-cell',
          type: 'number',
          min: '0',
          step: 'any',
          inputMode: 'decimal',
          'aria-label': label,
          value: draft.entries[key].base[field],
          onChange: (event) => setPriceField(key, 'base', field, event.target.value),
        });

      const bandCellInput = (key, bandId, field, label) =>
        h('input', {
          className: 'dsh-token-cost-input dsh-token-cost-cell',
          type: 'number',
          min: '0',
          step: 'any',
          inputMode: 'decimal',
          'aria-label': label,
          value: (draft.entries[key].bandPrices[bandId] || emptyPriceDraft())[field],
          onChange: (event) => setPriceField(key, bandId, field, event.target.value),
        });

      const rulePanel = (key, entry) => {
        const schedule = entry.schedule;
        const shadowed = shadowedRuleIds(schedule);
        const keyUsage = usage.get(key);
        const pricedEntry = previewPricing.table.get(key);
        return h(
          'div',
          { className: 'dsh-token-cost-row-detail' },
          h(
            'div',
            { className: 'dsh-token-cost-rules' },
            ...schedule.bands.map((band, index) => {
              const bands = schedule.bands;
              const dragging = drag && drag.key === key && drag.id === band.id;
              const dragOverHere = dragOver && dragOver.key === key && dragOver.id === band.id;
              const title = band.label || `${t('dialog.ruleName')} ${index + 1}`;
              const conditions = ruleConditionsText(band, t);
              const bandUsage = keyUsage && keyUsage.get(band.id);
              const ruleCost = bandUsage && pricedEntry
                ? costOfBuckets(bandUsage, priceForBand(pricedEntry, band.id)) : null;
              const ruleUsageText = bandUsage
                ? `${compactTokens(totalTokens(bandUsage), TABLE_M_TOKEN_DECIMALS)} · ${
                    ruleCost === null ? '—' : formatCurrencyAmount(ruleCost, currency)}`
                : '—';
              return h(
                'div',
                {
                  key: band.id,
                  className: 'dsh-token-cost-rule',
                  'data-enabled': band.enabled === false ? 'false' : 'true',
                  'data-dragging': dragging ? 'true' : 'false',
                  'data-drag-over': dragOverHere ? 'true' : 'false',
                  onDragOver: (event) => onRuleDragOver(event, key, band.id),
                  onDrop: (event) => onRuleDrop(event, key, index),
                },
                h(
                  'div',
                  { className: 'dsh-token-cost-rule-summary' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-token-cost-rule-summary-btn',
                      title: `${t('dialog.editRule')}：${title} · ${conditions}`,
                      onClick: () => setRuleEditor({ key, id: band.id }),
                    },
                    h('span', { className: 'dsh-token-cost-priority' }, String(index + 1)),
                    h('span', { className: 'dsh-token-cost-rule-title' }, title),
                    h('span', { className: 'dsh-token-cost-rule-desc' }, ` · ${conditions}`),
                  ),
                  h('span', { className: 'dsh-token-cost-rule-controls' },
                    h('button', {
                      type: 'button', className: 'dsh-token-cost-rule-edit',
                      onClick: () => setRuleEditor({ key, id: band.id }),
                    }, t('dialog.edit')),
                    h('button', {
                      type: 'button', className: 'dsh-token-cost-mini',
                      'aria-label': t('dialog.ruleRemove'), title: t('dialog.ruleRemove'),
                      onClick: () => removeRule(key, index),
                    }, '×'),
                  ),
                  h('span', {
                    className: 'dsh-token-cost-drag',
                    draggable: true,
                    title: t('dialog.dragRule'),
                    'aria-label': t('dialog.dragRule'),
                    onDragStart: (event) => onRuleDragStart(event, key, band.id),
                    onDragEnd: onRuleDragEnd,
                  }, '≡'),
                ),
                h('div', { className: 'dsh-token-cost-row dsh-token-cost-rule-prices' },
                  h('span', { 'aria-hidden': true }),
                  bandCellInput(key, band.id, 'cacheRead', `${t('dialog.rulePrices')} ${t('dialog.cachedInput')}`),
                  bandCellInput(key, band.id, 'input', `${t('dialog.rulePrices')} ${t('dialog.input')}`),
                  bandCellInput(key, band.id, 'output', `${t('dialog.rulePrices')} ${t('dialog.output')}`),
                  h('span', { className: 'dsh-token-cost-usage' }, ruleUsageText),
                  h('span', null),
                  h('span', { 'aria-hidden': true }),
                ),
                shadowed.has(band.id)
                  ? h('div', { className: 'dsh-token-cost-rule-warning' }, t('dialog.ruleShadowed'))
                  : null,
              );
            }),
          ),
        );
      };

      const entryKeys = Object.keys(draft.entries).sort((left, right) => {
        if (left === '*') return 1;
        if (right === '*') return -1;
        return left < right ? -1 : left > right ? 1 : 0;
      });
      const rows = entryKeys.map((key) => {
        const entry = draft.entries[key];
        const keyUsage = usage.get(key);
        const pricedEntry = previewPricing.table.get(key);
        const buckets = totalOfBands(keyUsage);
        let cost = null;
        if (keyUsage && pricedEntry) {
          cost = 0;
          for (const [bandId, bandBuckets] of keyUsage) {
            cost += costOfBuckets(bandBuckets, priceForBand(pricedEntry, bandId));
          }
        }
        const usageText = buckets
          ? `${compactTokens(totalTokens(buckets), TABLE_M_TOKEN_DECIMALS)} · ${cost === null ? '—' : formatCurrencyAmount(cost, currency)}`
          : '—';
        const isDefault = key === '*';
        const isExpanded = expanded.has(key) && Boolean(entry.schedule);
        return h(
          React.Fragment,
          { key },
          h(
            'span',
            { className: 'dsh-token-cost-row' },
            h(
              'span',
              { className: 'dsh-token-cost-model', title: key },
              isDefault ? t('dialog.default') : keyLabel(key, t, catalogValue),
            ),
            cellInput(key, 'cacheRead', `${key} ${t('dialog.cachedInput')}`),
            cellInput(key, 'input', `${key} ${t('dialog.input')}`),
            cellInput(key, 'output', `${key} ${t('dialog.output')}`),
            h('span', { className: 'dsh-token-cost-usage' }, usageText),
            h('span', { className: 'dsh-token-cost-rule-controls' },
              h('button', {
                type: 'button',
                className: 'dsh-token-cost-button dsh-token-cost-band-toggle',
                'aria-label': t('dialog.addRule'), title: t('dialog.addRule'),
                onClick: () => addRule(key),
              }, '+'),
              entry.schedule
                ? h('button', {
                    type: 'button', className: 'dsh-token-cost-mini',
                    'aria-label': t('dialog.rules'), title: t('dialog.rules'),
                    'aria-expanded': isExpanded,
                    onClick: () => toggleRules(key),
                  }, isExpanded ? '▴' : '▾')
                : null,
            ),
            isDefault
              ? h('span', null)
              : h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsh-token-cost-remove',
                    'aria-label': t('dialog.remove'),
                    title: t('dialog.remove'),
                    onClick: () => removeRow(key),
                  },
                  '×',
                ),
          ),
          isExpanded
            ? rulePanel(key, entry)
            : null,
        );
      });

      const editorEntry = ruleEditor ? draft.entries[ruleEditor.key] : null;
      const editorSchedule = editorEntry && editorEntry.schedule;
      const editorIndex = editorSchedule && ruleEditor
        ? editorSchedule.bands.findIndex((band) => band.id === ruleEditor.id) : -1;
      const editorBand = editorIndex >= 0 ? editorSchedule.bands[editorIndex] : null;
      const ruleEditorElement = editorBand
        ? h(RuleEditorDialog, {
            key: `${ruleEditor.key}\u0001${ruleEditor.id}`,
            modelLabel: ruleEditor.key === '*' ? t('dialog.default')
              : keyLabel(ruleEditor.key, t, catalogValue),
            band: editorBand,
            index: editorIndex,
            bands: editorSchedule.bands,
            schedule: editorSchedule,
            priceDraft: editorEntry.bandPrices[ruleEditor.id] || emptyPriceDraft(),
            bandPrices: editorEntry.bandPrices,
            now,
            t,
            onApply: (next) => applyRuleEdit(ruleEditor.key, ruleEditor.id, next),
            onMove: (delta) => moveRule(ruleEditor.key, editorIndex, editorIndex + delta),
            onClose: () => setRuleEditor(null),
          })
        : null;

      return h(
        React.Fragment,
        null,
        h(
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
                h('span', null, t('dialog.rules')),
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
              preview && preview.bandSummaries && preview.bandSummaries.length > 1
                ? h(
                    'div',
                    { className: 'dsh-token-cost-preview-meta' },
                    preview.bandSummaries.map((band) =>
                      `${band.label} ${formatCurrencyAmount(band.cost === null ? 0 : band.cost, currency)}`
                        + `（${compactTokens(band.total)}）${band.cost === null ? ' ' + t('pill.unpriced') : ''}`,
                    ).join(' · '),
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
        ),
        ruleEditorElement,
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
      const pricing = React.useMemo(() => pricingOf(currentStore), [currentStore]);
      const scopeKind = scope.kind;
      const scopeTurn = scope.turn;
      const data = React.useMemo(
        () => buildData(projection, scope, usage, route, pricing, t, catalogValue),
        [projection, scopeKind, scopeTurn, usage, route, pricing, t, catalogValue],
      );

      const computePos = () => {
        const rect = anchorRef.current && anchorRef.current.getBoundingClientRect();
        if (!rect) return null;
        // 740px table min-width + 14px × 2 padding + 0.5px × 2 border.
        const width = Math.min(770, window.innerWidth - 24);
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
      const pricingNote = hasSchedule(currentStore) ? ` ${t('pill.bandPricing')}` : '';
      const reviewNote = data.review ? ` ${t('pill.autoReview')}` : '';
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
              'aria-label': `${summary}${pricingNote}${reviewNote}`,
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
            pricingOf(currentStore),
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
