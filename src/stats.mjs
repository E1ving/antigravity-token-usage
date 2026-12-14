import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';

const USD_TO_CNY = 7.25;

// Estimated API list pricing per 1M tokens (USD)
function getModelPricing(modelName) {
  const m = (modelName || '').toLowerCase();
  if (m.includes('lite') || /(^|[-_/])mini($|[-_/])/.test(m) || m.includes('haiku')) {
    return { input: 0.15, cacheRead: 0.015, output: 0.60, tier: 'Lite' };
  }
  if (m.includes('flash') || m.includes('low')) {
    return { input: 0.30, cacheRead: 0.03, output: 2.50, tier: 'Flash' };
  }
  if (m.includes('opus')) {
    return { input: 15.0, cacheRead: 1.50, output: 75.0, tier: 'Opus' };
  }
  if (m.includes('sonnet')) {
    return { input: 3.0, cacheRead: 0.30, output: 15.0, tier: 'Sonnet' };
  }
  if (m.includes('xhigh') || m.includes('ultra')) {
    return { input: 2.50, cacheRead: 0.25, output: 15.0, tier: 'Ultra' };
  }
  if (m.includes('high') || m.includes('pro')) {
    return { input: 2.00, cacheRead: 0.20, output: 12.0, tier: 'Pro' };
  }
  return { input: 1.25, cacheRead: 0.125, output: 10.0, tier: 'Standard' };
}

function estimateCostUsd(modelName, input, cacheRead, output) {
  const p = getModelPricing(modelName);
  const actual =
    (input / 1e6) * p.input +
    (cacheRead / 1e6) * p.cacheRead +
    (output / 1e6) * p.output;
  const withoutCache =
    ((input + cacheRead) / 1e6) * p.input +
    (output / 1e6) * p.output;
  return {
    costUsd: actual,
    savedUsd: Math.max(0, withoutCache - actual),
  };
}

function toLocalDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getWeekStartKey(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const day = dt.getDay();
  const diff = (day + 6) % 7; // Monday
  dt.setDate(dt.getDate() - diff);
  return toLocalDateKey(dt);
}

function addDays(dateStr, delta) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + delta);
  return toLocalDateKey(dt);
}

function formatTokensZh(n) {
  if (n >= 1e8) return `${(n / 1e8).toFixed(2)}亿`;
  if (n >= 1e4) return `${(n / 1e4).toFixed(1)}万`;
  return n.toLocaleString('zh-CN');
}

function formatDurationZh(seconds) {
  if (!seconds || seconds < 60) return `${Math.max(0, Math.round(seconds || 0))} 秒`;
  const totalMins = Math.round(seconds / 60);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hrs > 0) return `${hrs} 小时 ${mins} 分`;
  return `${mins} 分钟`;
}

// Extract likely project/workspace directory name from paths found in transcript lines
const CURRENT_USER = (() => {
  try {
    return os.userInfo().username.toLowerCase();
  } catch {
    return '';
  }
})();

const IGNORED_SEGMENTS = new Set([
  'users', 'user', 'home', 'administrator', 'desktop', 'documents',
  'downloads', 'appdata', 'local', 'roaming', 'temp', 'tmp', 'windows',
  'program files', 'program files (x86)', 'programdata', 'node_modules',
  '.gemini', '.agents', '.git', 'antigravity', 'brain', 'scratch', 'dist', 'src',
  ...(CURRENT_USER ? [CURRENT_USER] : []),
]);

