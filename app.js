'use strict';

const el = id => document.getElementById(id);
const storageKey = STORAGE_KEYS.language;
const stateKey = STORAGE_KEYS.stateV1;
const stateV2Key = STORAGE_KEYS.stateV2;
let v2WriteBlocked = false;
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  taxpayerType: 'op',
  priorYtd: 0,
  baseMonthly: DEFAULT_MONTHLY_OMZET,
  months: Array(12).fill(DEFAULT_MONTHLY_OMZET),
  inspectMonth: 10
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  v2WriteBlocked = false;
  try {
    const rawV2 = localStorage.getItem(stateV2Key);
    if (rawV2 !== null) {
      let parsedV2;
      try {
        parsedV2 = JSON.parse(rawV2);
      } catch {
        v2WriteBlocked = true;
        return normalizeConfig(DEFAULT_STATE);
      }
      if (typeof parsedV2?.schemaVersion === 'number' && parsedV2.schemaVersion > 2) {
        v2WriteBlocked = true;
        return normalizeConfig(DEFAULT_STATE);
      }
      if (isValidStateV2(parsedV2)) {
        const proj = projectV2ToV1(parsedV2);
        return proj.lossless ? normalizeConfig(proj.v1State) : normalizeConfig(DEFAULT_STATE);
      }
      v2WriteBlocked = true;
      return normalizeConfig(DEFAULT_STATE);
    }

    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    const norm = normalizeConfig(parsed);
    const candidateV2 = transformV1ToV2(norm);
    if (isValidStateV2(candidateV2)) {
      const serialized = JSON.stringify(candidateV2);
      if (localStorage.getItem(stateV2Key) === null) {
        localStorage.setItem(stateV2Key, serialized);
      }
    }
    return norm;
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState(forceClearBlocked = false) {
  try {
    if (forceClearBlocked) v2WriteBlocked = false;
    const v1State = { ...state, schemaVersion: 1 };
    localStorage.setItem(stateKey, JSON.stringify(v1State));
    if (!v2WriteBlocked) {
      const v2State = transformV1ToV2(v1State);
      if (isValidStateV2(v2State)) {
        localStorage.setItem(stateV2Key, JSON.stringify(v2State));
      }
    }
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function monthLabel(monthNum, code, hasPrior) {
  if (hasPrior) return 'M' + monthNum;
  const list = code === 'id' ? MONTHS_ID : MONTHS_EN;
  return list[monthNum - 1] || ('M' + monthNum);
}

function formatRp(amount, code = currentLang()) {
  const loc = code === 'id' ? 'id-ID' : 'en-US';
  return 'Rp ' + Math.round(amount).toLocaleString(loc);
}

function formatRpShort(amount, code = currentLang()) {
  const abs = Math.abs(amount);
  if (abs >= 1_000_000_000) {
    const unit = code === 'id' ? ' M' : 'B';
    return 'Rp ' + (amount / 1_000_000_000).toFixed(2) + unit;
  }
  if (abs >= 1_000_000) {
    const unit = code === 'id' ? ' jt' : 'M';
    return 'Rp ' + Math.round(amount / 1_000_000) + unit;
  }
  return formatRp(amount, code);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'id-umkm-tax', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(result) {
  const svg = el('trackerSvg');
  if (!svg) return;
  const code = currentLang();
  const hasPrior = result.priorYtd > 0;
  const W = 640;
  const H = 236;
  const pad = { top: 24, right: 18, bottom: 28, left: 60 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const maxCum = Math.max(
    650_000_000,
    result.totalAnnualGross * 1.12,
    result.config.taxpayerType === 'op' ? OP_FREE_THRESHOLD * 1.25 : 650_000_000
  );
  const yOf = val => pad.top + (1 - Math.min(maxCum, Math.max(0, val)) / maxCum) * plotH;
  const colW = plotW / 12;
  const barW = Math.min(30, colW * 0.62);

  const nodes = [];

  // Horizontal gridlines (3 steps)
  for (let s = 0; s <= 3; s++) {
    const v = (maxCum * s) / 3;
    const y = yOf(v);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: y, x2: W - pad.right, y2: y,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    if (s > 0) {
      nodes.push(svgEl('text', {
        x: pad.left - 8, y: y + 4,
        'text-anchor': 'end', fill: '#5b665e', 'font-size': 10.5
      }, formatRpShort(v, code)));
    }
  }

  // Rp 500M Tax-Free Threshold horizontal line (WP OP)
  if (result.config.taxpayerType === 'op' && OP_FREE_THRESHOLD <= maxCum) {
    const yFree = yOf(OP_FREE_THRESHOLD);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: yFree, x2: W - pad.right, y2: yFree,
      stroke: '#2f5746', 'stroke-width': 1.5, 'stroke-dasharray': '5 4'
    }));
    nodes.push(svgEl('text', {
      x: W - pad.right, y: Math.max(13, yFree - 5),
      'text-anchor': 'end', fill: '#2f5746', 'font-size': 10.5, 'font-weight': 700,
      stroke: '#f5f3ec', 'stroke-width': 3.5, 'stroke-linejoin': 'round', style: 'paint-order: stroke fill'
    }, code === 'id' ? 'Batas bebas Rp 500 jt' : 'Rp 500M free'));
  }

  // Rp 4.8B Annual Cap horizontal line (when within chart scale)
  if (UMKM_ANNUAL_CAP <= maxCum) {
    const yCap = yOf(UMKM_ANNUAL_CAP);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: yCap, x2: W - pad.right, y2: yCap,
      stroke: '#a63429', 'stroke-width': 1.5, 'stroke-dasharray': '4 3'
    }));
    nodes.push(svgEl('text', {
      x: pad.left + 4, y: Math.max(13, yCap - 5),
      'text-anchor': 'start', fill: '#a63429', 'font-size': 10.5, 'font-weight': 700,
      stroke: '#f5f3ec', 'stroke-width': 3.5, 'stroke-linejoin': 'round', style: 'paint-order: stroke fill'
    }, code === 'id' ? 'Batas PP 55: Rp 4,8 M' : 'Rp 4.8B cap'));
  }

  // Cumulative bars & polyline
  const polyPts = [];
  for (let i = 0; i < 12; i++) {
    const m = result.months[i];
    const cx = pad.left + colW * (i + 0.5);
    const barX = cx - barW / 2;
    const barTop = yOf(m.cum);
    const barBottom = yOf(0);
    const selected = m.month === result.config.inspectMonth;

    let fill = '#2f5746';
    if (m.overCap) fill = '#a63429';
    else if (m.tax > 0) fill = '#d9a441';

    if (selected) {
      nodes.push(svgEl('rect', {
        x: pad.left + colW * i + 2, y: pad.top,
        width: colW - 4, height: plotH, rx: 6,
        fill: '#252f28', 'fill-opacity': 0.06
      }));
    }

    nodes.push(svgEl('rect', {
      x: barX, y: barTop, width: barW, height: Math.max(2, barBottom - barTop), rx: 4,
      fill, 'fill-opacity': selected ? 0.96 : 0.72,
      stroke: selected ? '#252f28' : 'none', 'stroke-width': selected ? 1.5 : 0
    }));

    polyPts.push(`${cx.toFixed(1)},${barTop.toFixed(1)}`);

    nodes.push(svgEl('text', {
      x: cx, y: H - 9, 'text-anchor': 'middle',
      fill: selected ? '#252f28' : '#5b665e',
      'font-size': 11, 'font-weight': selected ? 700 : 500
    }, monthLabel(m.month, code, hasPrior)));
  }

  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#252f28', 'stroke-width': 1.8, 'stroke-opacity': 0.65,
    'stroke-linejoin': 'round', points: polyPts.join(' ')
  }));

  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const result = computeUmkmTax(state);
  state = result.config;
  const hasPrior = result.priorYtd > 0;

  // Hero card
  el('heroLabel').textContent = hasPrior ? t.heroLabelWithPrior : t.heroLabel;
  const pill = el('statusPill');
  const statusMap = {
    free: t.statusFree,
    active: t.statusActive,
    near: t.statusNear,
    over: t.statusOver
  };
  pill.dataset.status = result.status;
  pill.textContent = statusMap[result.status];

  el('annualTaxValue').textContent = formatRp(result.totalPeriodTax, code);
  const insp = result.inspected;
  const inspName = monthLabel(insp.month, code, hasPrior);
  el('monthMeta').textContent = t.monthMeta
    .replace('{m}', inspName)
    .replace('{tax}', formatRp(insp.tax, code));

  el('effectiveMeta').textContent = t.effectiveMeta
    .replace('{rate}', result.effectiveRatePct.toFixed(2))
    .replace('{gross}', formatRp(result.totalAnnualGross, code));

  const pct = Math.min(100, (result.totalAnnualGross / UMKM_ANNUAL_CAP) * 100);
  const fill = el('meterFill');
  fill.style.width = pct.toFixed(1) + '%';
  fill.dataset.status = result.status;
  el('meterFreeMark').hidden = state.taxpayerType !== 'op';

  if (result.overCapBy > 0) {
    el('thresholdLabel').textContent = t.overCapByLabel;
    el('thresholdValue').textContent = '−' + formatRp(result.overCapBy, code);
  } else if (state.taxpayerType === 'op' && result.totalAnnualGross <= OP_FREE_THRESHOLD) {
    el('thresholdLabel').textContent = t.freeQuotaLabel;
    el('thresholdValue').textContent = formatRp(result.remainingFreeQuota, code);
  } else {
    el('thresholdLabel').textContent = t.capHeadroomLabel;
    el('thresholdValue').textContent = formatRp(result.headroomToCap, code);
  }

  // Taxpayer buttons
  el('btnOp').setAttribute('aria-pressed', String(state.taxpayerType === 'op'));
  el('btnEntity').setAttribute('aria-pressed', String(state.taxpayerType === 'entity'));

  // Numeric inputs sync
  const monthlyMil = +(state.baseMonthly / 1_000_000).toFixed(2);
  if (document.activeElement !== el('monthlyInput')) el('monthlyInput').value = String(monthlyMil);
  syncAmountRange(el('monthlyRange'), monthlyMil, 0, 450, 5);

  const priorMil = +(state.priorYtd / 1_000_000).toFixed(2);
  if (document.activeElement !== el('priorInput')) el('priorInput').value = String(priorMil);
  el('priorRange').value = String(Math.min(4800, Math.round(priorMil)));
  el('priorEquiv').textContent = t.priorNote.replace('{idr}', Math.round(state.priorYtd).toLocaleString(code === 'id' ? 'id-ID' : 'en-US'));

  // Month inspector & per-month editor
  el('inspectMonth').value = String(state.inspectMonth);
  el('inspectMonthLabel').textContent = `${inspName} (M${insp.month})`;
  const mMil = +(insp.gross / 1_000_000).toFixed(2);
  if (document.activeElement !== el('monthOmzetInput')) el('monthOmzetInput').value = String(mMil);

  el('bdMonthGross').textContent = formatRp(insp.gross, code);
  el('bdCumYtd').textContent = formatRp(insp.cum, code);
  el('bdTaxable').textContent = formatRp(insp.taxable, code);
  el('bdMonthTax').textContent = formatRp(insp.tax, code);

  // Crossing & cap advisory hint
  const hint = el('crossingHint');
  if (result.capCrossingMonth !== null) {
    hint.dataset.tone = 'over';
    hint.textContent = t.crossingHintOver.replace('{m}', monthLabel(result.capCrossingMonth, code, hasPrior));
  } else {
    hint.dataset.tone = 'normal';
    if (state.taxpayerType === 'entity') {
      hint.textContent = t.crossingHintEntity;
    } else if (result.crossingMonth !== null) {
      hint.textContent = t.crossingHintFree.replace('{m}', monthLabel(result.crossingMonth, code, hasPrior));
    } else {
      hint.textContent = t.crossingHintNone;
    }
  }

  renderChart(result);
}

