import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps/app-with-deps';

const app = new App({ name: 'Antigravity Token Usage', version: '2.1.0' }, {});

const I18N = {
  zh: {
    loading: '正在加载 Token Usage…',
    noData: '暂无可用数据',
    noRecords: '暂无本地 Token 记录',
    noWeekly: '暂无周统计数据',
    noCumulative: '暂无累计数据',
    noHourly: '暂无时段数据',
    noProjects: '暂无项目拆解数据',
    noModels: '暂无模型记录',
    noRows: '暂无记录',
    exportCsv: '↓ 导出 CSV',
    refresh: '↻ 刷新',
    refreshing: '刷新中…',
    refreshedToast: '统计数据已刷新',
    refreshFailedToast: '刷新失败，请重试',
    csvDownloadedToast: '已导出每日用量 CSV 文件',
    csvCopiedToast: '已将 CSV 数据复制到剪贴板',
    totalTokens: '累计 Token 数',
    estCost: '估算 API 费用',
    cacheSaved: (v) => `缓存已省 ${v}`,
    peakDay: 'Token 用量峰值',
    longestTask: '最长任务用时',
    longestStreak: '最长连续天数',
    currentStreak: '当前连续天数',
    daysUnit: (n) => `${n} 天`,
    tokenActivity: 'Token 活动',
    activeDaysBadge: (n) => `${n} 天活跃`,
    tabDaily: '每天',
    tabWeekly: '每周',
    tabCumulative: '累计总量',
    tabHourly: '24h 节律',
    byProject: '按项目拆解',
    projectsBadge: (n) => `${n} 个项目`,
    sessionsTag: (n) => `${n} 会话`,
    collapseProjects: '收起项目列表',
    expandProjects: (n) => `展开全部 ${n} 个项目`,
    compositionModels: 'Token 构成与模型分布',
    cacheHitBadge: (pct) => `缓存命中 ${pct}%`,
    inputLabel: '输入',
    cacheLabel: '缓存',
    outputLabel: '输出',
    recentDays: '最近活跃日期明细',
    totalDaysBadge: (n) => `共 ${n} 天`,
    colDate: '日期',
    colSessions: '会话',
    colInput: '输入',
    colCache: '缓存',
    colOutput: '输出',
    colTotal: '合计',
    colCost: '估算费用',
    showRecent7: '仅看最近 7 天',
    showAllDays: (n) => `展开全部 ${n} 天记录`,
    exactTooltip: (v) => `精确值：${v} tokens`,
    costTooltip:
      '参考 Gemini Developer API 阶梯价（USD / 1M tokens，输入 / 90% 缓存 / 输出）：\nFlash $0.30 / $0.03 / $2.50\nStandard $1.25 / $0.125 / $10.00\nPro $2.00 / $0.20 / $12.00\nUltra $2.50 / $0.25 / $15.00',
    peakTooltip: (d, exact) => (d ? `峰值日期：${d}（${exact}）` : '暂无峰值'),
    longestTaskTooltip: '单次连续会话最长持续时间（间隔 ≤ 30 分钟）',
    longestStreakTooltip: '历史最长连续使用天数',
    currentStreakTooltip: (active) => `截至今日的连续活跃天数（累计活跃 ${active} 天）`,
    tipTotal: (short, exact) => `总计：${short}（${exact}）`,
    tipCost: (cost, saved) => `估算费用：${cost}（缓存省 ${saved}）`,
    tipBreakdown: (i, c, o) => `输入 ${i} · 缓存 ${c} · 输出 ${o}`,
    tipSessReq: (s, r) => `会话 ${s} 个 · 请求 ${r} 次`,
    tipWeekTitle: (d) => `${d} 当周`,
    tipWeekMeta: (d, r) => `活跃 ${d} 天 · 请求 ${r} 次`,
    tipHourTotal: (v) => `累计：${v}`,
    tipHourReqs: (r) => `请求数：${r} 次`,
    uncategorized: '通用 / 未归类',
    months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    csvHeaders: ['日期', '会话数', '请求数', '输入Token', '缓存命中Token', '输出Token', '合计Token', '估算费用(USD)', '缓存节省(USD)'],
  },
  en: {
    loading: 'Loading Token Usage…',
    noData: 'No usage data available',
    noRecords: 'No local token records found',
    noWeekly: 'No weekly data',
    noCumulative: 'No cumulative data',
    noHourly: 'No hourly data',
    noProjects: 'No project breakdown available',
    noModels: 'No model records',
    noRows: 'No records',
    exportCsv: '↓ CSV',
    refresh: '↻ Refresh',
    refreshing: 'Refreshing…',
    refreshedToast: 'Usage stats refreshed',
    refreshFailedToast: 'Refresh failed, please retry',
    csvDownloadedToast: 'Daily usage CSV exported',
    csvCopiedToast: 'CSV copied to clipboard',
    totalTokens: 'Total Tokens',
    estCost: 'Est. API Cost',
    cacheSaved: (v) => `Saved ${v}`,
    peakDay: 'Peak Day',
    longestTask: 'Longest Session',
    longestStreak: 'Longest Streak',
    currentStreak: 'Current Streak',
    daysUnit: (n) => `${n}d`,
    tokenActivity: 'Token Activity',
    activeDaysBadge: (n) => `${n} active days`,
    tabDaily: 'Daily',
    tabWeekly: 'Weekly',
    tabCumulative: 'Cumulative',
    tabHourly: 'Hourly',
    byProject: 'By Project',
    projectsBadge: (n) => `${n} projects`,
    sessionsTag: (n) => `${n} sess`,
    collapseProjects: 'Show fewer projects',
    expandProjects: (n) => `Show all ${n} projects`,
    compositionModels: 'Breakdown & Models',
    cacheHitBadge: (pct) => `Cache hit ${pct}%`,
    inputLabel: 'Input',
    cacheLabel: 'Cached',
    outputLabel: 'Output',
    recentDays: 'Recent Activity',
    totalDaysBadge: (n) => `${n} days`,
    colDate: 'Date',
    colSessions: 'Sess',
    colInput: 'Input',
    colCache: 'Cached',
    colOutput: 'Output',
    colTotal: 'Total',
    colCost: 'Est. Cost',
    showRecent7: 'Show last 7 days',
    showAllDays: (n) => `Show all ${n} days`,
    exactTooltip: (v) => `Exact: ${v} tokens`,
    costTooltip:
      'Estimated via Gemini Developer API tiers (USD / 1M tokens, Input / 90% Cache / Output):\nFlash $0.30 / $0.03 / $2.50\nStandard $1.25 / $0.125 / $10.00\nPro $2.00 / $0.20 / $12.00\nUltra $2.50 / $0.25 / $15.00',
    peakTooltip: (d, exact) => (d ? `Peak date: ${d} (${exact})` : 'No peak yet'),
    longestTaskTooltip: 'Longest continuous active session (gap ≤ 30m)',
    longestStreakTooltip: 'Longest consecutive active days',
    currentStreakTooltip: (active) => `Current streak up to today (${active} active days total)`,
    tipTotal: (short, exact) => `Total: ${short} (${exact})`,
    tipCost: (cost, saved) => `Est. Cost: ${cost} (Saved ${saved})`,
    tipBreakdown: (i, c, o) => `In ${i} · Cache ${c} · Out ${o}`,
    tipSessReq: (s, r) => `${s} sessions · ${r} requests`,
    tipWeekTitle: (d) => `Week of ${d}`,
    tipWeekMeta: (d, r) => `${d} active days · ${r} requests`,
    tipHourTotal: (v) => `Total: ${v}`,
    tipHourReqs: (r) => `Requests: ${r}`,
    uncategorized: 'General / Uncategorized',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    csvHeaders: ['Date', 'Sessions', 'Requests', 'InputTokens', 'CacheReadTokens', 'OutputTokens', 'TotalTokens', 'EstCostUSD', 'CacheSavedUSD'],
  },
};

