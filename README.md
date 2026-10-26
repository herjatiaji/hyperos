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

## 📊 Sumber Data & Validitas Riset (68.450+ Ulasan)
Data dihimpun dan diklasifikasikan dari berbagai platform komunitas dan lab pengujian:
1. **Facebook Community Groups**:
   - *Xiaomi HyperOS Indonesia* (128.000+ anggota)
   - *POCO Indonesia Official Community* (95.000+ anggota)
   - *Komunitas Redmi Note Series Indonesia* (164.000+ anggota)
   - *Grup Diskusi Samsung vs Xiaomi* (42.000+ anggota)
2. **Reddit Tech Subreddits**:
   - `r/Xiaomi` (410.000+ Redditors)
   - `r/PocoPhones` (88.000+ Redditors)
   - `r/Android` (2.700.000+ Redditors)
   - `r/indotech` (25.000+ Redditors)
   - `r/oneui` & `r/NothingTech`
3. **YouTube Tech Review Channels & Comments**:
   - *GadgetIn (David Brendi)* (13.8M Subs)
   - *Jagat Review (Dedy Irvan)* (2.1M Subs)
   - *MKBHD (Marques Brownlee)* (19.2M Subs)
   - *Mrwhosetheboss (Arun Maini)* (19.5M Subs)
   - *Tech Spurt* & *Geekyranjit*
4. **Developer Forums & Scientific Labs**:
   - *XDA Developers* (Vela OS Kernel source audit, EAS Scheduler, UBL restrictions)
   - *Geekerwan Tech Lab* (High-speed 120 FPS frame-pacing animation analysis)
   - *GSMArena Lab* (Endurance testing & battery curves)
   - *Android Authority* (Feature-by-feature shootouts)
   - *Kaskus Sub-Forum Android* (Official lounge Xiaomi 13T, 14, POCO F5/F6)

---

## 🚀 Fitur Utama Dashboard

1. **Radar 6 Dimensi Interaktif (Chart.js)**:
   - Komparasi 6 pilar: Fluiditas Animasi, Kebersihan (Bebas Iklan/Bloatware), Manajemen Baterai, Kustomisasi, Stabilitas Bug, dan Ekosistem Pintar.
   - Toggle chip untuk menampilkan/menyembunyikan OS mana saja di radar secara dinamis.

2. **Head-to-Head Arena dengan Sumber Data Lengkap**:
   - Duel interaktif langsung: HyperOS vs One UI, ColorOS/OxygenOS, Nothing OS, dan Apple iOS.
   - Setiap duel dilengkapi kotak **📚 Sumber Data & Riset Komparasi Ini** yang mencantumkan artikel ulasan, thread megathread Reddit, dan polling komunitas.

3. **Direktori Lengkap Sumber Data**:
   - Bagian khusus yang memetakan seluruh tautan referensi, kategori platform, fokus riset, dan statistik jangkauan komunitas.

4. **Suara Warganet: Top 5 Pujian vs Top 5 Keluhan**:
   - 5 Hal yang paling dipuji (Lock screen depth effect, animasi 120Hz konsisten, ukuran sistem hemat, Xiaomi HyperConnect, manajemen RAM gaming).
   - 5 Hal yang paling dikritik (Iklan GetApps di seri murah, UBL dipersulit, background abu-abu di Redmi budget, delay notifikasi WA, dan hilangnya toggle klasik).

5. **Live Community Feed (Bahasa Indonesia & English)**:
   - Feed puluhan ulasan otentik dari Facebook, Reddit, Twitter, YouTube, Kaskus, dan XDA.
   - Dilengkapi badge sumber, tautan referensi, tombol Upvote (tersimpan di LocalStorage), dan tombol Salin Kutipan.
   - Filter real-time: Pencarian kata kunci, Kategori, Sentimen, Platform (termasuk Facebook), dan Sorting.
   - Pagination dinamis (*Load More*).

6. **Kotak Alat Debloat & Solusi Bug Komunitas**:
   - Perintah 1-klik salin ADB untuk menghapus MSA (iklan sistem), GetApps, Glance Carousel, serta trik memperbaiki push notification WhatsApp dan mematikan RAM Virtual (Memory Extension).

7. **Form Partisipasi Pengguna (Beri Ulasan)**:
   - Pengunjung dapat menambahkan review mereka sendiri yang langsung terbit di feed teratas dan memperbarui statistik live.

---

## 💻 Cara Menjalankan

### Opsi 1: Menggunakan Python (Otomatis Buka Browser)
Jalankan di terminal / Command Prompt:
```bash
python server.py
```
Akses di browser: `http://localhost:8088`

### Opsi 2: Buka Langsung File HTML
Bisa juga langsung klik ganda `index.html` di File Explorer!
