'use strict';

// (A)-class Indonesia-specific app: UI supports Indonesian (id) + English (en).
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "ID UMKM 0.5% Final Tax",
    "regionBadge": "ID Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Rules",
    "close": "Close",
    "heroLabel": "Projected annual PPh Final (0.5%)",
    "heroLabelWithPrior": "Remaining 12-mo PPh Final (0.5%)",
    "effectiveMeta": "Eff. rate {rate}% · Annual gross {gross}",
    "monthMeta": "{m} tax: {tax}",
    "freeQuotaLabel": "Remaining Rp 500M tax-free quota",
    "capHeadroomLabel": "Headroom to Rp 4.8B cap",
    "overCapByLabel": "Over Rp 4.8B annual cap by",
    "statusFree": "Tax-free (≤ Rp 500M)",
    "statusActive": "Active 0.5% tax",
    "statusNear": "Near Rp 4.8B cap",
    "statusOver": "Over Rp 4.8B cap",
    "taxpayerLabel": "Taxpayer status (PP 55/2022 · PP 20/2026)",
    "typeOp": "Individual (WP OP)",
    "typeOpSub": "Rp 500M/yr tax-free",
    "typeEntity": "Eligible entity",
    "typeEntitySub": "PT Perorangan / Koperasi / pre-Apr 2026*",
    "monthlyLabel": "Monthly turnover (Rp million)",
    "monthlyNote": "Applies evenly to all 12 months",
    "priorLabel": "Prior YTD turnover (Rp million)",
    "priorNote": "Carry-in before month 1 (= Rp {idr})",
    "chartTitle": "12-Month Turnover & 0.5% Tax Tracker",
    "legendFree": "Tax-free",
    "legendTaxed": "0.5% taxed",
    "legendOver": "> Rp 4.8B cap",
    "inspectLabel": "Inspect & edit month",
    "monthEditLabel": "Selected month turnover (Rp million)",
    "bdMonthGross": "Month turnover",
    "bdCumYtd": "Cumulative YTD",
    "bdTaxable": "Taxable base",
    "bdMonthTax": "Month PPh 0.5%",
    "crossingHintFree": "Rp 500M tax-free threshold crossed in {m}.",
    "crossingHintNone": "Full period stays within Rp 500M tax-free quota.",
    "crossingHintEntity": "Eligible entities (PT Perorangan, Koperasi, or qualifying pre-Apr 2026 transitional entities) have no Rp 500M tax-free quota (0.5% from Rp 0). New ordinary CV/PT from 22 Apr 2026 are excluded.",
    "crossingHintOver": "Warning: Cumulative turnover exceeds Rp 4.8B in {m} — normal PPh regime applies next fiscal year & PKP VAT rules may apply.",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "disclaimerShort": "Local estimation reference only (PP 55/2022 & PP 20/2026, eff. 22 Apr 2026; 2026 window — review due 2027-01-01). Not official legal, tax, or financial advice.",
    "taxRuleHeading": "2026 Official Rule Constants (PP 55/2022 & PP 20/2026)",
    "taxRuleNote": "Rate: 0.5% PPh Final UMKM on monthly gross turnover up to Rp 4.8B/year. Under UU HPP & PP 55/2022 Art. 60, Individual Taxpayers (WP Orang Pribadi) enjoy Rp 500M/year tax-free cumulative turnover; only the excess above Rp 500M is taxed at 0.5%. Under PP 20/2026 (eff. 22 April 2026), eligibility focuses on WP OP and PT Perorangan (no time limit) plus Koperasi (max 4 tax years), paying 0.5% from Rp 0 for entities. Newly registered ordinary CV, Firma, standard PT, and BUMDes from 22 April 2026 are excluded and must use the general corporate tax regime; pre-22 April 2026 entities may continue only within their remaining transitional period (Art. II). Free professions (incl. online content creators/influencers) are excluded; turnover aggregates across economic-unit streams (Art. 58). Exceeding Rp 4.8B ends 0.5% eligibility next fiscal year and triggers PKP VAT rules.",
    "regionHeading": "Applicable Country & Disclaimer",
    "regionNotice": "Built strictly for Indonesia (ID) MSME / UMKM final income tax under PP 55/2022 & PP 20/2026 (effective 22 April 2026). For local estimation reference only — not official tax, legal, or financial advice. Verify entity eligibility, transitional status, aggregate turnover, and e-Billing codes with DJP / your tax consultant. Rules window: 2026 (review due 2027-01-01).",
    "share": "Share",
    "shareCopied": "Link copied.",
    "shareFailed": "Unable to share or copy the link.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "ID UMKM 0.5% Final Tax ({type})\nAnnual gross: {gross} · Est. PPh Final: {tax} ({rate}%)\n{monthLabel} turnover: {mGross} · Month tax: {mTax}\nHeadroom to Rp 4.8B cap: {cap}"
  },
  "id": {
    "name": "Bahasa Indonesia",
    "appTitle": "Pajak Final UMKM 0,5%",
    "regionBadge": "Khusus ID",
    "language": "Bahasa",
    "auto": "Otomatis",
    "help": "Bantuan & Aturan",
    "close": "Tutup",
    "heroLabel": "Estimasi PPh Final tahunan (0,5%)",
    "heroLabelWithPrior": "Estimasi PPh Final 12 bln ke depan (0,5%)",
    "effectiveMeta": "Tarif efektif {rate}% · Total omzet {gross}",
    "monthMeta": "Pajak {m}: {tax}",
    "freeQuotaLabel": "Sisa kuota bebas pajak Rp 500 jt",
    "capHeadroomLabel": "Sisa batas omzet Rp 4,8 M",
    "overCapByLabel": "Melebihi batas Rp 4,8 M sebesar",
    "statusFree": "Bebas pajak (≤ Rp 500 jt)",
    "statusActive": "Kena PPh Final 0,5%",
    "statusNear": "Mendekati batas Rp 4,8 M",
    "statusOver": "Melebihi batas Rp 4,8 M",
    "taxpayerLabel": "Status Wajib Pajak (PP 55/2022 · PP 20/2026)",
    "typeOp": "Orang Pribadi (WP OP)",
    "typeOpSub": "Bebas pajak s.d. Rp 500 jt/thn",
    "typeEntity": "Badan memenuhi syarat",
    "typeEntitySub": "PT Perorangan / Koperasi / transisi pra-Apr 2026*",
    "monthlyLabel": "Omzet per bulan (Rp juta)",
    "monthlyNote": "Diterapkan merata ke 12 bulan",
    "priorLabel": "Omzet s.d. bulan lalu (Rp juta)",
    "priorNote": "Akumulasi awal (= Rp {idr})",
    "chartTitle": "Pelacak Omzet & Pajak 0,5% (12 Bulan)",
    "legendFree": "Bebas pajak",
    "legendTaxed": "Kena 0,5%",
    "legendOver": "> Rp 4,8 M",
    "inspectLabel": "Pilih & ubah bulan",
    "monthEditLabel": "Omzet bulan terpilih (Rp juta)",
    "bdMonthGross": "Omzet bulan ini",
    "bdCumYtd": "Omzet kumulatif",
    "bdTaxable": "Dasar kena pajak",
    "bdMonthTax": "PPh 0,5% bulan ini",
    "crossingHintFree": "Batas bebas pajak Rp 500 juta terlewati pada {m}.",
    "crossingHintNone": "Total omzet masih di bawah batas bebas pajak Rp 500 juta.",
    "crossingHintEntity": "Badan memenuhi syarat (PT Perorangan, Koperasi, atau masa transisi pra-22 Apr 2026) tidak mendapat batas bebas Rp 500 juta (0,5% dari Rp 0). CV/PT biasa baru sejak 22 Apr 2026 dikecualikan.",
    "crossingHintOver": "Peringatan: Omzet kumulatif melewati Rp 4,8 miliar pada {m} — tahun pajak berikutnya wajib pembukuan normal & berpotensi wajib PKP.",
    "copySummary": "Salin ringkasan",
    "reset": "Reset",
    "copied": "Ringkasan disalin ke papan klip.",
    "copyFallback": "Gagal menyalin. Silakan pilih dan salin angka di layar.",
    "resetDone": "Input dikembalikan ke awal.",
    "undo": "Urungkan",
    "disclaimerShort": "Hanya estimasi lokal (PP 55/2022 & PP 20/2026, berlaku 22 Apr 2026; periode 2026 — tinjau ulang 2027-01-01). Bukan nasihat hukum, pajak, atau keuangan resmi.",
    "taxRuleHeading": "Konstanta Aturan Resmi 2026 (PP 55/2022 & PP 20/2026)",
    "taxRuleNote": "Tarif: PPh Final UMKM 0,5% atas omzet bruto bulanan hingga Rp 4,8 miliar/tahun. Sesuai UU HPP & Pasal 60 PP 55/2022, WP Orang Pribadi (WP OP) mendapat omzet tidak kena pajak Rp 500 juta/tahun secara kumulatif; hanya selisih di atas Rp 500 juta yang dikenai 0,5%. Berdasarkan PP 20/2026 (berlaku 22 April 2026), fasilitas difokuskan bagi WP OP dan PT Perorangan (tanpa batas waktu) serta Koperasi (maks. 4 tahun pajak) dengan tarif 0,5% sejak Rp 0 untuk badan. CV, Firma, PT biasa, dan BUMDes baru terdaftar sejak 22 April 2026 tidak berhak tarif 0,5% dan wajib tarif PPh umum; yang terdaftar sebelum 22 April 2026 hanya dapat lanjut selama sisa masa transisi (Pasal II). Pekerjaan bebas (termasuk kreator konten/influencer) dikecualikan; omzet dihitung agregat dalam satu kesatuan ekonomi (Pasal 58). Melebihi Rp 4,8 M mengakhiri tarif 0,5% tahun depan & memicu kewajiban PKP.",
    "regionHeading": "Wilayah Berlaku & Sanggahan",
    "regionNotice": "Dirancang khusus untuk pajak UMKM Indonesia (ID) sesuai PP 55/2022 & PP 20/2026 (berlaku 22 April 2026). Hanya untuk simulasi dan estimasi di perangkat Anda — bukan nasihat pajak, hukum, atau keuangan resmi. Pastikan kelayakan badan, status transisi, omzet agregat, dan kode e-Billing ke DJP atau konsultan pajak. Periode aturan: 2026 (tinjau ulang 2027-01-01).",
    "share": "Bagikan",
    "shareCopied": "Tautan disalin.",
    "shareFailed": "Tidak dapat membagikan atau menyalin tautan.",
    "pastTitle": "Riwayat versi",
    "pastCurrent": "Versi saat ini",
    "pastHint": "Buka versi tetap di tab baru dengan pengaturan terpisah atau unduh file HTML. Versi saat ini tidak berubah.",
    "openPast": "Buka",
    "savePast": "Unduh",
    "pastAll": "Tampilkan semua versi",
    "pastLoading": "Memuat…",
    "pastEmpty": "Belum ada versi sebelumnya.",
    "pastUnavailable": "Periksa koneksi internet dan buka kembali riwayat versi.",
    "installApple": "Di Safari, ketuk Bagikan → Tambah ke Layar Utama → Tambah.",
    "installAndroid": "Di Chrome, buka menu ⋮, pilih Instal atau Tambahkan ke layar utama, lalu ikuti petunjuknya.",
    "download": "Unduh HTML untuk penggunaan offline",
    "browserUpdates": "Browser memeriksa pembaruan setiap kali dibuka.",
    "updates": "Untuk memperbarui aplikasi terinstal, pilih “Periksa dan instal pembaruan”. Versi baru berlaku saat aplikasi dibuka kembali.",
    "downloadHelp": "Simpan versi saat ini sebagai HTML luring. Unduhan tidak memperbarui aplikasi terinstal. Unduh kembali setelah memperbarui aplikasi.",
    "fixedVersion": "File HTML tidak diperbarui otomatis meskipun terhubung ke internet. Unduh lagi untuk mendapatkan versi yang lebih baru.",
    "author": "TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.",
    "moreApps": "Aplikasi TaiOne lainnya ↗",
    "moreAppsAria": "Aplikasi TaiOne lainnya (terbuka di tab baru)",
    "feedback": "Laporkan masalah / saran / ide aplikasi",
    "checkUpdate": "Periksa dan instal pembaruan",
    "checking": "Memeriksa…",
    "latest": "Versi sudah terbaru.",
    "updated": "Pembaruan akan diterapkan saat aplikasi dibuka kembali.",
    "updateFailed": "Pembaruan gagal. Periksa koneksi dan coba lagi.",
    "summaryTemplate": "Pajak Final UMKM 0,5% ({type})\nTotal omzet: {gross} · Estimasi PPh Final: {tax} ({rate}%)\nOmzet {monthLabel}: {mGross} · Pajak bulan ini: {mTax}\nSisa batas Rp 4,8 M: {cap}"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _t = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _t.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _t.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
