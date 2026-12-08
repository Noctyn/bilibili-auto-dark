// ==UserScript==
// @name         B站夜间模式 · 跟随系统
// @name:en      Bilibili Auto Dark Mode (Follow System)
// @namespace    https://github.com/Noctyn/bilibili-auto-dark
// @version      1.3.2
// @description  跟随系统深浅色自动切换 B 站官方深色模式；开关集成在 B 站头像菜单的主题子菜单里，零闪烁、尊重手动切换、跨标签同步
// @description:en Automatically switches Bilibili's official dark mode to follow system theme; integrated into Bilibili's avatar theme submenu with zero flicker, respecting manual overrides and cross-tab sync.
// @author       Noctyn
// @license      MIT
// @homepageURL  https://github.com/Noctyn/bilibili-auto-dark
// @supportURL   https://github.com/Noctyn/bilibili-auto-dark/issues
// @updateURL    https://raw.githubusercontent.com/Noctyn/bilibili-auto-dark/main/bilibili-auto-dark.user.js
// @downloadURL  https://raw.githubusercontent.com/Noctyn/bilibili-auto-dark/main/bilibili-auto-dark.user.js
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAANK0lEQVR4nORbe3AV1Rn/zn0lEHLD4wblYX2FYEARiIbkxgJVFG21dtqxtSIto9OZ1owwImPtdDrTzlhnOhVG6/BfdVoB26kd27HqtGrtiAZDChIegTSEN5QCIZAbMLnP03N295z9ztmzl3tvAjL6y2x299uzu+d7f+ecuwH4giMERYJSStguwDbibJcDqLPlCCG0mBsLZoAxHmpuvn3xYHLwrnQq2ZDJ5moYLcY2Q18Iv0Hu/OjEolLv7ZJOMAHR1faBAOkNBIM9kUhZe1m47J0tW1r/wQSRgQJwQQEwBoNNzV9uSQycb8mkM7XZbFZvYT2GCwJ1FxSGTXSHogqiMIaV92rXA4RAKBLurhxTsfaTLe1rmSD0DisgeRgnzQsXNSb6zqxJplKNuVxOXNA0q/bMj67tVELBFqHRrfs0wTt0LohIpLxt3Njoys2bW9v8XMMoAPbQQEPj/IcGBhLr0uk0kJFm2ESX7y5BELg/6lUIBYMQraxa2tHR/ioTQk677BUA1zxjfkki0b8uk8lob7JN3adnl8zn7WZmF8AuJ54WCoWgqnIME8LWDboleAQQX3BHU9+p3k2ZTDovwy5DBoahUA0X7vOcTsCrYe/7vHR+HxdCdSwWb2/f9DFuFlDvocFEX98abvb8fs48tQ/ksXPqdEmnU0EFkPeBz7NAe654nt1rhWYR1OdQrU+g91MIxTlPMZ76zpxZw3n0FQCP9slUuhHTCA8AbLOSvmIvdhngXJYUWR6gKsFEJ/ICJrgk4vxprxNvRW3Rw0Q/QYNDT7FgfvPchhajAHie56lORntp6kiiVNCxNlWL4CcNE6Z46fI++1BYj6CDRsea51tDbKr9PnDdRGgYKLJGDx3kPst4O5dItHBePQLgRU4mna5FYgMpYB/NmzS87rYHYP1t34blNzQ596k6ubCGiaZhgFfnPwh/mP9dWD6j2aBhH80jy8W9SGcytXNumbdYEQCP/LzCy2ZzeX0eIH8s4IR5sausBz/OBLCu+QFvLADd52len19+QxzmVdvPXFHX7PV5UP0exwJQrNc+5oVcKpm8yynppQUEeHlrC640nxcWsbn3iLyDC+PxuibXd40+T3wtYvmMOKxgWgePZg2ax51Fmlc6K2JBMtUgeBcCILy2B02ahfo8pr/YpWQZW4MTrira5zmNaxzjhd2tRfk8pguG+C6dzdQIuUkB8IGNrmEkOl+fV3aWBRyF32hC4FZQjM/zjfu8zvwLe1qhWJ/XTZnYzMZ0AZjzqsnnqerz8hqivbhnk9cVWEww+jx1LUnkeez3HG2nDsPzuz+6oM/rscVUn/DjXI7KZyt1ANIDCJV7YoEjVoJErMjXob+4R3OFurglCKJGDleNjm9zs9f9/qGNfwRvFxT9a7GA6AbqWppmOsQWIg1Pr5uVsmp/ateqlIIGURfYN40ORWD+xGtgzoRJMHlU1Bp96airqoapo6vkeSKdhM1MmyaIkvXOydMU+tHz/bC7/4SnIdfiscEEfNJ7DN473gPJrF266x2n4gZE52XxoYM9ERbw014BKG8yC2LZ9XPhxzMXQNDA9GeBLM3Bs9vfh5f3bjEyzIHpWADulJj0ee3pyCKi4TL45Zw74e7JtXA5IUgC8LPZi6CeVYtP/fttOMcsTVSLoPCDq1IbrgCkP2suIH2eGpnvTw/B3kSvVWZ63odQwVzmfCYFhcBqm/Zra78hFAjAtGg1VEXK5ZWvTr3B2j+26S8y1lCiCkLPH1IAIlq6jbHPU/g+M3vMPGf8uc4P4bXDO2CkwQYt1lYIHp52C/zk5jukILgQHpl2K7zU3a6045q31EtVC5BZIF/+LwuG4OkbF8grnPllra9dFOY5CmWeYz3z+++8/wr0p4Yk7aezb4eKcETL/0oRI6HVAWDMq1+54lol4HHN70mchIuBYpgX2NV3HJ7t+Kc85zFh4ZXXu3UDqgu0EIDrAFwzq7X7HDa8FeDav1ia5yhFABwberYoVjDX6bNf/hdAAnCzACqdLdrkUZWyFQ94FwulMi/Q3X9KHk8ZHTVq3j8LSJ9Xoybf4SInm8tBsSCBIFTE74GymQ0wuKsdPm1909gOCyAeb7L2m9QpvLzIULdvQWJrXskC3BCobxagnghp09WX+KU5P1Te/i0Y9+AKVkRMgP6//a4g5jniTcULALR+4gldCroV2JACED7vzBOAYHU4td6Epasget8jwMce6dMnoH/Dr33bYgGsenIlrFr1pDx/bvUaKAm880r+R3WBA9cCZBWou0CxOrdRdd8yi/ks4z7LHjHQ+pZv23zMi+OShIC1LQYbGjtKFjCUATq1IISrJ8P4pU9ZjOecLd293bc9FgBn9MpJU6Tp8+PhWIDIAnIiSYMyFqDKWMBUSxeGCub3GcY1Zzxr7ZkVnDtjbOsX+Z9bvRrim5pgOJDR3z4Du6al5higFEpOLLAshhQvgfI5C6TmeVzmy7OkYpyxrZ8AuAWUGgAF1CyA5yFcuC6AIqTIBjhyFoPglBpL8xmWMq0YwDZSM8vTbrh5/0JQKz9U56A2rgCQz5vm7opBLhi2NG+5ALVdITjvHk+7QgQwvWoirLxpgbUvFr6z2ohqnhPEOdOdBi4Yqb5TtvYpdSyB7aMxCD7whNumQO0/OWsBE8BCa18s5FwlaHOG1DAaBFwz26fgnhZnAqn/bHW0D0osgMXfY+PVR+02BQpg9xl70LX99HEoBWjq0rhShUphpHnQ839xFpD8+O9QVr/IEoBwAbseYNv9j0HuqhkAb70E0KWO2bO1t7J/aQju65C053d9YG2lQZ3hovK/KQsIiGzgRM1SCqHUlneBdG4GUjfPsQAqBWFtsxcCYSad7e+F3IlD9vXYl4Ae3Quj1zwKIwd3bEOVQsi1ACUGCJ9XV2pKqwRTv38G0sx8+eAp42QCsWUsGosRY8ZD5rrZkL5uDrCVKShf/3MYHlR151t7EHBnhJD/q1mgtNEAPXkYsmt+CNlDe6TmLRdAcSHrbOTQbhj9/A8gcPIIDA9q9sI+Tzx0G9pYgMpjHAtKswGGY/uAPLMEYNHDkIvfD9krrmEW4LoE/e8+CG/8M0TefQVGBtgC1LGN6wJqFkCjQWf87A6f7B0d3oiQI/jeesi+/TJQVg0GYlMsswuyBY3AmRMwstDWj/Bo0LlENRNQLQD5PNb6QCYpj8eXjYaSu8cZdpgerlBNwH0bYFN3rhVwqNYhEPA8Bf8+wOlmd787DVbLCprrWfAqBsVMc5eKaWwZbjrbBLr6nUlbn/wv4B0LyKgJ0iI2/u+ActOPahuhGFxs5jmeuFGtFD84vt8ZAuCZroLGAq7mbcER6EqcYouaboS+d2odPD1jIRSCS8H8L+rvhq9fPVOet508BHvOnnC5wOsD2ljAOydoRUsnZ4IrrdWdG+FPC5fIG5fV1EN84tXw18O7oPPsSUjnskrQEchoS1xKPQJQbJEpEWYTrTeNnwTfvHaWYvocv9r+L5TRJDvyhbi0EavDoZraGcfTqVTM0x/0oCWsaHlm7mK4nPF0+1uwvmerOfiBzU4kEu49euTgJP6TeuEClP/eXviM9BtsBex4w/4OWLH5DRZhk3C5IcEWRVpaX4d1fInc4PN41jsQDPQ4DaQL5Moi4fbk4GAjdfyFoOLZnhmy6W8c3g0fnjhgLUB+g/kd/gHEZ4Gj58/C6wd3wm+72qAvOQiuh9uax/nfnvWmUB4p46Mwa4Aq40F9fcPXek/3velZ+NDGAhTT2d1cAJOUX4h42+f3eZqXTk109kA+vjj+aQKOnDurtgdZ8BlfGGDL6pOurL63o6PDmqYmLj80NG36jM7kULLW3PE8gjDRfRijeegEfBgGfTSH6OopeH1evbEsUtZ95MiBmeKTGrQ8TjKVFWPWEiYhmT/Fm1EswCMr2Qa0SlJbi8u3RodnoNzanaL7EF20xXT3wKUD9nnRO1v7FdExa/H3RESTVrB2+syPhoaGGi+VhiUd9BcUqmF/uvB5gfJR5W2HD+6/DX9HpP5Mjl0YN3bsSv6ZiZsFqCpRmSVAjq09820+mqdGOhqjK89RNaz+/g888xY6HUDtE/9h1Njo2JX6R1SesQD/wCgaHbs0HBIJgsiK0POLS3kgJxJQFYlml9VhOqjr9ajqdOgEz0uKpxG1De6b3QVinLrg9HA4DNHKyqU7dnzS5rkOBjCJBW6aXf/QucSA9dGUck0/GikXKDnI+dO5QLjmOfNdXZ3Gj6a8o0GwpJbb2bF1w8Tq6vioUaPaWJHkXMBjKj8N+/0i0x1sYA3LcaeqWEC2AvlmdQmmIxMIBgOWz8cmxOKM+Q0m5rWum8ED481zb2kZSJxrYdZQm9M+nKQiYTp1wYUtwm7vtQjVBFyL8AZhm+wxGQs80odC4e4xLNp3de4s/cNJHbxO4F9apAaH7kqmUg2ZbLaGFVMxmvM0NJiy4fO2vIJQH+fjI+7rCP90NtDDK7yKivJ3tm3bNnKfzuqgX9SPpz+v+D8AAAD//wa0N5EAAAAGSURBVAMAt664uXuAQr8AAAAASUVORK5CYII=
// @match        *://*.bilibili.com/*
// @match        *://bilibili.com/*
// @exclude      *://api.bilibili.com/*
// @exclude      *://passport.bilibili.com/*
// @run-at       document-start
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// ==/UserScript==

