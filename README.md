# 采序 · 采购中控平台

基于 [Tabler](https://github.com/tabler/tabler) 开源 UI 组件制作的采购中控前端展示项目。通过采购指标、订单台账、供应商列表和风险提示，展示采购工作台的常见信息与操作。界面使用中文，支持桌面与手机浏览；所有业务数据均为虚构演示数据。

## 功能

- 采购总览：支出指标、预算执行、支出趋势与品类分布。
- 订单台账：按订单号、物料或供应商搜索，按状态筛选，分页查看订单与详情。
- 供应商、采购分析和风险中心：从不同视图查看演示业务信息。
- 统计周期切换：在月度和季度数据之间切换。
- CSV 导出：下载带 UTF-8 BOM 的订单数据，方便使用 Excel 打开。
- 离线展示：构建产物包含完整样式和脚本，无需 CDN 或后台服务。

## 快速体验

从仓库的 Releases 页面下载 `caixu-procurement-control-v0.1.0.zip`，解压后双击 `index.html`。发行包包含页面、使用说明与开源许可，不需要安装 Node.js。

GitHub 仓库用于提交源码；可在线访问的页面在启用 GitHub Pages 并成功部署后生成。请使用仓库实际显示的链接，本项目不预填尚未创建的网址。

## 本地开发

要求 Node.js 20 或更新版本，建议 Node.js 22。下载或克隆仓库后，在项目目录运行：

```sh
npm ci
npm run build
npm start
```

打开 <http://127.0.0.1:4173/>。也可直接打开构建生成的 `index.html`。修改 `assets/dashboard.css` 或 `assets/dashboard.js` 后，重新执行 `npm run build` 并刷新页面；不需要重启预览服务。

## 技术与目录

页面使用 HTML、CSS、原生 JavaScript 与 SVG，Tabler 版本固定为 1.4.0。构建和本地服务使用 Node.js 标准库，浏览器验证使用 Playwright。

```text
assets/dashboard.css       页面样式与响应式布局
assets/dashboard.js        演示数据、界面渲染与交互
assets/Tabler-LICENSE.txt  Tabler 原始许可
build.cjs                 生成离线页面与设计候选
server.cjs                本机静态预览服务
verify.cjs                浏览器交互验证
.github/workflows/pages.yml  GitHub Pages 部署配置
CHANGELOG.md              版本更新说明
LICENSE                   本项目 MIT 许可
```

`index.html`、`publish/` 和 `design-demos/` 为构建产物，不纳入源码提交。日志、测试报告与截图保存在 `.tmp/`，不发布到仓库。

## 验证

首次运行浏览器验证前安装 Chromium：

```sh
npx playwright install chromium
npm test
```

Linux 环境可使用 `npx playwright install --with-deps chromium` 安装系统依赖。已安装 Microsoft Edge 的 Windows 环境也可在 PowerShell 中运行：

```powershell
$env:PLAYWRIGHT_CHANNEL = 'msedge'
npm test
```

验证覆盖离线资源、订单搜索与筛选、分页、详情弹窗、周期切换、导航、CSV 导出、脚本错误，以及 1440px 和 375px 视口的横向溢出。报告与截图输出到 `.tmp/verification/`。

## 部署到 GitHub Pages

1. 将本项目上传到自己的 GitHub 公开仓库，默认分支使用 `main`。
2. 在仓库 Settings → Pages 中将 Source 设为 **GitHub Actions**。
3. 在 Actions 中运行 **Deploy GitHub Pages**，或向 `main` 推送更新。
4. 工作流成功后，通过仓库 Pages 显示的地址访问页面。

工作流仅发布 `publish/`。GitHub Pages 不依赖本机预览服务，电脑关机后仍可访问。源码首次上传与发行版发布是独立步骤：上传源码后，还需在 Releases 中创建 `v0.1.0` 并附上发行包。

## 开源来源与二次开发

[Tabler](https://github.com/tabler/tabler) 提供基础 CSS、按钮、表格、卡片和进度条样式，遵循 MIT 许可，原许可保存在 `assets/Tabler-LICENSE.txt` 并嵌入构建后的 HTML。

本项目在这些组件之上实现采购场景的数据结构、中文工作台、统计图、视图导航、订单检索与导出、响应式布局，以及离线打包和验证脚本。图表使用 SVG 与 CSS 实现。未部署 ERPNext 或完整 ERP 系统，也未使用 ApexCharts。

本项目代码采用 MIT 许可，详见 [LICENSE](LICENSE)。第三方组件继续遵循其原始许可。

## 范围

当前版本为前端展示项目：无账号登录、后台、数据库、真实审批、支付或 ERP 接口。页面状态保存在内存中，刷新后恢复演示数据；CSV 导出内容也属于虚构数据。