// Event wiring
el('btnOp').onclick = () => {
  state = normalizeConfig({ ...state, taxpayerType: 'op' });
  saveState();
  render();
};

el('btnEntity').onclick = () => {
  state = normalizeConfig({ ...state, taxpayerType: 'entity' });
  saveState();
  render();
};

function updateUniformMonthly(mil) {
  const idr = Math.max(0, Math.round(mil * 1_000_000));
  state = applyUniformMonthly(state, idr);
  saveState();
  render();
}

el('monthlyDown').onclick = () => updateUniformMonthly(Math.max(0, state.baseMonthly / 1_000_000 - 5));
el('monthlyUp').onclick = () => updateUniformMonthly(Math.min(1500, state.baseMonthly / 1_000_000 + 5));
el('monthlyInput').oninput = () => {
  const v = Number(el('monthlyInput').value);
  if (Number.isFinite(v) && v >= 0) updateUniformMonthly(v);
};
el('monthlyInput').onblur = () => { el('monthlyInput').value = String(+(state.baseMonthly / 1_000_000).toFixed(2)); };
el('monthlyRange').oninput = () => updateUniformMonthly(Number(el('monthlyRange').value));

function updatePriorYtd(mil) {
  const idr = Math.max(0, Math.round(mil * 1_000_000));
  state = normalizeConfig({ ...state, priorYtd: idr });
  saveState();
  render();
}

