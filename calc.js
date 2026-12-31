/* Thin single-engine UMD adapter backed by calculator-kit (calc-kit.js + calc-descriptor.js).
 * Zero duplicate statutory formulas: all math runs through CalculatorKit.createCalculatorEngine.
 * Source of truth: tools/calculator-kit/descriptor.json & docs/LAW-SPEC.md (PP 55/2022 & PP 20/2026).
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.idUmkmTaxCalc = api;
  // Backward-compatible global bindings for classic browser scripts (app.js)
  for (const [k, v] of Object.entries(api)) {
    if (typeof module !== 'object' || !module.exports) {
      root[k] = v;
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('id-umkm-tax: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const UMKM_RATE = 0.005;
  const OP_FREE_THRESHOLD = 500_000_000;   // Rp 500M/yr tax-free turnover for Individual (WP OP)
  const UMKM_ANNUAL_CAP = 4_800_000_000;   // Rp 4.8B/yr gross turnover cap for PP 55/2022 & PKP threshold
  const NEAR_CAP_RATIO = 0.85;             // Rp 4.08B warning threshold
  const DEFAULT_MONTHLY_OMZET = 55_000_000;
  const DEFAULT_EVAL_DATE = '2026-06-01';

  const LAW_META = Object.freeze({
    ruleSetId: DESC.ruleSets[0].id,
    region: DESC.LAW_META.region,
    jurisdiction: DESC.LAW_META.jurisdiction,
    taxYear: DESC.LAW_META.taxYear,
    effectiveFrom: DESC.LAW_META.effectiveFrom,
    effectiveTo: DESC.LAW_META.effectiveTo,
    reviewDue: DESC.LAW_META.reviewDue,
    authority: DESC.LAW_META.authority,
    officialUrl: DESC.LAW_META.officialUrl,
    checkedAt: DESC.LAW_META.checkedAt,
    timeZone: DESC.LAW_META.timeZone,
    currency: DESC.format.currency
  });

  const STORAGE_KEYS = Object.freeze({
    stateV1: 'id-umkm-tax.state.v1',
    stateV2: 'id-umkm-tax.state.v2',
    language: 'id-umkm-tax.language'
  });

  function clampInt(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.round(n)));
  }

  function toNum(v) {
    if (typeof v === 'bigint') return CK.toSafeIntegerOrThrow(v);
    return Number(v);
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

  function buildEngineInput(config) {
    const payload = {
      taxpayerType: config.taxpayerType === 'entity' ? 'entity' : 'individual',
      priorYtd: String(config.priorYtd)
    };
    for (let i = 0; i < 12; i++) {
      payload['m' + (i + 1)] = String(config.months[i]);
    }
    return payload;
  }

  function computeUmkmTax(rawConfig, options) {
    const config = normalizeConfig(rawConfig);
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;
    const now = options && options.now instanceof Date ? options.now : new Date();

    const res = engine.evaluate(buildEngineInput(config), { evaluationDate: evalDate, now });
    if (!res || !res.actionsAllowed) {
      return {
        ok: false,
        actionsAllowed: false,
        reason: res?.reason || 'validation-error',
        errorField: res?.errorField || null,
        ruleSetId: res?.ruleSetId || null,
        evaluationDate: evalDate,
        reviewNotice: res?.reviewNotice || null,
        config
      };
    }

    const out = res.snapshot.outputs;
    const months = [];
    for (let i = 1; i <= 12; i++) {
      const gross = config.months[i - 1];
      const cum = toNum(out['m' + i + '_cum']);
      const prevCum = i === 1 ? config.priorYtd : toNum(out['m' + (i - 1) + '_cum']);
      months.push({
        month: i,
        gross,
        prevCum,
        cum,
        freeUsed: toNum(out['m' + i + '_freeUsed']),
        taxable: toNum(out['m' + i + '_taxable']),
        tax: toNum(out['m' + i + '_tax']),
        overCap: Boolean(out['m' + i + '_overCap']),
        crossedFree: Boolean(out['m' + i + '_crossedFree']),
        crossedCap: Boolean(out['m' + i + '_crossedCap'])
      });
    }

    const crossingRaw = toNum(out.crossingMonth);
    const capCrossingRaw = toNum(out.capCrossingMonth);
    const effectiveRateBps = toNum(out.effectiveRateBps);

    return {
      ok: true,
      actionsAllowed: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate,
      reviewNotice: res.snapshot.reviewNotice,
      config,
      months,
      priorYtd: config.priorYtd,
      totalPeriodGross: toNum(out.totalPeriodGross),
      totalAnnualGross: toNum(out.totalAnnualGross),
      priorTaxEst: toNum(out.priorTaxEst),
      totalPeriodTax: toNum(out.totalPeriodTax),
      totalAnnualTax: toNum(out.totalAnnualTax),
      taxableTurnover: toNum(out.taxableTurnover),
      pphFinalIdr: toNum(out.pphFinalIdr),
      eligible: Boolean(out.eligible),
      freeAllowanceUsed: toNum(out.freeAllowanceUsed),
      remainingFreeQuota: toNum(out.remainingFreeQuota),
      headroomToCap: toNum(out.headroomToCap),
      overCapBy: toNum(out.overCapBy),
      effectiveRateBps,
      effectiveRatePct: effectiveRateBps / 100,
      crossingMonth: crossingRaw > 0 ? crossingRaw : null,
      capCrossingMonth: capCrossingRaw > 0 ? capCrossingRaw : null,
      status: String(out.status),
      inspected: months[config.inspectMonth - 1]
    };
  }

  // Non-destructive v1 <-> v2 state schema & migration helpers (R245 / CALCULATOR-KIT-MIGRATION)
  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    if (raw.schemaVersion !== 2) return false;
    if (raw.taxpayerType !== 'individual' && raw.taxpayerType !== 'entity') return false;
    if (!Number.isInteger(raw.priorYtd) || raw.priorYtd < 0 || raw.priorYtd > 10_000_000_000) return false;
    if (!Number.isInteger(raw.baseMonthly) || raw.baseMonthly < 0 || raw.baseMonthly > 1_500_000_000) return false;
    if (!Number.isInteger(raw.inspectMonth) || raw.inspectMonth < 1 || raw.inspectMonth > 12) return false;
    if (!Array.isArray(raw.months) || raw.months.length !== 12) return false;
    for (const m of raw.months) {
      if (!Number.isInteger(m) || m < 0 || m > 1_500_000_000) return false;
    }
    return true;
  }

  function transformV1ToV2(v1) {
    if (!v1 || typeof v1 !== 'object' || Array.isArray(v1)) {
      throw new Error('Invalid v1 state object');
    }
    const norm = normalizeConfig(v1);
    return {
      schemaVersion: 2,
      taxpayerType: norm.taxpayerType === 'entity' ? 'entity' : 'individual',
      priorYtd: norm.priorYtd,
      baseMonthly: norm.baseMonthly,
      months: norm.months.slice(),
      inspectMonth: norm.inspectMonth
    };
  }

  function projectV2ToV1(v2) {
    if (!isValidStateV2(v2)) return { lossless: false, v1State: null };
    return {
      lossless: true,
      v1State: {
        schemaVersion: 1,
        taxpayerType: v2.taxpayerType === 'entity' ? 'entity' : 'op',
        priorYtd: v2.priorYtd,
        baseMonthly: v2.baseMonthly,
        months: v2.months.slice(),
        inspectMonth: v2.inspectMonth
      }
    };
  }

  function evaluateDescriptor(input, options) {
    return engine.evaluate(input, options);
  }

  return Object.freeze({
    UMKM_RATE,
    OP_FREE_THRESHOLD,
    UMKM_ANNUAL_CAP,
    NEAR_CAP_RATIO,
    DEFAULT_MONTHLY_OMZET,
    DEFAULT_EVAL_DATE,
    LAW_META,
    STORAGE_KEYS,
    normalizeConfig,
    applyUniformMonthly,
    setSingleMonth,
    computeUmkmTax,
    evaluateDescriptor,
    isValidStateV2,
    transformV1ToV2,
    projectV2ToV1
  });
});