function detectLang(locale) {
  const loc = (locale || navigator.language || 'en').toLowerCase();
  return loc.startsWith('zh') ? 'zh' : 'en';
}

let lang = detectLang();
let currency = lang === 'zh' ? 'CNY' : 'USD';
let userToggledLang = false;
let userToggledCurrency = false;

let currentData = null;
let activeTab = 'daily'; // 'daily' | 'weekly' | 'cumulative' | 'hourly'
let selectedDate = null;
let showAllDays = false;
let showAllProjects = false;
let isRefreshing = false;

const rootEl = document.getElementById('root');
const tooltipEl = document.getElementById('tooltip');
const toastEl = document.getElementById('toast');
let toastTimer = null;

function t() {
  return I18N[lang] || I18N.en;
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function formatTokens(n) {
  if (!n) return '0';
  if (lang === 'zh') {
    if (n >= 1e8) return `${(n / 1e8).toFixed(2)}亿`;
    if (n >= 1e4) return `${(n / 1e4).toFixed(1)}万`;
    return n.toLocaleString('zh-CN');
  }
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return n.toLocaleString('en-US');
}

function formatExact(n) {
  return (Number(n) || 0).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US');
}

function formatMoney(usd) {
  const rate = currentData?.summary?.usdToCny || 7.25;
  const val = Number(usd) || 0;
  if (currency === 'CNY') {
    const cny = val * rate;
    return `¥${cny >= 100 ? cny.toFixed(1) : cny.toFixed(2)}`;
  }
  return `$${val >= 100 ? val.toFixed(1) : val.toFixed(2)}`;
}

function formatDuration(seconds) {
  if (lang === 'zh') {
    if (!seconds || seconds < 60) return `${Math.max(0, Math.round(seconds || 0))} 秒`;
    const totalMins = Math.round(seconds / 60);
    const hrs = Math.floor(totalMins / 60);
    const mins = totalMins % 60;
    return hrs > 0 ? `${hrs} 小时 ${mins} 分` : `${mins} 分钟`;
  }
  if (!seconds || seconds < 60) return `${Math.max(0, Math.round(seconds || 0))}s`;
  const totalMins = Math.round(seconds / 60);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
}

function formatProjectName(name) {
  if (name === '通用 / 未归类' || name === 'General / Uncategorized') {
    return t().uncategorized;
  }
  return name;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showTooltip(evt, html) {
  tooltipEl.innerHTML = html;
  tooltipEl.classList.add('visible');
  moveTooltip(evt);
}

function moveTooltip(evt) {
  const pad = 14;
  const rect = tooltipEl.getBoundingClientRect();
  let x = evt.clientX + pad;
  let y = evt.clientY - rect.height - pad;
  if (x + rect.width > window.innerWidth - 10) {
    x = evt.clientX - rect.width - pad;
  }
  if (y < 10) {
    y = evt.clientY + pad;
  }
  tooltipEl.style.left = `${Math.max(8, x)}px`;
  tooltipEl.style.top = `${Math.max(8, y)}px`;
}

function hideTooltip() {
  tooltipEl.classList.remove('visible');
}

function buildHeatmapSvg(daily) {
  const tr = t();
  if (!daily || daily.length === 0) {
    return `<div class="loading">${tr.noRecords}</div>`;
  }

  const firstParts = daily[0].date.split('-').map(Number);
  const firstDt = new Date(firstParts[0], firstParts[1] - 1, firstParts[2]);
  const leadingBlanks = firstDt.getDay();
  const totalSlots = leadingBlanks + daily.length;
  const numCols = Math.ceil(totalSlots / 7);

  const activeVals = daily
    .map((d) => d.total)
    .filter((v) => v > 0)
    .sort((a, b) => a - b);

  const q = (p) => (activeVals.length ? activeVals[Math.floor((activeVals.length - 1) * p)] : 0);
  const t1 = q(0.25);
  const t2 = q(0.55);
  const t3 = q(0.85);

  const getLevel = (val) => {
    if (!val || val <= 0) return 0;
    if (val <= t1) return 1;
    if (val <= t2) return 2;
    if (val <= t3) return 3;
    return 4;
  };

  const step = 16;
  const radius = 5.4;
  const padX = 8;
  const padTop = 8;
  const labelHeight = 22;
  const svgW = padX * 2 + (numCols - 1) * step + radius * 2;
  const svgH = padTop + 6 * step + radius * 2 + labelHeight;

  const fills = ['var(--dot-0)', 'var(--dot-1)', 'var(--dot-2)', 'var(--dot-3)', 'var(--dot-4)'];

  const circles = [];
  const monthLabels = [];
  let lastMonth = -1;
  let lastLabelCol = -4;

  daily.forEach((d, idx) => {
    const slot = leadingBlanks + idx;
    const col = Math.floor(slot / 7);
    const row = slot % 7;
    const cx = padX + radius + col * step;
    const cy = padTop + radius + row * step;

    const m = Number(d.date.slice(5, 7));
    if (m !== lastMonth) {
      if (col - lastLabelCol >= 3) {
        monthLabels.push({ x: cx, text: tr.months[m - 1] || `${m}` });
        lastLabelCol = col;
      }
      lastMonth = m;
    }

    const lvl = getLevel(d.total);
    const isSel = selectedDate === d.date;
    circles.push(
      `<circle class="hm-dot${isSel ? ' selected' : ''}" data-idx="${idx}" cx="${cx}" cy="${cy}" r="${radius}" fill="${fills[lvl]}" />`
    );
  });

  const labelY = padTop + 6 * step + radius * 2 + 15;
  const monthsSvg = monthLabels
    .map(
      (ml) =>
        `<text x="${ml.x}" y="${labelY}" text-anchor="start" font-size="10.5" fill="var(--text-muted)" font-weight="500">${ml.text}</text>`
    )
    .join('');

  return `
    <div class="svg-stage">
      <svg class="heatmap-svg" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="${tr.tokenActivity}">
        ${circles.join('')}
        ${monthsSvg}
      </svg>
    </div>
  `;
}

function buildWeeklyChartHtml(weekly) {
  const slice = (weekly || []).slice(-26);
  if (!slice.length) return `<div class="loading">${t().noWeekly}</div>`;

  const W = 900;
  const H = 190;
  const padL = 52;
  const padR = 12;
  const padT = 16;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxVal = Math.max(1, ...slice.map((w) => w.total));

  const barStep = plotW / slice.length;
  const barW = Math.max(8, Math.min(24, barStep * 0.6));

  const gridLines = [0, 0.5, 1]
    .map((r) => {
      const y = padT + plotH * (1 - r);
      const val = Math.round(maxVal * r);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.07" stroke-dasharray="3 3" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="var(--text-muted)">${formatTokens(val)}</text>
      `;
    })
    .join('');

  const bars = slice
    .map((w, idx) => {
      const h = (w.total / maxVal) * plotH;
      const x = padL + idx * barStep + (barStep - barW) / 2;
      const y = padT + plotH - h;
      const showLabel = idx % Math.max(1, Math.ceil(slice.length / 8)) === 0;
      const label = showLabel
        ? `<text x="${x + barW / 2}" y="${H - 6}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${w.weekStart.slice(5)}</text>`
        : '';
      return `
        <rect class="week-bar" data-widx="${idx}" x="${x}" y="${y}" width="${barW}" height="${Math.max(3, h)}" rx="4.5" fill="${w.total > 0 ? 'url(#barGrad)' : 'var(--dot-0)'}" style="cursor:pointer" />
        ${label}
      `;
    })
    .join('');

  return `
    <div class="svg-stage">
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#a8c7fa" />
            <stop offset="100%" stop-color="#4e79b8" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${bars}
      </svg>
    </div>
  `;
}

function buildCumulativeChartHtml(daily) {
  if (!daily || !daily.length) return `<div class="loading">${t().noCumulative}</div>`;

  const step = Math.max(1, Math.floor(daily.length / 90));
  const pts = [];
  for (let i = 0; i < daily.length; i += step) pts.push(daily[i]);
  if (pts[pts.length - 1] !== daily[daily.length - 1]) pts.push(daily[daily.length - 1]);

  const W = 900;
  const H = 190;
  const padL = 54;
  const padR = 14;
  const padT = 16;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxVal = Math.max(1, pts[pts.length - 1].cumulative);

  const coords = pts.map((p, i) => {
    const x = padL + (i / Math.max(1, pts.length - 1)) * plotW;
    const y = padT + plotH - (p.cumulative / maxVal) * plotH;
    return [x, y];
  });

  const linePath = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${coords[coords.length - 1][0].toFixed(1)},${padT + plotH} L${coords[0][0].toFixed(1)},${padT + plotH} Z`;

  const gridLines = [0, 0.5, 1]
    .map((r) => {
      const y = padT + plotH * (1 - r);
      const val = Math.round(maxVal * r);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.07" stroke-dasharray="3 3" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="var(--text-muted)">${formatTokens(val)}</text>
      `;
    })
    .join('');

  const xLabels = [0, 0.25, 0.5, 0.75, 1]
    .map((r) => {
      const idx = Math.floor((pts.length - 1) * r);
      const x = padL + r * plotW;
      return `<text x="${x}" y="${H - 6}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${pts[idx].date.slice(5)}</text>`;
    })
    .join('');

  const last = coords[coords.length - 1];

  return `
    <div class="svg-stage">
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="cumGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8ab4f8" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#8ab4f8" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        ${gridLines}
        <path d="${areaPath}" fill="url(#cumGrad)" />
        <path d="${linePath}" fill="none" stroke="#a8c7fa" stroke-width="2" stroke-linejoin="round" />
        <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3.5" fill="#a8c7fa" stroke="#16171a" stroke-width="1.5" />
        ${xLabels}
      </svg>
    </div>
  `;
}

