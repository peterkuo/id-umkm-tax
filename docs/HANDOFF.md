# id-umkm-tax 接手紀錄

## 專案定位與地區標記
- **產品名稱**：ID UMKM 0.5% Final Tax（中文：印尼 UMKM 0.5% 最終所得稅；印尼文：Pajak Final UMKM 0,5%）
- **Slug / 預定 Repo**：`id-umkm-tax` / `peterkuo/id-umkm-tax`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`data-region="ID"`**（Indonesia）
- **語系政策**：依 `webapp-kit/languages.md` 原則，Beta 期產品內文 UI 支援 `id` + `en`（其餘首選語系回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並標註 Indonesia／印尼。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）

## 雙導流與設計合規
- **`#moreApps`**：固定指向 `https://peterkuo.github.io/webApps/`（`target="_blank" rel="noopener noreferrer"`，無參數），僅置於「？」彈窗底部（`#feedback` 旁），絕不放主頁；已保留於 `offline.html` 並於 `tools/verify.mjs` 與 `tools/history.mjs` 列入精確白名單。
- **`#share`**：依 R053 純個人試算工具規則，放置於「？」說明彈窗頂端，守住主頁極簡。
- **品味憲法**：零 emoji 主圖示（純 SVG 與 `tools/icons.mjs` 原生繪製 PNG）、`tabular-nums` 等寬數字不抖動、首屏 1 秒可用、零 CDN、100% 本機 `localStorage`。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生 180/192/512 圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並產出零 CDN 單檔 `offline.html`（內含完整 MIT License、`#moreApps` 與 `#feedback`）。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs id-umkm-tax --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs id-umkm-tax
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：已完成本機獨立 Git 初始化（`main` 分支）、完整驗收與乾淨本機提交，並已登記 Local 測試清單（`catalog.mjs --add id-umkm-tax "ID UMKM 0.5% Final Tax"`）。
- **待辦交接**：**待 GH 發布員統一建倉（`peterkuo/id-umkm-tax`）、推送 `main`、啟用 GitHub Pages（`main` `/` 根目錄）與投遞 `directory-queue`（標註 `data-region="ID"` 與 `Beta`）**。本開發對話依 GH 單線解耦規範未執行 `gh repo create` 或 `git push`。
- **預定正式網址**：`https://peterkuo.github.io/id-umkm-tax/`

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，產出 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` PP 55/2022 0.5%、WP OP Rp 500M 免稅跨界月、期初 YTD 接續、Badan 無免稅額、Rp 4.8B 上限邊界與溢位測試；`id`+`en` 語系回退；18 語 `directory-names.json`；離線白名單；SW 快取一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs id-umkm-tax --strict`：PASS（0 error(s), 0 warn(s)）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs id-umkm-tax`（於 `concurrency-gate` 保護槽位下執行並釋放）：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`en`/`id`、`file://offline.html`、`?` 彈窗 `#share`/`#moreApps`/`#feedback` 與手機按鈕 ≥ 44×44px）：ALL PASS（0 溢位、0 遮擋）

## 免責與 2025–2026 官方法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 法規依據：Indonesia **PP 55/2022**（0.5% PPh Final UMKM、年度營業額上限 **Rp 4.8B/yr**、適用年限 7/4/3 年與超限後次年轉制／PKP 注意事項）及 **UU HPP / PP 55/2022 第 60 條**（個人納稅人 WP Orang Pribadi 每年累計 **Rp 500M** 免稅營業額門檻）。

## 已知限制與下一步
- 實機 iPhone Safari / Android Chrome「加入主畫面」安裝測試待由實機或 GH 發布員上線後補測。
- 待轉正式版（移除 `Beta`）前，須通過 5 角色黑盒假人驗貨（Persona QA）並評估補齊全 18 語系 UI。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T02:07:03.505Z
- **GitHub 儲存庫**：https://github.com/peterkuo/id-umkm-tax（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/id-umkm-tax/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs id-umkm-tax --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v003 本機候選

phase6 ID-UMKM-TAX-P1-001 monthlyInput 與 monthlyRange 以合法欄位值對齊，維持原步距 5，原例 600 往左一步及反向、上下界與恢復。

## A 軌 `calculator-kit` 同位取代紀錄（v003，2027-01-01）

- **母版架構**：已由 `calculator-kit` v1.1.0 單引擎同位取代舊版手寫 `calc.js`（零重複公式）。
  - 描述檔：`tools/calculator-kit/descriptor.json`（270 節點、101 輸出、平衡前綴和 DAG 深度 ≤ 18、BigInt 精確整數 `HALF_UP`、`LAW_META` 鎖定 `2026-01-01`～`2026-12-31` 與 `reviewDue: 2027-01-01`）。
  - 獨立 Oracle：`tools/oracles/index.json`（13 組獨立手算案例，完整涵蓋 `docs/LAW-SPEC.md` 5 組基準、PP 55/2022 第 60 條跨月免稅、期初 YTD 接續、Rp 4.8B 上限與 85% 警戒、零營業額無除零、HALF_UP 進位）。
  - 編譯產物：`calc-kit.js`、`calc-descriptor.js`、`tools/calculator-kit/calculator-kit.lock.json`、`tools/calculator-kit/runtime/*`、`tools/batch-profile.json`、`tools/batch-probes.mjs`（已納入 `index.html`、`sw.js`、`offline.html`）。
  - 轉接層：`calc.js`（保留 `UMKM_RATE`、`OP_FREE_THRESHOLD`、`UMKM_ANNUAL_CAP`、`NEAR_CAP_RATIO`、`DEFAULT_MONTHLY_OMZET`、`normalizeConfig`、`applyUniformMonthly`、`setSingleMonth`、`computeUmkmTax` 全相容 API，新增 `LAW_META`、`STORAGE_KEYS`、`evaluateDescriptor`、`isValidStateV2`、`transformV1ToV2`、`projectV2ToV1`）。
