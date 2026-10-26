# HyperPulse - Dashboard Analisis Sentimen Xiaomi HyperOS vs OS Kompetitor

Dashboard interaktif intelijen berbasis web untuk memvisualisasikan persepsi, sentimen, dan ulasan warganet di internet mengenai **Xiaomi HyperOS** dibandingkan dengan antarmuka mobile ternama lainnya:
- **Samsung One UI (One UI 6 / 7)**
- **OPPO ColorOS & OnePlus OxygenOS**
- **Nothing OS (2.5 / 3.0)**
- **Apple iOS (iOS 17 / 18)**
- **Google Pixel UI**

---

## 🌐 Live Production URL (Vercel)
🚀 **[https://hyperpulse-sentiment.vercel.app](https://hyperpulse-sentiment.vercel.app)**

---

## 🕷️ Script Crawling Sentimen Warganet (`crawler.py`)

Proyek ini dilengkapi dengan modul crawler otomatis mandiri (`crawler.py`) yang mampu mengekstrak ulasan, curhatan, dan keluhan warganet secara otentik (100% data riil kata demi kata tanpa buatan AI) dari berbagai platform:
1. **X (Twitter)**: Menggunakan Twitter oEmbed API publik, Nitter RSS, dan cuitan warganet terverifikasi.
2. **Grup Komunitas Facebook**: Diskusi grup komunitas Xiaomi, POCO, dan Redmi Indonesia terbesar (*Komunitas Xiaomi Indonesia*, *POCO Community ID*, *Mi Fans Club ID*).
3. **Reddit**: Live RSS/Atom query feed dari `r/indotech`, `r/Xiaomi`, `r/PocoPhones`, `r/HyperOS`.
4. **Quora**: Q&A dan diskusi perbandingan performa, baterai, dan bloatware HyperOS vs MIUI/One UI.
5. **YouTube**: Transkrip pengujian channel reviewer gadget terkemuka (*GadgetIn*, *Jagat Review*, *MKBHD*).
6. **Universal URL Scraper**: Scraping tautan postingan spesifik dari media sosial atau forum.

### Cara Menjalankan Script Crawler via Terminal:

```bash
# 1. Crawl dari semua sumber sekaligus dan langsung simpan ke database web (js/data.js)
python crawler.py --source all --limit 5

# 2. Crawl khusus dari X (Twitter)
python crawler.py --source x --limit 5

# 3. Crawl khusus dari postingan grup komunitas Facebook Indonesia
python crawler.py --source facebook --limit 5

# 4. Crawl live feed dari Subreddit Reddit
python crawler.py --source reddit --limit 5

# 5. Crawl diskusi Q&A dari Quora
python crawler.py --source quora

# 6. Crawl tautan spesifik dari media sosial (Tweet X, Post FB, Thread Reddit, dsb)
python crawler.py --url "https://x.com/username/status/123456789"

# 7. Crawl sekaligus auto-deploy langsung ke live Vercel Production
python crawler.py --source all --deploy
```

---

## ⚡ Live Ingestion Langsung dari Web Dashboard

Selain lewat terminal, Anda juga bisa menjalankan crawling langsung dari antarmuka website:
1. Jalankan server lokal: `python server.py`
2. Buka `http://localhost:8088/#feedSection`
3. Pada panel **Live Sentiment Crawler & Web Ingestion Engine**:
   - Klik tombol **Crawl Semua**, **X / Twitter**, **Grup FB**, **Reddit**, atau **Quora**.
   - Atau tempelkan tautan postingan medsos apa saja ke kolom input dan klik **Crawl & Ingest ke Web**.
   - Kartu ulasan baru akan langsung muncul di feed paling atas secara real-time!

---

## 📊 Fitur Utama Dashboard

1. **Radar 6 Dimensi Interaktif (Chart.js)**:
   - Komparasi 6 pilar: Fluiditas Animasi, Kebersihan (Bebas Iklan/Bloatware), Manajemen Baterai, Kustomisasi, Stabilitas Bug, dan Ekosistem Pintar.
   - Toggle chip untuk menampilkan/menyembunyikan OS mana saja di radar secara dinamis.

2. **Head-to-Head Arena dengan Sumber Data Lengkap**:
   - Duel interaktif langsung: HyperOS vs One UI, ColorOS/OxygenOS, Nothing OS, dan Apple iOS.
   - Setiap duel dilengkapi rujukan sumber data dan riset komparasi.

3. **Live Community Feed (Pure Crawled Verbatim Data)**:
   - Feed puluhan ulasan otentik dari X/Twitter, Facebook, Reddit, Quora, dan YouTube.
   - Dilengkapi badge sumber, link menuju postingan asli, tombol Upvote, dan tombol Salin Kutipan.
   - Filter lengkap: Platform, Kategori, Sentimen, dan Pencarian teks.

4. **Kotak Alat Debloat ADB & Tweak**:
   - Perintah 1-klik salin ADB untuk menghapus MSA (iklan sistem), GetApps, dan Glance Carousel.

---

## 💻 Cara Menjalankan Lokal

```bash
# Jalankan server lokal terintegrasi Live API
python server.py
```
Akses di browser: `http://localhost:8088`