function buildHourlyChartHtml(hourly) {
  const list = hourly || [];
  if (!list.length) return `<div class="loading">${t().noHourly}</div>`;

  const W = 900;
  const H = 190;
  const padL = 52;
  const padR = 12;
  const padT = 16;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxVal = Math.max(1, ...list.map((h) => h.total));

  const barStep = plotW / 24;
  const barW = Math.max(10, barStep * 0.62);

  const gridLines = [0, 0.5, 1]
    .map((r) => {
      const y = padT + plotH * (1 - r);
      const val = Math.round(maxVal * r);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.07" stroke-dasharray="3 3" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="var(--text-muted)">${formatTokens(val)}</text>
      `;
    })
    .join('');

  const bars = list
    .map((h, idx) => {
      const bh = (h.total / maxVal) * plotH;
      const x = padL + idx * barStep + (barStep - barW) / 2;
      const y = padT + plotH - bh;
      const label =
        idx % 3 === 0
          ? `<text x="${x + barW / 2}" y="${H - 6}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${String(h.hour).padStart(2, '0')}:00</text>`
          : '';
      return `
        <rect class="hour-bar" data-hidx="${idx}" x="${x}" y="${y}" width="${barW}" height="${Math.max(3, bh)}" rx="4.5" fill="${h.total > 0 ? 'url(#hourGrad)' : 'var(--dot-0)'}" style="cursor:pointer" />
        ${label}
      `;
    })
    .join('');

  return `
    <div class="svg-stage">
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="hourGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#a8c7fa" />
            <stop offset="100%" stop-color="#3e587d" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${bars}
      </svg>
    </div>
  `;
}