/*
 * 使用说明
 * --------
 * 1. 安装到 Tampermonkey / Violentmonkey / 脚本猫，打开任意 B 站页面。
 * 2. 脚本唯一策略：跟随操作系统 / 浏览器的深浅色偏好（prefers-color-scheme），
 *    系统主题一变，当前页面立即跟着变，无需刷新，也不提供其它切换规则。
 * 3. 入口在 B 站顶栏头像下拉的「主题」子菜单里：与官方「深色 / 浅色」并列的
 *    「跟随系统」开关，点击即可启用 / 停用自动跟随；脚本不再有任何自定义悬浮按钮。
 *    高级设置从油猴菜单「夜间模式设置」打开。
 * 4. 手动点击 B 站自带的深浅色开关时，脚本会自动让位进入「手动接管」，
 *    不会把你刚点亮的页面又改回去；接管时长可在面板里设置，也可一键恢复自动。
 *
 * 实现要点
 * --------
 * B 站官方主题由 Cookie `theme_style=dark|light` 决定（服务端据此下发主题 CSS），
 * 页面运行时的状态则体现在 html.bili_dark / html.dark / data-theme / data-dark-theme、
 * localStorage.theme_style，以及 #__css-map__ 指向的 bili-theme/(light|dark).css。
 * 本脚本在 document-start 阶段一次性对齐以上全部开关，用 MutationObserver 守护
 * SPA 路由切换时框架对根节点的重写，并通过 matchMedia 的 change 事件实时跟随系统。
 * 首屏在官方主题 CSS 到达前，用 important 同时覆盖 html / body / #app 的底色与文字色，
 * 就绪后撤掉覆盖层交还站点样式（已用真实浏览器逐帧采样验证无白帧）。
 *
 * 原生菜单集成按「深色 / 浅色」文案定位子菜单，不依赖易变的 class 名；
 * 注入行复制官方条目的 className 与计算样式，因此会跟着 B 站的菜单外观走。
 *
 * 调试：油猴沙箱作用域内可用 window.__BiliAutoDark（非页面 window）
 * （desired / apply / override / resume / setEnabled / injectMenu / tick / panel / config / state）。
 */

