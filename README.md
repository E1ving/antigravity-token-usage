<h1 align="center">Antigravity Token Usage</h1>

<p align="center">
  <a href="./README.zh-CN.md">中</a> / <a href="./README.md"><strong>EN</strong></a>
</p>

<p align="center">
  A native <strong>Google Antigravity</strong> MCP App plugin for local token usage analytics — featuring a Codex-inspired activity dashboard styled to match Antigravity's native UI. 100% offline, zero telemetry.
</p>

![Antigravity Token Usage Preview](./assets/preview.png)

## Features

- **6 Core KPI Metrics**: Total Tokens, Estimated API Cost (with Cache Savings badge), Peak Day, Longest Session, Longest Streak, and Current Streak
- **4 Activity Views**: **Daily** (365-day dot heatmap), **Weekly** (26-week bar chart), **Cumulative** (area curve), and **Hourly** (24h rhythm)
- **By Project**: Automatic workspace attribution from conversation tool paths, with session counts, token share, and estimated cost
- **Breakdown & Models**: Input / Cached / Output stacked bar, cache hit rate, per-model tier & cost breakdown
- **Recent Activity & CSV Export**: One-click `EN / 中` language switch, `$ USD / ¥ CNY` currency toggle, and daily CSV export
- **Native Integration**: Supports both full-page sidebar (`global`) and side pane (`aux_pane`) entrypoints with automatic dark/light theme sync

## Installation

> **Requirement**: Node.js >= 20 (`node --version`). Prebuilt `dist/` artifacts are included in the repository — **no `npm install` required**.

### macOS / Linux

```bash
git clone https://github.com/E1ving/antigravity-token-usage.git ~/.gemini/config/plugins/token-usage
```

### Windows (PowerShell)

```powershell
git clone https://github.com/E1ving/antigravity-token-usage.git "$env:USERPROFILE\.gemini\config\plugins\token-usage"
```

### Or Install via Release Zip

1. Download `antigravity-token-usage-v*.zip` from [Releases](https://github.com/E1ving/antigravity-token-usage/releases).
2. Extract to `~/.gemini/config/plugins/token-usage/` (on Windows: `%USERPROFILE%\.gemini\config\plugins\token-usage\`).
3. Antigravity automatically discovers the plugin and adds **Token Usage** to the left sidebar (restart Antigravity if it does not appear immediately).

## How It Works

- The local MCP server (`dist/server.mjs`) streams `~/.gemini/antigravity/brain/*/.system_generated/logs/transcript.jsonl` to aggregate `input_tokens`, `cache_read_tokens`, `output_tokens`, `model`, and timestamps.
- The frontend is bundled into a single self-contained HTML file (`dist/app.html`) communicating with Antigravity via `@modelcontextprotocol/ext-apps` with zero external CDN requests.
- All processing happens locally on your machine — **no data is ever sent to external servers**.

## Development

```bash
npm install
npm run build   # Build dist/server.mjs & dist/app.html
npm run pack    # Build and generate release/antigravity-token-usage-v*.zip
```

Set `ANTIGRAVITY_BRAIN_DIR` if you want to point the scanner at a custom transcript directory for testing.

## Notes

- **Cost Estimation**: Estimated locally using Gemini Developer API tier rates (Input / 90% Cache Read discount / Output) for reference only; subscription users are billed by quota. You can customize rates in `getModelPricing` inside `src/stats.mjs`.
- **Project Attribution**: Inferred automatically from local workspace file paths referenced in each conversation; pure chat conversations without file access are grouped under `General / Uncategorized`.

## License

[MIT](./LICENSE)