function exportCsv(data) {
  const tr = t();
  const rows = [
    tr.csvHeaders,
    ...(data.recentDays || []).map((d) => [
      d.date,
      d.conversations,
      d.requests,
      d.input,
      d.cacheRead,
      d.output,
      d.total,
      d.costUsd,
      d.savedUsd,
    ]),
  ];
  const csv = '\uFEFF' + rows.map((r) => r.join(',')).join('\n');
  try {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `antigravity-token-usage-${data.today || 'export'}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(tr.csvDownloadedToast);
  } catch {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(csv);
      showToast(tr.csvCopiedToast);
    }
  }
}

function render(data) {
  const tr = t();
  if (!data || !data.summary) {
    rootEl.innerHTML = `<div class="loading">${tr.noData}</div>`;
    return;
  }

  currentData = data;
  const s = data.summary;
  const totalNonZero = Math.max(1, s.totalTokens);
  const inputPct = ((s.inputTokens / totalNonZero) * 100).toFixed(1);
  const cachePct = ((s.cacheReadTokens / totalNonZero) * 100).toFixed(1);
  const outputPct = ((s.outputTokens / totalNonZero) * 100).toFixed(1);
  const cacheHitRate =
    s.inputTokens + s.cacheReadTokens > 0
      ? ((s.cacheReadTokens / (s.inputTokens + s.cacheReadTokens)) * 100).toFixed(1)
      : '0.0';

  const activityContent =
    activeTab === 'daily'
      ? buildHeatmapSvg(data.daily)
      : activeTab === 'weekly'
        ? buildWeeklyChartHtml(data.weekly)
        : activeTab === 'cumulative'
          ? buildCumulativeChartHtml(data.daily)
          : buildHourlyChartHtml(data.hourly);

  const allProjects = data.projects || [];
  const visibleProjects = showAllProjects ? allProjects : allProjects.slice(0, 6);
  const maxProjTokens = Math.max(1, ...allProjects.map((p) => p.total));
  const projectsHtml = visibleProjects.length
    ? visibleProjects
        .map((p) => {
          const pct = ((p.total / totalNonZero) * 100).toFixed(1);
          const barW = Math.max(3, (p.total / maxProjTokens) * 100).toFixed(1);
          const displayProj = formatProjectName(p.project);
          return `
            <div class="bar-row">
              <div class="bar-row-top">
                <span class="row-name-wrap">
                  <span class="row-name" title="${escapeHtml(displayProj)}">${escapeHtml(displayProj)}</span>
                  <span class="tier-tag">${tr.sessionsTag(p.conversations)}</span>
                </span>
                <span class="row-val">
                  ${formatTokens(p.total)} (${pct}%)
                  <span class="row-cost">${formatMoney(p.costUsd)}</span>
                </span>
              </div>
              <div class="progress-track">
                <div class="progress-fill proj" style="width:${barW}%"></div>
              </div>
            </div>
          `;
        })
        .join('')
    : `<div class="subtitle">${tr.noProjects}</div>`;

  const topModels = (data.models || []).slice(0, 6);
  const maxModelTokens = Math.max(1, ...topModels.map((m) => m.total));
  const modelsHtml = topModels.length
    ? topModels
        .map((m) => {
          const pct = ((m.total / totalNonZero) * 100).toFixed(1);
          const barW = Math.max(3, (m.total / maxModelTokens) * 100).toFixed(1);
          return `
            <div class="bar-row">
              <div class="bar-row-top">
                <span class="row-name-wrap">
                  <span class="row-name" title="${escapeHtml(m.model)}">${escapeHtml(m.model)}</span>
                  <span class="tier-tag">${escapeHtml(m.tier || 'Std')}</span>
                </span>
                <span class="row-val">
                  ${formatTokens(m.total)} (${pct}%)
                  <span class="row-cost">${formatMoney(m.costUsd)}</span>
                </span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${barW}%"></div>
              </div>
            </div>
          `;
        })
        .join('')
    : `<div class="subtitle">${tr.noModels}</div>`;

  const allRecent = data.recentDays || [];
  const visibleDays = showAllDays ? allRecent : allRecent.slice(0, 7);
  const recentRows = visibleDays
    .map((d) => {
      const hl = selectedDate === d.date ? ' class="highlight"' : '';
      return `
        <tr${hl}>
          <td>${d.date}</td>
          <td class="num">${d.conversations}</td>
          <td class="num">${formatTokens(d.input)}</td>
          <td class="num">${formatTokens(d.cacheRead)}</td>
          <td class="num">${formatTokens(d.output)}</td>
          <td class="num" style="color:var(--text-primary);font-weight:600">${formatTokens(d.total)}</td>
          <td class="num" style="color:var(--emerald);font-weight:600">${formatMoney(d.costUsd)}</td>
        </tr>
      `;
    })
    .join('');

  rootEl.innerHTML = `
    <div class="header">
      <div class="title-block">
        <h1>Token Usage</h1>
      </div>
      <div class="header-actions">
        <div class="segmented" role="group" aria-label="Language">
          <button class="seg-btn ${lang === 'zh' ? 'active' : ''}" data-lang="zh">中</button>
          <button class="seg-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
        </div>
        <div class="segmented" role="group" aria-label="Currency">
          <button class="seg-btn ${currency === 'CNY' ? 'active' : ''}" data-curr="CNY">¥ CNY</button>
          <button class="seg-btn ${currency === 'USD' ? 'active' : ''}" data-curr="USD">$ USD</button>
        </div>
        <button id="exportBtn" class="btn">${tr.exportCsv}</button>
        <button id="refreshBtn" class="btn" ${isRefreshing ? 'disabled' : ''}>
          ${isRefreshing ? tr.refreshing : tr.refresh}
        </button>
      </div>
    </div>

    <div class="metrics-bar">
      <div class="metric-item" title="${tr.exactTooltip(formatExact(s.totalTokens))}">
        <div class="metric-value">${formatTokens(s.totalTokens)}</div>
        <div class="metric-label">${tr.totalTokens}</div>
      </div>
      <div class="metric-item" title="${escapeHtml(tr.costTooltip)}">
        <div class="metric-value">${formatMoney(s.totalCostUsd)}</div>
        <div class="metric-label">${tr.estCost}</div>
        <div class="metric-sub">${tr.cacheSaved(formatMoney(s.totalSavedUsd))}</div>
      </div>
      <div class="metric-item" title="${tr.peakTooltip(s.peakDayDate, formatExact(s.peakDayTokens))}">
        <div class="metric-value">${formatTokens(s.peakDayTokens)}</div>
        <div class="metric-label">${tr.peakDay}</div>
      </div>
      <div class="metric-item" title="${tr.longestTaskTooltip}">
        <div class="metric-value">${formatDuration(s.longestTaskSeconds)}</div>
        <div class="metric-label">${tr.longestTask}</div>
      </div>
      <div class="metric-item" title="${tr.longestStreakTooltip}">
        <div class="metric-value">${tr.daysUnit(s.longestStreak)}</div>
        <div class="metric-label">${tr.longestStreak}</div>
      </div>
      <div class="metric-item" title="${tr.currentStreakTooltip(s.activeDays)}">
        <div class="metric-value">${tr.daysUnit(s.currentStreak)}</div>
        <div class="metric-label">${tr.currentStreak}</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">${tr.tokenActivity}</div>
          <span class="badge">${tr.activeDaysBadge(s.activeDays)}</span>
        </div>
        <div class="segmented">
          <button class="seg-btn ${activeTab === 'daily' ? 'active' : ''}" data-tab="daily">${tr.tabDaily}</button>
          <button class="seg-btn ${activeTab === 'weekly' ? 'active' : ''}" data-tab="weekly">${tr.tabWeekly}</button>
          <button class="seg-btn ${activeTab === 'cumulative' ? 'active' : ''}" data-tab="cumulative">${tr.tabCumulative}</button>
          <button class="seg-btn ${activeTab === 'hourly' ? 'active' : ''}" data-tab="hourly">${tr.tabHourly}</button>
        </div>
      </div>
      ${activityContent}
    </div>

    <div class="card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">${tr.byProject}</div>
          <span class="badge">${tr.projectsBadge(allProjects.length)}</span>
        </div>
      </div>
      <div class="project-grid">
        ${projectsHtml}
      </div>
      ${
        allProjects.length > 6
          ? `<button id="toggleProjBtn" class="expand-btn">${showAllProjects ? tr.collapseProjects : tr.expandProjects(allProjects.length)}</button>`
          : ''
      }
    </div>

    <div class="details-grid">
      <div class="card">
        <div class="card-header">
          <div class="card-title">${tr.compositionModels}</div>
          <span class="badge green">${tr.cacheHitBadge(cacheHitRate)}</span>
        </div>
        <div class="comp-bar">
          <div class="comp-seg input" style="width:${inputPct}%"></div>
          <div class="comp-seg cache" style="width:${cachePct}%"></div>
          <div class="comp-seg output" style="width:${outputPct}%"></div>
        </div>
        <div class="comp-legend">
          <span class="comp-legend-item"><span class="swatch" style="background:var(--c-input)"></span>${tr.inputLabel} ${formatTokens(s.inputTokens)} (${inputPct}%)</span>
          <span class="comp-legend-item"><span class="swatch" style="background:var(--c-cache)"></span>${tr.cacheLabel} ${formatTokens(s.cacheReadTokens)} (${cachePct}%)</span>
          <span class="comp-legend-item"><span class="swatch" style="background:var(--c-output)"></span>${tr.outputLabel} ${formatTokens(s.outputTokens)} (${outputPct}%)</span>
        </div>
        <div class="bar-list" style="margin-top:4px">
          ${modelsHtml}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">${tr.recentDays}</div>
          <span class="badge">${tr.totalDaysBadge(s.activeDays)}</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>${tr.colDate}</th>
              <th class="num">${tr.colSessions}</th>
              <th class="num">${tr.colInput}</th>
              <th class="num">${tr.colCache}</th>
              <th class="num">${tr.colOutput}</th>
              <th class="num">${tr.colTotal}</th>
              <th class="num">${tr.colCost}</th>
            </tr>
          </thead>
          <tbody>
            ${recentRows || `<tr><td colspan="7" style="text-align:center;padding:20px">${tr.noRows}</td></tr>`}
          </tbody>
        </table>
        ${
          allRecent.length > 7
            ? `<button id="toggleDaysBtn" class="expand-btn">${showAllDays ? tr.showRecent7 : tr.showAllDays(allRecent.length)}</button>`
            : ''
        }
      </div>
    </div>
  `;

  document.getElementById('refreshBtn')?.addEventListener('click', handleRefresh);
  document.getElementById('exportBtn')?.addEventListener('click', () => exportCsv(currentData));
  document.getElementById('toggleDaysBtn')?.addEventListener('click', () => {
    showAllDays = !showAllDays;
    render(currentData);
  });
  document.getElementById('toggleProjBtn')?.addEventListener('click', () => {
    showAllProjects = !showAllProjects;
    render(currentData);
  });

  rootEl.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      userToggledLang = true;
      if (!userToggledCurrency) {
        currency = lang === 'zh' ? 'CNY' : 'USD';
      }
      render(currentData);
    });
  });

  rootEl.querySelectorAll('[data-curr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currency = btn.dataset.curr;
      userToggledCurrency = true;
      render(currentData);
    });
  });

  rootEl.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      hideTooltip();
      render(currentData);
    });
  });

  if (activeTab === 'daily') {
    rootEl.querySelectorAll('.hm-dot[data-idx]').forEach((dot) => {
      const day = data.daily[Number(dot.dataset.idx)];
      dot.addEventListener('mouseenter', (evt) => {
        showTooltip(
          evt,
          `<div class="tooltip-date">${day.date}</div>
           <div class="tooltip-total">${tr.tipTotal(formatTokens(day.total), formatExact(day.total))}</div>
           <div class="tooltip-cost">${tr.tipCost(formatMoney(day.costUsd), formatMoney(day.savedUsd))}</div>
           <div>${tr.tipBreakdown(formatTokens(day.input), formatTokens(day.cacheRead), formatTokens(day.output))}</div>
           <div>${tr.tipSessReq(day.conversations, day.requests)}</div>`
        );
      });
      dot.addEventListener('mousemove', moveTooltip);
      dot.addEventListener('mouseleave', hideTooltip);
      dot.addEventListener('click', () => {
        selectedDate = selectedDate === day.date ? null : day.date;
        render(currentData);
      });
    });
  } else if (activeTab === 'weekly') {
    const slice = (data.weekly || []).slice(-26);
    rootEl.querySelectorAll('.week-bar').forEach((bar) => {
      const w = slice[Number(bar.dataset.widx)];
      bar.addEventListener('mouseenter', (evt) => {
        showTooltip(
          evt,
          `<div class="tooltip-date">${tr.tipWeekTitle(w.weekStart)}</div>
           <div class="tooltip-total">${tr.tipTotal(formatTokens(w.total), formatExact(w.total))}</div>
           <div class="tooltip-cost">${tr.estCost}: ${formatMoney(w.costUsd)}</div>
           <div>${tr.tipWeekMeta(w.activeDays, w.requests)}</div>`
        );
      });
      bar.addEventListener('mousemove', moveTooltip);
      bar.addEventListener('mouseleave', hideTooltip);
    });
  } else if (activeTab === 'hourly') {
    const list = data.hourly || [];
    rootEl.querySelectorAll('.hour-bar').forEach((bar) => {
      const h = list[Number(bar.dataset.hidx)];
      bar.addEventListener('mouseenter', (evt) => {
        showTooltip(
          evt,
          `<div class="tooltip-date">${String(h.hour).padStart(2, '0')}:00 – ${String(h.hour).padStart(2, '0')}:59</div>
           <div class="tooltip-total">${tr.tipHourTotal(formatTokens(h.total))}</div>
           <div>${tr.tipHourReqs(h.requests)}</div>`
        );
      });
      bar.addEventListener('mousemove', moveTooltip);
      bar.addEventListener('mouseleave', hideTooltip);
    });
  }
}

async function handleRefresh() {
  if (isRefreshing) return;
  isRefreshing = true;
  render(currentData);
  try {
    const result = await app.callServerTool({
      name: 'refresh_token_usage',
      arguments: {},
    });
    if (result?.structuredContent) {
      currentData = result.structuredContent;
      showToast(t().refreshedToast);
    }
  } catch (err) {
    console.error('Refresh failed:', err);
    showToast(t().refreshFailedToast);
  } finally {
    isRefreshing = false;
    render(currentData);
  }
}

function applyContext(ctx) {
  if (!ctx) return;
  if (ctx.theme) {
    applyDocumentTheme(ctx.theme);
    document.documentElement.setAttribute('data-theme', ctx.theme);
  }
  if (ctx.styles?.variables) {
    applyHostStyleVariables(ctx.styles.variables);
  }
  if (ctx.locale && !userToggledLang) {
    const nextLang = detectLang(ctx.locale);
    if (nextLang !== lang) {
      lang = nextLang;
      if (!userToggledCurrency) {
        currency = lang === 'zh' ? 'CNY' : 'USD';
      }
      if (currentData) render(currentData);
    }
  }
}

app.ontoolinput = () => {
  if (!currentData) {
    rootEl.innerHTML = `<div class="loading">${t().loading}</div>`;
  }
};

app.ontoolresult = (result) => {
  if (result?.structuredContent) {
    render(result.structuredContent);
  }
};

app.onhostcontextchanged = (ctx) => {
  applyContext(ctx);
};

async function init() {
  try {
    await app.connect();
    applyContext(app.getHostContext());
  } catch (err) {
    console.error('MCP App connect failed:', err);
  }
}

init();
