/*
 * 白屏闪烁 E2E 验证（patchright + 本机 Chrome）
 *
 * 构造一个复刻 B 站关键时序的本地页面：服务端按旧 Cookie 下发 light.css（CSS 响应延迟 150ms），
 * 页面运行时 Vue 会抹掉根节点主题类。系统偏好设为深色。
 * 用 addInitScript 等价 document-start 注入用户脚本（附 GM shim），
 * 再逐帧采样 body / #app 的计算背景色 + 首屏截图左上角像素，判断有没有白色绘制帧。
 *
 * 运行：node .e2e/flash.test.cjs [--strict] [--live]
 */
const { chromium } = require('patchright');
const { PNG } = require('pngjs');
const fs = require('fs');
const path = require('path');
const { resolveChromePath, buildGmShim, startFixtureServer } = require('./helpers.cjs');

const ROOT = __dirname;
const FIX = path.join(ROOT, 'fixture');
const USER_JS = path.join(ROOT, '..', 'bilibili-auto-dark.user.js');
const STRICT = process.argv.includes('--strict');
const LIVE = process.argv.includes('--live');

/* 在浏览器里补齐油猴环境；GM 存储用内存即可，本测试只关心渲染时序 */
const SHIM = buildGmShim({ menuButtons: false });

/* 逐帧采样器：与脚本同在 document-start 阶段注入。
   结果同时写入 window 与 DOM 属性，避免 initScript / evaluate 处于不同 JS world 时取不到数据 */
const SAMPLER = `
(function () {
  var samples = [];
  window.__samples = samples;
  var t0 = performance.now();
  function css(el) { try { return el ? getComputedStyle(el).backgroundColor : null; } catch (e) { return null; } }
  function visible(el) { try { return !!(el && el.getBoundingClientRect().height > 0); } catch (e) { return false; } }
  function flush() {
    try {
      var h = document.documentElement;
      if (h) h.setAttribute('data-flash-samples', JSON.stringify(samples));
    } catch (e) {}
  }
  function record() {
    var html = document.documentElement, body = document.body, app = document.getElementById('app');
    var link = document.getElementById('__css-map__');
    samples.push({
      t: Math.round((performance.now() - t0) * 10) / 10,
      ready: document.readyState,
      html: css(html), body: css(body), app: css(app),
      bodyVisible: visible(body), appVisible: visible(app),
      href: link ? link.getAttribute('href') : null,
      cls: html ? html.className : null
    });
    flush();
  }
  record();
  function frame() { record(); if (performance.now() - t0 < 3000) requestAnimationFrame(frame); }
  requestAnimationFrame(frame);
})();
`;

