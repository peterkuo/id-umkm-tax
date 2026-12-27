'use strict';

// Indonesia PP 55/2022 & UU HPP UMKM 0.5% Final Income Tax Engine
const UMKM_RATE = 0.005;
const OP_FREE_THRESHOLD = 500_000_000;   // Rp 500M/yr tax-free turnover for Individual (WP OP)
const UMKM_ANNUAL_CAP = 4_800_000_000;   // Rp 4.8B/yr gross turnover cap for PP 55/2022 & PKP threshold
const NEAR_CAP_RATIO = 0.85;             // Rp 4.08B warning threshold
const DEFAULT_MONTHLY_OMZET = 55_000_000;

function clampInt(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function normalizeConfig(raw = {}) {
  const input = raw && typeof raw === 'object' ? raw : {};
  const taxpayerType = input.taxpayerType === 'entity' ? 'entity' : 'op';
  const priorYtd = clampInt(input.priorYtd, 0, 10_000_000_000, 0);
  const baseMonthly = clampInt(input.baseMonthly, 0, 1_500_000_000, DEFAULT_MONTHLY_OMZET);
  const inspectMonth = clampInt(input.inspectMonth, 1, 12, 10);

  const months = [];
  const rawMonths = Array.isArray(input.months) ? input.months : null;
  for (let i = 0; i < 12; i++) {
    const val = rawMonths && i < rawMonths.length ? rawMonths[i] : baseMonthly;
    months.push(clampInt(val, 0, 1_500_000_000, baseMonthly));
  }

  return {
    schemaVersion: 1,
    taxpayerType,
    priorYtd,
    baseMonthly,
    months,
    inspectMonth
  };
}

function applyUniformMonthly(rawConfig, monthlyAmount) {
  const cfg = normalizeConfig(rawConfig);
  const next = clampInt(monthlyAmount, 0, 1_500_000_000, cfg.baseMonthly);
  return normalizeConfig({
    ...cfg,
    baseMonthly: next,
    months: Array(12).fill(next)
  });
}

function setSingleMonth(rawConfig, monthOneBased, amount) {
  const cfg = normalizeConfig(rawConfig);
  const idx = clampInt(monthOneBased, 1, 12, cfg.inspectMonth) - 1;
  const nextMonths = cfg.months.slice();
  nextMonths[idx] = clampInt(amount, 0, 1_500_000_000, nextMonths[idx]);
  return normalizeConfig({
    ...cfg,
    months: nextMonths,
    inspectMonth: idx + 1
  });
}

function computeUmkmTax(rawConfig) {
  const config = normalizeConfig(rawConfig);
  const isOp = config.taxpayerType === 'op';

  let cum = config.priorYtd;
  let totalPeriodGross = 0;
  let totalPeriodTax = 0;
  let crossingMonth = null;
  let capCrossingMonth = null;
  const months = [];

  for (let i = 0; i < 12; i++) {
    const gross = config.months[i];
    const prevCum = cum;
    cum = prevCum + gross;

    const freeUsed = isOp
      ? Math.max(0, Math.min(cum, OP_FREE_THRESHOLD) - Math.min(prevCum, OP_FREE_THRESHOLD))
      : 0;
    const taxable = Math.max(0, gross - freeUsed);
    const tax = Math.round(taxable * UMKM_RATE);
    const crossedFree = isOp && prevCum < OP_FREE_THRESHOLD && cum > OP_FREE_THRESHOLD;
    const crossedCap = prevCum <= UMKM_ANNUAL_CAP && cum > UMKM_ANNUAL_CAP;
    const overCap = cum > UMKM_ANNUAL_CAP;

    if (crossedFree && crossingMonth === null) crossingMonth = i + 1;
    if (crossedCap && capCrossingMonth === null) capCrossingMonth = i + 1;

    totalPeriodGross += gross;
    totalPeriodTax += tax;

    months.push({
      month: i + 1,
      gross,
      prevCum,
      cum,
      freeUsed,
      taxable,
      tax,
      overCap,
      crossedFree,
      crossedCap
    });
  }

  const totalAnnualGross = config.priorYtd + totalPeriodGross;
  const priorTaxEst = isOp
    ? Math.round(Math.max(0, config.priorYtd - OP_FREE_THRESHOLD) * UMKM_RATE)
    : Math.round(config.priorYtd * UMKM_RATE);
  const totalAnnualTax = priorTaxEst + totalPeriodTax;
  const freeAllowanceUsed = isOp ? Math.min(totalAnnualGross, OP_FREE_THRESHOLD) : 0;
  const remainingFreeQuota = isOp ? Math.max(0, OP_FREE_THRESHOLD - totalAnnualGross) : 0;
  const headroomToCap = UMKM_ANNUAL_CAP - totalAnnualGross;
  const overCapBy = Math.max(0, totalAnnualGross - UMKM_ANNUAL_CAP);
  const effectiveRatePct = totalAnnualGross > 0 ? (totalAnnualTax / totalAnnualGross) * 100 : 0;

  let status = 'active';
  if (totalAnnualGross > UMKM_ANNUAL_CAP) status = 'over';
  else if (totalAnnualGross >= UMKM_ANNUAL_CAP * NEAR_CAP_RATIO) status = 'near';
  else if (isOp && totalAnnualGross <= OP_FREE_THRESHOLD) status = 'free';

  const inspected = months[config.inspectMonth - 1];

  return {
    config,
    months,
    priorYtd: config.priorYtd,
    totalPeriodGross,
    totalAnnualGross,
    priorTaxEst,
    totalPeriodTax,
    totalAnnualTax,
    freeAllowanceUsed,
    remainingFreeQuota,
    headroomToCap,
    overCapBy,
    effectiveRatePct,
    crossingMonth,
    capCrossingMonth,
    status,
    inspected
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    UMKM_RATE,
    OP_FREE_THRESHOLD,
    UMKM_ANNUAL_CAP,
    NEAR_CAP_RATIO,
    DEFAULT_MONTHLY_OMZET,
    normalizeConfig,
    applyUniformMonthly,
    setSingleMonth,
    computeUmkmTax
  };
}
