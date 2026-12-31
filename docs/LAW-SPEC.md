# LAW-SPEC: Indonesia UMKM 0.5% Final Income Tax (`id-umkm-tax`)

## 1. Metadata & Effective Window
- **App Slug**: `id-umkm-tax`
- **Jurisdiction**: Indonesia (ID)
- **Statute / Scheme**: PP No. 55 Tahun 2022 & PP No. 20 Tahun 2026 — PPh Final UMKM 0.5% on Gross Turnover <= Rp 4.8B/yr & Rp 500M Tax-Free Threshold for Individuals
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: IDR (Rp); tax rounded to nearest integer rupiah.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Direktorat Jenderal Pajak (DJP) | PPh Final UMKM 0,5% & Batas Peredaran Bruto Tidak Kena Pajak Rp 500 Juta (WP Orang Pribadi) | https://www.pajak.go.id/id/pph-final-umkm |
| S2 | JDIH BPK RI | PP Nomor 55 Tahun 2022 tentang Penyesuaian Pengaturan di Bidang PPh (Pasal 56–63) | https://peraturan.bpk.go.id/Details/234926/pp-no-55-tahun-2022 |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `taxpayerType` | enum | `individual` \| `entity` | `individual` | `individual` (WP Orang Pribadi) receives `Rp 500,000,000`/yr cumulative tax-free turnover threshold; `entity` (PT/CV/Koperasi) pays 0.5% from Rp 1. |
| `annualGrossTurnoverIdr` | number | `>= 0` | `800000000` | Cumulative annual gross turnover (eligible for 0.5% final regime if `<= Rp 4,800,000,000`; excludes free professions such as doctors, lawyers, consultants). |

### 3.2 Core Statutory Constants (PP 55/2022 & 2026 Rules)
1. **Final Tax Rate**: **`0.5%`** (`0.005`) of taxable gross turnover up to **`Rp 4,800,000,000`/year** (S1, S2).
2. **Individual Rp 500M Exemption**: For `individual` taxpayers, the first **`Rp 500,000,000`** of cumulative annual gross turnover is **0% tax-free** (`taxable = max(0, turnover - 500,000,000)`, S1, S2).
3. **Corporate/Entity Taxpayers**: No Rp 500M exemption (`taxable = turnover`).

### 3.3 Exact Calculation Algorithm
```text
eligible = (annualGrossTurnoverIdr <= 4800000000)
exemption = (taxpayerType == 'individual') ? 500000000 : 0
taxableTurnover = max(0, annualGrossTurnoverIdr - exemption)
pphFinalIdr = round0(taxableTurnover * 0.005)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Individual Rp 500M exact -> Rp 0 tax)**: `taxpayerType=individual, annualGrossTurnoverIdr=500000000, taxableTurnover=0, pphFinalIdr=0` (S1).
2. **Case 2 (Individual Rp 550M -> 0.5% × Rp 50M = Rp 250,000)**: `taxpayerType=individual, annualGrossTurnoverIdr=550000000, taxableTurnover=50000000, pphFinalIdr=250000` (S1).
3. **Case 3 (Individual Rp 1,200,000,000 -> 0.5% × Rp 700M = Rp 3,500,000)**: `taxpayerType=individual, annualGrossTurnoverIdr=1200000000, taxableTurnover=700000000, pphFinalIdr=3500000` (S1).
4. **Case 4 (Entity CV/PT Rp 500M -> no Rp 500M exemption -> 0.5% = Rp 2,500,000)**: `taxpayerType=entity, annualGrossTurnoverIdr=500000000, taxableTurnover=500000000, pphFinalIdr=2500000` (S2).
5. **Case 5 (Individual Rp 4,800,000,000 ceiling -> 0.5% × Rp 4.3B = Rp 21,500,000)**: `taxpayerType=individual, annualGrossTurnoverIdr=4800000000, taxableTurnover=4300000000, pphFinalIdr=21500000` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified PP 55/2022 & 2026 UMKM 0.5% final tax rate, Rp 500M individual exemption, and Rp 4.8B eligibility ceiling across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | r0-auditor-p2t1b4 | `verified-enacted-in-force` | Independent read-only audit vs `calc.js`: 0.5% rate, Rp 500M individual exemption vs Rp 0 entity, Rp 4.8B cap, and all 5 spot checks match. | S1, S2 |
