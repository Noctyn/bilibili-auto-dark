const http = require('http');
const fs = require('fs');
const path = require('path');

function resolveChromePath() {
  if (process.env.CHROME_PATH) {
    if (fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
    throw new Error('CHROME_PATH 指向的可执行文件不存在: ' + process.env.CHROME_PATH);
  }
  const candidates = process.platform === 'win32'
    ? [
        'C:/Program Files/Google/Chrome/Application/chrome.exe',
        'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
        process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe') : '',
        'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
        'C:/Program Files/Microsoft/Edge/Application/msedge.exe'
      ]
    : process.platform === 'darwin'
      ? [
          '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
          '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
        ]
      : [
          '/usr/bin/google-chrome',
          '/usr/bin/chromium',
          '/usr/bin/chromium-browser',
          '/usr/bin/microsoft-edge'
        ];

  for (const p of candidates) {
    if (p && fs.existsSync(p)) return p;
  }
  throw new Error('未找到可用的 Chrome / Edge 浏览器，请设置 CHROME_PATH 环境变量。');
}

function buildGmShim(opts) {
  const menuButtons = !!(opts && opts.menuButtons);
  const registerBody = menuButtons
    ? `
  var menuIndex = 0;
  window.GM_registerMenuCommand = function (label, fn) {
    var top = 4 + (menuIndex++) * 22;
    var mount = function () {
      var b = document.createElement('button');
      b.setAttribute('data-gm-menu', label);
      b.textContent = label;
      b.style.cssText = 'position:fixed;right:0;top:' + top + 'px;z-index:2147483640;font-size:11px';
      b.addEventListener('click', fn);
      document.body.appendChild(b);
    };
    if (document.body) mount();
    else document.addEventListener('DOMContentLoaded', mount);
  };`
    : `
  window.GM_registerMenuCommand = function () {};`;

  return `
(function () {
  var store = {};
  window.GM_getValue = function (k, d) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : d; };
  window.GM_setValue = function (k, v) { store[k] = v; };
  window.GM_addValueChangeListener = function () {};
  ${registerBody.trim()}
  window.GM_addStyle = function (css) {
    var s = document.createElement('style');
    s.textContent = css;
    (document.head || document.documentElement || document).appendChild(s);
  };
})();
`;
}

function startFixtureServer(fixtureDir, routeResolver) {
  const rootDir = path.resolve(fixtureDir);
  const server = http.createServer((req, res) => {
    const url = (req.url || '/').split('?')[0];
    const resolved = routeResolver ? routeResolver(url, req) : url.replace(/^\//, '');
    const spec = typeof resolved === 'string' ? { file: resolved } : (resolved || {});
    const file = spec.file || '';
    const p = path.resolve(rootDir, file);
    if (!file || !p.startsWith(rootDir + path.sep) || !fs.existsSync(p)) {
      res.writeHead(404);
      res.end('not found');
      return;
    }
    const isCss = path.extname(p) === '.css';
    const send = () => {
      const headers = Object.assign(
        { 'Content-Type': isCss ? 'text/css; charset=utf-8' : 'text/html; charset=utf-8' },
        spec.headers || {}
      );
      res.writeHead(200, headers);
      res.end(fs.readFileSync(p));
    };
    if (spec.delayMs > 0) setTimeout(send, spec.delayMs);
    else send();
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

module.exports = {
  resolveChromePath,
  buildGmShim,
  startFixtureServer
};