const WIN_PATH_RE = /(?:^|[^a-zA-Z0-9_])([c-zC-Z]:(?:\\\\|\\|\/(?!\/))[^\s"'`<>,;|{}\[\]]{2,160})/g;
const UNIX_PATH_RE = /(?:^|[^a-zA-Z0-9_:])(\/(?:Users|home|workspace|projects|repos|work)\/[^\s"'`<>,;|{}\[\]]{2,160})/g;

function extractProjectCandidates(text, counts) {
  if (!text || text.length < 4) return;
  const matches = [];
  let m;
  WIN_PATH_RE.lastIndex = 0;
  while ((m = WIN_PATH_RE.exec(text)) !== null) matches.push(m[1]);
  UNIX_PATH_RE.lastIndex = 0;
  while ((m = UNIX_PATH_RE.exec(text)) !== null) matches.push(m[1]);

  for (const raw of matches) {
    const cleaned = raw.replace(/\\\\/g, '/').replace(/\\/g, '/');
    const lower = cleaned.toLowerCase();
    if (
      lower.includes('/.gemini/') ||
      lower.includes('/.agents/') ||
      lower.includes('/appdata/') ||
      lower.includes('/program files') ||
      lower.includes('/windows/') ||
      lower.includes('/node_modules/')
    ) {
      continue;
    }

    const parts = cleaned.split('/').filter(Boolean);
    let candidate = null;
    if (parts.length >= 2 && /^[c-zC-Z]:$/.test(parts[0])) {
      if (parts[1].toLowerCase() === 'users' && parts.length >= 4) {
        const p3 = parts[3];
        if (!IGNORED_SEGMENTS.has(p3.toLowerCase())) {
          candidate = p3;
        } else if (parts.length >= 5 && !IGNORED_SEGMENTS.has(parts[4].toLowerCase())) {
          candidate = parts[4];
        }
      } else if (!IGNORED_SEGMENTS.has(parts[1].toLowerCase())) {
        const p1 = parts[1];
        if (
          ['projects', 'project', 'code', 'repos', 'workspace', 'workspaces', 'dev', 'work', 'study', 'github'].includes(
            p1.toLowerCase()
          ) &&
          parts.length >= 3 &&
          !IGNORED_SEGMENTS.has(parts[2].toLowerCase())
        ) {
          candidate = parts[2];
        } else {
          candidate = p1;
        }
      }
    } else if (parts.length >= 3) {
      const idx = ['users', 'home'].includes(parts[0].toLowerCase()) ? 2 : 1;
      if (parts[idx] && !IGNORED_SEGMENTS.has(parts[idx].toLowerCase())) {
        candidate = parts[idx];
      }
    }

    if (candidate) {
      candidate = candidate.replace(/[)"'.,;:]+$/, '');
      const cl = candidate.toLowerCase();
      if (
        candidate.length >= 2 &&
        candidate.length <= 64 &&
        !candidate.startsWith('.') &&
        !/\.(exe|dll|com|org|net|io|dev|google|cn|json|jsonl|js|mjs|ts|py|md|html|css|log|png|jpg|svg)$/i.test(cl) &&
        !cl.includes('://')
      ) {
        counts.set(candidate, (counts.get(candidate) || 0) + 1);
      }
    }
  }
}

async function parseTranscriptFile(filePath, convId, state) {
  let stream;
  try {
    stream = fs.createReadStream(filePath, { encoding: 'utf8' });
  } catch {
    return;
  }

  const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });
  const timestamps = [];
  const projectCounts = new Map();
  let convTokens = 0;
  let convInput = 0;
  let convCache = 0;
  let convOutput = 0;
  let convCostUsd = 0;
  let convSavedUsd = 0;
  let convRequests = 0;
  let convLastDate = null;

  try {
    for await (const line of rl) {
      if (!line || line[0] !== '{') continue;

      // Collect workspace path hints from tool calls or user input (sample up to 40 hits)
      if (projectCounts.size < 20 && (line.includes(':\\\\') || line.includes(':/') || line.includes('/Users/'))) {
        extractProjectCandidates(line, projectCounts);
      }

      const hasTokens = line.includes('"input_tokens"') || line.includes('"output_tokens"');
      const hasCreated = line.includes('"created_at"');
      if (!hasTokens && !hasCreated) continue;

      let obj;
      try {
        obj = JSON.parse(line);
      } catch {
        continue;
      }

      let ts = NaN;
      if (obj.created_at) {
        ts = Date.parse(obj.created_at);
        if (!Number.isNaN(ts)) {
          timestamps.push(ts);
        }
      }

      if (!hasTokens) continue;
      const input = Number(obj.input_tokens) || 0;
      const cacheRead = Number(obj.cache_read_tokens) || 0;
      const output = Number(obj.output_tokens) || 0;
      const total = input + cacheRead + output;
      if (total <= 0) continue;

      const dt = Number.isNaN(ts) ? new Date() : new Date(ts);
      const dateKey = toLocalDateKey(dt);
      const hour = dt.getHours();
      const model = obj.model || 'unknown';
      const { costUsd, savedUsd } = estimateCostUsd(model, input, cacheRead, output);

      convTokens += total;
      convInput += input;
      convCache += cacheRead;
      convOutput += output;
      convCostUsd += costUsd;
      convSavedUsd += savedUsd;
      convRequests += 1;
      if (!convLastDate || dateKey > convLastDate) convLastDate = dateKey;

      state.totalInput += input;
      state.totalCacheRead += cacheRead;
      state.totalOutput += output;
      state.totalCostUsd += costUsd;
      state.totalSavedUsd += savedUsd;
      state.totalRequests += 1;

      state.hourly[hour].total += total;
      state.hourly[hour].requests += 1;

      let dayEntry = state.dailyMap.get(dateKey);
      if (!dayEntry) {
        dayEntry = {
          date: dateKey,
          total: 0,
          input: 0,
          cacheRead: 0,
          output: 0,
          costUsd: 0,
          savedUsd: 0,
          requests: 0,
          convSet: new Set(),
        };
        state.dailyMap.set(dateKey, dayEntry);
      }
      dayEntry.total += total;
      dayEntry.input += input;
      dayEntry.cacheRead += cacheRead;
      dayEntry.output += output;
      dayEntry.costUsd += costUsd;
      dayEntry.savedUsd += savedUsd;
      dayEntry.requests += 1;
      dayEntry.convSet.add(convId);

      let modelEntry = state.modelMap.get(model);
      if (!modelEntry) {
        modelEntry = {
          model,
          tier: getModelPricing(model).tier,
          total: 0,
          input: 0,
          cacheRead: 0,
          output: 0,
          costUsd: 0,
          savedUsd: 0,
          requests: 0,
        };
        state.modelMap.set(model, modelEntry);
      }
      modelEntry.total += total;
      modelEntry.input += input;
      modelEntry.cacheRead += cacheRead;
      modelEntry.output += output;
      modelEntry.costUsd += costUsd;
      modelEntry.savedUsd += savedUsd;
      modelEntry.requests += 1;
    }
  } catch {
    // Ignore partially written or unreadable files
  }

  if (convTokens > 0) {
    state.totalConversations += 1;

    // Determine best project name for this conversation
    let projectName = '通用 / 未归类';
    let bestCount = 0;
    for (const [name, cnt] of projectCounts.entries()) {
      if (cnt > bestCount) {
        bestCount = cnt;
        projectName = name;
      }
    }

    let proj = state.projectMap.get(projectName);
    if (!proj) {
      proj = {
        project: projectName,
        total: 0,
        input: 0,
        cacheRead: 0,
        output: 0,
        costUsd: 0,
        savedUsd: 0,
        requests: 0,
        conversations: 0,
        lastActive: convLastDate,
      };
      state.projectMap.set(projectName, proj);
    }
    proj.total += convTokens;
    proj.input += convInput;
    proj.cacheRead += convCache;
    proj.output += convOutput;
    proj.costUsd += convCostUsd;
    proj.savedUsd += convSavedUsd;
    proj.requests += convRequests;
    proj.conversations += 1;
    if (convLastDate && (!proj.lastActive || convLastDate > proj.lastActive)) {
      proj.lastActive = convLastDate;
    }
  }

  // Longest continuous active session (gap <= 30 min)
  if (timestamps.length >= 2) {
    timestamps.sort((a, b) => a - b);
    const MAX_GAP_MS = 30 * 60 * 1000;
    let sessionStart = timestamps[0];
    let prev = timestamps[0];
    for (let i = 1; i < timestamps.length; i++) {
      if (timestamps[i] - prev > MAX_GAP_MS) {
        const durSec = (prev - sessionStart) / 1000;
        if (durSec > state.longestTaskSeconds) state.longestTaskSeconds = durSec;
        sessionStart = timestamps[i];
      }
      prev = timestamps[i];
    }
    const lastDurSec = (prev - sessionStart) / 1000;
    if (lastDurSec > state.longestTaskSeconds) state.longestTaskSeconds = lastDurSec;
  }
}

export async function collectUsageStats(options = {}) {
  const brainDir =
    options.brainDir ||
    process.env.ANTIGRAVITY_BRAIN_DIR ||
    path.join(os.homedir(), '.gemini', 'antigravity', 'brain');

  const state = {
    totalInput: 0,
    totalCacheRead: 0,
    totalOutput: 0,
    totalCostUsd: 0,
    totalSavedUsd: 0,
    totalRequests: 0,
    totalConversations: 0,
    longestTaskSeconds: 0,
    dailyMap: new Map(),
    modelMap: new Map(),
    projectMap: new Map(),
    hourly: Array.from({ length: 24 }, (_, hour) => ({ hour, total: 0, requests: 0 })),
    scannedFiles: 0,
    skippedFiles: 0,
  };

  if (fs.existsSync(brainDir)) {
    let entries = [];
    try {
      entries = fs.readdirSync(brainDir, { withFileTypes: true });
    } catch {
      entries = [];
    }

    const tasks = [];
    for (const ent of entries) {
      if (!ent.isDirectory()) continue;
      const transcriptPath = path.join(
        brainDir,
        ent.name,
        '.system_generated',
        'logs',
        'transcript.jsonl'
      );
      try {
        fs.accessSync(transcriptPath, fs.constants.R_OK);
        state.scannedFiles += 1;
        tasks.push(parseTranscriptFile(transcriptPath, ent.name, state));
      } catch {
        if (fs.existsSync(transcriptPath)) {
          state.skippedFiles += 1;
        }
      }
    }
    await Promise.all(tasks);
  }

  const totalTokens = state.totalInput + state.totalCacheRead + state.totalOutput;
  const activeDates = Array.from(state.dailyMap.keys()).sort();

  let peakDayTokens = 0;
  let peakDayDate = null;
  for (const [dateKey, entry] of state.dailyMap.entries()) {
    if (entry.total > peakDayTokens) {
      peakDayTokens = entry.total;
      peakDayDate = dateKey;
    }
  }

  let longestStreak = 0;
  let run = 0;
  let prevDate = null;
  for (const d of activeDates) {
    if (prevDate && addDays(prevDate, 1) === d) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prevDate = d;
  }

  const todayKey = toLocalDateKey(new Date());
  const yesterdayKey = addDays(todayKey, -1);
  let currentStreak = 0;
  let cursor = state.dailyMap.has(todayKey)
    ? todayKey
    : state.dailyMap.has(yesterdayKey)
      ? yesterdayKey
      : null;
  while (cursor && state.dailyMap.has(cursor)) {
    currentStreak += 1;
    cursor = addDays(cursor, -1);
  }

  const daysBack = Math.min(Math.max(Number(options.days) || 365, 30), 730);
  const startKey = addDays(todayKey, -(daysBack - 1));
  const dailySeries = [];
  let runningCumulative = 0;

  for (const d of activeDates) {
    if (d < startKey) {
      runningCumulative += state.dailyMap.get(d).total;
    }
  }

  for (let i = 0; i < daysBack; i++) {
    const d = addDays(startKey, i);
    const e = state.dailyMap.get(d);
    const total = e ? e.total : 0;
    runningCumulative += total;
    dailySeries.push({
      date: d,
      total,
      input: e ? e.input : 0,
      cacheRead: e ? e.cacheRead : 0,
      output: e ? e.output : 0,
      costUsd: e ? Number(e.costUsd.toFixed(4)) : 0,
      savedUsd: e ? Number(e.savedUsd.toFixed(4)) : 0,
      requests: e ? e.requests : 0,
      conversations: e ? e.convSet.size : 0,
      cumulative: runningCumulative,
    });
  }

  const weekMap = new Map();
  for (const day of dailySeries) {
    const wk = getWeekStartKey(day.date);
    let w = weekMap.get(wk);
    if (!w) {
      w = {
        weekStart: wk,
        total: 0,
        input: 0,
        cacheRead: 0,
        output: 0,
        costUsd: 0,
        requests: 0,
        activeDays: 0,
      };
      weekMap.set(wk, w);
    }
    w.total += day.total;
    w.input += day.input;
    w.cacheRead += day.cacheRead;
    w.output += day.output;
    w.costUsd += day.costUsd;
    w.requests += day.requests;
    if (day.total > 0) w.activeDays += 1;
  }
  const weeklySeries = Array.from(weekMap.values())
    .map((w) => ({ ...w, costUsd: Number(w.costUsd.toFixed(4)) }))
    .sort((a, b) => a.weekStart.localeCompare(b.weekStart));

  const models = Array.from(state.modelMap.values())
    .map((m) => ({
      ...m,
      costUsd: Number(m.costUsd.toFixed(4)),
      savedUsd: Number(m.savedUsd.toFixed(4)),
    }))
    .sort((a, b) => b.total - a.total);

  const projects = Array.from(state.projectMap.values())
    .map((p) => ({
      ...p,
      costUsd: Number(p.costUsd.toFixed(4)),
      savedUsd: Number(p.savedUsd.toFixed(4)),
    }))
    .sort((a, b) => b.total - a.total);

  const recentDays = activeDates
    .slice(-60)
    .reverse()
    .map((d) => {
      const e = state.dailyMap.get(d);
      return {
        date: d,
        total: e.total,
        input: e.input,
        cacheRead: e.cacheRead,
        output: e.output,
        costUsd: Number(e.costUsd.toFixed(4)),
        savedUsd: Number(e.savedUsd.toFixed(4)),
        requests: e.requests,
        conversations: e.convSet.size,
      };
    });

  const todayEntry = state.dailyMap.get(todayKey);

  const summary = {
    totalTokens,
    inputTokens: state.totalInput,
    cacheReadTokens: state.totalCacheRead,
    outputTokens: state.totalOutput,
    totalCostUsd: Number(state.totalCostUsd.toFixed(4)),
    totalSavedUsd: Number(state.totalSavedUsd.toFixed(4)),
    usdToCny: USD_TO_CNY,
    todayTokens: todayEntry ? todayEntry.total : 0,
    todayCostUsd: todayEntry ? Number(todayEntry.costUsd.toFixed(4)) : 0,
    todayRequests: todayEntry ? todayEntry.requests : 0,
    peakDayTokens,
    peakDayDate,
    longestTaskSeconds: Math.round(state.longestTaskSeconds),
    longestStreak,
    currentStreak,
    activeDays: activeDates.length,
    totalConversations: state.totalConversations,
    totalRequests: state.totalRequests,
    scannedFiles: state.scannedFiles,
    skippedFiles: state.skippedFiles,
  };

  const textSummary = [
    `Antigravity Token 用量汇总（扫描 ${state.scannedFiles} 个会话，${projects.length} 个项目）：`,
    `- 累计 Token 数：${formatTokensZh(totalTokens)}（估算等效费用 $${summary.totalCostUsd.toFixed(2)} / ¥${(summary.totalCostUsd * USD_TO_CNY).toFixed(2)}，缓存已省 $${summary.totalSavedUsd.toFixed(2)}）`,
    `- 今日用量：${formatTokensZh(summary.todayTokens)}（$${summary.todayCostUsd.toFixed(2)}，${summary.todayRequests} 次请求）`,
    `- 单日峰值：${formatTokensZh(peakDayTokens)}${peakDayDate ? `（${peakDayDate}）` : ''}`,
    `- 最长任务用时：${formatDurationZh(summary.longestTaskSeconds)}`,
    `- 连续活跃：当前 ${currentStreak} 天 / 最长 ${longestStreak} 天（共活跃 ${activeDates.length} 天）`,
  ].join('\n');

  return {
    generatedAt: new Date().toISOString(),
    today: todayKey,
    summary,
    daily: dailySeries,
    weekly: weeklySeries,
    hourly: state.hourly,
    models,
    projects,
    recentDays,
    textSummary,
  };
}