el('priorDown').onclick = () => updatePriorYtd(Math.max(0, state.priorYtd / 1_000_000 - 50));
el('priorUp').onclick = () => updatePriorYtd(Math.min(10000, state.priorYtd / 1_000_000 + 50));
el('priorInput').oninput = () => {
  const v = Number(el('priorInput').value);
  if (Number.isFinite(v) && v >= 0) updatePriorYtd(v);
};
el('priorInput').onblur = () => { el('priorInput').value = String(+(state.priorYtd / 1_000_000).toFixed(2)); };
el('priorRange').oninput = () => updatePriorYtd(Number(el('priorRange').value));

el('inspectMonth').oninput = () => {
  state = normalizeConfig({ ...state, inspectMonth: Number(el('inspectMonth').value) });
  saveState();
  render();
};

function updateSelectedMonth(mil) {
  const idr = Math.max(0, Math.round(mil * 1_000_000));
  state = setSingleMonth(state, state.inspectMonth, idr);
  saveState();
  render();
}

el('monthDown').onclick = () => {
  const cur = state.months[state.inspectMonth - 1] / 1_000_000;
  updateSelectedMonth(Math.max(0, cur - 5));
};
el('monthUp').onclick = () => {
  const cur = state.months[state.inspectMonth - 1] / 1_000_000;
  updateSelectedMonth(Math.min(1500, cur + 5));
};
el('monthOmzetInput').oninput = () => {
  const v = Number(el('monthOmzetInput').value);
  if (Number.isFinite(v) && v >= 0) updateSelectedMonth(v);
};
el('monthOmzetInput').onblur = () => {
  el('monthOmzetInput').value = String(+(state.months[state.inspectMonth - 1] / 1_000_000).toFixed(2));
};

