/* 临时冒烟测试：在最小 DOM/GM mock 下真实执行用户脚本（跟随系统版） */
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const path = require('path');

const CODE = fs.readFileSync(path.join(__dirname, 'bilibili-auto-dark.user.js'), 'utf8');
const KEY_CFG = 'bili_auto_dark_cfg';
const KEY_STATE = 'bili_auto_dark_state';

function makeEl(tag) {
  const classes = new Set();
  const attrs = {};
  const props = {};
  const elListeners = {};
  const el = {
    tagName: tag || 'div', children: [], hidden: false, value: '', checked: false, innerHTML: '', textContent: '',
    classList: {
      add: c => classes.add(c), remove: c => classes.delete(c), contains: c => classes.has(c),
      toggle: (c, on) => { if (on === undefined) on = !classes.has(c); on ? classes.add(c) : classes.delete(c); return on; },
      _set: classes
    },
    style: {
      setProperty: (k, v) => { props[k] = v; }, removeProperty: k => { delete props[k]; },
      getPropertyValue: k => props[k] || '', _props: props
    },
    setAttribute: (k, v) => { attrs[k] = String(v); }, getAttribute: k => (k in attrs ? attrs[k] : null),
    removeAttribute: k => { delete attrs[k]; }, appendChild: c => { el.children.push(c); return c; },
    remove: () => {},
    addEventListener: (t, fn) => { (elListeners[t] = elListeners[t] || []).push(fn); },
    _listeners: elListeners,
    _attrs: attrs
  };
  return el;
}

function run(opts) {
  opts = opts || {};
  const now = opts.fixedTime || new Date(2026, 10, 7, 20, 30, 0).getTime();
  class FakeDate extends Date {
    constructor(...a) { if (a.length === 0) super(now); else super(...a); }
    static now() { return now; }
  }

  const jar = Object.assign({}, opts.cookies);
  const gmValues = {};
  if (opts.cfg) gmValues[KEY_CFG] = JSON.stringify(opts.cfg);
  if (opts.state) gmValues[KEY_STATE] = JSON.stringify(opts.state);
  const gmCalls = { set: {}, setCount: {}, change: {}, menu: [], style: [] };
  const mediaHandlers = [];
  const observers = [];
  let systemDark = !!opts.systemDark;

  const html = makeEl('html');
  const body = makeEl('body');
  const head = makeEl('head');
  const cssMap = opts.cssMap === false ? null : makeEl('link');
  if (cssMap) cssMap.setAttribute('href', opts.cssMapHref || 'https://s1.hdslb.com/bfs/seed/jinkela/short/bili-theme/light.css');
  const badEls = new Map();
  const dispatchedEvents = [];

  const document = {
    documentElement: html, body: body, head: head, readyState: 'loading', hidden: false,
    listeners: {},
    addEventListener: (t, fn) => { (document.listeners[t] = document.listeners[t] || []).push(fn); },
    dispatchEvent: ev => { dispatchedEvents.push(ev); return true; },
    getElementById: id => {
      if (id === '__css-map__') return cssMap;
      if (typeof id === 'string' && id.startsWith('bad-')) {
        if (!badEls.has(id)) badEls.set(id, makeEl('div'));
        return badEls.get(id);
      }
      return null;
    },
    createElement: t => makeEl(t),
    querySelector: () => null,
    querySelectorAll: () => []
  };
  Object.defineProperty(document, 'cookie', {
    get: () => Object.keys(jar).map(k => k + '=' + jar[k]).join('; '),
    set: v => { const m = /^([^=]+)=([^;]*)/.exec(v); if (m) jar[m[1]] = m[2]; }
  });

  const timers = [];
  let timerId = 0;
  const sandbox = {
    document, console,
    Date: FakeDate,
    CustomEvent: class { constructor(type, init) { this.type = type; Object.assign(this, init); } },
    MutationObserver: class {
      constructor(fn) { this.fn = fn; this.observed = false; observers.push(this); }
      observe() { this.observed = true; }
      disconnect() { this.observed = false; }
    },
    localStorage: { _m: {}, getItem(k) { return this._m[k] ?? null; }, setItem(k, v) { this._m[k] = String(v); } },
    sessionStorage: { _m: {}, getItem(k) { return this._m[k] ?? null; }, setItem(k, v) { this._m[k] = String(v); } },
    location: { reload() { sandbox.__reloaded = (sandbox.__reloaded || 0) + 1; } },
    GM_getValue: (k, d) => (k in gmValues ? gmValues[k] : d),
    GM_setValue: (k, v) => { gmValues[k] = v; gmCalls.set[k] = v; gmCalls.setCount[k] = (gmCalls.setCount[k] || 0) + 1; },
    GM_addValueChangeListener: (k, fn) => { gmCalls.change[k] = fn; },
    GM_addStyle: css => gmCalls.style.push(css),
    GM_registerMenuCommand: (label, fn) => gmCalls.menu.push(label),
    setTimeout: (fn, ms) => { const id = ++timerId; timers.push({ id, fn, ms: ms || 0 }); return id; },
    clearTimeout: id => { const i = timers.findIndex(t => t.id === id); if (i >= 0) timers.splice(i, 1); },
    setInterval: () => ++timerId,
    clearInterval: () => {}
  };
  sandbox.window = sandbox;
  sandbox.window.matchMedia = q => ({
    media: q, get matches() { return systemDark; },
    addEventListener: (t, fn) => { if (t === 'change') mediaHandlers.push(fn); },
    addListener: fn => mediaHandlers.push(fn)
  });
  sandbox.window.addEventListener = () => {};
  sandbox.globalThis = sandbox;

  vm.createContext(sandbox);
  vm.runInContext(CODE, sandbox, { filename: 'bilibili-auto-dark.user.js' });
  // 只触发 0ms 兜底回调（whenHtml），不推进 350/900ms 的 finishReady
  timers.filter(t => t.ms === 0).forEach(t => t.fn());

  return {
    api: sandbox.__BiliAutoDark, jar, html, cssMap, head, gmCalls, sandbox, timers, observers, dispatchedEvents,
    setSystemDark: dark => { systemDark = !!dark; },
    fireReady: () => {
      (document.listeners.DOMContentLoaded || []).slice().forEach(fn => fn());
      timers.slice().forEach(t => t.fn());
    },
    fireMediaChange: dark => {
      systemDark = !!dark;
      mediaHandlers.forEach(fn => fn({ matches: systemDark, media: '(prefers-color-scheme: dark)' }));
    },
    fireChange: (key, value) => gmCalls.change[key] && gmCalls.change[key](key, null, value)
  };
}