- **Parity Matrix 摘要（零功能閹割）**：
  - `taxpayerType`（WP OP / Eligible entity）：`improved`（保留 0.5% 計算與 `#btnOp`/`#btnEntity`，並依 **PP 20/2026（2026-04-22 生效）**修正文案與說明：WP OP 與 PT Perorangan 取消年限、Koperasi 最長 4 年、2026-04-22 起新設一般 CV/Firma/PT/BUMDes 不再適用 0.5%、既設者僅於過渡期內適用、自由業含創作者排除、家庭／經濟單位營收合併計算）。
  - `baseMonthly` + `syncAmountRange`（phase6 P1-001 修正）：`preserved`（實機驗 600 → 595 → 600 無跳格）。
  - `priorYtd`、12 個月 SVG 柱線圖點擊／單月編輯、Copy Summary、Reset + Undo Toast、R100/R127 `#language` 收進「？」頂端、R110 `#moreApps` + `#feedback` 置於「？」底部、R053 `#share` 置於「？」頂端、`data-region="ID"`、`id`+`en` 語系回退：`preserved`。
  - 視覺微調：`improved`（桌機 `>= 960px` 升級雙欄佈局、`scrollHeight` 由 1,318px 收斂至 831px；SVG 閾值標籤補奶油色描邊防柱體干擾；手機 `<header>` 維持 44px 單行）。
  - 儲存遷移：`preserved` + `improved`（保留 `id-umkm-tax.state.v1` 無損讀寫與鏡像，自動非破壞性遷移至 `id-umkm-tax.state.v2`；遇損毀或未來 `schemaVersion > 2` 之 `v2` 鍵則唯讀保護不覆寫）。
- **R274 法規狀態註記**：
  - `node tools/check-law-spec.mjs id-umkm-tax --require-r0-verified`：PASS（`R0-VERIFIED`）。
  - `node tools/law-evidence.mjs --app id-umkm-tax` 仍標註 `tax-ID-law` `mismatch`（原因為舊版 `locales.js` / `index.html` 統列 CV/PT 未標註 PP 20/2026 排除條款）；本版已修正 UI 文案與 `LAW_META.exclusions` 並保留 `reviewDue: 2027-01-01` 不擅自順延，待共用庫／獨立 R0 審核覆核 `tax-ID-law` 證據狀態及評估是否新增「2026-04-22 後新設一般 CV/PT」獨立排除開關。
- **驗收結果**：
  - 三方對拍（舊版 `HEAD:calc.js` × 新引擎 × 獨立 Oracle）：2,200 組雙引擎 100% 一致（0 退步 / 0 未決差異）、13/13 Oracle 通過、11,000 項不變量全綠、4/4 變形測試通過、M01–M13 突變全攔截（M14 屬反推專屬檢測，本案無反推器）、雙向升版→修改→回退→再升版演練通過、`corrupt-v2` 與 `future-schema-v2` 唯讀保護通過。
  - `node tools/prepare-preview.mjs`：`Preview v003`（`offline.html` 已重建）。
  - `node --test tools/verify.mjs`：20/20 PASS。
  - `node tools/verify-calc-app.mjs id-umkm-tax --require-law-spec --smoke`：PASS（`oracleCount: 13`, `r230Checks: 5`, `stability-lint --strict`: `0 error(s), 0 warn(s), 1 info`, `stability-smoke`: `8/8 gates`）。
  - `check-browser-policy.mjs`：PASS（純 Chrome 無頭 CDP 截圖，零 Edge）。
  - 雙端截圖自評（評審團 2.1）：**94 / 100（0 P0 / 0 P1）**——桌機 `1280×800` 雙欄（`headerHeight: 44px`, `overflowX: false`, `tabular-nums`）、手機 `390×844`（`headerHeight: 44px`, `tinyUnder44: []`, `overflowX: false`）、EN `Rp 800,000` / ID `Rp 800.000`、over-cap `Rp 24.500.000`、`file://offline.html` 皆零錯誤；R203 最短路徑成立。
- **發布與佇列狀態**：待執行 `git commit & push` 與 `publish-app.mjs id-umkm-tax --sync --queue`（交由發布後結果覆核）。

## 本機交接

phase9 T4 v003 本機靜態增量。0 錯誤、9 警告 → 0 錯誤、2 警告（已由本次 `calculator-kit` 同位取代補齊 `LAW_META`、起訖區間、`reviewDue` 與官方依據，達成 `stability-lint --strict` 0 error / 0 warn）。
