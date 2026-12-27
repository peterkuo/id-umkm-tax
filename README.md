# ID UMKM 0.5% Final Tax (`id-umkm-tax`)

**Live App**: https://peterkuo.github.io/id-umkm-tax/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable calculator and cumulative turnover tracker for Indonesia's **PP 55/2022 UMKM 0.5% Final Income Tax (*PPh Final UMKM 0,5%*)** (`ID` region only). Tracks the **Rp 500 million/year tax-free turnover threshold** for Individual Taxpayers (*WP Orang Pribadi*) and the **Rp 4.8 billion/year gross turnover cap** across all 12 months.

> **Disclaimer**: For local estimation reference only — not official tax, legal, or financial advice. Calculations use Indonesia PP 55/2022 (0.5% PPh Final up to Rp 4.8B/yr gross turnover) and UU HPP Art. 60 PP 55/2022 (Rp 500M/yr tax-free cumulative turnover for Individual WP OP) 2025–2026 constants.

## Features

- **WP OP vs. Entity (Badan) Modes**: Toggle between **Individual (WP OP)** with the cumulative Rp 500M/yr tax-free quota and **Entity (CV / Firma / Koperasi / PT / PT Perorangan)** taxed at 0.5% from Rp 0.
- **12-Month Cumulative Tracker & Crossing Detection**: Enter uniform monthly turnover (Rp million) and optional prior YTD carry-in, or click any month bar in the pure-SVG chart to customize seasonal months and inspect exact monthly taxable base and 0.5% tax due.
- **Rp 4.8B Cap & PKP Alert**: Live meter and status indicator warn when projected annual turnover approaches or crosses the Rp 4.8 billion/year PP 55/2022 cap.
- **100% Local & Offline**: All inputs and preferences stay in browser `localStorage` on your device. Zero tracking of inputs, zero runtime CDN dependencies.
- **Languages**: Supports Indonesian (`id`) and English (`en`) UI per `(A)`-class region-specific rules (`ID`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/id-umkm-tax/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