(function () {
  'use strict';

  /* ==================== 常量与默认配置 ==================== */

  const TAG = '[BiliAutoDark]';
  const COOKIE_THEME = 'theme_style';
  const COOKIE_THEME_RE = /(?:^|;\s*)theme_style=([^;]*)/;
  const KEY_CFG = 'bili_auto_dark_cfg';
  const KEY_STATE = 'bili_auto_dark_state';
  const KEY_RELOAD = 'bili_auto_dark_last_reload';
  const CLASS_LEGACY = 'bili_dark';          // 旧版 / 内测版触发类
  const CLASS_NEW = 'dark';                 // 新版触发类
  const THEME_ATTRS = ['data-theme', 'data-dark-theme'];
  const CLASS_READY = 'bili-auto-dark-ready';
  const EARLY_BG_DARK = '#17181a';
  const EARLY_BG_LIGHT = '#ffffff';
  const EARLY_FG_DARK = '#e3e5e7';
  const EARLY_FG_LIGHT = '#18191c';
  const EARLY_PROPS = ['background-color', 'color', 'color-scheme'];
  const EARLY_MARK = 'data-bili-auto-dark-early';
  const FOLLOW_MARK = 'data-bili-auto-dark-follow';
  const REASON_SYSTEM = '跟随系统';
  const REASON_MANUAL = '手动接管';
  const FALLBACK_HOLD = 12 * 3600000;        // system 模式无可预测的切换点，接管兜底 12 小时

  const DEFAULTS = {
    enabled: true,         // 跟随系统总开关（对应 B 站主题子菜单里的开关）
    manualHold: 'next',    // next（系统主题下次变化）| 30 | 120 | forever
    antiFlicker: true,
    reloadOnSwitch: false,
    debug: false
  };

  /* ==================== GM API 轻量封装 ==================== */

  const gm = {
    get(key, fallback) {
      try { return typeof GM_getValue === 'function' ? GM_getValue(key, fallback) : fallback; }
      catch (_) { return fallback; }
    },
    set(key, value) {
      try { if (typeof GM_setValue === 'function') GM_setValue(key, value); } catch (_) {}
    },
    style(css) {
      try { if (typeof GM_addStyle === 'function') GM_addStyle(css); } catch (_) {}
    },
    menu(label, fn) {
      try { if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand(label, fn); } catch (_) {}
    },
    onChange(key, fn) {
      try {
        if (typeof GM_addValueChangeListener === 'function') GM_addValueChangeListener(key, fn);
      } catch (_) {}
    }
  };

  function log() {
    if (!cfg || !cfg.debug) return;
    try { console.log.apply(console, [TAG].concat(Array.prototype.slice.call(arguments))); } catch (_) {}
  }

  /* ==================== 工具 ==================== */

  function safeParse(raw, fallback) {
    if (raw == null) return fallback;
    if (typeof raw === 'object') return raw;
    try { return JSON.parse(raw); } catch (_) { return fallback; }
  }

  function readCookie(name) {
    try {
      const re = name === COOKIE_THEME
        ? COOKIE_THEME_RE
        : new RegExp('(?:^|;\\s*)' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '=([^;]*)');
      const m = re.exec(document.cookie || '');
      return m ? decodeURIComponent(m[1]) : null;
    } catch (_) { return null; }
  }

  function writeThemeCookie(theme) {
    // 官方主题 Cookie：域级生效，保证下次请求由服务端直接下发对应主题 CSS
    try {
      document.cookie = COOKIE_THEME + '=' + theme + '; path=/; domain=.bilibili.com; max-age=31536000';
    } catch (_) {}
    // 兜底：部分页面 / 浏览器拒绝带 domain 的写法时，退化为当前 host
    try {
      if (readCookie(COOKIE_THEME) !== theme) {
        document.cookie = COOKIE_THEME + '=' + theme + '; path=/; max-age=31536000';
      }
    } catch (_) {}
  }

  /* ==================== 配置与状态 ==================== */

  function sanitize(c) {
    c = c || {};
    return {
      enabled: c.enabled !== false,
      manualHold: ['next', '30', '120', 'forever'].includes(String(c.manualHold)) ? String(c.manualHold) : DEFAULTS.manualHold,
      antiFlicker: c.antiFlicker !== false,
      reloadOnSwitch: c.reloadOnSwitch === true,
      debug: c.debug === true
    };
  }

  function loadConfig() { return sanitize(safeParse(gm.get(KEY_CFG, null), DEFAULTS)); }
  function saveConfig() { gm.set(KEY_CFG, JSON.stringify(cfg)); }

  function loadState() {
    const s = safeParse(gm.get(KEY_STATE, null), null) || {};
    const cookieTheme = readCookie(COOKIE_THEME);
    let override = null;
    if (s.override && (s.override.theme === 'dark' || s.override.theme === 'light')) {
      override = {
        theme: s.override.theme,
        until: Number(s.override.until) || 0,
        baseSystem: s.override.baseSystem === 'dark' || s.override.baseSystem === 'light' ? s.override.baseSystem : null
      };
    }
    return {
      theme: s.theme === 'dark' || s.theme === 'light' ? s.theme : (cookieTheme === 'dark' ? 'dark' : 'light'),
      reason: typeof s.reason === 'string' ? s.reason : '',
      override: override,
      updatedAt: Number(s.updatedAt) || 0
    };
  }

  function saveState() { gm.set(KEY_STATE, JSON.stringify(state)); }

  let cfg = loadConfig();
  let state = loadState();
  const bootAt = Date.now();
  let ignoreUntil = 0;          // 忽略「外部改动」的时间窗，避免把自己的写入误判为手动切换
  let lastUserAction = 0;
  let lastTickAt = 0;
  let afterReadyDone = false;
  let ready = false;
  let htmlEl = null;
  let htmlWaiterStarted = false;
  let htmlObserver = null;
  let cssMapWatcher = null;
  let cssMapTarget = state.theme;
  let panel = null;
  const earlyNodes = [];      // 首屏被压住底色的节点：html / body / #app
  let earlyWatcher = null;
  let earlyTheme = null;
  let earlyKey = '';
  let earlyStyleInjected = false;
  let menuRow = null;         // 注入到 B 站原生主题菜单里的「跟随系统」行
  let menuObserver = null;
  const pendingMenuRoots = new Set();
  let cookieTimer = null;
  let tickTimer = null;
  let readyPollTimer = null;

  /* ==================== 唯一的策略：跟随系统 ==================== */

  function systemDark() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); }
    catch (_) { return false; }
  }

  /** 此刻系统希望的主题；没有定时规则，因此没有可预测的「下次切换时间」 */
  function computeDesired() {
    return { theme: systemDark() ? 'dark' : 'light', reason: REASON_SYSTEM, next: null };
  }

  function overrideValid() {
    if (!state.override) return false;
    if (cfg.manualHold === 'next' && state.override.baseSystem && computeDesired().theme !== state.override.baseSystem) {
      return false;
    }
    if (!state.override.until) return true;
    return Date.now() < state.override.until;
  }

  function activeTheme() {
    if (overrideValid()) return state.override.theme;
    return state.theme;
  }

  /* ==================== DOM / 主题应用 ==================== */

  const htmlWaiters = [];
  function whenHtml(fn) {
    if (!htmlEl && document.documentElement) {
      htmlEl = document.documentElement;
      startObservers();
    }
    if (htmlEl) { fn(htmlEl); return; }
    htmlWaiters.push(fn);
    if (htmlWaiterStarted) return;
    htmlWaiterStarted = true;
    try {
      const mo = new MutationObserver(() => {
        if (!htmlEl) htmlEl = document.documentElement;
        if (!htmlEl) return;
        mo.disconnect();
        while (htmlWaiters.length) htmlWaiters.shift()(htmlEl);
        startObservers();
      });
      mo.observe(document, { childList: true, subtree: true });
      // 兜底：部分浏览器 document-start 时 html 已存在但 MutationObserver 尚未触发
      setTimeout(() => {
        if (htmlEl) return;
        htmlEl = document.documentElement;
        if (!htmlEl) return;
        mo.disconnect();
        while (htmlWaiters.length) htmlWaiters.shift()(htmlEl);
        startObservers();
      }, 0);
    } catch (_) {}
  }

  const EARLY_CSS = `
html[${EARLY_MARK}="1"].dark {
  --bg1: #17181a; --bg2: #101011; --bg3: #0a0b0c;
  --bg1_float: #242628; --bg2_float: #242628;
  --graph_bg_regular: #232527; --graph_bg_thin: #1e2022; --graph_bg_thick: #2f3134; --graph_bg_bright: #17181a;
  --Wh0: #17181a; --text1: #e3e5e7; --text2: #9499a0; --text3: #757a81;
  --line_light: #232527; --line_regular: #2f3134;
  background-color: #17181a !important; color: #e3e5e7 !important; color-scheme: dark !important;
}
html[${EARLY_MARK}="1"].dark body,
html[${EARLY_MARK}="1"].dark #app,
html[${EARLY_MARK}="1"].dark #app::before {
  background-color: #17181a !important; color-scheme: dark !important;
}
html[${EARLY_MARK}="1"].dark body,
html[${EARLY_MARK}="1"].dark #app {
  color: #e3e5e7 !important;
}
html[${EARLY_MARK}="1"]:not(.dark),
html[${EARLY_MARK}="1"]:not(.dark) body,
html[${EARLY_MARK}="1"]:not(.dark) #app,
html[${EARLY_MARK}="1"]:not(.dark) #app::before {
  background-color: #ffffff !important; color-scheme: light !important;
}
html[${EARLY_MARK}="1"]:not(.dark),
html[${EARLY_MARK}="1"]:not(.dark) body,
html[${EARLY_MARK}="1"]:not(.dark) #app {
  color: #18191c !important;
}
html.${CLASS_READY}.dark {
  background-color: var(--graph_bg_regular, #17181a);
}
`;

  function ensureEarlyStyle() {
    if (earlyStyleInjected) return;
    earlyStyleInjected = true;
    gm.style(EARLY_CSS);
  }

  function registerEarlyNode(el) {
    if (!el || earlyNodes.indexOf(el) !== -1) return;
    earlyNodes.push(el);
    try { el.setAttribute(EARLY_MARK, '1'); } catch (_) {}
  }

  /**
   * 首屏覆盖层：官方主题 CSS 到达之前，同时压住 html / body / #app 的底色与文字色。
   * 必须用 important —— 站点常把 body/#app 的白色背景写死在页面内联 <style> 里，
   * 只压 html 会被子元素的不透明背景盖住（实测会整屏白）。
   */
  function applyEarlyOverlay(theme) {
    const dark = theme === 'dark';
    const bg = dark ? EARLY_BG_DARK : EARLY_BG_LIGHT;
    const fg = dark ? EARLY_FG_DARK : EARLY_FG_LIGHT;
    for (const el of earlyNodes) {
      try {
        el.style.setProperty('background-color', bg, 'important');
        el.style.setProperty('color', fg, 'important');
        el.style.setProperty('color-scheme', dark ? 'dark' : 'light', 'important');
      } catch (_) {}
    }
  }

  /** body / #app 在 document-start 时还不存在，出现时立刻补上覆盖层 */
  function ensureEarlyWatcher() {
    if (earlyWatcher || ready) return;
    const scan = () => {
      if (ready) return;
      if (document.body) registerEarlyNode(document.body);
      try {
        const app = document.getElementById('app');
        if (app) registerEarlyNode(app);
      } catch (_) {}
      const key = earlyNodes.length + ':' + earlyTheme;
      if (key !== earlyKey) { earlyKey = key; applyEarlyOverlay(earlyTheme); }
    };
    scan();
    try {
      earlyWatcher = new MutationObserver(scan);
      earlyWatcher.observe(document, { childList: true, subtree: true });
    } catch (_) {}
  }

  function stopEarlyWatcher() {
    if (earlyWatcher) { try { earlyWatcher.disconnect(); } catch (_) {} earlyWatcher = null; }
  }

  /** 官方样式就绪（或总开关停用）后撤掉覆盖层，把样式控制权交还站点 */
  function clearEarlyOverlay() {
    for (const el of earlyNodes) {
      try {
        for (const p of EARLY_PROPS) el.style.removeProperty(p);
        el.removeAttribute(EARLY_MARK);
      } catch (_) {}
    }
    earlyNodes.length = 0;
    earlyKey = '';
  }

  function applyDomTheme(h, theme) {
    const dark = theme === 'dark';
    h.classList.toggle(CLASS_LEGACY, dark);
    h.classList.toggle(CLASS_NEW, dark);
    for (const a of THEME_ATTRS) {
      if (dark) h.setAttribute(a, 'dark');
      else h.removeAttribute(a);
    }
    if (!ready && cfg.enabled && cfg.antiFlicker) {
      earlyTheme = theme;
      ensureEarlyStyle();
      registerEarlyNode(h);
      applyEarlyOverlay(theme);
      ensureEarlyWatcher();
    } else {
      if (cfg.enabled) ensureEarlyStyle();
      clearEarlyOverlay();
      h.style.setProperty('color-scheme', dark ? 'dark' : 'light');
    }
  }

  function detectDomTheme() {
    if (!htmlEl) return null;
    const c = htmlEl.classList;
    if (c.contains(CLASS_LEGACY) || c.contains(CLASS_NEW)) return 'dark';
    for (const a of THEME_ATTRS) if (htmlEl.getAttribute(a) === 'dark') return 'dark';
    return 'light';
  }

  function syncCssMapFilter(theme) {
    try {
      const f = document.getElementById('__css-map-filter__');
      if (!f) return;
      const txt = (f.textContent || '').trim();
      if (!txt) return;
      if (theme === 'light') {
        if (!txt.startsWith('/*')) f.textContent = '/*' + txt + '*/';
      } else {
        f.textContent = txt.replace(/^[/*]+|[*/]+$/g, '');
      }
    } catch (_) {}
  }

  function watchCssMapLoad(link) {
    if (ready) return;
    const onDone = () => {
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(finishReady);
      else finishReady();
    };
    try {
      link.addEventListener('load', onDone, { once: true });
      link.addEventListener('error', onDone, { once: true });
    } catch (_) {}
    scheduleReady(3500);
  }

  function swapCssMap(theme) {
    cssMapTarget = theme;
    syncCssMapFilter(theme);
    let link = null;
    try { link = document.getElementById('__css-map__'); } catch (_) {}
    if (!link) { ensureCssMapWatcher(); return; }
    const href = link.getAttribute('href') || '';
    const next = href.replace(/(light|dark)(?=(?:_all)?\.css(?:[?#]|$))/, theme);
    if (!/\.css/.test(href)) return;
    if (next === href) {
      if (!ready) {
        if (link.sheet) {
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(finishReady);
          else finishReady();
        } else {
          watchCssMapLoad(link);
        }
      }
      return;
    }
    // 先预热新样式表，再替换 href，把样式空窗压到最小
    try {
      const pre = document.createElement('link');
      pre.setAttribute('rel', 'preload');
      pre.setAttribute('as', 'style');
      pre.setAttribute('href', next);
      pre.onload = pre.onerror = () => { try { pre.remove(); } catch (_) {} };
      (document.head || document.documentElement).appendChild(pre);
    } catch (_) {}
    if (!ready) watchCssMapLoad(link);
    link.setAttribute('href', next);
  }

  function ensureCssMapWatcher() {
    if (cssMapWatcher || ready) return;
    try {
      cssMapWatcher = new MutationObserver(() => {
        let link = null;
        try { link = document.getElementById('__css-map__'); } catch (_) {}
        if (!link) return;
        stopCssMapWatcher();
        swapCssMap(cssMapTarget);
      });
      cssMapWatcher.observe(document, { childList: true, subtree: true });
    } catch (_) {}
  }

  function stopCssMapWatcher() {
    if (cssMapWatcher) { try { cssMapWatcher.disconnect(); } catch (_) {} cssMapWatcher = null; }
  }

  function isOfficialThemeApplied() {
    try {
      const link = document.getElementById('__css-map__');
      if (link) {
        const href = link.getAttribute('href') || '';
        const target = activeTheme();
        const matched = href.includes('/' + target + '.css') || href.includes('/' + target + '_all.css');
        if (matched && link.sheet) return true;
      }
      if (htmlEl && typeof getComputedStyle === 'function') {
        const ga0 = getComputedStyle(htmlEl).getPropertyValue('--Ga0').trim();
        if (ga0) return true;
      }
    } catch (_) {}
    return false;
  }

  function scheduleReady(ms) {
    if (ready) return;
    clearTimeout(scheduleReady._t);
    scheduleReady._t = setTimeout(finishReady, typeof ms === 'number' ? ms : 1800);
  }

  function finishReady() {
    if (ready) return;
    ready = true;
    clearTimeout(scheduleReady._t);
    clearInterval(readyPollTimer);
    readyPollTimer = null;
    stopCssMapWatcher();
    stopEarlyWatcher();
    clearEarlyOverlay();                                  // 交还给 B 站官方主题样式
    if (cfg.enabled && htmlEl) {
      htmlEl.classList.add(CLASS_READY);
      htmlEl.style.setProperty('color-scheme', activeTheme() === 'dark' ? 'dark' : 'light');
    }
    log('theme ready');
  }

  function maybeReload(theme) {
    try {
      const raw = sessionStorage.getItem(KEY_RELOAD) || '';
      const parts = raw.split(':');
      if (parts[0] === theme && Date.now() - Number(parts[1]) < 60000) return;
      sessionStorage.setItem(KEY_RELOAD, theme + ':' + Date.now());
      log('reload to apply server-side theme css');
      setTimeout(() => { try { location.reload(); } catch (_) {} }, 60);
    } catch (_) {}
  }

  function notifyBiliTheme(theme) {
    try {
      if (typeof CustomEvent === 'function') {
        document.dispatchEvent(new CustomEvent('biliThemeChange', {
          detail: { theme: theme }, bubbles: true, cancelable: true
        }));
      }
    } catch (_) {}
  }

  /** 对齐所有主题开关；总开关关闭时脚本完全待机 */
  function applyTheme(theme, opt) {
    if (!cfg.enabled) return;
    const o = opt || {};
    const reason = o.reason || '';
    const prevCookie = readCookie(COOKIE_THEME);
    const changed = state.theme !== theme;
    ignoreUntil = Math.max(ignoreUntil, Date.now() + 1200);
    log('apply', theme, reason, 'prevCookie=', prevCookie);

    writeThemeCookie(theme);
    try { localStorage.setItem(COOKIE_THEME, theme); } catch (_) {}
    whenHtml(h => applyDomTheme(h, theme));
    swapCssMap(theme);
    notifyBiliTheme(theme);

    state.theme = theme;
    state.reason = reason;
    state.updatedAt = Date.now();
    if (o.persist !== false) saveState();
    refreshPanel();

    if (o.allowReload !== false && cfg.reloadOnSwitch && changed && prevCookie && prevCookie !== theme) {
      maybeReload(theme);
    }
  }

  function restoreDom(theme) {
    ignoreUntil = Math.max(ignoreUntil, Date.now() + 400);
    whenHtml(h => applyDomTheme(h, theme));
  }

  /* ==================== 手动接管 ==================== */

  function computeHoldUntil(hold) {
    if (hold === 'forever') return 0;                              // 0 = 直到手动恢复
    if (hold === 'next') return Date.now() + FALLBACK_HOLD;        // 系统主题变化时提前结束
    return Date.now() + Number(hold) * 60000;
  }

  function markManualOverride(theme) {
    if (!cfg.enabled) return false;
    const until = computeHoldUntil(cfg.manualHold);
    state.override = { theme: theme, until: until, baseSystem: computeDesired().theme };
    log('manual override', theme, 'until', until ? new Date(until).toLocaleString() : 'forever');
    applyTheme(theme, { reason: REASON_MANUAL });
    return true;
  }

  function clearOverride(doTick) {
    if (!state.override) { if (doTick !== false) tick(true); return; }
    state.override = null;
    saveState();
    refreshPanel();
    if (doTick !== false) tick(true);
  }

  /* ==================== 调度与守护 ==================== */

  function tick(force) {
    const now = Date.now();
    if (!force && now - lastTickAt < 100) return;
    lastTickAt = now;
    if (!cfg.enabled) { syncMenu(); refreshPanel(); return; }
    if (state.override) {
      if (!overrideValid()) { clearOverride(false); }
      else { refreshPanel(); return; }
    }
    const d = computeDesired();
    const expected = d.theme;
    if (force || state.theme !== expected || readCookie(COOKIE_THEME) !== expected || detectDomTheme() !== expected) {
      applyTheme(expected, { reason: d.reason, allowReload: !force });
    } else {
      refreshPanel();
    }
  }

  function startObservers() {
    if (!htmlEl || startObservers._done) return;
    startObservers._done = true;
    try {
      // B 站是 SPA：路由切换 / 主题初始化会重写根节点属性，这里持续守护
      htmlObserver = new MutationObserver(() => {
        if (!cfg.enabled || Date.now() < ignoreUntil) return;
        const expected = activeTheme();
        const actual = detectDomTheme();
        if (actual === null || actual === expected) return;
        const userJustActed = Date.now() - lastUserAction < 6000;
        if (userJustActed && Date.now() - bootAt > 2500) {
          markManualOverride(actual);                    // 用户点了官方开关 -> 让位
        } else {
          restoreDom(expected);                          // 框架自身覆盖 -> 纠正
        }
      });
      htmlObserver.observe(htmlEl, { attributes: true, attributeFilter: ['class'].concat(THEME_ATTRS) });
    } catch (_) {}

    try {
      const mark = e => {
        const t = e && e.target;
        if (t && t.closest && (t.closest('#bili-auto-dark-root') || t.closest('[' + FOLLOW_MARK + ']'))) return;
        lastUserAction = Date.now();
      };
      document.addEventListener('pointerdown', mark, true);
      document.addEventListener('keydown', mark, true);
    } catch (_) {}
  }

  function bindGlobals() {
    // 核心：系统 / 浏览器主题实时变化，不刷新页面
    try {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = e => {
        if (!cfg.enabled) return;
        // 「接管到系统主题下次变化」在这里结束；固定时长接管则不打扰
        if (state.override && cfg.manualHold === 'next') clearOverride(false);
        if (state.override) return;
        applyTheme(e.matches ? 'dark' : 'light', { reason: REASON_SYSTEM });
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    } catch (_) {}

    // 多标签 / 多子域同步：GM 存储变更监听
    gm.onChange(KEY_STATE, (name, oldV, newV) => {
      const s = safeParse(newV, null);
      if (!s || !s.theme || Number(s.updatedAt) <= state.updatedAt || !cfg.enabled) return;
      const manual = s.override && s.override.theme ? s.override : null;
      state = {
        theme: s.theme, reason: s.reason || '', override: manual,
        updatedAt: Number(s.updatedAt) || 0
      };
      const t = activeTheme();
      ignoreUntil = Date.now() + 1200;
      writeThemeCookie(t);
      try { localStorage.setItem(COOKIE_THEME, t); } catch (_) {}
      restoreDom(t);
      swapCssMap(t);
      notifyBiliTheme(t);
      refreshPanel();
      log('synced from other tab:', t);
    });
    gm.onChange(KEY_CFG, (name, oldV, newV) => {
      const c = safeParse(newV, null);
      if (!c) return;
      const wasEnabled = cfg.enabled;
      cfg = sanitize(c);
      if (!cfg.enabled) {
        stopEarlyWatcher();
        clearEarlyOverlay();
      }
      if (panel) fillForm();
      syncMenu();
      if (!wasEnabled && cfg.enabled) tick(true);
      else refreshPanel();
    });

    // 同域标签页兜底同步（某些脚本管理器没有值变更监听）
    try {
      window.addEventListener('storage', e => {
        if (e.key !== COOKIE_THEME || !e.newValue || !cfg.enabled) return;
        if (state.override) return;
        const t = e.newValue === 'dark' ? 'dark' : 'light';
        ignoreUntil = Date.now() + 1000;
        state.theme = t;
        restoreDom(t);
        swapCssMap(t);
        refreshPanel();
      });
    } catch (_) {}

    // 用户通过官方开关改写了 Cookie（MutationObserver 之外的第二条检测路径）
    cookieTimer = setInterval(() => {
      if (document.hidden || !cfg.enabled || Date.now() < ignoreUntil || !ready) return;
      const c = readCookie(COOKIE_THEME);
      const expected = activeTheme();
      if (!c || c === expected) return;
      if (Date.now() - lastUserAction < 8000 && Date.now() - bootAt > 2500) {
        markManualOverride(c === 'dark' ? 'dark' : 'light');
      } else {
        writeThemeCookie(expected);
      }
    }, 2000);

    try {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) return;
        tick();
        if (!(menuRow && menuRow.isConnected)) tryInjectThemeMenu();
      });
      window.addEventListener('pageshow', () => tick());
      window.addEventListener('focus', () => tick());
    } catch (_) {}

    const afterReady = () => {
      if (afterReadyDone) return;
      afterReadyDone = true;
      initPanel();
      startMenuIntegration();
      tick();
      if (!ready) {
        if (isOfficialThemeApplied()) {
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(finishReady);
          else finishReady();
        } else {
          readyPollTimer = setInterval(() => {
            if (ready) { clearInterval(readyPollTimer); readyPollTimer = null; return; }
            if (!isOfficialThemeApplied()) return;
            clearInterval(readyPollTimer);
            readyPollTimer = null;
            if (typeof requestAnimationFrame === 'function') requestAnimationFrame(finishReady);
            else finishReady();
          }, 120);
          let hasCssMap = false;
          try { hasCssMap = !!document.getElementById('__css-map__'); } catch (_) {}
          scheduleReady(hasCssMap ? 3500 : 1800);
        }
      }
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', afterReady, { once: true });
    } else {
      setTimeout(afterReady, 0);
    }

    tickTimer = setInterval(() => { if (!document.hidden) tick(); }, 30000);         // 兜底校正：标签长时间后台后被系统主题变更遗漏

    const cleanup = () => {
      clearInterval(cookieTimer);
      clearInterval(tickTimer);
      clearInterval(readyPollTimer);
      readyPollTimer = null;
      clearTimeout(scheduleReady._t);
      clearTimeout(startMenuIntegration._t);
      clearTimeout(toast._t);
      if (htmlObserver) { try { htmlObserver.disconnect(); } catch (_) {} htmlObserver = null; }
      if (menuObserver) { try { menuObserver.disconnect(); } catch (_) {} menuObserver = null; }
      stopCssMapWatcher();
      stopEarlyWatcher();
    };
    try {
      window.addEventListener('pagehide', cleanup);
      window.addEventListener('beforeunload', cleanup);
    } catch (_) {}

    gm.menu('夜间模式设置', () => openPanel());
    gm.menu('切换深浅色（临时接管）', () => markManualOverride(activeTheme() === 'dark' ? 'light' : 'dark'));
  }

  /* ==================== B 站原生主题菜单集成 ==================== */

  const SKIP_TAGS = /^(SCRIPT|STYLE|NOSCRIPT|SVG|TEMPLATE|CANVAS|VIDEO|AUDIO)$/;

  /** 按文案定位「深色 / 浅色」并存的官方主题子菜单，不依赖易变的 class 名 */
  function locateThemeMenu(root) {
    try {
      const scope = root || document.body;
      if (!scope || !document.createTreeWalker) return null;
      const walker = document.createTreeWalker(scope, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
          if (n.nodeType === 1) {
            if (n.id === 'bili-auto-dark-root' || SKIP_TAGS.test(n.tagName)) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_SKIP;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      let node;
      while ((node = walker.nextNode())) {
        const t = (node.textContent || '').trim();
        if (!/^浅色/.test(t) || t.length > 8) continue;
        const item = node.parentElement;
        if (!item || item.closest('#bili-auto-dark-root')) continue;
        // 「浅色」可能包在 span 里，取外层元素作为样式模板
        let template = item;
        if (/^(SPAN|EM|I|B|SMALL)$/.test(template.tagName) && template.parentElement) {
          template = template.parentElement;
        }
        // 向上找同时含「深色 / 浅色」的最小公共容器（子菜单可能是 ul / div / section）
        let box = template.parentElement;
        for (let i = 0; i < 3 && box; i++, box = box.parentElement) {
          if (box.closest('#bili-auto-dark-root')) break;
          const txt = box.textContent || '';
          if (txt.length > 120 || box.children.length > 8) break;   // 别把整个页面当子菜单
          if (/深色/.test(txt)) {
            while (template.parentElement && template.parentElement !== box) {
              template = template.parentElement;
            }
            return { box: box, template: template };
          }
        }
      }
    } catch (_) {}
    return null;
  }

  function buildMenuRow(template) {
    const row = document.createElement('div');
    row.setAttribute(FOLLOW_MARK, '1');
    row.setAttribute('role', 'switch');
    row.tabIndex = 0;
    // 复制官方条目的 className（去掉选中态类）以继承菜单外观
    const cls = String(template.className || '').split(/\s+/)
      .filter(c => c && !/(active|selected|current|checked|^is-|^on$)/i.test(c)).join(' ');
    row.className = cls;
    let templateColor = null;
    try {
      const cs = getComputedStyle(template);
      templateColor = cs.color;
      row.style.padding = cs.padding;
      row.style.fontSize = cs.fontSize;
      row.style.lineHeight = cs.lineHeight;
      row.style.borderRadius = cs.borderRadius;
      row.style.minHeight = cs.minHeight;
      row.style.display = 'flex';
      row.style.alignItems = 'center';
      row.style.justifyContent = 'space-between';
      row.style.gap = '8px';
      row.style.cursor = 'pointer';
      row.style.whiteSpace = 'nowrap';
    } catch (_) {}
    const label = document.createElement('span');
    label.className = 'bad-follow-label';
    label.textContent = '跟随系统';
    const sw = document.createElement('span');
    sw.className = 'bad-follow-switch';
    row.appendChild(label);
    row.appendChild(sw);
    const toggle = e => {
      e.preventDefault();
      e.stopPropagation();
      setEnabled(!cfg.enabled);
    };
    row.addEventListener('click', toggle);
    row.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') toggle(e);
    });
    row._templateColor = templateColor;
    return row;
  }

  function tryInjectThemeMenu(root) {
    if (menuRow && menuRow.isConnected) { syncMenu(); return true; }
    const found = locateThemeMenu(root);
    if (!found) return false;
    const existing = found.box.querySelector('[' + FOLLOW_MARK + ']');
    if (existing) { menuRow = existing; syncMenu(); return true; }
    menuRow = buildMenuRow(found.template);
    found.box.appendChild(menuRow);
    try {
      if (menuRow._templateColor && getComputedStyle(menuRow).color !== menuRow._templateColor) {
        menuRow.style.color = menuRow._templateColor;
      }
      delete menuRow._templateColor;
    } catch (_) {}
    syncMenu();
    log('theme menu item injected');
    return true;
  }

  function syncMenu() {
    try {
      const on = !!cfg.enabled;
      const title = on
        ? '已启用：B 站主题跟随系统/浏览器深浅色自动切换'
        : '已停用：B 站主题由官方开关手动控制';
      if (menuRow && menuRow.isConnected) {
        menuRow.classList.toggle('is-on', on);
        menuRow.setAttribute('aria-checked', on ? 'true' : 'false');
        menuRow.title = title;
        return;
      }
      const rows = document.querySelectorAll('[' + FOLLOW_MARK + ']');
      for (const r of rows) {
        r.classList.toggle('is-on', on);
        r.setAttribute('aria-checked', on ? 'true' : 'false');
        r.title = title;
      }
    } catch (_) {}
  }

  function startMenuIntegration() {
    try {
      menuObserver = new MutationObserver(records => {
        if (document.hidden || (menuRow && menuRow.isConnected)) return;
        let added = false;
        for (const rec of records) {
          if (!rec.addedNodes || !rec.addedNodes.length) continue;
          for (const n of rec.addedNodes) {
            if (n.nodeType === 3) {
              const txt = n.textContent || '';
              if (!txt.includes('浅色') && !txt.includes('深色')) continue;
              const p = rec.target && rec.target.nodeType === 1 ? rec.target : null;
              if (!p || (p.closest && p.closest('#bili-auto-dark-root'))) continue;
              const candidate = p.parentElement && p.parentElement !== document.body && p.parentElement !== document.documentElement
                ? p.parentElement : p;
              pendingMenuRoots.add(candidate);
              added = true;
              continue;
            }
            if (n.nodeType !== 1) continue;
            if (n.id === 'bili-auto-dark-root' || (n.closest && n.closest('#bili-auto-dark-root'))) continue;
            const txt = n.textContent || '';
            if (!txt.includes('浅色') && !txt.includes('深色')) continue;
            const candidate = (rec.target && rec.target.nodeType === 1 &&
              rec.target !== document.body && rec.target !== document.documentElement)
              ? rec.target : n;
            pendingMenuRoots.add(candidate);
            added = true;
          }
        }
        if (!added) return;
        clearTimeout(startMenuIntegration._t);
        startMenuIntegration._t = setTimeout(() => {
          const roots = Array.from(pendingMenuRoots);
          pendingMenuRoots.clear();
          if (menuRow && menuRow.isConnected) { syncMenu(); return; }
          for (const r of roots) {
            if (r && r.isConnected && tryInjectThemeMenu(r)) return;
          }
        }, 80);
      });
      menuObserver.observe(document.body || document.documentElement, { childList: true, subtree: true });
    } catch (_) {}
    tryInjectThemeMenu();
  }

  function setEnabled(on) {
    const next = !!on;
    if (cfg.enabled === next) return;
    cfg.enabled = next;
    saveConfig();
    if (!next) {
      stopEarlyWatcher();
      clearEarlyOverlay();
    }
    if (panel) fillForm();
    syncMenu();
    refreshPanel();
    if (next) tick(true);                    // 重新启用时立刻按系统偏好对齐
    log('enabled =', next);
  }

  /* ==================== 设置面板（bui-dark 风格，无悬浮按钮） ==================== */

  const PANEL_CSS = `
#bili-auto-dark-root, #bili-auto-dark-root * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif; }
#bili-auto-dark-root { position: fixed; right: 20px; bottom: 20px; z-index: 2147483000; font-size: 13px; color: #e3e5e7; }
#bili-auto-dark-root [hidden] { display: none !important; }
#bad-panel { position: relative; width: 320px; max-height: min(78vh, 620px); overflow-y: auto;
  background: #1f2022; border: 1px solid #2f3134; border-radius: 10px; padding: 14px;
  box-shadow: 0 12px 36px rgba(0,0,0,.5); scrollbar-width: thin; scrollbar-color: #46494d transparent; }
#bad-panel::-webkit-scrollbar { width: 6px; }
#bad-panel::-webkit-scrollbar-thumb { background: #46494d; border-radius: 3px; }
#bad-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
#bad-brand { display: flex; align-items: center; gap: 8px; }
#bad-logo { width: 24px; height: 24px; flex: none; display: block; }
#bad-title { font-size: 14px; font-weight: 600; color: #e3e5e7; margin: 0; }
#bad-sub { font-size: 11px; color: #9499a0; margin-top: 2px; }
#bad-close { background: transparent; border: 0; color: #9499a0; font-size: 20px; line-height: 1;
  cursor: pointer; padding: 0 2px; }
#bad-close:hover { color: #e3e5e7; }
.bad-status { background: #17181a; border: 1px solid #2f3134; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
.bad-state-main { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; color: #e3e5e7; }
.bad-state-badge { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #00aeec; }
.bad-state-badge.is-dark { background: #fb7299; }
.bad-meta { margin-top: 6px; font-size: 12px; color: #9499a0; line-height: 1.6; word-break: break-all; white-space: pre-line; }
.bad-label { font-size: 12px; color: #9499a0; margin: 12px 0 6px; }
.bad-row { display: flex; gap: 8px; align-items: center; }
.bad-btn { flex: 1; min-height: 30px; padding: 6px 10px; border-radius: 6px; border: 1px solid #3a3d42;
  background: #2b2d31; color: #e3e5e7; font-size: 12px; cursor: pointer; transition: background .15s, border-color .15s; }
.bad-btn:hover { background: #373a3f; }
.bad-primary { background: #fb7299; border-color: #fb7299; color: #fff; font-weight: 600; }
.bad-primary:hover { background: #fc8bab; border-color: #fc8bab; }
#bili-auto-dark-root select {
  width: 100%; height: 30px; padding: 4px 8px; border-radius: 6px; border: 1px solid #3a3d42;
  background: #17181a; color: #e3e5e7; font-size: 12px; color-scheme: dark; outline: none; }
#bili-auto-dark-root select:focus { border-color: #00aeec; }
.bad-check { display: flex; align-items: center; gap: 7px; font-size: 12px; color: #c9ccd0;
  margin: 7px 0; cursor: pointer; }
.bad-check input { width: 14px; height: 14px; accent-color: #fb7299; margin: 0; }
.bad-enabled { font-weight: 600; color: #e3e5e7; margin: 0 0 10px; }
.bad-enabled input { width: 15px; height: 15px; }
.bad-hint { font-size: 11px; color: #757a81; line-height: 1.6; margin-top: 8px; }
#bad-foot { display: flex; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid #2f3134; }
#bad-toast { position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%);
  padding: 6px 12px; border-radius: 6px; background: #00aeec; color: #fff; font-size: 12px;
  white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .2s; }
#bad-toast.show { opacity: 1; }
/* 注入到 B 站原生主题子菜单的「跟随系统」行（样式其余部分继承自官方条目） */
[data-bili-auto-dark-follow] { user-select: none; -webkit-user-select: none; }
[data-bili-auto-dark-follow]:hover { background-color: rgba(0,0,0,.06) !important; }
html.dark [data-bili-auto-dark-follow]:hover,
html.bili_dark [data-bili-auto-dark-follow]:hover,
html[data-theme="dark"] [data-bili-auto-dark-follow]:hover,
html[data-dark-theme="dark"] [data-bili-auto-dark-follow]:hover { background-color: rgba(255,255,255,.08) !important; }
.bad-follow-label { flex: 1 1 auto; }
.bad-follow-switch { position: relative; flex: none; width: 28px; height: 16px; border-radius: 8px;
  background: #61666d; transition: background .18s; }
.bad-follow-switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 12px; height: 12px;
  border-radius: 50%; background: #fff; transition: transform .18s; }
[data-bili-auto-dark-follow].is-on .bad-follow-switch { background: #fb7299; }
[data-bili-auto-dark-follow].is-on .bad-follow-switch::after { transform: translateX(12px); }
`;

  function $(id) { return document.getElementById(id); }

  function initPanel() {
    if (panel) return;
    gm.style(PANEL_CSS);
    const root = document.createElement('div');
    root.id = 'bili-auto-dark-root';
    root.innerHTML = `
      <section id="bad-panel" hidden>
        <div id="bad-head">
          <div id="bad-brand">
            <svg id="bad-logo" viewBox="0 0 256 256" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="bad-logo-bg" x1="24" y1="16" x2="232" y2="240" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#24262b"/><stop offset="100%" stop-color="#141518"/></linearGradient>
                <linearGradient id="bad-logo-moon" x1="88" y1="112" x2="144" y2="170" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#4fd3ff"/><stop offset="100%" stop-color="#00aeec"/></linearGradient>
                <clipPath id="bad-logo-clip"><rect x="51" y="87" width="154" height="108" rx="21"/></clipPath>
                <mask id="bad-logo-mask"><rect x="0" y="0" width="256" height="256" fill="#000"/><circle cx="116" cy="141" r="32" fill="#fff"/><circle cx="132" cy="130" r="27" fill="#000"/></mask>
              </defs>
              <rect x="8" y="8" width="240" height="240" rx="56" fill="url(#bad-logo-bg)" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
              <path d="M86 50 L106 78 M170 50 L150 78" stroke="#fb7299" stroke-width="14" stroke-linecap="round"/>
              <g clip-path="url(#bad-logo-clip)"><rect x="51" y="87" width="154" height="108" fill="#17181a"/><polygon points="51,87 152,87 96,195 51,195" fill="rgba(255,255,255,0.05)"/></g>
              <rect x="44" y="80" width="168" height="122" rx="28" stroke="#fb7299" stroke-width="14"/>
              <rect x="80" y="105" width="76" height="76" fill="url(#bad-logo-moon)" mask="url(#bad-logo-mask)"/>
              <path d="M156 107 C157.5 116 161 119.5 170 121 C161 122.5 157.5 126 156 135 C154.5 126 151 122.5 142 121 C151 119.5 154.5 116 156 107 Z" fill="#ffffff"/>
              <circle cx="166" cy="147" r="5" fill="#fb7299"/>
            </svg>
            <div><div id="bad-title">夜间模式 · 跟随系统</div><div id="bad-sub">B 站官方深色模式</div></div>
          </div>
          <button id="bad-close" type="button" title="关闭">×</button>
        </div>
        <div class="bad-status">
          <div class="bad-state-main"><span id="bad-badge" class="bad-state-badge"></span><span id="bad-state-text">-</span></div>
          <div class="bad-meta" id="bad-meta">-</div>
        </div>
        <label class="bad-check bad-enabled"><input type="checkbox" id="bad-enabled"> 启用跟随系统（关闭后由 B 站官方开关控制）</label>
        <div class="bad-row">
          <button id="bad-toggle" class="bad-btn" type="button">立即切换并接管</button>
          <button id="bad-resume" class="bad-btn bad-primary" type="button">恢复自动</button>
        </div>
        <div class="bad-label">手动接管时长</div>
        <select id="bad-hold">
          <option value="next">系统主题下次变化</option>
          <option value="30">30 分钟</option>
          <option value="120">2 小时</option>
          <option value="forever">直到手动恢复</option>
        </select>
        <div class="bad-label">高级</div>
        <label class="bad-check"><input type="checkbox" id="bad-antiflicker"> 零闪烁补偿（页面加载前压住白底）</label>
        <label class="bad-check"><input type="checkbox" id="bad-reload"> 切换时刷新页面（主题最完整）</label>
        <label class="bad-check"><input type="checkbox" id="bad-debug"> 控制台输出调试日志</label>
        <div class="bad-hint">开关也在 B 站顶栏头像 →「主题」子菜单里，与官方深色 / 浅色并列。手动点击官方开关时脚本会自动让位。</div>
        <div id="bad-foot">
          <button id="bad-apply" class="bad-btn bad-primary" type="button">立即应用</button>
          <button id="bad-reset" class="bad-btn" type="button">恢复默认</button>
        </div>
        <div id="bad-toast"></div>
      </section>
    `;
    (document.body || document.documentElement).appendChild(root);
    panel = {
      root: root,
      win: $('bad-panel'), stateText: $('bad-state-text'), badge: $('bad-badge'), meta: $('bad-meta'),
      toast: $('bad-toast')
    };

    $('bad-close').addEventListener('click', () => { ignoreUntil = Date.now() + 1500; panel.win.hidden = true; });
    $('bad-toggle').addEventListener('click', () => {
      ignoreUntil = Date.now() + 1500;
      if (!markManualOverride(activeTheme() === 'dark' ? 'light' : 'dark')) {
        toast('请先启用「跟随系统」');
        return;
      }
      toast('已临时接管');
    });
    $('bad-resume').addEventListener('click', () => { ignoreUntil = Date.now() + 1500; clearOverride(); toast('已恢复自动'); });
    $('bad-apply').addEventListener('click', () => { commitForm(); toast('已保存并应用'); });
    $('bad-reset').addEventListener('click', () => {
      cfg = Object.assign({}, DEFAULTS);
      saveConfig(); fillForm(); syncMenu(); clearOverride(false); tick(true); toast('已恢复默认设置');
    });
    const autoSave = () => { ignoreUntil = Date.now() + 1500; commitForm(false); };
    ['bad-enabled', 'bad-hold', 'bad-antiflicker', 'bad-reload', 'bad-debug']
      .forEach(id => $(id).addEventListener('change', autoSave));

    // 没有悬浮按钮了：点面板外 / Esc 关闭
    try {
      document.addEventListener('pointerdown', e => {
        if (!panel || panel.win.hidden || panel.root.contains(e.target)) return;
        panel.win.hidden = true;
      }, true);
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && panel && !panel.win.hidden) panel.win.hidden = true;
      }, true);
    } catch (_) {}

    fillForm();
    refreshPanel();
  }

  function openPanel() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => openPanel(), { once: true });
      return;
    }
    initPanel();
    panel.win.hidden = false;
    refreshPanel();
  }

  function toast(text) {
    if (!panel) return;
    panel.toast.textContent = text;
    panel.toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => panel.toast.classList.remove('show'), 1800);
  }

  function collectForm() {
    const val = id => { const el = $(id); return el ? el.value : undefined; };
    const checked = id => { const el = $(id); return el ? el.checked : undefined; };
    return {
      enabled: checked('bad-enabled'),
      manualHold: val('bad-hold'),
      antiFlicker: checked('bad-antiflicker'),
      reloadOnSwitch: checked('bad-reload'),
      debug: checked('bad-debug')
    };
  }

  function fillForm() {
    if (!panel) return;
    const set = (id, v) => { const el = $(id); if (el) el.value = v; };
    const chk = (id, v) => { const el = $(id); if (el) el.checked = !!v; };
    chk('bad-enabled', cfg.enabled);
    set('bad-hold', cfg.manualHold);
    chk('bad-antiflicker', cfg.antiFlicker);
    chk('bad-reload', cfg.reloadOnSwitch);
    chk('bad-debug', cfg.debug);
  }

  function commitForm(showToast) {
    const prevEnabled = cfg.enabled;
    const prevHold = cfg.manualHold;
    cfg = sanitize(collectForm());
    saveConfig();
    syncMenu();
    if (!cfg.enabled) {
      stopEarlyWatcher();
      clearEarlyOverlay();
      refreshPanel();
    } else if (!prevEnabled) {
      if (state.override && !overrideValid()) state.override = null;
      tick(true);
    } else {
      if (state.override && prevHold !== cfg.manualHold) {
        state.override.until = computeHoldUntil(cfg.manualHold);
        saveState();
      }
      tick(false);
      refreshPanel();
    }
    if (showToast !== false) toast('已保存');
  }

  function fmtUntil(ts) {
    if (!ts) return '手动恢复';
    const d = new Date(ts);
    const now = new Date();
    const sameDay = d.toDateString() === now.toDateString();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).toDateString() === d.toDateString();
    const hm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    return (sameDay ? '今天 ' : tomorrow ? '明天 ' : d.toLocaleDateString('zh-CN') + ' ') + hm;
  }

  function refreshPanel() {
    if (!panel || panel.win.hidden) return;
    const dark = activeTheme() === 'dark';
    const manual = overrideValid();
    const d = computeDesired();
    panel.stateText.textContent = (dark ? '深色模式' : '浅色模式')
      + (!cfg.enabled ? ' · 已停用' : manual ? ' · 手动接管中' : '');
    panel.badge.classList.toggle('is-dark', dark);
    $('bad-toggle').disabled = !cfg.enabled;
    $('bad-toggle').style.opacity = cfg.enabled ? '1' : '.5';
    $('bad-resume').disabled = !manual;
    $('bad-resume').style.opacity = manual ? '1' : '.5';

    const lines = [];
    lines.push('依据：' + (!cfg.enabled ? '已停用（官方手动）' : manual ? REASON_MANUAL : (state.reason || REASON_SYSTEM)));
    lines.push('系统偏好：' + (d.theme === 'dark' ? '深色' : '浅色'));
    if (!cfg.enabled) lines.push('自动切换：已关闭');
    else if (manual) lines.push('接管至：' + fmtUntil(state.override.until));
    else lines.push('下次切换：随系统主题实时变化');
    panel.meta.textContent = lines.join('\n');
    syncMenu();
  }

  /* ==================== 启动 ==================== */

  function boot() {
    // 启动阶段直接按当前系统偏好（或有效手动接管）一次性对齐，避免旧状态造成闪屏与重复写入
    const d = computeDesired();
    if (state.override && !overrideValid()) state.override = null;
    const initial = overrideValid() ? state.override.theme : d.theme;
    if (cfg.enabled) {
      applyTheme(initial, {
        reason: overrideValid() ? REASON_MANUAL : d.reason,
        allowReload: false
      });
    }
    bindGlobals();
    log('boot', { theme: initial, systemTheme: d.theme, enabled: cfg.enabled });
  }

  // 调试入口
  try {
    window.__BiliAutoDark = {
      get config() { return Object.assign({}, cfg); },
      get state() { return JSON.parse(JSON.stringify(state)); },
      desired: () => computeDesired(),
      apply: theme => applyTheme(theme === 'dark' ? 'dark' : 'light', { reason: '调试' }),
      override: theme => markManualOverride(theme === 'dark' ? 'dark' : 'light'),
      resume: () => clearOverride(),
      setEnabled: on => setEnabled(on),
      injectMenu: () => tryInjectThemeMenu(),
      tick: () => tick(true),
      panel: () => openPanel(),
      reset: () => {
        cfg = Object.assign({}, DEFAULTS); saveConfig(); clearOverride(false);
        syncMenu(); if (panel) fillForm(); tick(true);
      }
    };
  } catch (_) {}

  boot();
})();
