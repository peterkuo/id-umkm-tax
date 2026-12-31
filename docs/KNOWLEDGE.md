# id-umkm-tax 專案知識庫

> 最後壓縮日期：2027-01-01
> 本檔為 `id-umkm-tax` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 讓印尼微型與中小企業（UMKM）納稅人在手機上 1 秒試算 PP 55/2022 的 **0.5% 最終所得稅（PPh Final）**，清楚掌握個人納稅人（WP Orang Pribadi）每年 **Rp 500M 免稅門檻**的跨界月份與當月應繳金額，並監控 **Rp 4.8B 年度營業額上限**。

### 🏛️ 不可動憲法原則
- **(A) 類硬地區限定 (`ID`)**：僅針對印尼（ID）PP 55/2022 與 UU HPP 稅制設計，公開清單標記 `data-region="ID"`。
- **語系規則**：Beta 期產品內文 UI 維護 `id`（印尼文）＋ `en`（英文），其餘語言依規範回退 `en`；公開清單 `tools/directory-names.json` 維持全 18 語系。
- **100% 本機試算＋明確免責**：所有營業額輸入只存本機 `localStorage`，零上傳、零外部 CDN，並在結果區與「？」頁面明示「僅供本機試算參考，非正式法律／稅務／財務意見」及 2025–2026 官方常數依據。
- **雙導流按鈕配置**：`#moreApps` 固定指向 `https://peterkuo.github.io/webApps/` 僅置「？」彈窗底部（#feedback 旁）；`#share` 依 R053 純個人試算工具規則置「？」彈窗頂端，守住主頁極簡。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-27`：「Indonesia PP 55/2022 UMKM 0.5% final tax (Rp 4.8B/yr cap) with individual Rp 500M annual tax-free turnover threshold tracker」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-27`｜WP OP Rp 500M 跨月累計計算真相｜依印尼稅局（DJP）PP 55/2022 第 60 條規範，WP OP 並非全年總額一次結算，而是**按月累計營業額**：累計未達 Rp 500M 的月份稅額為 Rp 0；剛跨越 Rp 500M 的那個月份，**僅就超過 Rp 500M 的差額**乘以 0.5%；之後各月全額乘以 0.5%。本專案 `calc.js` 逐月累加精確計算 `freeUsed` 與 `taxable`，並於圖表直接標示跨界月份。
- `2026-12-27`｜跨過 Rp 4.8B 上限的稅制效果｜依 PP 55/2022 規定，若當年度累計營業額超過 Rp 4.8B，**該年度結束前仍適用 0.5% 最終稅率**，並自下一課稅年度起改採一般所得稅制（同時觸及 PKP 加值稅登記門檻）。因此超過 Rp 4.8B 時仍計算當期 0.5% 稅額並發出紅色轉制／PKP 警示，不強行歸零或套用未知累進稅率。
- `2026-12-27`｜離線封存與雙白名單相容性｜`tools/history.mjs` 與 `tools/verify.mjs` 僅放行精確 `#moreApps` 網址與 `#feedback` 前綴，且限制 `localStorage` 只呼叫 `getItem/setItem/removeItem`；所有 SVG 皆直接內聯繪製，確保離線單檔與 CSP 沙盒完全相容。
- `2027-01-01`｜PP 20/2026（2026-04-22 生效）對 `entity` 資格之限縮｜`law-evidence.mjs`（`tax-ID-law`）指出 PP 20/2026 修訂 PP 55/2022 Pasal 56–58：0.5% 最終稅限於 WP OP 與 PT Perorangan（取消原 7／4 年上限）及 Koperasi（最長 4 年）；**2026-04-22 起新設一般 CV、Firma、普通 PT、BUMDes 不再適用 0.5%**（既設者僅於 Pasal II 過渡期內續用），且自由業含創作者排除、營收依家庭經濟單位合併計算。本專案 `entity` 模式已改標註「Eligible entity / Badan memenuhi syarat」並於說明頁與 `LAW_META.exclusions` 完整揭露；是否新增「新設一般 CV/PT 排除分流」待獨立 R0 覆核決定。
- `2027-01-01`｜`calculator-kit` 單引擎 BigInt DAG 平衡前綴和設計｜12 個月累計營業額 `cum1..cum12` 若線性累加加上 per-month 稅額與總和，易逼近 `BUDGET_LIMITS.maxDagDepth = 32`；改採平衡二元前綴和樹（`p1_2..totalPeriodGross` 與 `crossingMonth` 單點求和）將最大 DAG 深度壓在 ≤ 18，且 `effectiveRateBps` 以 `safeGrossDen = hasAnnualGross ? cum12 : 1` 避開 DAG 全節點 eager 評估時 `totalAnnualGross === 0` 的除零誤拒。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-27`｜統一單視圖支援「12 個月規劃」與「期中 YTD 接續試算」｜透過 `Monthly turnover` 均分快填 + `Prior YTD turnover` 期初累計（預設 0）+ 圖表點擊單月微調，無須在主頁塞入多種模式切換即可同時滿足年初規劃與月中報稅試算。
- `2026-12-27`｜主畫面保留文字免責與分享收進「？」｜主頁只留核心輸入、12 個月 SVG 柱線圖、單月拆解與複製摘要／重設，守住 80/20 與單手操作餘裕。

### 🚫 故意不做／已否決方案
- 不納入一般企業／個人累進所得稅（PPh Pasal 17 / Pasal 21）或 NPPN 行業別淨利率表（超逾 UMKM 0.5% 範疇且地區行業差異大，改於超過 Rp 4.8B 時提示轉制與 PKP 注意事項）。

## 📥 第四層：近期討論收件區（待壓縮）

- `2027-01-01`｜A 軌同位取代 `v003`｜完成 `calculator-kit` v1.1.0 編譯與單引擎替換（270 節點／101 輸出／13 獨立 Oracle／2,200 組雙引擎 0 差異／`v1<->v2` 雙向無損遷移與回退／桌機雙欄＋SVG 標籤描邊／評審團 2.1 自評 94 分），並已併入 `phase6` `syncAmountRange` 與 `phase9` `#language`／`data-region="ID"` 既有修正。待共用庫覆核 `tax-ID-law` `mismatch` 證據狀態與更新 `regional-inventory.json`。
