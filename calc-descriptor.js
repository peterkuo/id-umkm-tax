'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "id-umkm-tax",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "ID",
    "jurisdiction": "ID-National",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "Direktorat Jenderal Pajak (DJP) · PP No. 55 Tahun 2022 & PP No. 20 Tahun 2026",
    "officialUrl": "https://www.pajak.go.id/id/pph-final-umkm",
    "checkedAt": "2026-12-31",
    "timeZone": "Asia/Jakarta",
    "sources": [
      "DJP — PPh Final UMKM 0,5% & Rp 500M WP Orang Pribadi threshold (https://www.pajak.go.id/id/pph-final-umkm)",
      "JDIH BPK RI — PP Nomor 55 Tahun 2022 Pasal 56–63 (https://peraturan.bpk.go.id/Details/234926/pp-no-55-tahun-2022)",
      "JDIH Kemenkeu — PP Nomor 20 Tahun 2026 eff. 2026-04-22 (https://jdih.kemenkeu.go.id/dok/pp-20-tahun-2026/summary)"
    ],
    "exclusions": [
      "Under PP 20/2026 (eff. 2026-04-22), newly registered ordinary CV, Firma, standard PT, and BUMDes/BUMDesMa without pre-2026-04-22 transitional eligibility are excluded from the 0.5% final regime and must use general corporate income tax.",
      "Excludes free professions (doctors, lawyers, consultants, online content creators/influencers per Pasal 56(4)) and general PPh / PKP VAT calculations after exceeding Rp 4.8B/yr."
    ],
    "assumptions": [
      "Cumulative monthly turnover basis per PP 55/2022 Art. 60; tax rounded to nearest integer IDR (HALF_UP).",
      "Entity mode represents eligible entities only: PT Perorangan (no time limit under PP 20/2026), Koperasi (max 4 tax years), or qualifying pre-2026-04-22 transitional CV/Firma/PT within remaining window (Pasal II).",
      "Turnover should reflect aggregated economic-unit gross turnover per PP 20/2026 Art. 58."
    ]
  },
  "ruleSets": [
    {
      "id": "id-umkm-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "id2026"
    }
  ],
  "format": {
    "currency": "IDR",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "taxpayerType",
      "type": "enum",
      "options": [
        "individual",
        "entity"
      ],
      "default": "individual",
      "privacy": "public",
      "required": true
    },
    {
      "id": "priorYtd",
      "type": "money",
      "min": "0",
      "max": "10000000000",
      "default": "0",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m1",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m2",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m3",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m4",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m5",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m6",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m7",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m8",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m9",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m10",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m11",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "m12",
      "type": "money",
      "min": "0",
      "max": "1500000000",
      "default": "55000000",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "wp-op-55m-monthly",
      "kind": "synthetic",
      "values": {
        "taxpayerType": "individual",
        "priorYtd": "0",
        "m1": "55000000",
        "m2": "55000000",
        "m3": "55000000",
        "m4": "55000000",
        "m5": "55000000",
        "m6": "55000000",
        "m7": "55000000",
        "m8": "55000000",
        "m9": "55000000",
        "m10": "55000000",
        "m11": "55000000",
        "m12": "55000000"
      }
    },
    {
      "id": "eligible-entity-55m-monthly",
      "kind": "synthetic",
      "values": {
        "taxpayerType": "entity",
        "priorYtd": "0",
        "m1": "55000000",
        "m2": "55000000",
        "m3": "55000000",
        "m4": "55000000",
        "m5": "55000000",
        "m6": "55000000",
        "m7": "55000000",
        "m8": "55000000",
        "m9": "55000000",
        "m10": "55000000",
        "m11": "55000000",
        "m12": "55000000"
      }
    }
  ],
  "params": {
    "id2026": {
      "rateNum": "5",
      "rateDen": "1000",
      "individualFreeThreshold": "500000000",
      "annualCap": "4800000000",
      "nearCapThreshold": "4080000000",
      "zero": "0",
      "bpsScale": "10000",
      "statusFree": "free",
      "statusActive": "active",
      "statusNear": "near",
      "statusOver": "over"
    }
  },
  "nodes": [
    {
      "id": "isIndividual",
      "op": "logic.eq",
      "args": [
        "$in.taxpayerType",
        {
          "literal": "individual"
        }
      ]
    },
    {
      "id": "exemptionCap",
      "op": "logic.if",
      "args": [
        "$n.isIndividual",
        "$p.individualFreeThreshold",
        "$p.zero"
      ]
    },
    {
      "id": "p1_2",
      "op": "math.add",
      "args": [
        "$in.m1",
        "$in.m2"
      ]
    },
    {
      "id": "p3_4",
      "op": "math.add",
      "args": [
        "$in.m3",
        "$in.m4"
      ]
    },
    {
      "id": "p5_6",
      "op": "math.add",
      "args": [
        "$in.m5",
        "$in.m6"
      ]
    },
    {
      "id": "p7_8",
      "op": "math.add",
      "args": [
        "$in.m7",
        "$in.m8"
      ]
    },
    {
      "id": "p9_10",
      "op": "math.add",
      "args": [
        "$in.m9",
        "$in.m10"
      ]
    },
    {
      "id": "p11_12",
      "op": "math.add",
      "args": [
        "$in.m11",
        "$in.m12"
      ]
    },
    {
      "id": "p1_4",
      "op": "math.add",
      "args": [
        "$n.p1_2",
        "$n.p3_4"
      ]
    },
    {
      "id": "p5_8",
      "op": "math.add",
      "args": [
        "$n.p5_6",
        "$n.p7_8"
      ]
    },
    {
      "id": "p9_12",
      "op": "math.add",
      "args": [
        "$n.p9_10",
        "$n.p11_12"
      ]
    },
    {
      "id": "p1_8",
      "op": "math.add",
      "args": [
        "$n.p1_4",
        "$n.p5_8"
      ]
    },
    {
      "id": "totalPeriodGross",
      "op": "math.add",
      "args": [
        "$n.p1_8",
        "$n.p9_12"
      ]
    },
    {
      "id": "s3",
      "op": "math.add",
      "args": [
        "$n.p1_2",
        "$in.m3"
      ]
    },
    {
      "id": "s5",
      "op": "math.add",
      "args": [
        "$n.p1_4",
        "$in.m5"
      ]
    },
    {
      "id": "s6",
      "op": "math.add",
      "args": [
        "$n.p1_4",
        "$n.p5_6"
      ]
    },
    {
      "id": "s7",
      "op": "math.add",
      "args": [
        "$n.s6",
        "$in.m7"
      ]
    },
    {
      "id": "s9",
      "op": "math.add",
      "args": [
        "$n.p1_8",
        "$in.m9"
      ]
    },
    {
      "id": "s10",
      "op": "math.add",
      "args": [
        "$n.p1_8",
        "$n.p9_10"
      ]
    },
    {
      "id": "s11",
      "op": "math.add",
      "args": [
        "$n.s10",
        "$in.m11"
      ]
    },
    {
      "id": "cum1",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$in.m1"
      ]
    },
    {
      "id": "cum2",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.p1_2"
      ]
    },
    {
      "id": "cum3",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.s3"
      ]
    },
    {
      "id": "cum4",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.p1_4"
      ]
    },
    {
      "id": "cum5",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.s5"
      ]
    },
    {
      "id": "cum6",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.s6"
      ]
    },
    {
      "id": "cum7",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.s7"
      ]
    },
    {
      "id": "cum8",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.p1_8"
      ]
    },
    {
      "id": "cum9",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.s9"
      ]
    },
    {
      "id": "cum10",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.s10"
      ]
    },
    {
      "id": "cum11",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.s11"
      ]
    },
    {
      "id": "cum12",
      "op": "math.add",
      "args": [
        "$in.priorYtd",
        "$n.totalPeriodGross"
      ]
    },
    {
      "id": "m1_prevCapped",
      "op": "math.min",
      "args": [
        "$in.priorYtd",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m1_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum1",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m1_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m1_currCapped",
        "$n.m1_prevCapped"
      ]
    },
    {
      "id": "m1_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m1_freeRaw"
      ]
    },
    {
      "id": "m1_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m1",
        "$n.m1_freeUsed"
      ]
    },
    {
      "id": "m1_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m1_taxableRaw"
      ]
    },
    {
      "id": "m1_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m1_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m1_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum1",
        "$p.annualCap"
      ]
    },
    {
      "id": "m1_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$in.priorYtd",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m1_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum1",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m1_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m1_prevBelowFree",
        "$n.m1_currAboveFree"
      ]
    },
    {
      "id": "m1_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$in.priorYtd",
        "$p.annualCap"
      ]
    },
    {
      "id": "m1_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m1_prevWithinCap",
        "$n.m1_overCap"
      ]
    },
    {
      "id": "m1_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m1_crossedFree",
        {
          "int": "1"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m1_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m1_crossedCap",
        {
          "int": "1"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m2_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum1",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m2_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum2",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m2_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m2_currCapped",
        "$n.m2_prevCapped"
      ]
    },
    {
      "id": "m2_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m2_freeRaw"
      ]
    },
    {
      "id": "m2_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m2",
        "$n.m2_freeUsed"
      ]
    },
    {
      "id": "m2_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m2_taxableRaw"
      ]
    },
    {
      "id": "m2_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m2_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m2_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum2",
        "$p.annualCap"
      ]
    },
    {
      "id": "m2_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum1",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m2_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum2",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m2_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m2_prevBelowFree",
        "$n.m2_currAboveFree"
      ]
    },
    {
      "id": "m2_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum1",
        "$p.annualCap"
      ]
    },
    {
      "id": "m2_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m2_prevWithinCap",
        "$n.m2_overCap"
      ]
    },
    {
      "id": "m2_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m2_crossedFree",
        {
          "int": "2"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m2_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m2_crossedCap",
        {
          "int": "2"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m3_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum2",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m3_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum3",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m3_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m3_currCapped",
        "$n.m3_prevCapped"
      ]
    },
    {
      "id": "m3_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m3_freeRaw"
      ]
    },
    {
      "id": "m3_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m3",
        "$n.m3_freeUsed"
      ]
    },
    {
      "id": "m3_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m3_taxableRaw"
      ]
    },
    {
      "id": "m3_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m3_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m3_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum3",
        "$p.annualCap"
      ]
    },
    {
      "id": "m3_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum2",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m3_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum3",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m3_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m3_prevBelowFree",
        "$n.m3_currAboveFree"
      ]
    },
    {
      "id": "m3_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum2",
        "$p.annualCap"
      ]
    },
    {
      "id": "m3_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m3_prevWithinCap",
        "$n.m3_overCap"
      ]
    },
    {
      "id": "m3_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m3_crossedFree",
        {
          "int": "3"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m3_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m3_crossedCap",
        {
          "int": "3"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m4_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum3",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m4_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum4",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m4_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m4_currCapped",
        "$n.m4_prevCapped"
      ]
    },
    {
      "id": "m4_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m4_freeRaw"
      ]
    },
    {
      "id": "m4_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m4",
        "$n.m4_freeUsed"
      ]
    },
    {
      "id": "m4_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m4_taxableRaw"
      ]
    },
    {
      "id": "m4_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m4_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m4_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum4",
        "$p.annualCap"
      ]
    },
    {
      "id": "m4_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum3",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m4_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum4",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m4_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m4_prevBelowFree",
        "$n.m4_currAboveFree"
      ]
    },
    {
      "id": "m4_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum3",
        "$p.annualCap"
      ]
    },
    {
      "id": "m4_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m4_prevWithinCap",
        "$n.m4_overCap"
      ]
    },
    {
      "id": "m4_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m4_crossedFree",
        {
          "int": "4"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m4_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m4_crossedCap",
        {
          "int": "4"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m5_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum4",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m5_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum5",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m5_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m5_currCapped",
        "$n.m5_prevCapped"
      ]
    },
    {
      "id": "m5_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m5_freeRaw"
      ]
    },
    {
      "id": "m5_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m5",
        "$n.m5_freeUsed"
      ]
    },
    {
      "id": "m5_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m5_taxableRaw"
      ]
    },
    {
      "id": "m5_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m5_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum5",
        "$p.annualCap"
      ]
    },
    {
      "id": "m5_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum4",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m5_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum5",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m5_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m5_prevBelowFree",
        "$n.m5_currAboveFree"
      ]
    },
    {
      "id": "m5_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum4",
        "$p.annualCap"
      ]
    },
    {
      "id": "m5_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m5_prevWithinCap",
        "$n.m5_overCap"
      ]
    },
    {
      "id": "m5_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m5_crossedFree",
        {
          "int": "5"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m5_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m5_crossedCap",
        {
          "int": "5"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m6_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum5",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m6_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum6",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m6_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m6_currCapped",
        "$n.m6_prevCapped"
      ]
    },
    {
      "id": "m6_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m6_freeRaw"
      ]
    },
    {
      "id": "m6_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m6",
        "$n.m6_freeUsed"
      ]
    },
    {
      "id": "m6_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m6_taxableRaw"
      ]
    },
    {
      "id": "m6_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m6_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum6",
        "$p.annualCap"
      ]
    },
    {
      "id": "m6_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum5",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m6_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum6",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m6_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m6_prevBelowFree",
        "$n.m6_currAboveFree"
      ]
    },
    {
      "id": "m6_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum5",
        "$p.annualCap"
      ]
    },
    {
      "id": "m6_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m6_prevWithinCap",
        "$n.m6_overCap"
      ]
    },
    {
      "id": "m6_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m6_crossedFree",
        {
          "int": "6"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m6_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m6_crossedCap",
        {
          "int": "6"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m7_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum6",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m7_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum7",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m7_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m7_currCapped",
        "$n.m7_prevCapped"
      ]
    },
    {
      "id": "m7_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m7_freeRaw"
      ]
    },
    {
      "id": "m7_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m7",
        "$n.m7_freeUsed"
      ]
    },
    {
      "id": "m7_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m7_taxableRaw"
      ]
    },
    {
      "id": "m7_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m7_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum7",
        "$p.annualCap"
      ]
    },
    {
      "id": "m7_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum6",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m7_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum7",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m7_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m7_prevBelowFree",
        "$n.m7_currAboveFree"
      ]
    },
    {
      "id": "m7_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum6",
        "$p.annualCap"
      ]
    },
    {
      "id": "m7_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m7_prevWithinCap",
        "$n.m7_overCap"
      ]
    },
    {
      "id": "m7_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m7_crossedFree",
        {
          "int": "7"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m7_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m7_crossedCap",
        {
          "int": "7"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m8_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum7",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m8_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum8",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m8_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m8_currCapped",
        "$n.m8_prevCapped"
      ]
    },
    {
      "id": "m8_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m8_freeRaw"
      ]
    },
    {
      "id": "m8_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m8",
        "$n.m8_freeUsed"
      ]
    },
    {
      "id": "m8_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m8_taxableRaw"
      ]
    },
    {
      "id": "m8_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m8_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum8",
        "$p.annualCap"
      ]
    },
    {
      "id": "m8_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum7",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m8_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum8",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m8_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m8_prevBelowFree",
        "$n.m8_currAboveFree"
      ]
    },
    {
      "id": "m8_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum7",
        "$p.annualCap"
      ]
    },
    {
      "id": "m8_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m8_prevWithinCap",
        "$n.m8_overCap"
      ]
    },
    {
      "id": "m8_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m8_crossedFree",
        {
          "int": "8"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m8_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m8_crossedCap",
        {
          "int": "8"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m9_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum8",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m9_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum9",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m9_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m9_currCapped",
        "$n.m9_prevCapped"
      ]
    },
    {
      "id": "m9_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m9_freeRaw"
      ]
    },
    {
      "id": "m9_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m9",
        "$n.m9_freeUsed"
      ]
    },
    {
      "id": "m9_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m9_taxableRaw"
      ]
    },
    {
      "id": "m9_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m9_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum9",
        "$p.annualCap"
      ]
    },
    {
      "id": "m9_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum8",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m9_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum9",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m9_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m9_prevBelowFree",
        "$n.m9_currAboveFree"
      ]
    },
    {
      "id": "m9_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum8",
        "$p.annualCap"
      ]
    },
    {
      "id": "m9_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m9_prevWithinCap",
        "$n.m9_overCap"
      ]
    },
    {
      "id": "m9_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m9_crossedFree",
        {
          "int": "9"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m9_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m9_crossedCap",
        {
          "int": "9"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m10_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum9",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m10_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum10",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m10_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m10_currCapped",
        "$n.m10_prevCapped"
      ]
    },
    {
      "id": "m10_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m10_freeRaw"
      ]
    },
    {
      "id": "m10_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m10",
        "$n.m10_freeUsed"
      ]
    },
    {
      "id": "m10_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m10_taxableRaw"
      ]
    },
    {
      "id": "m10_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m10_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum10",
        "$p.annualCap"
      ]
    },
    {
      "id": "m10_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum9",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m10_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum10",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m10_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m10_prevBelowFree",
        "$n.m10_currAboveFree"
      ]
    },
    {
      "id": "m10_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum9",
        "$p.annualCap"
      ]
    },
    {
      "id": "m10_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m10_prevWithinCap",
        "$n.m10_overCap"
      ]
    },
    {
      "id": "m10_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m10_crossedFree",
        {
          "int": "10"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m10_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m10_crossedCap",
        {
          "int": "10"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m11_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum10",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m11_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum11",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m11_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m11_currCapped",
        "$n.m11_prevCapped"
      ]
    },
    {
      "id": "m11_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m11_freeRaw"
      ]
    },
    {
      "id": "m11_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m11",
        "$n.m11_freeUsed"
      ]
    },
    {
      "id": "m11_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m11_taxableRaw"
      ]
    },
    {
      "id": "m11_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m11_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum11",
        "$p.annualCap"
      ]
    },
    {
      "id": "m11_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum10",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m11_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum11",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m11_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m11_prevBelowFree",
        "$n.m11_currAboveFree"
      ]
    },
    {
      "id": "m11_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum10",
        "$p.annualCap"
      ]
    },
    {
      "id": "m11_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m11_prevWithinCap",
        "$n.m11_overCap"
      ]
    },
    {
      "id": "m11_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m11_crossedFree",
        {
          "int": "11"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m11_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m11_crossedCap",
        {
          "int": "11"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m12_prevCapped",
      "op": "math.min",
      "args": [
        "$n.cum11",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m12_currCapped",
      "op": "math.min",
      "args": [
        "$n.cum12",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m12_freeRaw",
      "op": "math.sub",
      "args": [
        "$n.m12_currCapped",
        "$n.m12_prevCapped"
      ]
    },
    {
      "id": "m12_freeUsed",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m12_freeRaw"
      ]
    },
    {
      "id": "m12_taxableRaw",
      "op": "math.sub",
      "args": [
        "$in.m12",
        "$n.m12_freeUsed"
      ]
    },
    {
      "id": "m12_taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.m12_taxableRaw"
      ]
    },
    {
      "id": "m12_tax",
      "op": "math.mulDivRound",
      "args": [
        "$n.m12_taxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12_overCap",
      "op": "logic.gt",
      "args": [
        "$n.cum12",
        "$p.annualCap"
      ]
    },
    {
      "id": "m12_prevBelowFree",
      "op": "logic.lt",
      "args": [
        "$n.cum11",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m12_currAboveFree",
      "op": "logic.gt",
      "args": [
        "$n.cum12",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "m12_crossedFree",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.m12_prevBelowFree",
        "$n.m12_currAboveFree"
      ]
    },
    {
      "id": "m12_prevWithinCap",
      "op": "logic.lte",
      "args": [
        "$n.cum11",
        "$p.annualCap"
      ]
    },
    {
      "id": "m12_crossedCap",
      "op": "logic.and",
      "args": [
        "$n.m12_prevWithinCap",
        "$n.m12_overCap"
      ]
    },
    {
      "id": "m12_freeCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m12_crossedFree",
        {
          "int": "12"
        },
        "$p.zero"
      ]
    },
    {
      "id": "m12_capCrossVal",
      "op": "logic.if",
      "args": [
        "$n.m12_crossedCap",
        {
          "int": "12"
        },
        "$p.zero"
      ]
    },
    {
      "id": "t1_2",
      "op": "math.add",
      "args": [
        "$n.m1_tax",
        "$n.m2_tax"
      ]
    },
    {
      "id": "t3_4",
      "op": "math.add",
      "args": [
        "$n.m3_tax",
        "$n.m4_tax"
      ]
    },
    {
      "id": "t5_6",
      "op": "math.add",
      "args": [
        "$n.m5_tax",
        "$n.m6_tax"
      ]
    },
    {
      "id": "t7_8",
      "op": "math.add",
      "args": [
        "$n.m7_tax",
        "$n.m8_tax"
      ]
    },
    {
      "id": "t9_10",
      "op": "math.add",
      "args": [
        "$n.m9_tax",
        "$n.m10_tax"
      ]
    },
    {
      "id": "t11_12",
      "op": "math.add",
      "args": [
        "$n.m11_tax",
        "$n.m12_tax"
      ]
    },
    {
      "id": "t1_4",
      "op": "math.add",
      "args": [
        "$n.t1_2",
        "$n.t3_4"
      ]
    },
    {
      "id": "t5_8",
      "op": "math.add",
      "args": [
        "$n.t5_6",
        "$n.t7_8"
      ]
    },
    {
      "id": "t9_12",
      "op": "math.add",
      "args": [
        "$n.t9_10",
        "$n.t11_12"
      ]
    },
    {
      "id": "t1_8",
      "op": "math.add",
      "args": [
        "$n.t1_4",
        "$n.t5_8"
      ]
    },
    {
      "id": "totalPeriodTax",
      "op": "math.add",
      "args": [
        "$n.t1_8",
        "$n.t9_12"
      ]
    },
    {
      "id": "fc1_2",
      "op": "math.add",
      "args": [
        "$n.m1_freeCrossVal",
        "$n.m2_freeCrossVal"
      ]
    },
    {
      "id": "fc3_4",
      "op": "math.add",
      "args": [
        "$n.m3_freeCrossVal",
        "$n.m4_freeCrossVal"
      ]
    },
    {
      "id": "fc5_6",
      "op": "math.add",
      "args": [
        "$n.m5_freeCrossVal",
        "$n.m6_freeCrossVal"
      ]
    },
    {
      "id": "fc7_8",
      "op": "math.add",
      "args": [
        "$n.m7_freeCrossVal",
        "$n.m8_freeCrossVal"
      ]
    },
    {
      "id": "fc9_10",
      "op": "math.add",
      "args": [
        "$n.m9_freeCrossVal",
        "$n.m10_freeCrossVal"
      ]
    },
    {
      "id": "fc11_12",
      "op": "math.add",
      "args": [
        "$n.m11_freeCrossVal",
        "$n.m12_freeCrossVal"
      ]
    },
    {
      "id": "fc1_4",
      "op": "math.add",
      "args": [
        "$n.fc1_2",
        "$n.fc3_4"
      ]
    },
    {
      "id": "fc5_8",
      "op": "math.add",
      "args": [
        "$n.fc5_6",
        "$n.fc7_8"
      ]
    },
    {
      "id": "fc9_12",
      "op": "math.add",
      "args": [
        "$n.fc9_10",
        "$n.fc11_12"
      ]
    },
    {
      "id": "fc1_8",
      "op": "math.add",
      "args": [
        "$n.fc1_4",
        "$n.fc5_8"
      ]
    },
    {
      "id": "crossingMonth",
      "op": "math.add",
      "args": [
        "$n.fc1_8",
        "$n.fc9_12"
      ]
    },
    {
      "id": "cc1_2",
      "op": "math.add",
      "args": [
        "$n.m1_capCrossVal",
        "$n.m2_capCrossVal"
      ]
    },
    {
      "id": "cc3_4",
      "op": "math.add",
      "args": [
        "$n.m3_capCrossVal",
        "$n.m4_capCrossVal"
      ]
    },
    {
      "id": "cc5_6",
      "op": "math.add",
      "args": [
        "$n.m5_capCrossVal",
        "$n.m6_capCrossVal"
      ]
    },
    {
      "id": "cc7_8",
      "op": "math.add",
      "args": [
        "$n.m7_capCrossVal",
        "$n.m8_capCrossVal"
      ]
    },
    {
      "id": "cc9_10",
      "op": "math.add",
      "args": [
        "$n.m9_capCrossVal",
        "$n.m10_capCrossVal"
      ]
    },
    {
      "id": "cc11_12",
      "op": "math.add",
      "args": [
        "$n.m11_capCrossVal",
        "$n.m12_capCrossVal"
      ]
    },
    {
      "id": "cc1_4",
      "op": "math.add",
      "args": [
        "$n.cc1_2",
        "$n.cc3_4"
      ]
    },
    {
      "id": "cc5_8",
      "op": "math.add",
      "args": [
        "$n.cc5_6",
        "$n.cc7_8"
      ]
    },
    {
      "id": "cc9_12",
      "op": "math.add",
      "args": [
        "$n.cc9_10",
        "$n.cc11_12"
      ]
    },
    {
      "id": "cc1_8",
      "op": "math.add",
      "args": [
        "$n.cc1_4",
        "$n.cc5_8"
      ]
    },
    {
      "id": "capCrossingMonth",
      "op": "math.add",
      "args": [
        "$n.cc1_8",
        "$n.cc9_12"
      ]
    },
    {
      "id": "priorTaxableRaw",
      "op": "math.sub",
      "args": [
        "$in.priorYtd",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "priorTaxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.priorTaxableRaw"
      ]
    },
    {
      "id": "priorTaxEst",
      "op": "math.mulDivRound",
      "args": [
        "$n.priorTaxable",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "totalAnnualTax",
      "op": "math.add",
      "args": [
        "$n.priorTaxEst",
        "$n.totalPeriodTax"
      ]
    },
    {
      "id": "annualTaxableRaw",
      "op": "math.sub",
      "args": [
        "$n.cum12",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "taxableTurnover",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.annualTaxableRaw"
      ]
    },
    {
      "id": "pphFinalIdr",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxableTurnover",
        "$p.rateNum",
        "$p.rateDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "freeAllowanceUsed",
      "op": "math.min",
      "args": [
        "$n.cum12",
        "$n.exemptionCap"
      ]
    },
    {
      "id": "remainingFreeRaw",
      "op": "math.sub",
      "args": [
        "$n.exemptionCap",
        "$n.cum12"
      ]
    },
    {
      "id": "remainingFreeQuota",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.remainingFreeRaw"
      ]
    },
    {
      "id": "headroomToCap",
      "op": "math.sub",
      "args": [
        "$p.annualCap",
        "$n.cum12"
      ]
    },
    {
      "id": "overCapRaw",
      "op": "math.sub",
      "args": [
        "$n.cum12",
        "$p.annualCap"
      ]
    },
    {
      "id": "overCapBy",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.overCapRaw"
      ]
    },
    {
      "id": "eligible",
      "op": "logic.lte",
      "args": [
        "$n.cum12",
        "$p.annualCap"
      ]
    },
    {
      "id": "isOverCap",
      "op": "logic.gt",
      "args": [
        "$n.cum12",
        "$p.annualCap"
      ]
    },
    {
      "id": "isNearCap",
      "op": "logic.gte",
      "args": [
        "$n.cum12",
        "$p.nearCapThreshold"
      ]
    },
    {
      "id": "isWithinFreeCap",
      "op": "logic.lte",
      "args": [
        "$n.cum12",
        "$p.individualFreeThreshold"
      ]
    },
    {
      "id": "isFreeStatus",
      "op": "logic.and",
      "args": [
        "$n.isIndividual",
        "$n.isWithinFreeCap"
      ]
    },
    {
      "id": "statusBase",
      "op": "logic.if",
      "args": [
        "$n.isFreeStatus",
        "$p.statusFree",
        "$p.statusActive"
      ]
    },
    {
      "id": "statusNonOver",
      "op": "logic.if",
      "args": [
        "$n.isNearCap",
        "$p.statusNear",
        "$n.statusBase"
      ]
    },
    {
      "id": "status",
      "op": "logic.if",
      "args": [
        "$n.isOverCap",
        "$p.statusOver",
        "$n.statusNonOver"
      ]
    },
    {
      "id": "hasAnnualGross",
      "op": "logic.gt",
      "args": [
        "$n.cum12",
        "$p.zero"
      ]
    },
    {
      "id": "safeGrossDen",
      "op": "logic.if",
      "args": [
        "$n.hasAnnualGross",
        "$n.cum12",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "effRateBpsRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalAnnualTax",
        "$p.bpsScale",
        "$n.safeGrossDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveRateBps",
      "op": "logic.if",
      "args": [
        "$n.hasAnnualGross",
        "$n.effRateBpsRaw",
        "$p.zero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "eligible",
      "ref": "$n.eligible",
      "type": "boolean"
    },
    {
      "id": "exemptionCap",
      "ref": "$n.exemptionCap",
      "type": "money"
    },
    {
      "id": "taxableTurnover",
      "ref": "$n.taxableTurnover",
      "type": "money"
    },
    {
      "id": "pphFinalIdr",
      "ref": "$n.pphFinalIdr",
      "type": "money"
    },
    {
      "id": "totalPeriodGross",
      "ref": "$n.totalPeriodGross",
      "type": "money"
    },
    {
      "id": "totalAnnualGross",
      "ref": "$n.cum12",
      "type": "money"
    },
    {
      "id": "priorTaxEst",
      "ref": "$n.priorTaxEst",
      "type": "money"
    },
    {
      "id": "totalPeriodTax",
      "ref": "$n.totalPeriodTax",
      "type": "money"
    },
    {
      "id": "totalAnnualTax",
      "ref": "$n.totalAnnualTax",
      "type": "money"
    },
    {
      "id": "freeAllowanceUsed",
      "ref": "$n.freeAllowanceUsed",
      "type": "money"
    },
    {
      "id": "remainingFreeQuota",
      "ref": "$n.remainingFreeQuota",
      "type": "money"
    },
    {
      "id": "headroomToCap",
      "ref": "$n.headroomToCap",
      "type": "money"
    },
    {
      "id": "overCapBy",
      "ref": "$n.overCapBy",
      "type": "money"
    },
    {
      "id": "effectiveRateBps",
      "ref": "$n.effectiveRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "crossingMonth",
      "ref": "$n.crossingMonth",
      "type": "integer",
      "unit": "month"
    },
    {
      "id": "capCrossingMonth",
      "ref": "$n.capCrossingMonth",
      "type": "integer",
      "unit": "month"
    },
    {
      "id": "status",
      "ref": "$n.status",
      "type": "text"
    },
    {
      "id": "m1_cum",
      "ref": "$n.cum1",
      "type": "money"
    },
    {
      "id": "m1_freeUsed",
      "ref": "$n.m1_freeUsed",
      "type": "money"
    },
    {
      "id": "m1_taxable",
      "ref": "$n.m1_taxable",
      "type": "money"
    },
    {
      "id": "m1_tax",
      "ref": "$n.m1_tax",
      "type": "money"
    },
    {
      "id": "m1_overCap",
      "ref": "$n.m1_overCap",
      "type": "boolean"
    },
    {
      "id": "m1_crossedFree",
      "ref": "$n.m1_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m1_crossedCap",
      "ref": "$n.m1_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m2_cum",
      "ref": "$n.cum2",
      "type": "money"
    },
    {
      "id": "m2_freeUsed",
      "ref": "$n.m2_freeUsed",
      "type": "money"
    },
    {
      "id": "m2_taxable",
      "ref": "$n.m2_taxable",
      "type": "money"
    },
    {
      "id": "m2_tax",
      "ref": "$n.m2_tax",
      "type": "money"
    },
    {
      "id": "m2_overCap",
      "ref": "$n.m2_overCap",
      "type": "boolean"
    },
    {
      "id": "m2_crossedFree",
      "ref": "$n.m2_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m2_crossedCap",
      "ref": "$n.m2_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m3_cum",
      "ref": "$n.cum3",
      "type": "money"
    },
    {
      "id": "m3_freeUsed",
      "ref": "$n.m3_freeUsed",
      "type": "money"
    },
    {
      "id": "m3_taxable",
      "ref": "$n.m3_taxable",
      "type": "money"
    },
    {
      "id": "m3_tax",
      "ref": "$n.m3_tax",
      "type": "money"
    },
    {
      "id": "m3_overCap",
      "ref": "$n.m3_overCap",
      "type": "boolean"
    },
    {
      "id": "m3_crossedFree",
      "ref": "$n.m3_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m3_crossedCap",
      "ref": "$n.m3_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m4_cum",
      "ref": "$n.cum4",
      "type": "money"
    },
    {
      "id": "m4_freeUsed",
      "ref": "$n.m4_freeUsed",
      "type": "money"
    },
    {
      "id": "m4_taxable",
      "ref": "$n.m4_taxable",
      "type": "money"
    },
    {
      "id": "m4_tax",
      "ref": "$n.m4_tax",
      "type": "money"
    },
    {
      "id": "m4_overCap",
      "ref": "$n.m4_overCap",
      "type": "boolean"
    },
    {
      "id": "m4_crossedFree",
      "ref": "$n.m4_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m4_crossedCap",
      "ref": "$n.m4_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m5_cum",
      "ref": "$n.cum5",
      "type": "money"
    },
    {
      "id": "m5_freeUsed",
      "ref": "$n.m5_freeUsed",
      "type": "money"
    },
    {
      "id": "m5_taxable",
      "ref": "$n.m5_taxable",
      "type": "money"
    },
    {
      "id": "m5_tax",
      "ref": "$n.m5_tax",
      "type": "money"
    },
    {
      "id": "m5_overCap",
      "ref": "$n.m5_overCap",
      "type": "boolean"
    },
    {
      "id": "m5_crossedFree",
      "ref": "$n.m5_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m5_crossedCap",
      "ref": "$n.m5_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m6_cum",
      "ref": "$n.cum6",
      "type": "money"
    },
    {
      "id": "m6_freeUsed",
      "ref": "$n.m6_freeUsed",
      "type": "money"
    },
    {
      "id": "m6_taxable",
      "ref": "$n.m6_taxable",
      "type": "money"
    },
    {
      "id": "m6_tax",
      "ref": "$n.m6_tax",
      "type": "money"
    },
    {
      "id": "m6_overCap",
      "ref": "$n.m6_overCap",
      "type": "boolean"
    },
    {
      "id": "m6_crossedFree",
      "ref": "$n.m6_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m6_crossedCap",
      "ref": "$n.m6_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m7_cum",
      "ref": "$n.cum7",
      "type": "money"
    },
    {
      "id": "m7_freeUsed",
      "ref": "$n.m7_freeUsed",
      "type": "money"
    },
    {
      "id": "m7_taxable",
      "ref": "$n.m7_taxable",
      "type": "money"
    },
    {
      "id": "m7_tax",
      "ref": "$n.m7_tax",
      "type": "money"
    },
    {
      "id": "m7_overCap",
      "ref": "$n.m7_overCap",
      "type": "boolean"
    },
    {
      "id": "m7_crossedFree",
      "ref": "$n.m7_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m7_crossedCap",
      "ref": "$n.m7_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m8_cum",
      "ref": "$n.cum8",
      "type": "money"
    },
    {
      "id": "m8_freeUsed",
      "ref": "$n.m8_freeUsed",
      "type": "money"
    },
    {
      "id": "m8_taxable",
      "ref": "$n.m8_taxable",
      "type": "money"
    },
    {
      "id": "m8_tax",
      "ref": "$n.m8_tax",
      "type": "money"
    },
    {
      "id": "m8_overCap",
      "ref": "$n.m8_overCap",
      "type": "boolean"
    },
    {
      "id": "m8_crossedFree",
      "ref": "$n.m8_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m8_crossedCap",
      "ref": "$n.m8_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m9_cum",
      "ref": "$n.cum9",
      "type": "money"
    },
    {
      "id": "m9_freeUsed",
      "ref": "$n.m9_freeUsed",
      "type": "money"
    },
    {
      "id": "m9_taxable",
      "ref": "$n.m9_taxable",
      "type": "money"
    },
    {
      "id": "m9_tax",
      "ref": "$n.m9_tax",
      "type": "money"
    },
    {
      "id": "m9_overCap",
      "ref": "$n.m9_overCap",
      "type": "boolean"
    },
    {
      "id": "m9_crossedFree",
      "ref": "$n.m9_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m9_crossedCap",
      "ref": "$n.m9_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m10_cum",
      "ref": "$n.cum10",
      "type": "money"
    },
    {
      "id": "m10_freeUsed",
      "ref": "$n.m10_freeUsed",
      "type": "money"
    },
    {
      "id": "m10_taxable",
      "ref": "$n.m10_taxable",
      "type": "money"
    },
    {
      "id": "m10_tax",
      "ref": "$n.m10_tax",
      "type": "money"
    },
    {
      "id": "m10_overCap",
      "ref": "$n.m10_overCap",
      "type": "boolean"
    },
    {
      "id": "m10_crossedFree",
      "ref": "$n.m10_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m10_crossedCap",
      "ref": "$n.m10_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m11_cum",
      "ref": "$n.cum11",
      "type": "money"
    },
    {
      "id": "m11_freeUsed",
      "ref": "$n.m11_freeUsed",
      "type": "money"
    },
    {
      "id": "m11_taxable",
      "ref": "$n.m11_taxable",
      "type": "money"
    },
    {
      "id": "m11_tax",
      "ref": "$n.m11_tax",
      "type": "money"
    },
    {
      "id": "m11_overCap",
      "ref": "$n.m11_overCap",
      "type": "boolean"
    },
    {
      "id": "m11_crossedFree",
      "ref": "$n.m11_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m11_crossedCap",
      "ref": "$n.m11_crossedCap",
      "type": "boolean"
    },
    {
      "id": "m12_cum",
      "ref": "$n.cum12",
      "type": "money"
    },
    {
      "id": "m12_freeUsed",
      "ref": "$n.m12_freeUsed",
      "type": "money"
    },
    {
      "id": "m12_taxable",
      "ref": "$n.m12_taxable",
      "type": "money"
    },
    {
      "id": "m12_tax",
      "ref": "$n.m12_tax",
      "type": "money"
    },
    {
      "id": "m12_overCap",
      "ref": "$n.m12_overCap",
      "type": "boolean"
    },
    {
      "id": "m12_crossedFree",
      "ref": "$n.m12_crossedFree",
      "type": "boolean"
    },
    {
      "id": "m12_crossedCap",
      "ref": "$n.m12_crossedCap",
      "type": "boolean"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "kpi",
        "refs": [
          "totalPeriodTax",
          "headroomToCap"
        ]
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "chart"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "input",
      "result",
      "detail"
    ]
  },
  "privacy": {
    "storage": "local",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "ID-UMKM-LAW-CASE-1",
      "ID-UMKM-LAW-CASE-2",
      "ID-UMKM-LAW-CASE-3",
      "ID-UMKM-LAW-CASE-4",
      "ID-UMKM-LAW-CASE-5",
      "ID-UMKM-OP-CROSS-M10",
      "ID-UMKM-CARRY-YTD-CROSS",
      "ID-UMKM-OVER-CAP-M11"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
