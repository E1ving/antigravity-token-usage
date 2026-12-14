# Antigravity Token Usage

一个原生集成在 **Google Antigravity** 侧边栏的本地 Token 用量统计插件（基于 MCP Apps / SEP-1865），采用 Codex 风格的仪表盘版面与 Antigravity 原生极简深色视觉风格，100% 本地扫描、零网络上传。

A native **Google Antigravity** MCP App plugin for local token usage analytics — featuring a Codex-inspired activity dashboard styled to match Antigravity's native UI. 100% offline, zero telemetry.

![Antigravity Token Usage Preview](./assets/preview.png)

## Features / 核心功能

- **6 项核心指标栏**：累计 Token 数、估算 API 费用（含缓存已省金额）、单日用量峰值、最长任务用时、最长连续天数、当前连续天数
- **多维度 Token 活动图**：支持切换 **每天**（年度圆点热力图）、**每周**（26 周柱状图）、**累计总量**（增长曲线）、**24h 节律**（小时分布）
- **按项目拆解**：自动从会话工具路径归类工作区项目，展示各项目会话数、Token 占比与估算费用
- **Token 构成与模型分布**：输入 / 缓存命中 / 输出占比条、缓存命中率、各模型消耗与费用明细
- **最近活跃日期明细 & 一键导出 CSV**：支持 `¥ CNY` / `$ USD` 币种切换与每日明细 CSV 导出
- **原生体验**：同时支持左侧栏全屏入口（`global`）与对话右侧辅助面板入口（`aux_pane`），自动适配宿主深浅色主题

## Installation / 安装方式

> **前置要求 / Requirement**：已安装 Node.js >= 20（`node --version`）。仓库已预构建 `dist/`，**克隆即可直接生效，无需 `npm install`**。

### macOS / Linux

```bash
git clone https://github.com/E1ving/antigravity-token-usage.git ~/.gemini/config/plugins/token-usage
```

### Windows (PowerShell)

```powershell
git clone https://github.com/E1ving/antigravity-token-usage.git "$env:USERPROFILE\.gemini\config\plugins\token-usage"
```

### 或者使用 Release 压缩包

1. 从 [Releases](https://github.com/E1ving/antigravity-token-usage/releases) 下载 `antigravity-token-usage-v*.zip`。
2. 解压到 `~/.gemini/config/plugins/token-usage/`（Windows 为 `C:\Users\<你的用户名>\.gemini\config\plugins\token-usage\`）。
3. Antigravity 会自动发现插件，左侧栏即会出现 **Token Usage** 入口（若未立即显示，重启一次 Antigravity 即可）。

## How It Works / 实现原理

- 插件通过本地 MCP 服务（`dist/server.mjs`）扫描 `~/.gemini/antigravity/brain/*/.system_generated/logs/transcript.jsonl`，流式汇总 `input_tokens`、`cache_read_tokens`、`output_tokens`、`model` 与时间戳。
- 前端界面打包为单个自包含 HTML（`dist/app.html`），通过 `@modelcontextprotocol/ext-apps` 与 Antigravity 宿主通信并同步主题变量，不依赖任何外部 CDN。
- 所有统计完全在本机完成，**不会向任何外部服务器发送数据**。

## Development / 本地开发与构建

```bash
npm install
npm run build
```

构建产物输出至 `dist/server.mjs` 和 `dist/app.html`。

如需自定义扫描目录（例如测试用日志目录），可通过环境变量 `ANTIGRAVITY_BRAIN_DIR` 指定。

## Notes / 说明

- **费用估算**：按 Gemini Developer API 同类档位阶梯价（输入 / 90% 缓存折扣 / 输出）本地估算，仅供参考；订阅套餐用户实际按配额计费。如需调整单价，可修改 `src/stats.mjs` 中的 `getModelPricing`。
- **项目归类**：基于会话内工具调用的文件路径自动推断，未涉及本地文件的纯对话会归入「通用 / 未归类」。

## License

[MIT](./LICENSE)