// Direct click/scrub on SVG bars
el('trackerSvg').addEventListener('pointerdown', e => {
  const svg = el('trackerSvg');
  const rect = svg.getBoundingClientRect();
  if (!rect.width) return;
  const svgX = ((e.clientX - rect.left) / rect.width) * 640;
  const padLeft = 60;
  const plotW = 640 - 60 - 18;
  const idx = Math.max(1, Math.min(12, Math.floor(((svgX - padLeft) / plotW) * 12) + 1));
  state = normalizeConfig({ ...state, inspectMonth: idx });
  saveState();
  render();
});

async function copyTextWithFallback(text, okMsg, failMsg) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? okMsg : failMsg);
  } catch {
    showToast(failMsg);
  }
}

el('copySummary').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = computeUmkmTax(state);
  const mLabel = monthLabel(res.inspected.month, code, res.priorYtd > 0);
  const text = t.summaryTemplate
    .replace('{type}', state.taxpayerType === 'op' ? t.typeOp : t.typeEntity)
    .replace('{gross}', formatRp(res.totalAnnualGross, code))
    .replace('{tax}', formatRp(res.totalPeriodTax, code))
    .replace('{rate}', res.effectiveRatePct.toFixed(2))
    .replace('{monthLabel}', mLabel)
    .replace('{mGross}', formatRp(res.inspected.gross, code))
    .replace('{mTax}', formatRp(res.inspected.tax, code))
    .replace('{cap}', res.headroomToCap >= 0 ? formatRp(res.headroomToCap, code) : '−' + formatRp(res.overCapBy, code));
  await copyTextWithFallback(text, t.copied, t.copyFallback);
};

// Share button inside Help dialog (R053 personal tool)
el('share').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
  const title = document.title;
  const summary = url ? `${title} — ${url}` : title;
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share(url ? { title, text: title, url } : { title, text: title });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  await copyTextWithFallback(summary, t.shareCopied, t.shareFailed);
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state, months: state.months.slice() };
  state = normalizeConfig(DEFAULT_STATE);
  saveState(true);
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

// Anchor the original step at the accepted amount. Keep the window while
// dragging so the opposite arrow can return to the starting amount.
function syncAmountRange(range, value, low, high, step) {
  const ticks = n => Math.floor(n / step + 1e-8);
  const offset = (value - Number(range.min)) / step;
  if (Number(range.step) !== step || value < Number(range.min) ||
      value > Number(range.max) || Math.abs(offset - Math.round(offset)) > 1e-8) {
    range.step = String(step);
    range.min = String(+(value - Math.max(0, ticks(value - low)) * step).toFixed(8));
    range.max = String(+(value + Math.max(0, ticks(high - value)) * step).toFixed(8));
  }
  range.value = String(value);
}

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined' || typeof document.getElementById !== 'function') return;
  function getFields() {
    var form = (document.querySelector && (document.querySelector('main form') || document.querySelector('form') || document.querySelector('main'))) || document.body;
    if (!form || typeof form.querySelectorAll !== 'function') return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || !el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    if (typeof location === 'undefined') return;
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = typeof v.closest === 'function' ? v.closest('.kpi, .kpi-card, .metric, div') : null;
      var lblEl = card && typeof card.querySelector === 'function' ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1 && typeof document.querySelectorAll === 'function') {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol || '');
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = (document.documentElement && document.documentElement.lang) || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn || typeof btn.addEventListener !== 'function') return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      try {
        btn.disabled = !!copyBtn.disabled;
        new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
          .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
      } catch (_) {}
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      if (typeof area.focus === 'function') area.focus();
      if (typeof area.select === 'function') area.select();
    }
  }
  try {
    if (document.readyState === 'loading' && typeof document.addEventListener === 'function') {
      document.addEventListener('DOMContentLoaded', initShareResult);
    } else {
      initShareResult();
    }
  } catch (_) {}
})();