const results = [];
function test(name, fn) {
  try { fn(); results.push('PASS  ' + name); }
  catch (e) { results.push('FAIL  ' + name + ' :: ' + e.message); process.exitCode = 1; }
}

test('系统浅色：Cookie、DOM 标记、localStorage 全部对齐', () => {
  const r = run({ systemDark: false });
  assert.equal(r.jar.theme_style, 'light');
  assert.equal(r.api.state.theme, 'light');
  assert.equal(r.html.classList.contains('bili_dark'), false);
  assert.equal(r.html.classList.contains('dark'), false);
  assert.equal(r.html.getAttribute('data-theme'), null);
  assert.equal(r.html.style.getPropertyValue('color-scheme'), 'light');
  assert.equal(r.sandbox.localStorage.getItem('theme_style'), 'light');
  assert.ok(r.gmCalls.set[KEY_STATE], '状态应持久化');
});

test('系统深色：所有深色开关打开且压住白底', () => {
  const r = run({ systemDark: true });
  assert.equal(r.jar.theme_style, 'dark');
  assert.equal(r.html.classList.contains('bili_dark'), true);
  assert.equal(r.html.classList.contains('dark'), true);
  assert.equal(r.html.getAttribute('data-theme'), 'dark');
  assert.equal(r.html.getAttribute('data-dark-theme'), 'dark');
  assert.equal(r.html.style.getPropertyValue('color-scheme'), 'dark');
  assert.equal(r.html.style.getPropertyValue('background-color'), '#17181a');
});

test('主题 CSS map 由 light.css 切换到 dark.css', () => {
  const r = run({ systemDark: true });
  assert.ok(/\/dark\.css$/.test(r.cssMap.getAttribute('href')), r.cssMap.getAttribute('href'));
  assert.ok(r.head.children.some(c => (c.getAttribute('href') || '').includes('dark.css')), '应有预热 link');
});

test('系统主题实时变化：浅 -> 深 -> 浅，无需刷新', () => {
  const r = run({ systemDark: false });
  assert.equal(r.jar.theme_style, 'light');
  r.fireMediaChange(true);
  assert.equal(r.jar.theme_style, 'dark');
  assert.equal(r.html.classList.contains('dark'), true);
  assert.equal(r.api.state.reason, '跟随系统');
  r.fireMediaChange(false);
  assert.equal(r.jar.theme_style, 'light');
  assert.equal(r.html.classList.contains('dark'), false);
});

test('策略收敛为唯一「跟随系统」：无模式配置、无可预测的下次切换', () => {
  const r = run({});
  assert.equal('mode' in r.api.config, false);
  assert.equal('start' in r.api.config, false);
  assert.equal('lat' in r.api.config, false);
  assert.equal(r.api.desired().reason, '跟随系统');
  assert.equal(r.api.desired().next, null);
  assert.equal(r.api.desired().theme, 'light');
});