function startServer() {
  return startFixtureServer(FIX, url => {
    if (url === '/slow/dark.css') {
      return {
        file: 'dark.css',
        delayMs: 600,
        headers: { 'Cache-Control': 'no-store' }
      };
    }
    const file = url.startsWith('/inline') ? 'index-inline.html'
      : url.startsWith('/csr') ? 'index-csr.html'
      : (url === '/' ? 'index.html' : url.replace(/^\//, ''));
    return {
      file,
      // 真实场景：light.css 随页面 HTML 一起到达（通常命中缓存），
      // 而首次切到 dark.css 需要重新下载 —— 这段空窗就是白屏风险窗口
      delayMs: file === 'dark.css' ? 150 : 0,
      headers: { 'Cache-Control': 'public, max-age=3600' }
    };
  });
}

function pixel(buf, x, y) {
  const png = PNG.sync.read(buf);
  const i = (png.width * y + x) * 4;
  return [png.data[i], png.data[i + 1], png.data[i + 2]];
}

function isWhiteColor(c) { return /^rgb\(255,\s*255,\s*255\)/.test(String(c || '')); }
function isDarkColor(c) { return /^rgb\(23,\s*24,\s*26\)/.test(String(c || '')); }
function isWhitePixel(p) { return p && p[0] > 235 && p[1] > 235 && p[2] > 235; }
function fmtColor(c) { return c || 'none'; }

async function runCase(browser, url, withScript, label, navTimeout) {
  const context = await browser.newContext({ colorScheme: 'dark', viewport: { width: 800, height: 600 } });
  const content = (withScript ? SHIM + '\n' + fs.readFileSync(USER_JS, 'utf8') + '\n' : '') + SAMPLER;
  await context.addInitScript({ content });
  const page = await context.newPage();
  page.on('pageerror', e => console.log('  [pageerror] ' + label + ': ' + e.message.split('\n')[0]));
  await page.goto(url, { waitUntil: 'commit', timeout: navTimeout || 30000 });
  await page.waitForTimeout(70);
  let early = null;
  try { early = await page.screenshot({ timeout: 8000 }); } catch (e) { /* 首帧截图失败不阻断采样 */ }
  await page.waitForTimeout(950);
  let mid = null;
  try { mid = await page.screenshot({ timeout: 8000 }); } catch (e) {}
  await page.waitForTimeout(2200);
  const collected = await page.evaluate(() => ({
    fromWindow: window.__samples ? window.__samples.length : -1,
    raw: (document.documentElement && document.documentElement.getAttribute('data-flash-samples')) ||
      (window.__samples ? JSON.stringify(window.__samples) : null),
    href: document.readyState
  }));
  const samples = collected.raw ? JSON.parse(collected.raw) : [];
  let late = null;
  try { late = await page.screenshot({ timeout: 8000 }); } catch (e) {}
  await context.close();

  const whiteFrames = samples.filter(s =>
    (isWhiteColor(s.body) && s.bodyVisible) || (isWhiteColor(s.app) && s.appVisible));
  const firstDark = samples.find(s => isDarkColor(s.body) || isDarkColor(s.app));
  const earlyPx = early ? pixel(early, 10, 10) : null;
  const midPx = mid ? pixel(mid, 10, 10) : null;
  const latePx = late ? pixel(late, 10, 10) : null;
  return {
    label, samples, whiteFrames,
    firstDarkAt: firstDark ? firstDark.t : null,
    firstWhiteAt: whiteFrames.length ? whiteFrames[0].t : null,
    lastWhiteAt: whiteFrames.length ? whiteFrames[whiteFrames.length - 1].t : null,
    earlyPx, midPx, latePx
  };
}

function report(r) {
  console.log('\n=== ' + r.label + ' ===');
  console.log('采样帧数: ' + r.samples.length + '（约 0 - 3000ms，rAF 逐帧）');
  console.log('白色帧数: ' + r.whiteFrames.length +
    (r.whiteFrames.length ? '（首帧 ' + r.firstWhiteAt + 'ms，末帧 ' + r.lastWhiteAt + 'ms）' : ''));
  console.log('首次深色生效: ' + (r.firstDarkAt === null ? '从未' : r.firstDarkAt + 'ms'));
  console.log('首屏截图(10,10)像素: ' + JSON.stringify(r.earlyPx) +
    '  中段(~1s)像素: ' + JSON.stringify(r.midPx) +
    '  尾帧截图(10,10)像素: ' + JSON.stringify(r.latePx));
  const keys = [0, 50, 100, 150, 200, 300, 500, 900, 1400, 1800, 2400, 2900];
  for (const t of keys) {
    const s = r.samples.find(x => x.t >= t);
    if (!s) continue;
    console.log('  t≈' + String(t).padStart(4) + 'ms  html=' + fmtColor(s.html).padEnd(22) +
      ' body=' + fmtColor(s.body).padEnd(22) + ' #app=' + fmtColor(s.app).padEnd(22) +
      ' css=' + (s.href || 'none'));
  }
}

(async () => {
  const server = await startServer();
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: resolveChromePath(),
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage']
    });
    const fixtures = [
      { path: '', name: 'A 标准页（有 #__css-map__）' },
      { path: 'inline', name: 'B 内联浅色底（无 #__css-map__）' },
      { path: 'csr', name: 'C 延迟 CSR 注入（模拟动态/空间页）' }
    ];
    const scripted = [];
    let baselineHasWhite = false;
    for (const fx of fixtures) {
      const baseline = await runCase(browser, url + fx.path, false, fx.name + ' / 对照组');
      const scr = await runCase(browser, url + fx.path, true, fx.name + ' / 注入脚本');
      report(baseline);
      report(scr);
      scripted.push(scr);
      baselineHasWhite = baselineHasWhite || baseline.whiteFrames.length > 0;
    }

    const flashes = scripted.filter(r =>
      r.whiteFrames.length > 0 || isWhitePixel(r.earlyPx) || isWhitePixel(r.midPx) || isWhitePixel(r.latePx));
    const hasFlash = flashes.length > 0;
    console.log('\n判定: ' + (hasFlash ? '存在白屏/白色绘制帧' : '未检测到白屏闪烁'));
    console.log('依据: ' + scripted.map(r => r.label.split(' / ')[0] + ' 白色帧=' + r.whiteFrames.length +
      ', 首屏像素白=' + isWhitePixel(r.earlyPx)).join(' | '));
    if (!baselineHasWhite) console.log('注意: 对照组未出现白色帧，fixture 可能需要调整');

    if (LIVE) {
      try {
        const liveBase = await runCase(browser, 'https://www.bilibili.com/', false,
          '真实站点 / 对照组：www.bilibili.com', 15000);
        report(liveBase);
        const live = await runCase(browser, 'https://www.bilibili.com/', true,
          '真实站点 / 注入脚本：www.bilibili.com', 15000);
        report(live);
      } catch (e) { console.log('\n真实站点测试跳过: ' + e.message.split('\n')[0]); }
    }

    if (STRICT && hasFlash) {
      console.log('\nFAIL: 注入脚本后仍出现白色帧');
      process.exitCode = 1;
    } else if (STRICT) {
      console.log('\nPASS: 无白屏闪烁');
    }
  } finally {
    if (browser) await browser.close();
    server.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
