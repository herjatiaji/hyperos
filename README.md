# HyperPulse - Dashboard Analisis Sentimen Xiaomi HyperOS (Pure Crawled Dataset)

Dashboard interaktif intelijen berbasis web untuk memvisualisasikan persepsi, sentimen, dan ulasan warganet di internet mengenai **Xiaomi HyperOS** berdasarkan **730+ ulasan riil** yang diekstrak langsung tanpa rekayasa data.

---

## 🌐 Live Production URL (Vercel)
🚀 **[https://hyperpulse-sentiment.vercel.app](https://hyperpulse-sentiment.vercel.app)**

---

## 🕷️ Script Crawling Sentimen Warganet (`crawler.py`)

Proyek ini dilengkapi dengan modul crawler otomatis mandiri (`crawler.py`) yang mengekstrak ulasan, curhatan, dan keluhan warganet secara otentik (100% data riil apa adanya tanpa buatan AI):

1. **Reddit (via Pullpush API)**: 220+ postingan & komentar asli dari `r/indotech`, `r/Xiaomi`, `r/PocoPhones`, `r/HyperOS` dengan tanggal & skor asli.
2. **Lemmy Federated Network**: 270+ komentar diskusi open-source teknologi seputar performa Xiaomi & debloating di `lemmy.world`.
3. **Android StackExchange**: 150+ pertanyaan teknis mengenai bug izin aplikasi, background reload, dan update HyperOS.
4. **Mastodon (#HyperOS / #Xiaomi)**: 70+ kicauan publik warganet seputar update OS dan fitur baru.
5. **Universal URL Scraper (`--url <LINK>`)**: Mengekstrak konten publik dari tautan web apa saja secara langsung.

> **Catatan Kejujuran Sumber:** Platform seperti Facebook Groups, Quora, dan X (Twitter) saat ini memblokir akses crawler otomatis publik tanpa login resmi / menggunakan Cloudflare bot challenges, sehingga tidak diekstrak secara otomatis untuk menjaga integritas data bebas manipulasi.

### Cara Menjalankan Script Crawler via Terminal:

```bash
# 1. Crawl dari semua sumber publik sekaligus & otomatis simpan ke web (js/data.js)
python crawler.py --source all --limit 40

# 2. Crawl khusus dari Reddit
python crawler.py --source reddit --limit 40

# 3. Crawl khusus dari Lemmy
python crawler.py --source lemmy --limit 40

# 4. Crawl khusus dari Android StackExchange
python crawler.py --source stackexchange --limit 40

# 5. Crawl khusus dari Mastodon
python crawler.py --source mastodon --limit 40

# 6. Crawl tautan halaman publik spesifik
python crawler.py --url "https://halaman-publik-tertentu.com"
```

---

## ⚡ Live Ingestion Langsung dari Web Dashboard

Selain lewat terminal, Anda juga dapat menjalankan crawling langsung dari web dashboard saat menjalankan server lokal:
1. Jalankan server lokal: `python server.py`
2. Buka `http://localhost:8088/#feedSection`
3. Pada panel **Live Sentiment Crawler & Web Ingestion Engine**:
   - Klik tombol **Crawl Semua**, **Reddit**, **Mastodon**, **Lemmy**, atau **StackExchange**.
   - Kartu ulasan baru akan langsung di-ingest ke feed web secara real-time!

---

## 📊 Metrik & Transparansi Data

- **Total Data Riil**: 730+ ulasan verbatim warganet
- **Distribusi Sentimen**: Dihitung murni dari analisis teks ulasan nyata (bukan angka perkiraan)
- **Kategori & Kata Kunci**: Dihitung dari frekuensi kata ulasan warganet
- **Skor Kepuasan Kategori**: Dihitung dari rasio kepuasan pada tiap kategori (Performa, Bug, Baterai, Kustomisasi, Bloatware, Ekosistem)

---

## 💻 Cara Menjalankan Server Lokal

```bash
python server.py
```
Akses di browser: `http://localhost:8088`
