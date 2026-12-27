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
