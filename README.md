<div align="center">
  <img src="./assets/icon.svg" alt="B站夜间模式 · 跟随系统 Logo" width="96" height="96">
  <h1>B站夜间模式 · 跟随系统</h1>
  <p>基于系统或浏览器深浅色偏好（<code>prefers-color-scheme</code>）自动切换 B 站原生深色模式的油猴脚本。</p>
  <p><a href="https://raw.githubusercontent.com/Noctyn/bilibili-auto-dark/main/bilibili-auto-dark.user.js"><strong>一键安装脚本</strong></a></p>
</div>

## 功能特性

- **状态同步**：监听系统主题变化实现无刷新切换，自动同步 B 站的 Cookie（`theme_style`）、`localStorage` 及 DOM 属性。
- **防白屏闪烁**：在 `document-start` 阶段注入临时背景色覆盖层，待站点原生样式加载完成后自动移除，避免深色模式下的首屏闪烁。
- **原生 UI 集成**：在 B 站顶栏「主题」设置中无侵入注入「跟随系统」开关，样式与官方组件保持一致，并支持键盘无障碍操作。
- **手动接管策略**：识别用户的手动切换行为，可配置临时接管规则（如：系统主题下次变化时恢复、定时恢复或永久保持手动）。
- **跨标签页通信**：依赖 `GM_addValueChangeListener` 与 `storage` 事件，在多个 B 站标签页间自动同步主题状态与脚本配置。

## 效果预览

<table>
  <tr>
    <th align="center">原生「主题」菜单集成</th>
    <th align="center">高级设置面板</th>
  </tr>
  <tr>
    <td align="center"><img src="./assets/preview-menu.png" alt="B 站原生主题菜单集成「跟随系统」开关" width="380"></td>
    <td align="center"><img src="./assets/preview-panel.png" alt="夜间模式高级设置面板" width="320"></td>
  </tr>
</table>

## 安装指南

1. 安装用户脚本管理器（推荐使用 Tampermonkey、Violentmonkey 或 ScriptCat）。
   > *注：Chromium 系浏览器（Chrome / Edge）需在扩展管理页中确保该扩展已开启「允许运行用户脚本」或开发者模式。*
2. 点击 [**一键安装脚本**](https://raw.githubusercontent.com/Noctyn/bilibili-auto-dark/main/bilibili-auto-dark.user.js) 导入。
3. 打开任意 B 站页面即可生效。

## Bilibili-Evolved 组件版

如果你已安装 **Bilibili-Evolved**，可直接以组件形式导入使用，无需重复安装独立脚本：

- **组件仓库**：[Noctyn/Bilibili-Evolved](https://github.com/Noctyn/Bilibili-Evolved)（源码：[registry/lib/components/style/auto-dark](https://github.com/Noctyn/Bilibili-Evolved/tree/master/registry/lib/components/style/auto-dark)）
- **组件直链导入**（Bilibili-Evolved `设置面板 → 功能库 → 链接添加` 粘贴以下链接）：
  ```text
  https://raw.githubusercontent.com/Noctyn/Bilibili-Evolved/master/registry/dist/components/style/auto-dark.js
  ```
- **集成特性**：内置提前注入插件（首屏及动态/空间页 CSR 防白屏）、功能面板快捷状态切换小组件，并自动同步 Bilibili-Evolved 自带的「深色模式（简化版）」(`integratedDarkMode`) 界面配色。

## 配置与使用

脚本提供两处操作入口：

1. **快速启停**：鼠标悬停 B 站顶栏头像 ->「主题」，直接操作「跟随系统」开关。
2. **高级设置**：点击油猴扩展菜单中的**「夜间模式设置」**，支持调整以下选项：
   - **手动接管时长**：默认 `系统主题下次变化`，可选 `30 分钟`、`2 小时` 或 `直到手动恢复`。
   - **防闪烁补偿**：默认开启，控制是否在页面加载前压制白底。
   - **切换时刷新页面**：默认关闭（内置 60 秒防循环重载保护）。
   - **调试模式**：开启后输出 `[BiliAutoDark]` 控制台日志，并在沙箱作用域暴露 `window.__BiliAutoDark` 接口供调试。

## 开发与测试

项目包含基于 mock 环境的单元测试，以及基于 `patchright` 的真实浏览器渲染（闪烁检测与 UI 集成）E2E 测试。

```bash
# 运行全部测试（Unit + E2E）
npm test

# 仅运行单元测试
npm run test:unit

# 仅运行 E2E 测试
npm run test:e2e

# 独立运行指定测试集
npm run test:flash  # 闪烁检测
npm run test:menu   # 菜单集成测试
npm run test:live   # 真实站点渲染测试
```
