/*
 * 原生主题菜单集成 E2E（patchright + 本机 Chrome）
 *
 * 验证：脚本会在「深色 / 浅色」并存的子菜单里注入「跟随系统」开关，
 * 复用官方条目样式、点击可启停、Vue 重建菜单后能自动重新挂载且无重复，
 * 并且页面里不再有自定义悬浮按钮。
 *
 * 运行：node .e2e/menu.test.cjs
 */
const { chromium } = require('patchright');
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { resolveChromePath, buildGmShim, startFixtureServer } = require('./helpers.cjs');

const ROOT = __dirname;
const FIX = path.join(ROOT, 'fixture');
const USER_JS = path.join(ROOT, '..', 'bilibili-auto-dark.user.js');

const SHIM = buildGmShim({ menuButtons: true });

function startServer() {
  return startFixtureServer(FIX, url => (url === '/menu' ? 'index-menu.html' : url.replace(/^\//, '') || 'index-menu.html'));
}

const results = [];
function check(name, fn) {
  try { fn(); results.push('PASS  ' + name); }
  catch (e) { results.push('FAIL  ' + name + ' :: ' + e.message); process.exitCode = 1; }
}

(async () => {
  const server = await startServer();
  const url = 'http://127.0.0.1:' + server.address().port + '/menu';
  const browser = await chromium.launch({ executablePath: resolveChromePath(), headless: true, args: ['--no-sandbox'] });
  try {
    const context = await browser.newContext({ colorScheme: 'dark', viewport: { width: 900, height: 700 } });
    await context.addInitScript({ content: SHIM + '\n' + fs.readFileSync(USER_JS, 'utf8') });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message.split('\n')[0]));
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(700);   // 等 Vue 模拟重建 + MutationObserver 重注入

    const snap = async () => page.evaluate(() => {
      const box = document.getElementById('theme-submenu');
      const rows = box ? box.querySelectorAll('[data-bili-auto-dark-follow]') : [];
      const row = rows[0];
      const light = box ? Array.from(box.children).find(el => el.textContent.trim() === '浅色') : null;
      const cs = el => el ? getComputedStyle(el) : null;
      return {
        followCount: rows.length,
        text: row ? row.textContent.trim() : null,
        on: row ? row.classList.contains('is-on') : null,
        role: row ? row.getAttribute('role') : null,
        ariaChecked: row ? row.getAttribute('aria-checked') : null,
        cls: row ? row.className : null,
        rowStyle: row ? { padding: cs(row).padding, fontSize: cs(row).fontSize, color: cs(row).color,
          display: cs(row).display, switchBg: cs(row.querySelector('.bad-follow-switch')).backgroundColor } : null,
        lightStyle: light ? { padding: cs(light).padding, fontSize: cs(light).fontSize, color: cs(light).color } : null,
        hasFab: !!document.getElementById('bad-fab'),
        panelHidden: document.getElementById('bad-panel') ? document.getElementById('bad-panel').hidden : null,
        enabled: row ? row.classList.contains('is-on') : null,
        menuChildren: box ? box.children.length : 0
      };
    });

    let s = await snap();
    check('页面无脚本报错', () => assert.deepEqual(errors, []));
    check('自定义悬浮按钮已移除', () => assert.equal(s.hasFab, false));
    check('主题子菜单注入了唯一的「跟随系统」行', () => {
      assert.equal(s.followCount, 1, 'followCount=' + s.followCount);
      assert.ok(s.text && s.text.includes('跟随系统'), 'text=' + s.text);
    });
    check('默认启用：开关为 on 且背景为品牌粉', () => {
      assert.equal(s.on, true);
      assert.equal(s.role, 'switch');
      assert.equal(s.ariaChecked, 'true');
      assert.equal(s.rowStyle.switchBg, 'rgb(251, 114, 153)');
      assert.equal(s.enabled, true);
    });
    check('注入行复用了官方条目的样式类与计算样式', () => {
      assert.ok(s.cls.includes('submenu-item'), 'cls=' + s.cls);
      assert.ok(!s.cls.includes('selected'), '不应带选中态: ' + s.cls);
      assert.equal(s.rowStyle.padding, s.lightStyle.padding);
      assert.equal(s.rowStyle.fontSize, s.lightStyle.fontSize);
      assert.equal(s.rowStyle.color, s.lightStyle.color);
      assert.equal(s.rowStyle.display, 'flex');
    });
    check('Vue 重建菜单后自动重新挂载、无重复', () => {
      assert.equal(s.menuChildren, 3, '子菜单应有 深色/浅色/跟随系统 三项');
    });

    // 点击开关：停用
    await page.locator('[data-bili-auto-dark-follow]').click();
    await page.waitForTimeout(120);
    s = await snap();
    check('点击注入行可停用跟随系统', () => {
      assert.equal(s.enabled, false);
      assert.equal(s.on, false);
      assert.notEqual(s.rowStyle.switchBg, 'rgb(251, 114, 153)');
    });

    // 再点击：启用
    await page.locator('[data-bili-auto-dark-follow]').click();
    await page.waitForTimeout(120);
    s = await snap();
    check('再次点击可重新启用', () => {
      assert.equal(s.enabled, true);
      assert.equal(s.on, true);
      assert.equal(s.ariaChecked, 'true');
    });

    // 键盘 Enter / Space 可切换开关与 aria-checked
    await page.locator('[data-bili-auto-dark-follow]').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(100);
    const afterEnter = await snap();
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);
    const afterSpace = await snap();
    check('注入开关支持键盘 Enter / Space 切换及 aria-checked 同步', () => {
      assert.equal(afterEnter.on, false);
      assert.equal(afterEnter.ariaChecked, 'false');
      assert.equal(afterSpace.on, true);
      assert.equal(afterSpace.ariaChecked, 'true');
    });

    check('设置面板默认隐藏', () => assert.equal(s.panelHidden, true));
    await page.locator('[data-gm-menu="夜间模式设置"]').click();
    await page.waitForTimeout(100);
    const opened = await page.evaluate(() => !document.getElementById('bad-panel').hidden);
    check('高级设置仍可从调试/菜单入口打开', () => assert.equal(opened, true));

    // 手动接管中修改面板其它配置项（如 debug），应保留手动接管态
    await page.locator('#bad-toggle').click();
    await page.waitForTimeout(80);
    await page.locator('#bad-debug').click();
    await page.waitForTimeout(100);
    const overrideCheck = await page.evaluate(() => ({
      stateText: document.getElementById('bad-state-text').textContent,
      resumeDisabled: document.getElementById('bad-resume').disabled
    }));
    check('手动接管中修改面板设置不会意外清除接管状态', () => {
      assert.ok(overrideCheck.stateText.includes('手动接管中'), overrideCheck.stateText);
      assert.equal(overrideCheck.resumeDisabled, false);
    });

    await page.mouse.click(20, 20);
    await page.waitForTimeout(100);
    const closed = await page.evaluate(() => document.getElementById('bad-panel').hidden);
    check('点击面板外部可关闭', () => assert.equal(closed, true));

    // 真实 B 站可能把「浅色」包在 span 里：替换 DOM 后应仍能重新定位注入
    await page.evaluate(() => {
      document.getElementById('theme-submenu').innerHTML =
        '<div class="submenu-item selected"><span>深色</span><span class="tag">内测</span></div>' +
        '<div class="submenu-item"><span>浅色</span></div>';
    });
    await page.waitForTimeout(400);
    s = await snap();
    check('「浅色」包在 span 内时仍能定位并复用条目样式', () => {
      assert.equal(s.followCount, 1, 'followCount=' + s.followCount);
      assert.ok(s.cls && s.cls.includes('submenu-item'), 'cls=' + s.cls);
      assert.equal(s.rowStyle.padding, s.lightStyle.padding);
    });

    // 深层嵌套包裹（div.submenu-item > div.inner > span）仍应提升到 .submenu-item 作为模板
    await page.evaluate(() => {
      document.getElementById('theme-submenu').innerHTML =
        '<div class="submenu-item selected"><div class="inner"><span>深色</span><span class="tag">内测</span></div></div>' +
        '<div class="submenu-item"><div class="inner"><span>浅色</span></div></div>';
    });
    await page.waitForTimeout(400);
    s = await snap();
    check('深层嵌套包裹时仍能提升模板至条目容器并复用样式', () => {
      assert.equal(s.followCount, 1, 'followCount=' + s.followCount);
      assert.ok(s.cls && s.cls.includes('submenu-item'), 'cls=' + s.cls);
      assert.equal(s.rowStyle.padding, s.lightStyle.padding);
    });

    console.log(results.join('\n'));
    console.log(results.every(x => x.startsWith('PASS')) ? '\nALL PASSED' : '\nHAS FAILURES');
    await context.close();
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
