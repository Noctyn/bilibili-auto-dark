<div align="center">
  <img src="./assets/icon.svg" alt="B站夜间模式 · 跟随系统 Logo" width="96" height="96">
  <h1>B站夜间模式 · 跟随系统</h1>
  <p>跟随操作系统 / 浏览器深浅色偏好（<code>prefers-color-scheme</code>）自动切换 B 站官方深色模式的油猴脚本。</p>
  <p><a href="https://raw.githubusercontent.com/Noctyn/bilibili-auto-dark/main/bilibili-auto-dark.user.js"><strong>一键安装脚本</strong></a></p>
</div>

## 核心特性

- **实时跟随系统**：通过 `matchMedia` 监听系统主题变化，页面无需刷新即可即时切换，并同步对齐 Cookie（`theme_style`）、`localStorage`、DOM 类名/属性及 `#__css-map__`。
- **首屏零白闪**：在 `document-start` 阶段同时覆盖 `html`、`body` 与 `#app` 的底色、前景色与 `color-scheme`，待官方主题样式就绪后自动撤掉覆盖层交还站点样式。
- **原生菜单集成**：自动定位 B 站顶栏头像下拉的「主题」子菜单，在「深色 / 浅色」旁注入样式一致且支持键盘操作（`Enter` / `Space`、`role="switch"`）的「跟随系统」开关，无额外悬浮按钮。
- **尊重手动切换**：当检测到用户在页面上手动点击 B 站官方深浅色开关时，自动进入「手动接管」（支持「系统主题下次变化」「30 分钟」「2 小时」「直到手动恢复」）。
- **跨标签同步**：通过 `GM_addValueChangeListener`（及同域 `storage` 事件兜底）在多个 B 站标签页间同步状态与配置。

## 安装与前置条件

1. 在浏览器安装 **Tampermonkey**、**Violentmonkey** 或 **脚本猫（ScriptCat）**。
2. **Chrome / Edge 用户注意**：在扩展管理页中打开脚本扩展的详情，确认已开启 **「允许运行用户脚本（Allow User Scripts）」**（旧版浏览器为开发者模式）。
3. 点击 [**一键安装脚本**](https://raw.githubusercontent.com/Noctyn/bilibili-auto-dark/main/bilibili-auto-dark.user.js)（或手动导入 [bilibili-auto-dark.user.js](./bilibili-auto-dark.user.js)），打开任意 B 站页面即可生效。

## 使用与配置

- **快速启停**：在 B 站顶栏头像菜单 →「主题」子菜单中点击「跟随系统」开关。
- **高级设置**：点击浏览器油猴扩展菜单中的 **「夜间模式设置」** 打开设置面板，或通过 **「切换深浅色（临时接管）」** 快速临时切换。
- **可配置项**：
  - `启用跟随系统`：总开关，关闭后脚本完全待机，交由 B 站官方开关控制。
  - `手动接管时长`：`系统主题下次变化`（默认）/ `30 分钟` / `2 小时` / `直到手动恢复`。
  - `零闪烁补偿`：是否在页面加载完成前压住白底（默认开启）。
  - `切换时刷新页面`：切换主题时是否自动刷新页面（带 60 秒防循环保护，默认关闭）。
  - `控制台输出调试日志`：开启后输出 `[BiliAutoDark]` 日志；油猴沙箱作用域内提供 `window.__BiliAutoDark` 调试接口。

## 测试

项目包含基于 mock DOM/GM 的单元测试，以及基于 `patchright` + 本机 Chrome/Edge 的真实渲染闪烁与菜单集成 E2E 测试：

```bash
# 运行全部测试（单元测试 + E2E 测试）
npm test

# 仅运行单元测试
npm run test:unit

# 仅运行 E2E 测试（白屏闪烁检测 + 原生菜单集成）
npm run test:e2e

# 单独运行闪烁测试 / 菜单测试 / 含真实站点的闪烁测试
npm run test:flash
npm run test:menu
npm run test:live
```

> 若 Chrome/Edge 未安装在默认路径，可通过环境变量 `CHROME_PATH` 指定浏览器可执行文件路径。