test('手动 apply 切换主题会同步 Cookie 与 DOM', () => {
  const r = run({ systemDark: false });
  r.api.apply('dark');
  assert.equal(r.jar.theme_style, 'dark');
  assert.equal(r.html.classList.contains('bili_dark'), true);
  assert.equal(r.api.state.theme, 'dark');
  r.api.apply('light');
  assert.equal(r.jar.theme_style, 'light');
  assert.equal(r.html.classList.contains('bili_dark'), false);
});

test('手动接管与恢复自动', () => {
  const r = run({ systemDark: true, cfg: { manualHold: '30' } });
  r.api.override('light');
  assert.equal(r.api.state.override.theme, 'light');
  assert.equal(r.jar.theme_style, 'light');
  assert.equal(r.html.classList.contains('dark'), false);
  r.api.resume();
  assert.equal(r.api.state.override, null);
  assert.equal(r.jar.theme_style, 'dark');
});

test('接管到「系统主题下次变化」：变化后立即恢复自动', () => {
  const r = run({ systemDark: true, cfg: { manualHold: 'next' } });
  r.api.override('light');
  assert.ok(r.api.state.override);
  r.fireMediaChange(false);
  assert.equal(r.api.state.override, null);
  assert.equal(r.jar.theme_style, 'light');
});

test('固定时长接管期间，系统主题变化不打扰用户', () => {
  const r = run({ systemDark: true, cfg: { manualHold: '30' } });
  r.api.override('light');
  r.fireMediaChange(false);
  assert.equal(r.api.state.override.theme, 'light');
  assert.equal(r.jar.theme_style, 'light');
});

test('跨标签状态同步：远端状态生效且不回写覆盖', () => {
  const r = run({ systemDark: false });
  r.fireChange(KEY_STATE, JSON.stringify({ theme: 'dark', reason: '跟随系统', override: null, updatedAt: r.api.state.updatedAt + 5000 }));
  assert.equal(r.api.state.theme, 'dark');
  assert.equal(r.jar.theme_style, 'dark');
  assert.equal(r.html.classList.contains('bili_dark'), true);
});

test('总开关 enabled：停用后脚本完全待机', () => {
  const r = run({ systemDark: true });
  assert.equal(r.api.config.enabled, true);
  r.api.setEnabled(false);
  assert.equal(r.api.config.enabled, false);
  const before = r.jar.theme_style;
  r.api.apply('light');            // 停用时手动 apply 也应被忽略
  assert.equal(r.jar.theme_style, before);
  r.fireMediaChange(false);        // 系统主题变化也不生效
  assert.equal(r.jar.theme_style, before);
});

test('重新启用后立刻按系统偏好对齐', () => {
  const r = run({ systemDark: true });
  r.api.setEnabled(false);
  r.fireMediaChange(false);
  r.api.setEnabled(true);
  assert.equal(r.jar.theme_style, 'light');
  assert.equal(r.html.classList.contains('dark'), false);
});

test('跨标签配置同步：远端停用会更新本地', () => {
  const r = run({ systemDark: true });
  r.fireChange(KEY_CFG, JSON.stringify(Object.assign({}, r.api.config, { enabled: false })));
  assert.equal(r.api.config.enabled, false);
  r.api.apply('light');
  assert.equal(r.jar.theme_style, 'dark');
});

test('油猴菜单与调试接口就绪', () => {
  const r = run({});
  assert.equal(r.gmCalls.menu.length, 2);
  assert.ok(r.api && typeof r.api.tick === 'function' && typeof r.api.panel === 'function');
  assert.ok(typeof r.api.setEnabled === 'function' && typeof r.api.injectMenu === 'function');
  assert.ok(r.gmCalls.change[KEY_CFG] && r.gmCalls.change[KEY_STATE]);
});

test('boot 阶段忽略过期持久化主题，一次性按当前系统偏好对齐', () => {
  const r = run({
    systemDark: true,
    state: { theme: 'light', reason: '跟随系统', override: null, updatedAt: 1000 }
  });
  assert.equal(r.api.state.theme, 'dark');
  assert.equal(r.jar.theme_style, 'dark');
  assert.equal(r.html.classList.contains('dark'), true);
  assert.equal(r.html.style.getPropertyValue('background-color'), '#17181a');
  assert.equal(r.gmCalls.setCount[KEY_STATE], 1);
});

test('页面就绪后无 #__css-map__ 时不会泄露新的 cssMapWatcher', () => {
  const r = run({ systemDark: false, cssMap: false });
  r.fireReady();
  const countBefore = r.observers.length;
  r.api.apply('dark');
  assert.equal(r.observers.length, countBefore);
});

