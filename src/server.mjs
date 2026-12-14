import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { collectUsageStats } from './stats.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_URI = 'ui://token-usage/app.html';
const APP_MIME = 'text/html;profile=mcp-app';

function readAppHtml() {
  const candidates = [
    process.env.TOKEN_USAGE_APP_HTML,
    path.join(__dirname, 'app.html'),
    path.join(__dirname, '..', 'dist', 'app.html'),
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) {
      return fs.readFileSync(p, 'utf8');
    }
  }
  throw new Error(`app.html not found in: ${candidates.join(', ')}`);
}

const server = new McpServer({
  name: 'token-usage',
  version: '1.0.0',
});

// 1. UI Resource
server.registerResource(
  'token-usage-app',
  APP_URI,
  {
    title: 'Antigravity Token 用量统计面板',
    description: 'Codex 风格的 Antigravity 每日/每周/累计 Token 用量热力图与统计仪表盘',
    mimeType: APP_MIME,
    _meta: {
      ui: {
        prefersBorder: false,
      },
    },
  },
  async () => ({
    contents: [
      {
        uri: APP_URI,
        mimeType: APP_MIME,
        text: readAppHtml(),
        _meta: {
          ui: {
            prefersBorder: false,
          },
        },
      },
    ],
  })
);

// 2. Main entrypoint tool (Sidebar global view + Side pane + Chat inline)
server.registerTool(
  'open_token_usage',
  {
    title: 'Token Usage',
    description:
      '打开 Antigravity Token Usage 统计仪表盘（每日/每周/累计/24h节律、按项目拆解、费用估算、峰值、连续天数与模型分布）。',
    inputSchema: {
      days: z
        .number()
        .int()
        .min(30)
        .max(730)
        .optional()
        .describe('统计最近多少天，默认 365 天'),
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
      },
      'com.google.antigravity/ui': {
        entrypoints: [
          { type: 'aux_pane', title: 'Token Usage' },
          { type: 'global', title: 'Token Usage' },
        ],
      },
    },
  },
  async (args) => {
    const data = await collectUsageStats({ days: args?.days });
    return {
      content: [{ type: 'text', text: data.textSummary }],
      structuredContent: data,
    };
  }
);

// 3. App-only refresh tool (called by the Refresh button inside the UI)
server.registerTool(
  'refresh_token_usage',
  {
    title: '刷新 Token 用量统计',
    description: '重新扫描本地 Antigravity 会话日志并返回最新的 Token 统计数据。',
    inputSchema: {
      days: z.number().int().min(30).max(730).optional(),
    },
    _meta: {
      ui: {
        visibility: ['app'],
      },
    },
  },
  async (args) => {
    const data = await collectUsageStats({ days: args?.days });
    return {
      content: [{ type: 'text', text: data.textSummary }],
      structuredContent: data,
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