test('finishReady 尊重总开关停用状态且在接管期间使用接管主题', () => {
  const disabledRun = run({ systemDark: true, cfg: { enabled: false } });
  disabledRun.fireReady();
  assert.equal(disabledRun.html.classList.contains('bili-auto-dark-ready'), false);
  assert.equal(disabledRun.html.style.getPropertyValue('color-scheme'), '');

  const overrideRun = run({ systemDark: true, cfg: { manualHold: '30' } });
  overrideRun.api.override('light');
  overrideRun.fireReady();
  assert.equal(overrideRun.html.classList.contains('bili-auto-dark-ready'), true);
  assert.equal(overrideRun.html.style.getPropertyValue('color-scheme'), 'light');
});

test('manualHold=next 在跨会话或静默系统变化时于 boot/tick 自动结束接管', () => {
  const fixedTime = new Date(2026, 10, 7, 20, 30, 0).getTime();
  const booted = run({
    fixedTime,
    systemDark: true,
    cfg: { manualHold: 'next' },
    state: {
      theme: 'dark',
      reason: '手动接管',
      override: { theme: 'dark', until: fixedTime + 3600000, baseSystem: 'light' },
      updatedAt: fixedTime - 1000
    }
  });
  assert.equal(booted.api.state.override, null);
  assert.equal(booted.jar.theme_style, 'dark');

  const silentTick = run({ systemDark: true, cfg: { manualHold: 'next' } });
  silentTick.api.override('light');
  assert.ok(silentTick.api.state.override);
  silentTick.setSystemDark(false);
  silentTick.api.tick();
  assert.equal(silentTick.api.state.override, null);
  assert.equal(silentTick.jar.theme_style, 'light');
});

test('停用状态下调用 override 不会写入手动接管', () => {
  const r = run({ systemDark: true, cfg: { enabled: false } });
  const ok = r.api.override('light');
  assert.equal(ok, false);
  assert.equal(r.api.state.override, null);
});

test('就绪前停用总开关立即清除首屏覆盖层', () => {
  const r = run({ systemDark: true });
  assert.equal(r.html.getAttribute('data-bili-auto-dark-early'), '1');
  assert.equal(r.html.style.getPropertyValue('background-color'), '#17181a');
  r.api.setEnabled(false);
  assert.equal(r.html.getAttribute('data-bili-auto-dark-early'), null);
  assert.equal(r.html.style.getPropertyValue('background-color'), '');
});

test('boot 阶段注入 EARLY_CSS 覆盖 #app::before 与核心深色 CSS 变量', () => {
  const r = run({ systemDark: true });
  const earlyCss = r.gmCalls.style.find(s => s.includes('#app::before'));
  assert.ok(earlyCss, '应通过 GM_addStyle 注入 EARLY_CSS');
  assert.ok(earlyCss.includes('--bg1: #17181a'), '应预埋 --bg1 变量');
  assert.ok(earlyCss.includes('--graph_bg_regular: #232527'), '应预埋 --graph_bg_regular 变量');
});

test('ready 态 html.bili-auto-dark-ready.dark 不强制设置 background-color 以免截断 body 背景传播', () => {
  const r = run({ systemDark: true });
  const earlyCss = r.gmCalls.style.find(s => s.includes('#app::before'));
  const m = earlyCss.match(/html\.bili-auto-dark-ready\.dark\s*\{([^}]*)\}/);
  assert.ok(m, '应包含 html.bili-auto-dark-ready.dark 规则');
  assert.ok(!/background(?:-color)?\s*:/i.test(m[1]), 'ready 态不应强制覆盖 html background-color: ' + m[1]);
  assert.ok(/color-scheme\s*:\s*dark/i.test(m[1]), 'ready 态应保留 color-scheme: dark');
});

test('swapCssMap 支持 light_all/dark_all 重写并在已匹配未加载完成时监听 load', () => {
  const rAll = run({
    systemDark: true,
    cssMapHref: 'https://s1.hdslb.com/bfs/seed/jinkela/short/bili-theme/light_all.css'
  });
  assert.ok(/\/dark_all\.css$/.test(rAll.cssMap.getAttribute('href')), rAll.cssMap.getAttribute('href'));

  const rMatch = run({
    systemDark: true,
    cssMapHref: 'https://s1.hdslb.com/bfs/seed/jinkela/short/bili-theme/dark.css'
  });
  assert.ok(Array.isArray(rMatch.cssMap._listeners.load) && rMatch.cssMap._listeners.load.length >= 1, '已匹配且无 sheet 时应监听 load');
});

test('applyTheme 派发 B 站官方 biliThemeChange 事件', () => {
  const r = run({ systemDark: false });
  r.dispatchedEvents.length = 0;
  r.api.apply('dark');
  const ev = r.dispatchedEvents.find(e => e.type === 'biliThemeChange');
  assert.ok(ev, '应派发 biliThemeChange 事件');
  assert.equal(ev.detail.theme, 'dark');
});

console.log(results.join('\n'));
console.log(results.every(x => x.startsWith('PASS')) ? '\nALL PASSED' : '\nHAS FAILURES');
