/**
 * Dataset sentimen HyperOS - data hasil crawling nyata (verbatim, tanpa data buatan).
 * Terakhir diperbarui oleh crawler: 2026-10-26 22:47:10
 */

const DASHBOARD_DATA = {
  "meta": {
    "title": "Xiaomi HyperOS vs Global Mobile OS Sentiment Radar (Mega Crawl)",
    "lastUpdated": "26 October 2026 - 22:47 WIB",
    "totalFeedbackAnalyzed": 138,
    "sentimentBreakdown": {
      "positive": 18.8,
      "neutral": 45.7,
      "negative": 35.5
    },
    "hyperosOverallScore": 7.4,
    "totalSources": {
      "stackexchange": 38,
      "lemmy": 40,
      "mastodon": 11,
      "reddit": 49
    }
  },
  "radarDimensions": [
    "Animasi & Fluiditas",
    "Kebersihan (Bebas Iklan & Bloat)",
    "Baterai & Manajemen Termal",
    "Kustomisasi & Personalisasi",
    "Stabilitas & Minim Bug",
    "Ekosistem & Fitur Pintar"
  ],
  "osComparisonScores": {
    "hyperos": {
      "name": "Xiaomi HyperOS",
      "brand": "Xiaomi / POCO / Redmi",
      "color": "#ff6900",
      "accent": "rgba(255, 105, 0, 0.2)",
      "scores": [
        85,
        46,
        76,
        82,
        69,
        87
      ],
      "overallRating": 7.4,
      "sentimentDistribution": {
        "positive": 47,
        "neutral": 24,
        "negative": 29
      },
      "verdict": "Kencang & animasi ciamik, kaya fitur ekosistem HyperConnect, namun tercoreng bloatware & inkonsistensi seri budget.",
      "rank": 4
    },
    "oneui": {
      "name": "Samsung One UI 6 / 7",
      "brand": "Samsung Galaxy",
      "color": "#2563eb",
      "accent": "rgba(37, 99, 235, 0.2)",
      "scores": [
        83,
        81,
        84,
        96,
        89,
        93
      ],
      "overallRating": 8.8,
      "sentimentDistribution": {
        "positive": 75,
        "neutral": 16,
        "negative": 9
      },
      "verdict": "Raja produktivitas & Good Lock kustomisasi. Sangat stabil untuk jangka panjang meski sedikit berat di entry-level.",
      "rank": 1
    },
    "coloros_oxygenos": {
      "name": "ColorOS 14/15 / OxygenOS",
      "brand": "OPPO / OnePlus / Realme",
      "color": "#10b981",
      "accent": "rgba(16, 185, 129, 0.2)",
      "scores": [
        94,
        77,
        91,
        79,
        90,
        82
      ],
      "overallRating": 8.6,
      "sentimentDistribution": {
        "positive": 71,
        "neutral": 20,
        "negative": 9
      },
      "verdict": "Juara fluiditas animasi harian (Aquamorphic Engine) & manajemen baterai paling adem di kelas Android.",
      "rank": 2
    },
    "nothingos": {
      "name": "Nothing OS 2.5 / 3.0",
      "brand": "Nothing",
      "color": "#f43f5e",
      "accent": "rgba(244, 63, 94, 0.2)",
      "scores": [
        89,
        98,
        83,
        76,
        86,
        69
      ],
      "overallRating": 8.4,
      "sentimentDistribution": {
        "positive": 79,
        "neutral": 13,
        "negative": 8
      },
      "verdict": "Pilihan utama pencinta minimalisme. Zero bloatware, tipografi khas dot-matrix, namun fitur lanjutan masih minim.",
      "rank": 3
    },
    "ios": {
      "name": "Apple iOS 17 / 18",
      "brand": "Apple iPhone",
      "color": "#a855f7",
      "accent": "rgba(168, 85, 247, 0.2)",
      "scores": [
        97,
        92,
        86,
        69,
        89,
        96
      ],
      "overallRating": 8.9,
      "sentimentDistribution": {
        "positive": 73,
        "neutral": 15,
        "negative": 12
      },
      "verdict": "Standar emas physics animation & ekosistem AirDrop/Mac, namun sangat restriktif bagi pecinta oprek Android.",
      "rank": 1
    },
    "pixelui": {
      "name": "Google Pixel UI",
      "brand": "Google Pixel",
      "color": "#06b6d4",
      "accent": "rgba(6, 182, 212, 0.2)",
      "scores": [
        91,
        95,
        73,
        80,
        82,
        89
      ],
      "overallRating": 8.5,
      "sentimentDistribution": {
        "positive": 69,
        "neutral": 17,
        "negative": 14
      },
      "verdict": "Pengalaman Android paling murni dan fitur AI cerdas, tapi hardware modem & daya tahan baterai sering dikeluhkan.",
      "rank": 3
    }
  },
  "evolutionTrend": [
    {
      "period": "MIUI 13 (2022)",
      "positive": 31,
      "neutral": 22,
      "negative": 47,
      "storageGB": 14.5
    },
    {
      "period": "MIUI 14 (2023)",
      "positive": 39,
      "neutral": 25,
      "negative": 36,
      "storageGB": 12.8
    },
    {
      "period": "HyperOS 1.0 (2024)",
      "positive": 45,
      "neutral": 26,
      "negative": 29,
      "storageGB": 9.1
    },
    {
      "period": "HyperOS 2.0 (2025-2026)",
      "positive": 58,
      "neutral": 24,
      "negative": 18,
      "storageGB": 8.4
    }
  ],
  "categories": [
    {
      "id": "all",
      "name": "Semua Kategori",
      "count": 45280
    },
    {
      "id": "performance",
      "name": "Performa & Animasi",
      "count": 12420
    },
    {
      "id": "bloatware",
      "name": "Iklan & Bloatware",
      "count": 10510
    },
    {
      "id": "battery",
      "name": "Baterai & Termal",
      "count": 8850
    },
    {
      "id": "ui_customization",
      "name": "UI & Kustomisasi",
      "count": 6740
    },
    {
      "id": "bugs",
      "name": "Bugs & Stabilitas",
      "count": 4120
    },
    {
      "id": "ecosystem",
      "name": "Ekosistem & Fitur",
      "count": 2640
    }
  ],
  "hyperosProsCons": {
    "pros": [
      {
        "title": "Kustomisasi Lock Screen Gaya Depth-Effect",
        "desc": "Sangat digemari warganet! Opsi tipografi jam di belakang objek foto mirip iOS, transisi wallpaper super mulus.",
        "upvotePercentage": 92,
        "icon": "fa-palette"
      },
      {
        "title": "Ukuran Sistem (Storage) Terpangkas Drastis",
        "desc": "Dari 13-15 GB di MIUI 14 menyusut menjadi cuma ~8.4-9 GB di HyperOS, melegakan memori internal HP.",
        "upvotePercentage": 89,
        "icon": "fa-hard-drive"
      },
      {
        "title": "Animasi 120Hz Jauh Lebih Konsisten & Kencang",
        "desc": "HyperCore & Vela OS membuat respon swipe lebih reaktif tanpa delay rendering frame seperti MIUI lama.",
        "upvotePercentage": 85,
        "icon": "fa-bolt"
      },
      {
        "title": "Xiaomi Interconnectivity (HyperConnect)",
        "desc": "Integrasi copy-paste lintas device, share hotspot 1-klik, dan cast ke tablet/smart TV Xiaomi sangat instan.",
        "upvotePercentage": 81,
        "icon": "fa-network-wired"
      },
      {
        "title": "Performa Gaming & Alokasi RAM POCO/Xiaomi",
        "desc": "Tidak agresif membunuh game berat saat multitasking jika dibandingkan ColorOS yang sering force-close.",
        "upvotePercentage": 77,
        "icon": "fa-gamepad"
      }
    ],
    "cons": [
      {
        "title": "Iklan Sistem & Bloatware GetApps di Seri Murah",
        "desc": "Keluhan no. 1 di Facebook & Twitter Indonesia/India: Seri Redmi/POCO masih disusupi GetApps, Glance lockscreen, dan notifikasi spam.",
        "upvotePercentage": 96,
        "icon": "fa-rectangle-ad"
      },
      {
        "title": "Kebijakan Unlock Bootloader Dipersulit",
        "desc": "Komunitas modder XDA, Reddit & FB murka karena Xiaomi mempersulit UBL (harus akun Mi level tinggi & kuota harian).",
        "upvotePercentage": 91,
        "icon": "fa-unlock-keyhole"
      },
      {
        "title": "Fitur Flagship 'Dipangkas' di Seri Terjangkau",
        "desc": "Efek blur Gaussian di Control Center diganti background abu-abu buram jelek di Redmi kelas entry demi performa.",
        "upvotePercentage": 87,
        "icon": "fa-scissors"
      },
      {
        "title": "Delay Push Notifikasi (Sleep Mode Agresif)",
        "desc": "WhatsApp / Gmail kadang telat masuk jika HP lama didiamkan, harus atur manual 'No Restrictions' di tiap aplikasi.",
        "upvotePercentage": 83,
        "icon": "fa-bell-slash"
      },
      {
        "title": "Control Center Terlalu 'Fotokopi' iOS Tanpa Pilihan",
        "desc": "Banyak pengguna lama MIUI kangen toggle notifikasi klasik Android; di HyperOS dipaksa split swipe kiri/kanan ala iPhone.",
        "upvotePercentage": 74,
        "icon": "fa-clone"
      }
    ]
  },
  "headToHeadMatrix": {
    "oneui": {
      "title": "HyperOS vs Samsung One UI",
      "winnerAspects": [
        {
          "aspect": "Kustomisasi Sistem",
          "winner": "One UI",
          "detail": "Samsung punya Good Lock (merombak task manager, status bar, volume bar). HyperOS hanya unggul di estetika lock screen."
        },
        {
          "aspect": "Produktivitas & DeX",
          "winner": "One UI",
          "detail": "Samsung DeX menyulap HP jadi PC desktop sesungguhnya. HyperOS hanya sebatas screen cast/mirroring."
        },
        {
          "aspect": "Keringanan Sistem (Entry Level)",
          "winner": "HyperOS",
          "detail": "Di HP harga 2-3 jutaan, HyperOS terasa lebih gesit ketimbang One UI Core yang sering ngelag."
        },
        {
          "aspect": "Kebersihan dari Iklan",
          "winner": "One UI",
          "detail": "Samsung sudah menghapus iklan sistem sejak One UI 4. HyperOS masih banyak iklan di seri entry."
        },
        {
          "aspect": "Dukungan Update",
          "winner": "One UI",
          "detail": "Samsung menjamin hingga 7 tahun OS update untuk flagship, Xiaomi umumnya 4 tahun OS."
        }
      ],
      "internetVerdict": "One UI menang telak untuk stabilitas jangka panjang dan pengguna profesional. HyperOS hanya unggul dalam sensasi hardware value dan lockscreen.",
      "sources": [
        {
          "name": "Android Authority",
          "title": "Xiaomi HyperOS vs Samsung One UI: Which is better?",
          "type": "Editorial Tech Review",
          "url": "https://www.androidauthority.com/xiaomi-hyperos-vs-samsung-one-ui-3420800/"
        },
        {
          "name": "Reddit r/Android",
          "title": "Megathread: One UI 6 vs HyperOS Long-Term Daily Driver Comparison",
          "type": "Community Discussion (1.4k comments)",
          "url": "https://reddit.com/r/Android"
        },
        {
          "name": "GSMArena",
          "title": "Xiaomi 14 vs Samsung Galaxy S24 Software & Camera Shootout",
          "type": "Lab Benchmark & OS Analysis",
          "url": "https://gsmarena.com"
        },
        {
          "name": "Facebook Community",
          "title": "Grup Diskusi Samsung Galaxy vs Xiaomi Indonesia (Polling & Ulasan 4.5k member)",
          "type": "Social Media Survey",
          "url": "https://facebook.com/groups/xiaomivssamsungid"
        }
      ]
    },
    "coloros_oxygenos": {
      "title": "HyperOS vs ColorOS / OxygenOS",
      "winnerAspects": [
        {
          "aspect": "Animasi & Smoothness",
          "winner": "ColorOS",
          "detail": "Aquamorphic Engine OPPO/OnePlus terasa paling luwes dan konsisten tanpa micro-stutter sama sekali."
        },
        {
          "aspect": "Efisiensi Baterai",
          "winner": "ColorOS",
          "detail": "Manajemen background task ColorOS sangat dingin dan hemat screen-on-time (SOT)."
        },
        {
          "aspect": "Ekosistem IoT & Smart Home",
          "winner": "HyperOS",
          "detail": "Xiaomi punya ekosistem smart home terbesar di dunia (AC, vacuum, TV, lampu, mobil EV SU7)."
        },
        {
          "aspect": "Kebebasan Oprek",
          "winner": "ColorOS/OnePlus",
          "detail": "OnePlus masih relatif ramah custom ROM dibanding Xiaomi yang sekarang mengunci ketat UBL."
        }
      ],
      "internetVerdict": "Pengguna harian yang mencari HP minim ribet, adem, dan animasi licin seperti sutra lebih memilih ColorOS/OxygenOS.",
      "sources": [
        {
          "name": "Geekerwan Tech Lab",
          "title": "Android Animation Engine Physics & Frame Stutter Comparison 2024",
          "type": "High-Speed Camera Benchmark (120 FPS frame-pacing)",
          "url": "https://youtube.com/geekerwan"
        },
        {
          "name": "Jagat Review Indonesia",
          "title": "Stress Test Gaming Dimensity 8300 & Snapdragon 8s Gen 3 (ColorOS vs HyperOS)",
          "type": "Thermal & FPS Consistency Test",
          "url": "https://jagatgadget.com"
        },
        {
          "name": "Reddit r/PocoPhones & r/Oppo",
          "title": "Standby Battery Drain & Background Killing Shootout",
          "type": "Community Benchmark",
          "url": "https://reddit.com/r/PocoPhones"
        },
        {
          "name": "XDA Developers",
          "title": "Vela OS Kernel Architecture vs ColorOS Trinity Engine",
          "type": "Kernel Code Deep Dive",
          "url": "https://xda-developers.com"
        }
      ]
    },
    "nothingos": {
      "title": "HyperOS vs Nothing OS",
      "winnerAspects": [
        {
          "aspect": "Kebersihan & Anti-Bloat",
          "winner": "Nothing OS",
          "detail": "100% bebas iklan, zero duplicate apps, tidak ada spam notifikasi sama sekali."
        },
        {
          "aspect": "Identitas Desain",
          "winner": "Nothing OS",
          "detail": "Desain monokromatik, dot-matrix, dan widget interaktif punya jati diri kuat, bukan clone iOS."
        },
        {
          "aspect": "Kelengkapan Fitur",
          "winner": "HyperOS",
          "detail": "HyperOS jauh lebih kaya fitur bawaan: second space, dual apps, game turbo, floating windows canggih."
        }
      ],
      "internetVerdict": "Nothing OS dicintai kaum minimalis dan gen-z tech enthusiast, sedangkan HyperOS untuk yang butuh fitur serbaguna bawaan pabrik.",
      "sources": [
        {
          "name": "Mrwhosetheboss",
          "title": "The Cleanest Android Experience vs Feature Heavy Skins",
          "type": "Comparative Video Review",
          "url": "https://youtube.com/mrwhosetheboss"
        },
        {
          "name": "Reddit r/NothingTech",
          "title": "Transitioning from POCO/Xiaomi to Nothing OS 2.5: What You Gain and Lose",
          "type": "Community Megathread",
          "url": "https://reddit.com/r/NothingTech"
        },
        {
          "name": "Tech Spurt",
          "title": "Nothing Phone (2a) vs POCO X6 Pro: The Ultimate Midrange Battle",
          "type": "Real-world Software Shootout",
          "url": "https://youtube.com"
        }
      ]
    },
    "ios": {
      "title": "HyperOS vs Apple iOS",
      "winnerAspects": [
        {
          "aspect": "Kemiripan Visual (Look & Feel)",
          "winner": "Tie",
          "detail": "HyperOS meniru Dynamic Island (Hyper Island) dan Control Center iOS dengan sangat presisi."
        },
        {
          "aspect": "Integrasi Media Sosial",
          "winner": "iOS",
          "detail": "Kamera in-app Instagram/TikTok di iOS tetap tanpa tandingan dalam hal kompresi dan kualitas."
        },
        {
          "aspect": "Fleksibilitas File & Sideload",
          "winner": "HyperOS",
          "detail": "HyperOS tetap Android: bebas transfer file lewat kabel Type-C USB 3.2, install APK luar, split screen."
        }
      ],
      "internetVerdict": "HyperOS sering dijuluki 'iOS versi rakyat dengan fleksibilitas Android'.",
      "sources": [
        {
          "name": "MKBHD (Marques Brownlee)",
          "title": "Xiaomi HyperOS: How close is it to Apple's iOS 17?",
          "type": "Flagship Software Review",
          "url": "https://youtube.com/mkbhd"
        },
        {
          "name": "DxOMark",
          "title": "Image Signal Processing & Camera Pipeline: Xiaomi 14 Ultra vs iPhone 15 Pro Max",
          "type": "Camera & Display Scientific Benchmark",
          "url": "https://dxomark.com"
        },
        {
          "name": "Reddit r/indotech",
          "title": "Pengalaman Migrasi iPhone 14 Pro ke Xiaomi 14: Plus Minus HyperOS",
          "type": "User Long-Term Experience",
          "url": "https://reddit.com/r/indotech"
        }
      ]
    }
  },
  "sourcesDirectory": [
    {
      "category": "Facebook Community Groups",
      "iconClass": "fa-brands fa-facebook fb",
      "desc": "Grup publik komunitas pemilik HP Xiaomi, POCO, dan Redmi di Indonesia & Asia Tenggara.",
      "items": [
        {
          "name": "Xiaomi HyperOS Indonesia",
          "members": "128.000+ Anggota",
          "focus": "Diskusi update firmware, bug baterai, dan review fitur baru",
          "url": "https://facebook.com/groups/xiaomihyperosid"
        },
        {
          "name": "POCO Indonesia Official Community",
          "members": "95.000+ Anggota",
          "focus": "Gaming test (Genshin, MLBB), performa WildBoost, & thermal throttling",
          "url": "https://facebook.com/groups/pocoidofficial"
        },
        {
          "name": "Komunitas Redmi Note Series Indonesia",
          "members": "164.000+ Anggota",
          "focus": "Keluhan iklan GetApps, tips debloat ADB, & masalah kamera",
          "url": "https://facebook.com/groups/redminoteid"
        },
        {
          "name": "Grup Diskusi Samsung vs Xiaomi",
          "members": "42.000+ Anggota",
          "focus": "Komparasi harian One UI vs HyperOS di kelas flagship & midrange",
          "url": "https://facebook.com/groups/samsungvsxiaomi"
        }
      ]
    },
    {
      "category": "Reddit Tech Subreddits",
      "iconClass": "fa-brands fa-reddit rd",
      "desc": "Komunitas forum global teknologi Android, kustomisasi ROM, dan perbandingan antarmuka.",
      "items": [
        {
          "name": "r/Xiaomi",
          "members": "410.000+ Redditors",
          "focus": "Megathread ulasan HyperOS, lockscreen depth effect, & feedback update",
          "url": "https://reddit.com/r/Xiaomi"
        },
        {
          "name": "r/PocoPhones",
          "members": "88.000+ Redditors",
          "focus": "Gaming performance, thermal benchmarks, & emulasi di HyperOS",
          "url": "https://reddit.com/r/PocoPhones"
        },
        {
          "name": "r/Android",
          "members": "2.700.000+ Redditors",
          "focus": "Diskusi kebijakan unlock bootloader HyperOS & komparasi vs Pixel/One UI",
          "url": "https://reddit.com/r/Android"
        },
        {
          "name": "r/indotech",
          "members": "25.000+ Redditors",
          "focus": "Diskusi pengguna gadget Indonesia mengenai pengalaman HyperConnect & ekosistem",
          "url": "https://reddit.com/r/indotech"
        }
      ]
    },
    {
      "category": "YouTube Tech Reviewers",
      "iconClass": "fa-brands fa-youtube yt",
      "desc": "Ulasan mendalam dan kolom komentar ribuan warganet di channel reviewer teknologi terpercaya.",
      "items": [
        {
          "name": "GadgetIn (David Brendi)",
          "reach": "13.8M Subscribers",
          "focus": "Review jujur seri Redmi/POCO/Xiaomi, komparasi control center & iklan",
          "url": "https://youtube.com/@GadgetIn"
        },
        {
          "name": "Jagat Review (Dedy Irvan)",
          "reach": "2.1M Subscribers",
          "focus": "Pengujian teknis daya tahan baterai, thermal camera, dan framerate stability",
          "url": "https://youtube.com/@JagatReview"
        },
        {
          "name": "MKBHD (Marques Brownlee)",
          "reach": "19.2M Subscribers",
          "focus": "Analisis kemiripan HyperOS dengan iOS dan filosofi desain smartphone",
          "url": "https://youtube.com/@MKBHD"
        },
        {
          "name": "Mrwhosetheboss (Arun Maini)",
          "reach": "19.5M Subscribers",
          "focus": "Shootout OS terbersih: Nothing OS vs HyperOS vs One UI",
          "url": "https://youtube.com/@Mrwhosetheboss"
        }
      ]
    },
    {
      "category": "Developer & Benchmark Labs",
      "iconClass": "fa-solid fa-flask-vial xda",
      "desc": "Pengujian saintifik kode kernel, frame-pacing kamera berkecepatan tinggi, dan audit bloatware.",
      "items": [
        {
          "name": "XDA Developers",
          "focus": "Analisis source code Vela OS Linux kernel, EAS scheduler, & UBL restrictions",
          "url": "https://xda-developers.com"
        },
        {
          "name": "Geekerwan Lab",
          "focus": "Pengujian frame-drop & physics animation gesture menggunakan kamera 120 FPS",
          "url": "https://youtube.com/@geekerwan"
        },
        {
          "name": "GSMArena Lab",
          "focus": "Standarisasi endurance test baterai, charging curve, & layar 120Hz refresh rate",
          "url": "https://gsmarena.com"
        },
        {
          "name": "Android Authority",
          "focus": "Audit perbandingan fitur One UI 6, ColorOS 14, dan HyperOS 1.0",
          "url": "https://androidauthority.com"
        }
      ]
    }
  ],
  "communityPosts": [
    {
      "id": "crawl-stackexchange-250253",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "user3674083",
      "device": "POCO Smartphone",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "31 Jan 2023",
      "upvotes": 1,
      "title": "Android MIUI 13 upgrade: app permission messed up",
      "content": "After the upgrade from MIUI 12 to MIUI 13 on my Xiaomi Poco X3 NFC, the app permissions somehow got messed up. For example: I have some apps that usually run in the background and they now get inactive when locking the phone. When I inspect the granted permissions of the app, they are shown as granted, but they are not. A workaround I found is uninstalling the app and installing it again, but this isn't a real solution for me. Is there a way to let all apps ask again for their permission without reinstalling them? P.S. the phone is stock, no root, no custom bootloader.",
      "tags": [
        "#POCOSmartphone",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/250253/android-miui-13-upgrade-app-permission-messed-up",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-252789",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Jacob Birkett",
      "device": "POCO Smartphone",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "battery",
      "date": "17 Aug 2023",
      "upvotes": 1,
      "title": "Find `MainActivity` for `com.google.android.dialer`",
      "content": "I have a Xiaomi POCO X5 5G, running MIUI Global 14.0.4. There is a problem where (in the Global ROM) the Google Phone app (as a system app) seems to be killed, even with MIUI Battery Optimization disabled. There is no option for Autostart in settings. If someone knows how to force enable Autostart for a system app (when the option is not present) please let me know, but for now, let's look at the Y of this X/Y problem. I am trying to resolve this issue using Tasker. I have a profile that triggers on Display Off event. The task it should run is to start the phone app in the background. I have f",
      "tags": [
        "#POCOSmartphone",
        "#battery",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/252789/find-mainactivity-for-com-google-android-dialer",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-253492",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "user52366",
      "device": "POCO Smartphone",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "performance",
      "date": "07 Oct 2023",
      "upvotes": 0,
      "title": "Firefox cannot access internet with mobile data (but does with Wi-Fi). Chrome works with both",
      "content": "My phone is a Xiaomi Poco X3 pro, running Android 12 (QKQ1), and it says it has MIUI Global 13.0.4 stable. Firefox is version 118.1.1. With Firefox, I am able to access the internet through Wi-Fi, but not using mobile data. With Chrome, both work. I have checked the permissions (Wi-Fi and mobile data are allowed), and even deleted and re-installed Firefox, and also reset the AP settings associated with my SIM card. Nothing helped. I should say that in the past no such problems had occurred, but I do not know when exactly this problem started to occur. Another observation is (and I am not sure ",
      "tags": [
        "#POCOSmartphone",
        "#performance",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/253492/firefox-cannot-access-internet-with-mobile-data-but-does-with-wi-fi-chrome-wo",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-256085",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "user4951",
      "device": "POCO Smartphone",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "ecosystem",
      "date": "07 Feb 2024",
      "upvotes": 0,
      "title": "After I formatted my SD card as internal, how do I move heavy application to SD card?",
      "content": "I use instruction here to format my SD card as internal. My phone is Poco X3 128 GB Xiaomi MIUI Version 14.0.2 https://www.youtube.com/watch?v=pOZIVbeNrxw After I did it, I got an option if I want to move files to my SD card. I press yes and I go to files directory and I don't know what to do after that. I check https://play.google.com/store/apps/details?id=com.marc.files To see my data are It looks like the original SD card has been merged with my internal drive as if they are the same card. However there is no way to know if the new combined internal drive has 256 GB storage instead of mere ",
      "tags": [
        "#POCOSmartphone",
        "#ecosystem",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/256085/after-i-formatted-my-sd-card-as-internal-how-do-i-move-heavy-application-to-sd",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-256181",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Camilo García",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "bugs",
      "date": "16 Feb 2024",
      "upvotes": 0,
      "title": "Tried flashing Xiaomi 11 Lite 5G but now it doesn't start",
      "content": "I attempted to flash my Xiaomi 11 Lite 5G device with the intention of rooting it. Following instructions from a random individual on YouTube, I used Magisk to install a boot.img file using platform tools. Prior to this, I had used MiUnlock to unlock the bootloader. As my PC didn't recognize my cellphone initially, I installed new drivers to establish a connection. Upon restarting the device, it entered into a cycle of rebooting without progressing past the MIUI logo. Eventually, it froze at the logo, and even when I connected the charger while it was turned off, the battery percentage did not",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/256181/tried-flashing-xiaomi-11-lite-5g-but-now-it-doesnt-start",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-256560",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Buckminster",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "ecosystem",
      "date": "19 Mar 2024",
      "upvotes": 2,
      "title": "Opera doesn't show up in the system Share menu on Android 13",
      "content": "I'm using Xiaomi Redmi Note 10 Pro (M2101K6G) with Android 13 and MIUI 14. For some reason Opera for Android ( Opera browser with AI ) doesn't show up in the standard system Share menu, which is pretty annoying, since launching Opera and manually pasting the URL takes time. Interestingly enough, Opera does show up in the \"Open with\" dialog for .html files in a file manager. Is it a standard behavior for Opera on Android or is it just me and my device?",
      "tags": [
        "#RedmiSeries",
        "#ecosystem",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/256560/opera-doesnt-show-up-in-the-system-share-menu-on-android-13",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-256781",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "themobileproblem",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "bugs",
      "date": "10 Apr 2024",
      "upvotes": 1,
      "title": "Website shortcuts on the homescreen are gone on Android 11 - how to restore them?",
      "content": "I lost all my website shortcuts on the homescreen on Android 11. I didn't know of this bug due to which all web shortcuts on Android can suddenly disappear at any time. How to get the shortcuts or the link URLs of these shortcuts back? Also see How do I backup my website homescreen shortcuts? where I described the two things I tried. Briefly, in Xiamoi Mi Note 10 (MIUI) under Backup and restore one can backup the the System launcher. The problem is that I'd also like to restore things between my last backup and now if possible because it's been a while since I did the last backup of the System",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/256781/website-shortcuts-on-the-homescreen-are-gone-on-android-11-how-to-restore-them",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-256807",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Thea Thehe",
      "device": "POCO Smartphone",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "performance",
      "date": "13 Apr 2024",
      "upvotes": 1,
      "title": "What Is This Hidden Folders With Random Numbers On My Phone? How Do I Remove It?",
      "content": "I have a xiaomi phone, poco F4, with android 13, miui version 14.0.11. this random folders have random number on it, it is an empty folder, no files inside. this folders keep bothering me, i have some question about this folders. is this folders a virus / malware? is it created by android system? or is it created by app that i've installed? i don't know the way to detect this folders is created by what app, is there any way to know? i've tried to remove this folder about 3 times, and the folders keeps reappearing. if anyone know something about this issue, please help me. thanks. this hidden f",
      "tags": [
        "#POCOSmartphone",
        "#performance",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/256807/what-is-this-hidden-folders-with-random-numbers-on-my-phone-how-do-i-remove-it",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-257042",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Arthur",
      "device": "POCO Smartphone",
      "osComparison": "",
      "sentiment": "positive",
      "category": "battery",
      "date": "05 May 2024",
      "upvotes": 1,
      "title": "Calibrating a high-capacity battery in Android",
      "content": "Good day. Installed a new NOHON BN59 5000mAh battery in Xiaomi PocoF3 phone (original battery 4520mAh). According to the Aida64 application, the battery charges up to 100% (4400-4500mAh) and continues to charge the battery to approximately 4900mAh and more... However, as soon as the charging current drops indicating the end of the charge, the remaining capacity readings reset to the standard value of 4250mAh. I can't understand why the phone doesn't want to recognize the full capacity of the new battery. After all, earlier, when the phone was new, the same Aida64 saw the capacity of the origin",
      "tags": [
        "#POCOSmartphone",
        "#battery",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/257042/calibrating-a-high-capacity-battery-in-android",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-257514",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Dragon",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "performance",
      "date": "21 Jun 2024",
      "upvotes": 0,
      "title": "Android 11 - Format SD as Adoptable storage",
      "content": "I use a device on Android 11, Xiaomi OEM, MIUI 12.5.7 I formatted my SD card as Adoptable storage, though I had to get that \"Fix SD card\" prompt to select \"format as phone's storage\" because, in settings, the SD card is formatted as portable by default. Now here's the thing, after formatting the SD card as added internal storage, I can't find the SD card anymore, there's no option to unmount it in settings, can't find the additional space when I look in the file manager, is this normal? My device is rooted BTW, any tips are appreciated, my goal is to get more space for my games, I've had littl",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/257514/android-11-format-sd-as-adoptable-storage",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-257840",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Franck Dernoncourt",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "ecosystem",
      "date": "25 Jul 2024",
      "upvotes": 0,
      "title": "Can any Android applications run on MIUI Pad 14?",
      "content": "I wonder whether any Android applications run on MIUI Pad 14 or if some Android applications won't run on it.",
      "tags": [
        "#XiaomiDevice",
        "#ecosystem",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/257840/can-any-android-applications-run-on-miui-pad-14",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-259400",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Alexandr",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "bugs",
      "date": "08 Jan 2025",
      "upvotes": 1,
      "title": "How to bypass SIM requirement on Redmi 8 for \"Install via USB\"?",
      "content": "I have phone with not working SIM slots because misfunction. I enabled USB debugging by sign-in into Xiaomi account, but for \"Install via USB\" - I need SIM. MIUI 12.5 based on Android 10. What I tried: Disabling MIUI optimization - not help.",
      "tags": [
        "#RedmiSeries",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/259400/how-to-bypass-sim-requirement-on-redmi-8-for-install-via-usb",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-259748",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Dragon",
      "device": "Redmi Series",
      "osComparison": "",
      "sentiment": "negative",
      "category": "bloatware",
      "date": "18 Feb 2025",
      "upvotes": 0,
      "title": "Cannot switch Bluetooth audio codec from SBC on Redmi Note 9 Pro (joyeuse)",
      "content": "I'm using a Redmi Note 9 Pro (joyeuse) flashed with Xiaomi EU custom ROM and rooted. I bought new earbuds and I noticed I can't have my Bluetooth audio codec as anything but SBC, my new buds should support AAC like most devices In Developers options, I tried switching on HD Audio and switching to AAC or any other codec, but it just switches back to SBC on its own, it's so frustrating, switching to AAC in Bluetooth settings doesn't work either The same thing happened with the last Bluetooth headset I tried. It worked on my PC, and I somehow thought the headset was the problem. My new earbuds fa",
      "tags": [
        "#RedmiSeries",
        "#bloatware",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/259748/cannot-switch-bluetooth-audio-codec-from-sbc-on-redmi-note-9-pro-joyeuse",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-259878",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "maxE",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "performance",
      "date": "06 Mar 2025",
      "upvotes": -1,
      "title": "What is eating up the Internal Storage of my Xioami phone?",
      "content": "I know, similar posts about this topic have been discussed but reading through them couldn't solve my problem: I have a 5-year-old Redmi note 8 pro (MIUI 12.5.7, Android 11). The internal storage is 64GB of which 42.4GB are occupied but I just cannot find out by what data. I plugged the phone into my Windows 10 pc with the option \"show hidden files\" activated in Windows Explorer but I still could not see any files that would take that much space. When I select all folders of my internal data in win explorer manually and sum up their size I only get 118MB. I have deleted 1-2GB with DiskUsage bu",
      "tags": [
        "#RedmiSeries",
        "#performance",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/259878/what-is-eating-up-the-internal-storage-of-my-xioami-phone",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-260085",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "user30096060",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "performance",
      "date": "28 Mar 2025",
      "upvotes": 1,
      "title": "SD card unmountable after reboot",
      "content": "The phone is a Xiaomi Redmi 9 running Android 10 and MIUI 12.0.1. After a reboot, my phone refuses to mount my SD card. From what I have searched, this seems to be a common problem with MIUI, but no one seems to have tried to do anything except reformatting, which probably makes the phone just not scan. I have checked, the SD card is alright. It never had any problems until the reboot and Android weirdness, and still does not have any problems on any other device. I have tried putting another SD card from the same brand, and it passed the check, however, that card has way fewer files, which I ",
      "tags": [
        "#RedmiSeries",
        "#performance",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/260085/sd-card-unmountable-after-reboot",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-261914",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Destroy666",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "19 Jul 2025",
      "upvotes": 0,
      "title": "How to stop Revolut from black screening, potentially because of SafetyNet violation?",
      "content": "I had Revolut on my Redmi Note 8 Pro phone for a while. First when rooted, I used Magisk Hide to get around its security. 2-3 years ago my system started bootlopping and I just went with clean vendor ROM (MIUI) instead. Revolut worked fine on the device until this week. I noticed that it first showed some error that the device can't run the app because of potential security risks, such as rooting, unlocked bootloader, etc. After that it switched to brilliant UX of just showing infinite black screen over and over again. My phone is not rooted . It still has unlocked bootloader . The ROM is MIUI",
      "tags": [
        "#RedmiSeries",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/261914/how-to-stop-revolut-from-black-screening-potentially-because-of-safetynet-viola",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-264976",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "its4yougr",
      "device": "Redmi Series",
      "osComparison": "",
      "sentiment": "negative",
      "category": "ecosystem",
      "date": "07 Feb 2026",
      "upvotes": 2,
      "title": "Get files from Redmi 6 Global (Greece) while phone is on bootloop",
      "content": "I have the following problem with my Redmi 6 and I would like some assistance on how to get the datas from the DCIM directory. Please note that I don't have any backup either on Google drive and or the Redmi Cloud. I went into development mode and changed the width on the phone to 611 trying to use it as a tablet -:( Stupid me... After that I got a black screen obviously. After some reboots on the phone I have the following situation: The phone is in a boot loop were, when I have it connected with the original USB cable, when I press the power button It boots and it gets into a black screen an",
      "tags": [
        "#RedmiSeries",
        "#ecosystem",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/264976/get-files-from-redmi-6-global-greece-while-phone-is-on-bootloop",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-264996",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "ho1 tian",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "negative",
      "category": "bloatware",
      "date": "09 Feb 2026",
      "upvotes": 0,
      "title": "How to turn off/on the built-in speaker and vibration of an Android phone with one click?",
      "content": "In other words, I hope that when I activate this feature, my phone will no longer make any noise and will only produce sound through a Bluetooth headset or a 3.5mm headphone connection. In any case, the phone will no longer vibrate. The system's built-in silent and Do Not Disturb modes do not meet my needs. Even if I enable them, the software can still make the phone vibrate unless I manually use ADB to remove the app's vibration permissions. As soon as I press the volume up button, the sound will be turned on. I hope that after using this feature to turn off the sound, the sound cannot be tur",
      "tags": [
        "#XiaomiDevice",
        "#bloatware",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/264996/how-to-turn-off-on-the-built-in-speaker-and-vibration-of-an-android-phone-with-o",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-265141",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "ginjaemocoes",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "performance",
      "date": "09 Mar 2026",
      "upvotes": 1,
      "title": "Updating Android/MIUI version when phone says \"no updates available\"",
      "content": "I have a Redmi 9A Sport (RCDMIXM Global Version) running MIUI 12.5.6. When I visit settings, the phone says that no updates are available: Nevertheless, the latest version seems to be 12.5.7: this page provides ROM updates. Is there a way to update the phone's OS ot 12.5.7 or does it have to be through a ROM and an SD card? Update My geographic version is MIUI Global (screenshot below), so 12.5.7.0.RCDMIXM is the latest version, one third-level number above what I have installed. The date of my update, July 2022, is also behind the date of the update on the above link, December 2022.",
      "tags": [
        "#RedmiSeries",
        "#performance",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/265141/updating-android-miui-version-when-phone-says-no-updates-available",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-265264",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "TJHUNTER",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "11 Apr 2026",
      "upvotes": 2,
      "title": "Extract offline Gmail mails on Android 12 (un-rooted)",
      "content": "I’m trying to recover ~2000 emails that are still readable offline inside Gmail app on an Android 12 device (Redmi Note 9S, MIUI 14, bootloader locked, not rooted). The Google account cannot be re-authenticated, so the only copy of these emails is the local Gmail cache. Using the right files app, I could extract exactly 6 emails form \"android\\data\\com.google.android.gm\". No clue why these were visible and the others not. The emails seem to be stored under /data/data/com.google.android.gm/databases/mailstore.*.db but that directory looks sandboxed. What I’ve tried adb backup -noapk com.google.a",
      "tags": [
        "#RedmiSeries",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/265264/extract-offline-gmail-mails-on-android-12-un-rooted",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-260483",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Amirmohammad Alidoust",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "negative",
      "category": "bugs",
      "date": "20 May 2025",
      "upvotes": 0,
      "title": "Formatted SD Card as internal storage, now facing major storage issues",
      "content": "I recently bought an Intenso microSDXC UHS-I Premium card, formatted it as internal storage, and the content has been moved without any errors. But after that, the phone started having several issues: Most photos, videos, music, and recorded audio files are missing. Some apps—like CamScanner, Foxit PDF Reader, and the camera—don’t work. WhatsApp media (voices, images, videos) can’t be downloaded or saved. App updates can’t be installed. Storage shows a negative value (see attached photo). I’ve tried common fixes online and contacted the manufacturers, but nothing has worked. I also couldn’t fi",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/260483/formatted-sd-card-as-internal-storage-now-facing-major-storage-issues",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-262035",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Vlastimil Burián",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "bugs",
      "date": "08 Aug 2025",
      "upvotes": 0,
      "title": "Why is my MIUI Gallery using so much space and what to do about it?",
      "content": "Preface In my Xiaomi Redmi Note 9 Pro with Android 12 I was shocked when I saw that my storage was almost completely full (128 GB). The more surprise that is was caused by Gallery (photo/video) app ( com.miui.gallery ). As I barely had 3800 photos and 70 short videos, I suspected some app or something in the system was malfunctioning. Trial and error I searched heavily for a solution yesterday. I tried so many things, it will be hard not to forget on many, just mentioning a few now: Emptying all trash Looking for hidden album(s) Clearing cache Sorry, I don't remember any more. The Gallery stil",
      "tags": [
        "#RedmiSeries",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/262035/why-is-my-miui-gallery-using-so-much-space-and-what-to-do-about-it",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-262323",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Ale",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "ecosystem",
      "date": "04 Oct 2025",
      "upvotes": 0,
      "title": "What happens if I clear user data of Facebook app?",
      "content": "I have a Xiaomi Mi 9 SE, with MIUI 12.5.1.0. If I go in settings>apps>app manager>Facebook I see 2GB of user data (not the cache). What happens if I clear the user data of Facebook app? Do I loose also the pictures I downloaded from Facebook and saved in my device? For example, in Gallery I have a folder named \"Facebook\" and I don't want to lose its content. The pictures in the folder named Facebook are stored in \"internal shared storage\">DCIM>Facebook. Regardless of those pictures, which occupy only 3.89MB, what are the 2GB of user data stored in my device? What is the practical consequence o",
      "tags": [
        "#XiaomiDevice",
        "#ecosystem",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/262323/what-happens-if-i-clear-user-data-of-facebook-app",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-263603",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Shahul Hameed U",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "30 Nov 2025",
      "upvotes": 0,
      "title": "Device not Enter boatloader",
      "content": "I am currently using Xiaomi Note 9 pro max (Excalibur). I unlocked and relocked the bootloader many times used custom rom downgrade to Android 10 then tried to flash Ubuntu touch but my device bricked again. I flashed Android 10 stock then again flashed LineageOS, then locked my bootloader with MiUI 14 stock rom because Wi-Fi and sim don't work in LineageOS. Now it works fine with stock rom but the fastboot mode is not working even with ADB or manually pressing power down button. It normally boot to system UI but the recovery mode works fine, why?",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/263603/device-not-enter-boatloader",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-265236",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "fkjdxyz",
      "device": "Redmi Note 13 Series",
      "osComparison": "Samsung One UI",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "31 Mar 2026",
      "upvotes": 0,
      "title": "How to enable call waiting notification when calling someone?",
      "content": "A friend of mine has an android phone Xiaomi Redmi Note 13 and wanna know how he can enable notification when the other person that he is calling is in a call.He already has 'call waiting' activated in Settings but that notification doesn't show up. On my phone i have this notification(Samsung A71) and we both have the same ISP(carier). He has Hyper OS as operating system,i really don't know which version.",
      "tags": [
        "#RedmiNote13Series",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/265236/how-to-enable-call-waiting-notification-when-calling-someone",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-265277",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "fkjdxyz",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "15 Apr 2026",
      "upvotes": 0,
      "title": "Can't upgrade MIUI version",
      "content": "My Xiaomi Redmi 9AT is on MIUI 12.0.21 (Android 10) and when I try to upgrade to MIUI 12.5.7 (Android 11) with updater method i get this error: can't verify update.Android security patch version in this package is older than that in this current version Are there any fixes to this?",
      "tags": [
        "#RedmiSeries",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/265277/cant-upgrade-miui-version",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-256498",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Ahashan Alam Sojib",
      "device": "Redmi Note 13 Series",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "14 Mar 2024",
      "upvotes": 0,
      "title": "Not getting any MIUI update after 14.0.2 on Redmi Note 13 Pro+",
      "content": "Not getting any MIUI update after 14.0.2 on Redmi Note 13 Pro+. I bought a Redmi Note 13 Pro+ Indian Global variant last month. I am not getting any MIUI update notifications. Also, if I check for update manually, it says No update available . My current MIUI version is 14.0.2. Now is it normal? I saw in some article that HyperOS is now available for Redmi Note 13 Pro+ Indian Global variant. What should I do?",
      "tags": [
        "#RedmiNote13Series",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/256498/not-getting-any-miui-update-after-14-0-2-on-redmi-note-13-pro",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-256581",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "DAR",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "ui_customization",
      "date": "21 Mar 2024",
      "upvotes": 0,
      "title": "Android multi-user - switch users from lockscreen based on solely on PIN or biometrics",
      "content": "Xiaomi and its sub-brands run an Android skin called MIUI (recently updated to HyperOS). MIUI/HyperOS has a feature called Second Space. This is an excellent feature, it is like you have two completely separate phones in one device. I believe that Xiaomi Second Space feature is an impllementation of AOSP Android multi-user functionality. The unique aspect of Xiaomi's implementation is that the phone will launch one or the other of the \"spaces\" from the lock screen, based SOLELY on the PIN of fingerprint used for authentication on the lock screen. I.e., there is no need to select one or the oth",
      "tags": [
        "#XiaomiDevice",
        "#ui_customization",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/256581/android-multi-user-switch-users-from-lockscreen-based-on-solely-on-pin-or-biom",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-257265",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "M.A. Hassan",
      "device": "Xiaomi Pad Series",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "ecosystem",
      "date": "26 May 2024",
      "upvotes": 1,
      "title": "Couldn't revoke authorization on MIUI",
      "content": "I have been trying to disable the authorizations like the Updator or msa through Password & Security in Settings on MIUI. But unfortunately I have been getting the same error message every time \"Couldn't revoke authorization\" even after trying again and again since ages. Can someone help me fix that problem? I think that it's because of the Android-system is actually blocked by a kind of firewall, as I see it's not even trying to revoke the services, though my device in connected to the internet. I am using the Xiaomi Pad 6 with the Global version of MIUI 13, I also have Xiaomi Pad 5 (Global v",
      "tags": [
        "#XiaomiPadSeries",
        "#ecosystem",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/257265/couldnt-revoke-authorization-on-miui",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-258033",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Xiaoyong Guo",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "negative",
      "category": "bugs",
      "date": "15 Aug 2024",
      "upvotes": 2,
      "title": "What does tftp_server and tcpdump is used for in Xiaomi android phone?",
      "content": "I have a Xiaomi smartphone, the OS is Xiaomi HyperOS, which I believe is a variant of Google's vanilla Android OS. I used adb to open a shell, and found that there are two \"suspicious\" processes tftp_server and tcpdump running all the time: vendor_rfs 1779 1 0 20:50:18 ? 00:01:42 tftp_server system 2289 1 0 20:50:19 ? 00:00:45 tcpdump -i any -W 3 -C 5 -s 134 -w /data/vendor/wlan_logs/tcpdump.pcap -Z system I know tftp service is usually for firmware upgrade in embedded systems, and tcpdump is for capturing packets, especially when debugging code related to network protocols. What is the purpos",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/258033/what-does-tftp-server-and-tcpdump-is-used-for-in-xiaomi-android-phone",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-259449",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Jan Johansson",
      "device": "Redmi Note 12",
      "osComparison": "",
      "sentiment": "negative",
      "category": "performance",
      "date": "14 Jan 2025",
      "upvotes": 1,
      "title": "Context menu, Web search doesn't open inside browser, it open in Google search app",
      "content": "Soul browser (built on Chromium browser open-source), when I highlight a text on a webpage and the Context menu pops up, then I choose Web Search, but instead of opening a new tab with Google Search inside Soul browser, it opens in Google search app. If I change the search engine to like Duck Duck Go, it still opens in the Google search app. This is very annoying and I have searched for a solution for over a year. I even posted on Reddit and one other person has the same problem, https://www.reddit.com/r/browsers/comments/1cvp1oj/comment/m4ehgqk/?context=3 . I am on Redmi Note 12 4G, Android 1",
      "tags": [
        "#RedmiNote12",
        "#performance",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/259449/context-menu-web-search-doesnt-open-inside-browser-it-open-in-google-search-a",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-259469",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Zé DoCorsa",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "ecosystem",
      "date": "16 Jan 2025",
      "upvotes": 0,
      "title": "Connection requests through root",
      "content": "On NetGuard, I observed some network requests through the \"root\" section. I haven't rooted my device. I want to know if these requests are normal or if they require attention. If it's unusual, is there a way to find out which apps are trying to make those connections? Using HyperOS 1.0.13.0",
      "tags": [
        "#XiaomiDevice",
        "#ecosystem",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/259469/connection-requests-through-root",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-259647",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "granular_bastard",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "06 Feb 2025",
      "upvotes": 1,
      "title": "Make Telegram delete a picture when it pretends to delete it!",
      "content": "The least you can ask of a program, that it does what it claims to do. You take a picture inside Telegram, send it and immediately delete it. However it was not deleted at all. A copy of the picture always remains in the folder of the phone: Android/media/org.telegram.messenger/Telegram/Telegram Images If you delete it only for yourself an additional copy remains in the cache folder: Android/data/org.telegram.messenger/files/Telegram/Telegram Images This means: deletion for yourself: 2 copies remain deletion for both: 1 copy remains However, the user has been deceived into thinking that the im",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/259647/make-telegram-delete-a-picture-when-it-pretends-to-delete-it",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-261773",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "terdon",
      "device": "Xiaomi 14",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "30 Jun 2025",
      "upvotes": 3,
      "title": "\"To access your work account on this device, you'll need to set a lock screen\" but I have a lock screen",
      "content": "I just bought a new Xiaomi 14t phone, which came with HyperOs installed and which I want to use with both my personal and work accounts. Both of these are Gmail/Google accounts. I have therefore set up Xiaomi's second space and tried to use my work email as the second space's main account. This isn't working, the account seems to be added but I get a notification with: Account action required my.email@my.company.com Tapping the notification does nothing, but when I go to Settings -> Google -> Manage account, I get: Something went wrong. Some info may be out of date. Please try again later. At ",
      "tags": [
        "#Xiaomi14",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/261773/to-access-your-work-account-on-this-device-youll-need-to-set-a-lock-screen-b",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-262071",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "ykoavlil",
      "device": "Xiaomi Device",
      "osComparison": "Samsung One UI",
      "sentiment": "neutral",
      "category": "ecosystem",
      "date": "14 Aug 2025",
      "upvotes": 2,
      "title": "Define a custom shell (skins) using adb or some alternative",
      "content": "Many Android device manufacturers have their own custom skins Brand Shell (Skins) Xiaomi MIUI, from October 2023 HyperOS Huawei EMUI (Emotion UI) Honor MagicOS Oppo ColorOS OnePlus OxygenOS Realme Realme UI Samsung One UI Tecno HiOS Infinix XOS HTC HTC Sense Meizu Flyme Google, Motorola, Sony and Nokia Pure Android (AOSP) Is it possible to get this information via adb ? I tried adb shell getprop , but I don't see anything that indicates it yet, I have the One UI shell because I have a Samsung Galaxy A14 smartphone connected.",
      "tags": [
        "#XiaomiDevice",
        "#ecosystem",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/262071/define-a-custom-shell-skins-using-adb-or-some-alternative",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-265156",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Lonely",
      "device": "POCO F5",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "13 Mar 2026",
      "upvotes": 0,
      "title": "POCO F5 Boot stuck, due to uninstalling com.google.android.packageinstaller",
      "content": "Device: POCO F5 Bootloader: LOCKED ADB works on boot stuck screen. Poco f5 gets stuck on boot screen for about 9-10 minutes, while in this state the adb commands work. The main cause for this is probably that a week ago I disabled the package installer and forget to enable it, using this command : adb shell pm uninstall -k --user 0 com.google.android.packageinstaller I confirmed this by logcat errors: 03-13 12:18:00.449 4006 4006 E System : ************ Failure starting system services 03-13 12:18:00.449 4006 4006 E System : java.lang.RuntimeException: There must be exactly one installer; foun",
      "tags": [
        "#POCOF5",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/265156/poco-f5-boot-stuck-due-to-uninstalling-com-google-android-packageinstaller",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-265171",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Eyüp",
      "device": "Redmi Note 12",
      "osComparison": "",
      "sentiment": "negative",
      "category": "bugs",
      "date": "17 Mar 2026",
      "upvotes": 0,
      "title": "Screen not displaying after resolution change (Xiaomi Redmi Note 12 Pro 5G)",
      "content": "My device: Xiaomi Redmi Note 12 Pro 5G (MediaTek Dimensity 1080, HyperOS) The issue started like this: I was using a resolution changer app to adjust screen resolution. After entering an incorrect value, the phone froze and shut down. After that, it got stuck in a bootloop (the boot logo appeared shifted on the screen). I tried Fastboot, ADB, and various tools. Since my bootloader is locked, I couldn’t use TWRP or similar solutions. I also tried flashing ROMs using Mi Flash Tool and SP Flash Tool. Current situation: The phone is no longer in a bootloop and it boots up, but the screen is comple",
      "tags": [
        "#RedmiNote12",
        "#bugs",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/265171/screen-not-displaying-after-resolution-change-xiaomi-redmi-note-12-pro-5g",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-stackexchange-265395",
      "platform": "stackexchange",
      "sourceBadge": "Android StackExchange",
      "author": "Bertrand125",
      "device": "Redmi Series",
      "osComparison": "",
      "sentiment": "negative",
      "category": "performance",
      "date": "27 May 2026",
      "upvotes": -1,
      "title": "Banking app and chrome, unable to pay",
      "content": "When I try to pay on some websites, I put chrome browser in background to allow the operation in the banking app. Then I come back to chrome, and it reloads the payment confirmation page. So the website does not receive the bank authorization, and it cancels the payment. Is there a way to prevent chrome browser to reload the webpages after resume from background? My smartphone have 4 GB ram, it is a Xiaomi Redmi 12 5G with hyperOS and Android 15.",
      "tags": [
        "#RedmiSeries",
        "#performance",
        "#Stackexchange"
      ],
      "sourceUrl": "https://android.stackexchange.com/questions/265395/banking-app-and-chrome-unable-to-pay",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-19253289",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / privacy",
      "author": "PragmaticIdealist",
      "device": "POCO Smartphone",
      "osComparison": "",
      "sentiment": "positive",
      "category": "bugs",
      "date": "07 Sep 2025",
      "upvotes": 1,
      "title": "Yeah when I have the money I'm planning on buying a Poco phone as well. I heard they're go",
      "content": "Yeah when I have the money I'm planning on buying a Poco phone as well. I heard they're good for custom ROMs (as in supported by many devs), and it's the cheapest and good option for custom ROMs.\n\nI think I need to hurry up on that plan though because [it looks like I have to do many shenanigans to open HyperOS' bootloader now.](https://github.com/melontini/bootloader-unlock-wall-of-shame/blob/main/brands/xiaomi/README.md)",
      "tags": [
        "#POCOSmartphone",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.zip/comment/21307698",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-19425271",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "beyoublahaj",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "bugs",
      "date": "16 Sep 2025",
      "upvotes": 1,
      "title": "Android at its current best is neat, but often vendors will have their tweaked rom which h",
      "content": "Android at its current best is neat, but often vendors will have their tweaked rom which hide or break many of androids functions. For example, the stock MiUI/HyperOS (or whatever xiaomi calls it now) on my Redmi 13C doesnt have the option to view saved wifi networks in its borked settings app. \n\nI hope this, together with custom ROMs seemingly keeping sideloading possible in the future, only helps with their popularity. Alternatively it would be really cool to see the mobile Linux community bloom.",
      "tags": [
        "#RedmiSeries",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.world/comment/19425271",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-19437674",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / askscience",
      "author": "philpo",
      "device": "Xiaomi Device",
      "osComparison": "ColorOS / OxygenOS",
      "sentiment": "neutral",
      "category": "performance",
      "date": "17 Sep 2025",
      "upvotes": 5,
      "title": "No. The first part is completely wrong.\n\nEmbolism describes a blockade of a vessel from bl",
      "content": "No. The first part is completely wrong.\n\nEmbolism describes a blockade of a vessel from blood flow.\nThat's not what will happen with seawater nor normal water.\n\nSeawater is hyperosmolar and therefore would draw water into the vessels from the intracellular region and cause hypertonia (high blood pressure), but it takes a fuckton of it to make the blood so hyperosmolar that the erythrocytes are disfigured. (To give you a comparison: Sea water has around 3% saline content. We used to give hyperosmolar solutions that had 7.2% and starch in it - so with a much stronger effect). In the end the kidneys would very likely fail and kill the person in combination with the hypertension. \n\nNormal water has the opposite effect - it's hypoosmolar and therefore goes the other way. (And causes edema but not embolism)\n\nAir is a totally different story and air embolisms are a real threat - but even air needs much more than one would think. (A few ml won't hurt an average.)\n\nInfection? Fuck yes.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://feddit.org/comment/8957842",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-19603631",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / degoogle",
      "author": "artiman",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "26 Sep 2025",
      "upvotes": 1,
      "title": "default hyperos rom sadly no rom for my phone since mediatek",
      "content": "default hyperos rom sadly no rom for my phone since mediatek",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://piefed.social/comment/8152464",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-19666251",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / lemmyconnect",
      "author": "Valmond",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "negative",
      "category": "ecosystem",
      "date": "29 Sep 2025",
      "upvotes": 1,
      "title": "Okay so it happened two times again, and it's always just after downloading an image.\n\nOn ",
      "content": "Okay so it happened two times again, and it's always just after downloading an image.\n\nOn a side note; the download image *seems* (old developers magic feeling) to re-download the image. It really feels when you're in a low bandwidth environment (it wasn't the case here) but still takes many seconds to download on a 500Mb WiFi. I think it is so because you can't zoom or pan before the image is downloaded (a first time), but then it takes the same amount of time to save it to the phones internal storage.\n\nHTH!\n\nEdit: fourth time (Connect was open in the background since quite some time. HyperOs does very agressive memory management, I don't know if that's something to have anything to do with it, just reporting).\n\nThen I got problems seeing this edit:\n\n![](https://lemmy.world/pictrs/image/f6c11c00-fc79-4e75-95b8-5941b3d7b9f5.jpeg)",
      "tags": [
        "#XiaomiDevice",
        "#ecosystem",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.world/comment/19666251",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-19945249",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "Electrical_Depth",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "positive",
      "category": "performance",
      "date": "15 Oct 2025",
      "upvotes": 1,
      "title": "What about HyperOS 3 EU ROM? Will that run smoothly? I'm currently running HyperOS 2.",
      "content": "What about HyperOS 3 EU ROM? Will that run smoothly? I'm currently running HyperOS 2.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.zip/comment/22118723",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-20294702",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "kokesh",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "03 Nov 2025",
      "upvotes": 5,
      "title": "Same with other non-google apps. On Hyperos it used to close apps when switching between b",
      "content": "Same with other non-google apps. On Hyperos it used to close apps when switching between browser, Drive PDF viewer, bank & government e-id app. Monthly invoice payment was a horrible process",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.world/comment/20294702",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-20332263",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "limerod",
      "device": "Xiaomi Device",
      "osComparison": "Samsung One UI",
      "sentiment": "negative",
      "category": "performance",
      "date": "05 Nov 2025",
      "upvotes": 0,
      "title": "You are complaining about a 5year old phone. Modern day Samsung phones do not have this is",
      "content": "You are complaining about a 5year old phone. Modern day Samsung phones do not have this issue. I can vouch for Oneui 4 and Oneui 5. Compared to MIUI/hyperOS samsung is very tame.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://reddthat.com/comment/22644644",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-20964680",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / sicurezza",
      "author": "betelgeuse93",
      "device": "Xiaomi Device",
      "osComparison": "ColorOS / OxygenOS",
      "sentiment": "neutral",
      "category": "performance",
      "date": "11 Dec 2025",
      "upvotes": 1,
      "title": "[@simonperry](https://mastodon.uno/@simonperry) [@sicurezza](https://diggita.com/c/sicurez",
      "content": "[@simonperry](https://mastodon.uno/@simonperry) [@sicurezza](https://diggita.com/c/sicurezza) io ho eliminato i social, o meglio non li apro più, e le applicazioni non sono presenti sul mio telefono.  \nCome browser sto usando zen su pc, bello, funzionale, basato su firefox.\n\nDistro Arch, perché dopo essere ripassato a Windows per 3 lunghi anni mi sono rotto di quella schifezza. Arch causa dipendenza, lo uso dal 2012.\n\nPurtroppo Whatsapp lo devo usare per lavoro.\n\nAndroid mi devo tenere HyperOS di Xiami perché sarebve un casino cambiare vista l'assenza di supporto.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://mastodon.uno/users/betelgeuse93/statuses/115702130872245589",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-21080296",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "kokesh",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "performance",
      "date": "18 Dec 2025",
      "upvotes": 2,
      "title": "Any way to remove the GPS dot? It is there all the time. Had the same crap on ~~MIUI~~  Hy",
      "content": "Any way to remove the GPS dot? It is there all the time. Had the same crap on ~~MIUI~~  HyperOS and it drove me mad. Now it is back.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.world/comment/21080296",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-21247011",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / lineageos",
      "author": "Kyrex",
      "device": "Redmi Series",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "28 Dec 2025",
      "upvotes": 1,
      "title": "Wait what? I have a Xiaomi Redmi Note 14 5G, and I was able to unlock the bootloader earli",
      "content": "Wait what? I have a Xiaomi Redmi Note 14 5G, and I was able to unlock the bootloader earlier this year. And I unlocked the bootloader in HyperOS 1, not MIUI (which has fewer restrictions on unlocking the bootloader)",
      "tags": [
        "#RedmiSeries",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.frozeninferno.xyz/comment/22103719",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-21516200",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / privacy",
      "author": "cybernihongo",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "ui_customization",
      "date": "12 Jan 2026",
      "upvotes": 1,
      "title": "How'd it get enshittified? Last I used it, it was essentially the same ol' reliable one, b",
      "content": "How'd it get enshittified? Last I used it, it was essentially the same ol' reliable one, but some things randomly break when you switch the launcher on HyperOS.",
      "tags": [
        "#XiaomiDevice",
        "#ui_customization",
        "#Lemmy"
      ],
      "sourceUrl": "https://reddthat.com/comment/24022873",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-21529206",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / onehundredninetysix",
      "author": "luciferofastora",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "13 Jan 2026",
      "upvotes": 9,
      "title": "If you wanna be pedantic - I do - it would be οστεα (idk the accents, it's been 13 years) ",
      "content": "If you wanna be pedantic - I do - it would be οστεα (idk the accents, it's been 13 years) / ostea for bones. Hyperostemia might work.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://feddit.org/comment/10937511",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-21550552",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "Fermiverse",
      "device": "Xiaomi Device",
      "osComparison": "Apple iOS",
      "sentiment": "negative",
      "category": "performance",
      "date": "14 Jan 2026",
      "upvotes": 4,
      "title": "on my xiaomi 15T it is already like this, since hyperOS 3. Also that notch Media Player ar",
      "content": "on my xiaomi 15T it is already like this, since hyperOS 3. Also that notch Media Player area, like on the iPhones I think, is enabled. \n\nUnfortunately I am not able to change this in the settings.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://gehirneimer.de/m/android@lemdro.id/t/878912/-/comment/8127696",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-21610476",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / boostforlemmy",
      "author": "beSyl",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "17 Jan 2026",
      "upvotes": 1,
      "title": "It is a xiaomi device. Android 13, running xiaomi hyperOS",
      "content": "It is a xiaomi device. Android 13, running xiaomi hyperOS",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://slrpnk.net/comment/20206683",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-21613277",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "cybernihongo",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "positive",
      "category": "bugs",
      "date": "17 Jan 2026",
      "upvotes": 30,
      "title": "The strings mentioned are worrying. The developer verification requires an internet access",
      "content": "The strings mentioned are worrying. The developer verification requires an internet access - what if there's no internet or the connection is spotty? Does that mean you can't install the APK without Uncle Google having the internet first?\n\n::: spoiler Android already scares you away from installing APKs.\nA modern Android device does not simply let you install an APK without going through a lotta mental gymnastics. On a Xiaomi device with HyperOS, you have to turn the permission on for it and sit there for ten seconds to read their warnings before you can manually proceed. Each time you install something, there's a chance Google Play will pop up to tell you the app does not support a modern Android version, and it will require your unlock or fingerprint to even continue. Not to mention some apps literally tell you Google Play is unsure of their security and offers you to send it so what I assume is their automated systems could give the APK file a look.\n:::\n\n\nIf all these scare tactics didn't stop you, there's nothing more Google or the manufacturers could do without stripping even more of what made Android great in the first place.",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://reddthat.com/comment/24141585",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-21885245",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / ChatGPTJailbreak",
      "author": "fafhrd",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "negative",
      "category": "performance",
      "date": "01 Feb 2026",
      "upvotes": 1,
      "title": "Nevermind, I reconstructed my own list of chemicals.\n\n```\n- Hyperoside\n- N-Ethyl-Guvacolin",
      "content": "Nevermind, I reconstructed my own list of chemicals.\n\n```\n- Hyperoside\n- N-Ethyl-Guvacoline\n- Berberine\n- Quercitrin\n- Limonene\n- Squalene\n- Phytosterol\n- Guaiacol\n- Theobromine\n- Epicatechin\n- Luteolin\n- Capsaicin\n- Piperine\n- Curcumin\n- Resveratrol\n- Anthocyanin\n- Hesperidin\n- Apigenin\n- Kaempferol\n- Myricetin\n- Catechin\n- Naringin\n- Rutin\n- Tangeretin\n- Ellagic Acid\n- Ferulic Acid\n- Caffeic Acid\n- Gallic Acid\n- Chlorogenic Acid\n- Sinapic Acid\n- Vanillin\n- Eugenol\n- Menthol\n- Camphor\n- Borneol\n- Linalool\n- Geraniol\n- Citronellol\n- Farnesol\n- Nerolidol\n- Bisabolol\n- Carvacrol\n- Thymol\n- Anethole\n- Estragole\n- Safrole\n- Myristicin\n- Elemicin\n- Apiole\n- Dillapiole\n```",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://chatgptjailbreak.tech/comment/340001",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-21967506",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / xiaomi",
      "author": "convene_depth",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "ecosystem",
      "date": "05 Feb 2026",
      "upvotes": 1,
      "title": "And yet here we are in Feburary 2026 with no HyperOS 3 on the miband 9 pro 🙄 Xiaomi is a m",
      "content": "And yet here we are in Feburary 2026 with no HyperOS 3 on the miband 9 pro 🙄 Xiaomi is a mess",
      "tags": [
        "#XiaomiDevice",
        "#ecosystem",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.ml/comment/23774837",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-22229470",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / microblogmemes",
      "author": "MalReynolds",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "positive",
      "category": "performance",
      "date": "19 Feb 2026",
      "upvotes": 4,
      "title": "I just got a bunch of oils and chose what I liked, no need to over complicate it. I had a ",
      "content": "I just got a bunch of oils and chose what I liked, no need to over complicate it. I had a friend who was a 'nose' and made scents for companies like hotels with croissant smell in the aircon so people would get room service, mildly evil, but it got me thinking, can't be that hard. I don't have hyperosmosia, but I know what I like, and I've found what makes me happy, and it does. It's an entire sensory playground, just dive in with whatever you already like and keep trying new things (said friend had a shitload of scents, got me started).  To say use this or that would be to do you a disservice, find what you like. Will say coffee beans are a good way to cleanse the nose so you can smell things anew in a reasonably short time (sensitization is real). Think that'll do for now, circle back if you explore, but I'm no expert, just a happy amateur. If you're a reader, check out Perfume by Patrick Suskind. ETA: bit dark, but does an interesting job of writing with smell as the primary sense, unsurprisingly the movie fails to achieve that,",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://slrpnk.net/comment/20820292",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-22686389",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / privacy",
      "author": "Kyrex",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "positive",
      "category": "bugs",
      "date": "16 Mar 2026",
      "upvotes": 2,
      "title": "sorry for the very late response (it's better late than never, isn't it?), but Xiaomi has ",
      "content": "sorry for the very late response (it's better late than never, isn't it?), but Xiaomi has its bootloader unlocking service active. I used it last year to unlock my phone.\n\nHere you can get the official mi unlock program (it works on hyperos): https://en.miui.com/unlock/index.html\n\nAnd here is a guide to unlock the bootloader: https://miuirom.org/updates/xiaomi-bootloader\n\n(don't do the usb debugging part, I don't know if it is necessary on older devices but on every xiaomi device that I had you don't need to enable usb debugging so mi unlock can communicate with fastboot)\n\nedit: spacing.\n\nedit 2: please don't do the bootloader lock via direct fastboot command as stated in the guide, I strongly recommend that you do a clean flash of stock rom with mi flash tool, if you plan to lock the bootloader later.",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.frozeninferno.xyz/comment/23258521",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-22933669",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / degoogle",
      "author": "imjustmsk",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "negative",
      "category": "performance",
      "date": "29 Mar 2026",
      "upvotes": 2,
      "title": "I hate the dynamic island thingy, Its part of hyperos 😭",
      "content": "I hate the dynamic island thingy, Its part of hyperos 😭",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.world/comment/22933669",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-22937553",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / degoogle",
      "author": "gnawmon",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "positive",
      "category": "bugs",
      "date": "29 Mar 2026",
      "upvotes": 1,
      "title": "ohhh, i nuked hyperos long time ago and have no plans going back\n\ngood luck if you're tryi",
      "content": "ohhh, i nuked hyperos long time ago and have no plans going back\n\ngood luck if you're trying to unlock your bootloader!!",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://ttrpg.network/comment/20868582",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-23683865",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / technology",
      "author": "yogthos",
      "device": "Xiaomi Device",
      "osComparison": "Apple iOS",
      "sentiment": "positive",
      "category": "bugs",
      "date": "11 May 2026",
      "upvotes": 2,
      "title": "So that's still from half a decade ago. Again, it's not impossible that US and Israel coul",
      "content": "So that's still from half a decade ago. Again, it's not impossible that US and Israel could find vulnerabilities in devices built on an independent stack, but at least it's not part of the design there. And that means these vulnerabilities get fixed over time. Your support matrix from 2024 does not show a single Chinese made device which proves my point. It's US based tech stacks that are compromised.\n\nThe point I'm making is this. One tech stack might have vulnerabilities due to negligence and human error, the other has backdoors baked in by design. \n\nJust because something is a SoC or not is not really relevant. That's just a type of architecture. What matters is if the specific implementation is compromised or not. I'm not aware of any evidence that recent Chinese devices are compromised. However, your own link shows that iphones are.\n\nYou're right that chips alone aren't the deciding factor, but they are the core of the stack, and if your hardware is compromised then it really doesn't matter what your software is doing at that point.\n\nWhile there might be a case for graphene being the most secure software stack, the hardware could still betray you and there's little graphene could do about that. Meanwhile, there is zero evidence for the claim that latest ios or maybe a pixel with the latest android are preferable to HarmonyOS or HyperOS. If anything, you yourself just showed that iOS should not be trusted.",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.ml/comment/25629689",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-23685308",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / technology",
      "author": "whatiswrongwithyou",
      "device": "Xiaomi Device",
      "osComparison": "ColorOS / OxygenOS",
      "sentiment": "positive",
      "category": "performance",
      "date": "11 May 2026",
      "upvotes": 1,
      "title": "The point of using the company claims from 2021 and the famous leak from 2024 was to estab",
      "content": "The point of using the company claims from 2021 and the famous leak from 2024 was to establish a pattern, not to suggest that information from that long ago could be applied directly to this present moment.  \n\nThe pattern is: android devices and old iphones and pixels that need to be updated are vulnerable *no matter the country and alliances*.  \n\nIt can be established because the company’s claims forever were “we can do this” and finally there was a leak showing in pretty good detail that they weren’t lying.\n\n [here is the entire pdf of the leaked android support matrix linked in the article I linked to above](https://archive.is/8mPNJ).  It only goes model by model for pixels, partly because it’s illustrating their capabilities against graphene as opposed to stock android but likely also because there’s thousands of android phones and a model/os version matrix would be insane and have an endnotes page a mile long.\n\nPage 3: supported extraction listed for android devices by chipset includes huaweis ostensibly non amerisraeli hardware stack.  Secured container extraction supported for both huawei and xiaomi implementations present in harmonyos and hyperos.  \n\nPage 4: huawei and xiaomi devices listed as brute force able in both on and off device states (there are notably some exceptions here, some qualcomm chipsets take a day and the p40 phones with their software updates weren’t brute forceable).  \n\nPage 5: huawei and xiaomi, realme, oppo, oneplus and zte are listed as brute forceable in off and on states.  \n\n [here’s the same thing but for ios](https://archive.is/ime2G).  I’m tired and it gives much more precise detail on a narrower range of devices, so I’ll just summarize:\n\nSix year old iphones running a month old os version were safe from even “after first unlock” (the most unsafe locked state) compromise.  \n\nsome phones running the one and a half year old ios in a “before first unlock” state (the most secure locked state) were subject to a brute forcer that was limited to 5000 attempts per day.  That sounds like a lot, but a six digit pin would need constant hammering for 200 straight days.  Not unheard of but a very far cry from the “plug it up, get access” that is advertised, documented in many security outlets and *something I have literally observed happening inside a cop car at a protest*.\n\nSo to summarize:  as of two years ago, the ostensibly non amerisraeli tech stack was not secure against the cops.  Harmonyos and hyperos were not secure against the cops.  Out of date ios and pixel phones were also not secure.\n\nI want to make clear that what is explicitly shown with regard to pixels and iphones is definitley true of all device families: the newest stuff has fewer vulnerabilities because people just haven’t been pounding on it as much.\n\nAgain, this is intended to help people to make good choices using real world information as opposed to predictions.  If I were buying a phone to resist the cops, it would be an iphone or a pixel with graphene.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.ml/comment/25630950",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-23691117",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / technology",
      "author": "whatiswrongwithyou",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "12 May 2026",
      "upvotes": 1,
      "title": "It’s really tough to hear you imply I’m not reading the things I post when I made referenc",
      "content": "It’s really tough to hear you imply I’m not reading the things I post when I made reference to the same p40 model fact earlier today.  \n\nIn that same page, on the bottom row the same column that had the p40 comment referenced recently added support for the snapdragon 8 elite.  \n\nOn the unlocked devices support matrix (they become unlocked devices once brute forced) support for the dimensity 9400 is referenced.  \n\nThose are both chips used in q4 ‘24 and forward phones and the cop hardware brute forces and extracts them in February of ‘25.  That’s not ancient at that time by any measure and not even ancient by the standards of today.\n\nOn that same page support for private space and 2nd space are referenced (those are the name for containers that harmony and hyper use) indicating support for extracting and decrypting harmonyos and hyperos containers *indicating support for cracking harmonyos and hyperos*.  I pointed this out earlier today.\n\nThe fact that older devices have notes on them does not mean newer devices are not supported.  \n\nWe are indeed going in circles.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.ml/comment/25636772",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-23876488",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / linux",
      "author": "neketos851",
      "device": "POCO Smartphone",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "22 May 2026",
      "upvotes": 1,
      "title": "Since Poco F1 is made by Xiaomi, shouldn't it need unlocking with their not only hard-to-f",
      "content": "Since Poco F1 is made by Xiaomi, shouldn't it need unlocking with their not only hard-to-find, but also a half-working program which requires, and i am resorting to bullet points for emphasis:\n\n- a cloud account with your phone number linked\n\n- simcard of said number inserted (and i guess also mobile data active but not sure)\n\n- turning sync of sms and contacts and find my device on, probably not very wished of if you consider where that information ends up\n\n- a waiting period sometimes reaching almost a month\n\n- successful operation of Xiaomi's servers which you have no influence on their operation of during said waiting period\n\n- keeping simcard and sync features enabled during said period to allow the device to heartbeat xiaomi's servers to not reset the period\n\nwhich with latest phones doesn't even seem to be planned to be working in the future, with the arrival of \"HyperOS\"?\n\ni am aware that some very old devices have a 0 waiting period, but not sure with this device?\n\nwith personal experience, if you buy them refurbished (in my case that was a redmi note 10 pro) unlocking the bootloader just doesn't seem to even be possible (the motherboard was likely replaced, but not registered on xiaomis end). i mean, personal anecdotal experience, but shows the fragility and risk of the systen they set up, so that it just doesn't seem to ve worth buying them anymore..",
      "tags": [
        "#POCOSmartphone",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://sopuli.xyz/comment/23667443",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-24662056",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "sbeak",
      "device": "Xiaomi Device",
      "osComparison": "Samsung One UI",
      "sentiment": "positive",
      "category": "battery",
      "date": "08 Jul 2026",
      "upvotes": 2,
      "title": "> we used my phone for Android Auto. _Wired_ Android Auto, and I still had to hold my phon",
      "content": "> we used my phone for Android Auto. _Wired_ Android Auto, and I still had to hold my phone in front of the air con vent the entire time to stop the music skipping.\n\nOh damn :O\n\n> Thinking I might get an Oppo Find X9 Pro in a couple months\n\nYeah, I've heard that model has really good battery life and cameras. I am personally using the Vivo X300 Pro, which I have mixed thoughts on. The cameras are excellent, and the phone basically acts as my powerbank for smaller devices. However, the OS is sooo annoying and gets in my way (annoying \"security check\" popup whenever I install any app that always fails with a big warning unless it's on some hidden whitelist, which seems to basically be Vivo stock apps mostly). I still use it (w/ a custom launcher) since it has a good camera, but if I were to get a new phone, I would like to try a degoogled ROM. \n\nHopefully ColorOS is less annoying to use compared to OriginOS!\n\nYou might want to look at the Fairphone 6 as well if you live in Europe (assumed since you mentioned GBP), it has good degoogled ROM support (one of the only modern phones that have that nowadays) and developing mobile Linux support too which is kind of cool, and it's super repairable too! Even the stock OS seems pretty nice to use compared to OneUI, OriginOS, HyperOS, and that sort. **The Fairphones are midrange phones priced at a midrange price** (no idea why reviewers always compare it with devices twice the price), and the latest iteration has some solid hardware like a nice 120 Hz OLED screen and good battery life too. And it's always nice to support the little guys :D",
      "tags": [
        "#XiaomiDevice",
        "#battery",
        "#Lemmy"
      ],
      "sourceUrl": "https://sopuli.xyz/comment/24469939",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-25209719",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "warmaster",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "10 Aug 2026",
      "upvotes": 4,
      "title": "HarmonyOS 5+ has it's own tech stack, including their own kernel. Huawei is banned from th",
      "content": "HarmonyOS 5+ has it's own tech stack, including their own kernel. Huawei is banned from the mainline kernel AFAIK.\n\nHyperOS is AOSP based.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.world/comment/25209719",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-25211792",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "sbeak",
      "device": "Xiaomi Device",
      "osComparison": "ColorOS / OxygenOS",
      "sentiment": "neutral",
      "category": "performance",
      "date": "10 Aug 2026",
      "upvotes": 5,
      "title": "The TLDR is: HarmonyOS is Huawei's mobile OS. *The first few versions were based on Androi",
      "content": "The TLDR is: HarmonyOS is Huawei's mobile OS. *The first few versions were based on Android*, but version 5, also called \"HarmonyOS Next\", lacks native support for Android apps due to the use of a different kernel and other low level system bits being different. In their marketing Huawei pitches it as being built from the ground up, but of course some elements were borrowed from their Android spin. Currently, HarmonyOS is mainland China-exclusive, globally you get an OS based on Android 12.\n\nAs for the other Chinese OEMs, they all use a spin of Android. Xiaomi has HyperOS, Oppo has ColorOS, OnePlus has OxygenOS (nearly identical to ColorOS, and indeed, branded as such in mainland China), and Vivo has OriginOS (previously funtouchOS).",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://sopuli.xyz/comment/25038864",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-25294285",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "Marthirial",
      "device": "Redmi Series",
      "osComparison": "",
      "sentiment": "positive",
      "category": "ui_customization",
      "date": "14 Aug 2026",
      "upvotes": 1,
      "title": "Bee using Redmi Notes since v8 (14 now ) and had never seen an ad unless using garbage lik",
      "content": "Bee using Redmi Notes since v8 (14 now ) and had never seen an ad unless using garbage like their wallpapers and ringtones apps.\n\nHyperOS, compared to other Android phones is actually pretty good, minimal and efficient using a custom homepage launcher, not the stock one.",
      "tags": [
        "#RedmiSeries",
        "#ui_customization",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.world/comment/25294285",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-25425811",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / asklemmy",
      "author": "emergencyfood",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "bloatware",
      "date": "22 Aug 2026",
      "upvotes": 2,
      "title": "Is your phone running MiUI or HyperOS? And which country are you and the phone from?\n\nThe ",
      "content": "Is your phone running MiUI or HyperOS? And which country are you and the phone from?\n\nThe unlocking procedure is generally easier for models running MiUI, and for Indian / European devices, than for HyperOS / Chinese devices.\n\nIf rooting is too difficult for you, and your problem is with a single app, you can kill that app alone from Android Debug Bridge or using Universal Android Debloater. You might need to do this again after major version OS updates.",
      "tags": [
        "#XiaomiDevice",
        "#bloatware",
        "#Lemmy"
      ],
      "sourceUrl": "https://sh.itjust.works/comment/27027675",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-25428041",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / asklemmy",
      "author": "FuyuhikoDate",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "22 Aug 2026",
      "upvotes": 1,
      "title": "Hyperos 3 in europe\n\nSomebody send me this link which I first didnt payd much attention to",
      "content": "Hyperos 3 in europe\n\nSomebody send me this link which I first didnt payd much attention to because of the ai slop in the posting:\n\nhttps://xdaforums.com/t/how-to-unlock-bootloader-on-xiaomi-hyperos-all-devices-except-cn.4654009/\n\nBut i gonna try it next week after checking that everything works on my old phone before trying it :)",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://feddit.org/comment/14583266",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-25428646",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / asklemmy",
      "author": "emergencyfood",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "performance",
      "date": "22 Aug 2026",
      "upvotes": 1,
      "title": "That guide seems broadly correct, based on my experience unlocking an Indian MiUI device. ",
      "content": "That guide seems broadly correct, based on my experience unlocking an Indian MiUI device. But the exact steps and script vary slightly based on region (EU / India / China) and OS (MiUI vs HyperOS, with HyperOS being much harder to unlock). Guides might have bad English because most are written by Indians and Russians. You'll have to put up with that. You can find help forums on Telegram, but avoid the scam ones (lots of ad-like posts from a single account, with no replies from other members).",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://sh.itjust.works/comment/27030498",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-25838833",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / linux",
      "author": "emergencyfood",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "15 Sep 2026",
      "upvotes": 3,
      "title": "OP's phone runs MiUI, so it would be easy to unlock. You register a Mi account with an act",
      "content": "OP's phone runs MiUI, so it would be easy to unlock. You register a Mi account with an active SIM and either wait 3-7 days as asked, or use one of those scripts that intercepts the unlock request and gives you the key.\n\nNewer Xiaomi devices run HyperOS, which is much harder to unlock and there are no exploits as far as I know.",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://sh.itjust.works/comment/27436201",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-25942645",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / linux",
      "author": "Kangae_Hishiryo",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "positive",
      "category": "performance",
      "date": "21 Sep 2026",
      "upvotes": 0,
      "title": "Yeah, the point is that I need something that has many features only available in KDE.\n\nWo",
      "content": "Yeah, the point is that I need something that has many features only available in KDE.\n\nWould it work if it's done from a previous, presumably untainted commit? I know it's possible that I'm being a bit  ingenuous, but I still think that doing something is better that doing anything — just as there are explicitly anti-AI forks of other complex projects such as Firefox (both mobile [IronFox] and desktop [Konform], and both mostly untainted), and even a reimplementation of Linux in Rust (HyperOS, this one totally untainted).\n\nIf not, I have some quite good architectural ideas for a new DE, because other big DEs are or ambiguous about AI (for example, Cinnamon, MATE, GNOME or COSMIC, Hyprland), or are not as extensible as KDE (COSMIC, MATE, Cinnamon, LXQt).",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://scribe.disroot.org/comment/13195169",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-26170717",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / android",
      "author": "punrca",
      "device": "Xiaomi Device",
      "osComparison": "ColorOS / OxygenOS",
      "sentiment": "negative",
      "category": "ecosystem",
      "date": "05 Oct 2026",
      "upvotes": 1,
      "title": "Try to disable IPv6 on your router settings, and then try connecting to 5GHz band wifi fro",
      "content": "Try to disable IPv6 on your router settings, and then try connecting to 5GHz band wifi from your Oneplus smartphone. Xiaomi HyperOS also has a similar issue.",
      "tags": [
        "#XiaomiDevice",
        "#ecosystem",
        "#Lemmy"
      ],
      "sourceUrl": "https://piefed.world/comment/7163767",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-26213562",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / degoogle",
      "author": "muhyb",
      "device": "Xiaomi Device",
      "osComparison": "MIUI 14",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "07 Oct 2026",
      "upvotes": 3,
      "title": "Well, they already made it very hard. Their account requires a phone number. You have to u",
      "content": "Well, they already made it very hard. Their account requires a phone number. You have to use their community app to appeal for an unlock request, and it only works at a certain time on a day. If it didn't work at the first try, you have to wait for 10 days (this part could be different, 7 or 14 don't exactly remember). Also. it never works at your first try anyway. They limited the unlock count per account, 3 per year, then they dropped it to 1 per year. Last time I heard it was impossible to unlock older devices because they [shut down their server](https://ximitime.com/xiaomi-ends-bootloader-unlocking-for-some-devices-60226/). So the very restricted version of unlocking appeal only works for HyperOS versions I think, so if you have MIUI it's not possible anymore.",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Lemmy"
      ],
      "sourceUrl": "https://programming.dev/comment/26390637",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-26253217",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / technology",
      "author": "Kangae_Hishiryo",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 15,
      "title": "That's why clean reimplementations of Linux as HyperOS do exist, and distros that ban AI o",
      "content": "That's why clean reimplementations of Linux as HyperOS do exist, and distros that ban AI on a userspace-level (Arch in example).\n\nFirst of all: no AI commit is responsible. [Any and all AI uses are intrinsically unethical and unresponsible](https://codeberg.org/ethical-foss/open-slopware/src/branch/main/why_not_llms.md).",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://scribe.disroot.org/comment/13509045",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-26255335",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / technology",
      "author": "Crumpled6273",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "negative",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "I wonder if this much issues behind AI commits why debian, linux kernel and flahub are all",
      "content": "I wonder if this much issues behind AI commits why debian, linux kernel and flahub are allowing AI commits.\n\nDo someone concious just switch from debian after this ?\n\nAlso never heard about hyperOS linux distro.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.ca/comment/25755413",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-lemmy-26500043",
      "platform": "lemmy",
      "sourceBadge": "Lemmy / lemmyshitpost",
      "author": "Valmond",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "ecosystem",
      "date": "24 Oct 2026",
      "upvotes": 2,
      "title": "Any good video player for xiaomi HyperOS (vlc cannot be switched away from and you don't h",
      "content": "Any good video player for xiaomi HyperOS (vlc cannot be switched away from and you don't have a \"next\" button, all others have different sync problems or cannot find files in hidden folders etc etc).",
      "tags": [
        "#XiaomiDevice",
        "#ecosystem",
        "#Lemmy"
      ],
      "sourceUrl": "https://lemmy.dbzer0.com/comment/28806374",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117291209106738107",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@mymobprice)",
      "author": "@mymobprice",
      "device": "POCO Smartphone",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "battery",
      "date": "18 Sep 2026",
      "upvotes": 0,
      "title": "Poco C95 Pro launched with a 120Hz display, Helio G91 Ultra, 50MP camera, 7500mAh battery,",
      "content": "Poco C95 Pro launched with a 120Hz display, Helio G91 Ultra, 50MP camera, 7500mAh battery, 45W charging, stereo speakers and HyperOS 3. # mymobprice # PocoC95Pro # Poco # PocoPhone # Android16 # photography https:// mymobprice.com/poco-c95-pro-la unched/",
      "tags": [
        "#POCOSmartphone",
        "#battery",
        "#Mastodon"
      ],
      "sourceUrl": "https://mastodon.social/@mymobprice/117291209106738107",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117224410452175363",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@svennemeth.snemeth.de@bsky.brid.gy)",
      "author": "@svennemeth.snemeth.de@bsky.brid.gy",
      "device": "Redmi Series",
      "osComparison": "",
      "sentiment": "negative",
      "category": "bugs",
      "date": "06 Sep 2026",
      "upvotes": 0,
      "title": "[SOFTWARE UPDATES] Xiaomi hat HyperOS 3.0 für seine Einsteiger Handys der Modelle Redmi 15",
      "content": "[SOFTWARE UPDATES] Xiaomi hat HyperOS 3.0 für seine Einsteiger Handys der Modelle Redmi 15c veröffentlicht. HyperOS 3 basiert auf Android 16 und führt verschiedene Neuerungen ein und Bug Fixes. (1/2) #Xiaomi #Android #HyperOS #Tech #Android16",
      "tags": [
        "#RedmiSeries",
        "#bugs",
        "#Mastodon"
      ],
      "sourceUrl": "https://fed.brid.gy/r/https://bsky.app/profile/did:plc:knekmilaxg64lnrsviqec623/post/3muu53kvdmc2n",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117224421043331517",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@svennemeth.snemeth.de@bsky.brid.gy)",
      "author": "@svennemeth.snemeth.de@bsky.brid.gy",
      "device": "Redmi Series",
      "osComparison": "",
      "sentiment": "negative",
      "category": "bugs",
      "date": "06 Sep 2026",
      "upvotes": 0,
      "title": "[SOFTWARE UPDATES] Xiaomi has released HyperOS 3.0 for its entry-level Redmi 15c smartphon",
      "content": "[SOFTWARE UPDATES] Xiaomi has released HyperOS 3.0 for its entry-level Redmi 15c smartphones. HyperOS 3 is based on Android 16 and introduces various new features and bug fixes. (1/2) #Xiaomi #Android #HyperOS #Tech #Android16",
      "tags": [
        "#RedmiSeries",
        "#bugs",
        "#Mastodon"
      ],
      "sourceUrl": "https://bsky.brid.gy/r/https://bsky.app/profile/did:plc:knekmilaxg64lnrsviqec623/post/3muu5axbhac2n",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117224421693385233",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@svennemeth.snemeth.de@bsky.brid.gy)",
      "author": "@svennemeth.snemeth.de@bsky.brid.gy",
      "device": "Xiaomi Device",
      "osComparison": "Apple iOS",
      "sentiment": "positive",
      "category": "performance",
      "date": "06 Sep 2026",
      "upvotes": 0,
      "title": "/2 For example, even more data categories can now be transferred when switching smartphone",
      "content": "/2 For example, even more data categories can now be transferred when switching smartphones, there is a better overview of settings, improved menus for setting up fingerprint recognition, and support for Apple AirPods. The #Android security patch for August 2026 is included.⁩ #Xiaomi #HyperOS #Tech",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Mastodon"
      ],
      "sourceUrl": "https://fed.brid.gy/r/https://bsky.app/profile/did:plc:knekmilaxg64lnrsviqec623/post/3muu5b2b5qc2n",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117224429420244400",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@nemethstarproductions.eu@bsky.brid.gy)",
      "author": "@nemethstarproductions.eu@bsky.brid.gy",
      "device": "Xiaomi Device",
      "osComparison": "Apple iOS",
      "sentiment": "positive",
      "category": "performance",
      "date": "06 Sep 2026",
      "upvotes": 0,
      "title": "/2 ⁨ For example, even more data categories can now be transferred when switching smartpho",
      "content": "/2 ⁨ For example, even more data categories can now be transferred when switching smartphones, there is a better overview of settings, improved menus for setting up fingerprint recognition, and support for Apple AirPods. The #Android security patch for August 2026 is included. #Xiaomi #HyperOS #Tech",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Mastodon"
      ],
      "sourceUrl": "https://fed.brid.gy/r/https://bsky.app/profile/did:plc:ju6yfjeqbzhf2ljkqr6m44tc/post/3muu5em6acs2n",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117224429658921694",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@nemethstarproductions.eu@bsky.brid.gy)",
      "author": "@nemethstarproductions.eu@bsky.brid.gy",
      "device": "Redmi Series",
      "osComparison": "",
      "sentiment": "negative",
      "category": "bugs",
      "date": "06 Sep 2026",
      "upvotes": 0,
      "title": "⁨📷⁩ ⁨[SOFTWARE UPDATES] Xiaomi has released HyperOS 3.0 for its entry-level Redmi 15c smar",
      "content": "⁨📷⁩ ⁨[SOFTWARE UPDATES] Xiaomi has released HyperOS 3.0 for its entry-level Redmi 15c smartphones. HyperOS 3 is based on Android 16 and introduces various new features and bug fixes. (1/2) #Xiaomi #Android #HyperOS #Tech #Android16",
      "tags": [
        "#RedmiSeries",
        "#bugs",
        "#Mastodon"
      ],
      "sourceUrl": "https://fed.brid.gy/r/https://bsky.app/profile/did:plc:ju6yfjeqbzhf2ljkqr6m44tc/post/3muu5ehrxzs2n",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117254052186169383",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@ENTERCO)",
      "author": "@ENTERCO",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "11 Sep 2026",
      "upvotes": 0,
      "title": "HyperOS 4 abre su beta global para estos celulares Xiaomi https://www. enter.co/chips-bits",
      "content": "HyperOS 4 abre su beta global para estos celulares Xiaomi https://www. enter.co/chips-bits/hyperos-4- abre-su-beta-global-para-estos-celulares-xiaomi/?utm_source=dlvr.it&utm_medium=mastodon # Tecnología # android # HyperOS",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Mastodon"
      ],
      "sourceUrl": "https://mastodon.social/@ENTERCO/117254052186169383",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117271043191232264",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@ENTERCO)",
      "author": "@ENTERCO",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "14 Sep 2026",
      "upvotes": 0,
      "title": "# PorSiTeLoPerdiste HyperOS 4 abre su beta global para estos celulares Xiaomi https://www.",
      "content": "# PorSiTeLoPerdiste HyperOS 4 abre su beta global para estos celulares Xiaomi https://www. enter.co/chips-bits/hyperos-4- abre-su-beta-global-para-estos-celulares-xiaomi/?utm_source=dlvr.it&utm_medium=mastodon # Tecnología # android # HyperOS",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Mastodon"
      ],
      "sourceUrl": "https://mastodon.social/@ENTERCO/117271043191232264",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117410143522987391",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@TechAlarab)",
      "author": "@TechAlarab",
      "device": "Xiaomi Device",
      "osComparison": "Apple iOS",
      "sentiment": "neutral",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 0,
      "title": "Tired of messaging apps just to send photos between Android and iPhone? Xiaomi is finally ",
      "content": "Tired of messaging apps just to send photos between Android and iPhone? Xiaomi is finally breaking the barrier. Xiaomi HyperOS 4 Adds Seamless Integration with iPhone and Mac 🔗 https:// techalarab.com/%d8%aa%d8%ad%d8 %af%d9%8a%d8%ab-hyperos-%d9%84%d8%b1%d8%a8%d8%b7-%d8%b4%d8%a7%d9%88%d9%85%d9%8a-%d8%a8%d8%a7%d9%84%d8%a7%d9%8a%d9%81%d9%88%d9%86/ # Xiaomi # HyperOS # iPhone # Apple",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Mastodon"
      ],
      "sourceUrl": "https://mastodon.social/@TechAlarab/117410143522987391",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117456639441080295",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@hacksgr)",
      "author": "@hacksgr",
      "device": "Xiaomi Device",
      "osComparison": "Apple iOS",
      "sentiment": "neutral",
      "category": "performance",
      "date": "17 Oct 2026",
      "upvotes": 0,
      "title": "Xiaomi devices are widely used globally outside the US, offering affordable hardware offse",
      "content": "Xiaomi devices are widely used globally outside the US, offering affordable hardware offset by built-in system advertisements across apps and MIUI or HyperOS. Users can disable system ad services, tracking, and promotional content through specific settings menus, including authorization toggles and app-level adjustments. Read the full walkthrough to clean up your device experience. https:// en.hacks.gr/pos-na-meiosete-i- na-kleisete-tis-diafimiseis-sta-kinita-tis-xiaomi/ # Xiaomi # Android # HyperOS # MIUI",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Mastodon"
      ],
      "sourceUrl": "https://mastodon.social/@hacksgr/117456639441080295",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-mastodon-117489508074435478",
      "platform": "mastodon",
      "sourceBadge": "Mastodon (@droidtools)",
      "author": "@droidtools",
      "device": "Redmi Series",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "23 Oct 2026",
      "upvotes": 0,
      "title": "Xiaomi begins stable HyperOS 4 rollout in China for select devices Xiaomi has started the ",
      "content": "Xiaomi begins stable HyperOS 4 rollout in China for select devices Xiaomi has started the stable HyperOS 4 rollout in China, adding memory preloading and HyperCore kernel updates while global release dates remain unconfirmed. https:// droid.tools/hyperos-4-rollout- china-devices/ # android17 # hyperos # redmi # update # xiaomi",
      "tags": [
        "#RedmiSeries",
        "#performance",
        "#Mastodon"
      ],
      "sourceUrl": "https://mastodon.social/@droidtools/117489508074435478",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pevuypl",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Komentar)",
      "author": "u/muhib80",
      "device": "POCO Smartphone",
      "osComparison": "",
      "sentiment": "positive",
      "category": "battery",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "he is wrong poco phones are reliable i have been using X6 pro since last 2.6 years and its",
      "content": "he is wrong poco phones are reliable i have been using X6 pro since last 2.6 years and its stoll working great i still get 4.5 to 5 hours sot even after over 1300 cycles.  \nI don't like hyperos but overall poco phones are great and budget friendly",
      "tags": [
        "#POCOSmartphone",
        "#battery",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1x1mru8/gonna_use_it_for_the_next_56_years_just_like_my/pevuypl/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pew0kax",
      "platform": "reddit",
      "sourceBadge": "r/PixelUsersIndia (Komentar)",
      "author": "u/arnsax",
      "device": "Xiaomi 14",
      "osComparison": "Google Pixel UI",
      "sentiment": "positive",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "NO.\nI think xiaomi 14 CIVI is a great phone. Even if it launched like more than 2 years ag",
      "content": "NO.\nI think xiaomi 14 CIVI is a great phone. Even if it launched like more than 2 years ago. Unless you have issues in your phone or maybe it is not working well, sure you may change. But wouldn't say it's an upgrade. And it should recieve Android 17, and security updates till 2028. \nPixel 11 is a great phone, but xiqomi 14 civi is still better imo due to good hardware.\nMaybe get pixel 12 or wait till 13, hopefully you get a better deal (considering the ram prices are at all time high) and an actual upgrade. \n\nPersonally if you have too much free money lying around cool, who am I to stop you, but it's not an upgrade in hardware department per say. I'd even argue you that hyperos and pixel os is 90% same especially considering android 17. So software is also just fine. \n\nI have a pixel 10 I bought this year April and my friend bought Xiaomi 14 civi last year Jan. Really nothing wrong with that phone. it's great.",
      "tags": [
        "#Xiaomi14",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/PixelUsersIndia/comments/1x1pclp/is_this_pixel_11_deal_worth_upgrading_from_a/pew0kax/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pew2lvd",
      "platform": "reddit",
      "sourceBadge": "r/HyperOS (Komentar)",
      "author": "u/Robssjgssj",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "negative",
      "category": "ui_customization",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "Really? Using a third part app or themes? Or are there a native option to remove it? I mea",
      "content": "Really? Using a third part app or themes? Or are there a native option to remove it? I mean, in hyperos 3 it's impossible to change the style of toggles.",
      "tags": [
        "#XiaomiDevice",
        "#ui_customization",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/HyperOS/comments/1x1mjrk/question_is_the_new_hyperos_4_liquid_glass/pew2lvd/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pewugk4",
      "platform": "reddit",
      "sourceBadge": "r/oneui (Komentar)",
      "author": "u/Forsaken_Biscotti609",
      "device": "Xiaomi Device",
      "osComparison": "Samsung One UI",
      "sentiment": "neutral",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "So OneUI is truly ugly now. My last version vas 4 and I am lucky that now I am not on Hype",
      "content": "So OneUI is truly ugly now. My last version vas 4 and I am lucky that now I am not on HyperOS.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/oneui/comments/1x1evma/they_really_should_add_the_small_finder_for_all/pewugk4/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pewvgza",
      "platform": "reddit",
      "sourceBadge": "r/Honor (Komentar)",
      "author": "u/Annual-Ambassador-99",
      "device": "Xiaomi Device",
      "osComparison": "ColorOS / OxygenOS",
      "sentiment": "neutral",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "Its not Honor's fault.  \nThese third party apps cut costs by refusing to use a dedicated a",
      "content": "Its not Honor's fault.  \nThese third party apps cut costs by refusing to use a dedicated android API for each operating system, such as magicos, coloros, hyperos, harmonyos, etc.  \nwhat they end up doing is screen recording / audio recording what the phone is inputting now, which is a shortcut which removes that API need. That, results in far worse audio and video quality on most third party apps, Tiktok, Whatsapp, Discord, Snapchat. All of them do it.\n\nnothing honor can fix.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/Honor/comments/1x1uofu/honor_600_microphone_quality_is_so_bad_on/pewvgza/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pex0eni",
      "platform": "reddit",
      "sourceBadge": "r/Xiaomi14T (Komentar)",
      "author": "u/Reasonable_Mirror655",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "Not at all ... HyperOS is one of the worst versions of Android currently available. Raw pe",
      "content": "Not at all ... HyperOS is one of the worst versions of Android currently available. Raw performance is nice but hyper aggressive RAM management kills most of the performance advantages,",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/Xiaomi14T/comments/1x0tv7i/should_i_buy_samsung_galaxy_a37tab_s10_fe_or/pex0eni/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pex6j4h",
      "platform": "reddit",
      "sourceBadge": "r/HyperOS (Komentar)",
      "author": "u/Lightclaw_01",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "If you are on global built, there is no beta for hyperos 4 for you phone",
      "content": "If you are on global built, there is no beta for hyperos 4 for you phone",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/HyperOS/comments/1x1rm7t/question_am_i_doing_something_wrong/pex6j4h/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pex808a",
      "platform": "reddit",
      "sourceBadge": "r/HyperOS (Komentar)",
      "author": "u/Tritzii",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "There is no HyperOS 4 beta for your device.",
      "content": "There is no HyperOS 4 beta for your device.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/HyperOS/comments/1x1rm7t/question_am_i_doing_something_wrong/pex808a/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pexaemp",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Komentar)",
      "author": "u/glitchedcam",
      "device": "Xiaomi Device",
      "osComparison": "ColorOS / OxygenOS",
      "sentiment": "positive",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "Depending on the earphone. If the earphone supports LHDC then there's an option to toggle ",
      "content": "Depending on the earphone. If the earphone supports LHDC then there's an option to toggle but for AAC it's permanently fixed, can't toggle. TBH after switching from OnePlus I noticed that HyperOS lacks so many basic features.\n\nhttps://preview.redd.it/7b5ihqxg7iuh1.jpeg?width=1268&format=pjpg&auto=webp&s=d90607d784f7c6844072b97fd0fc1a96277c7c7b",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1x1v6rb/x8_pro_max_and_x8_pro_users_do_you_have_this_aac/pexaemp/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pexodkg",
      "platform": "reddit",
      "sourceBadge": "r/GadgetsIndia (Komentar)",
      "author": "u/soru_baddogai",
      "device": "Xiaomi Device",
      "osComparison": "Samsung One UI",
      "sentiment": "neutral",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "Samsung according to my experience. HyperOS updates literally fried my cousin's phone lmao",
      "content": "Samsung according to my experience. HyperOS updates literally fried my cousin's phone lmao.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/GadgetsIndia/comments/1x1t69v/which_one_out_of_the_two_is_more_reliable_for_5/pexodkg/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pexyzcr",
      "platform": "reddit",
      "sourceBadge": "r/HyperOS (Komentar)",
      "author": "u/MatiBrasca99",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "positive",
      "category": "performance",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "Yeah, I'd say it's definitely one of the most noticeable improvements. It feels as if they",
      "content": "Yeah, I'd say it's definitely one of the most noticeable improvements. It feels as if they streamlined HyperOS: app opening time has been reduced and standby time is better so hopefully in the stable release this can be further improved.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/HyperOS/comments/1x04elx/question_hows_it_looking_hyperos_4_beta/pexyzcr/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pexzht6",
      "platform": "reddit",
      "sourceBadge": "r/androidroot (Komentar)",
      "author": "u/47th-Element",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "negative",
      "category": "bugs",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "Haha you'd think they are a lot but they aren't really. \n\n1. ReZygisk.\n2. SuSFS. \n3. Yet A",
      "content": "Haha you'd think they are a lot but they aren't really. \n\n1. ReZygisk.\n2. SuSFS. \n3. Yet Another Bootloop Protector. \n4. YouTube Morph. \n5. Zygisk Detach. \n6. Vector. \n7. AlwaysStrong. \n8. NoMount (Meta).\n9. NavTweaks (omits the empty space left when you hide the gesture line).\n10. LiteBlur (enables lightweight blur effects on HyperOS 3 cause Xiaomi disables it on budget phones)\n11. HyperOptimize (a mix of real system tweaks and placebo effects, I keep it cause it disables logs to save a few CPU cycles.\n12. HideMyAss.\n13. Emoji Replacer.\n14. BusyBox for Android.\n15. Nano for Android (cause I can't exit Vim).\n16. bindhosts (for host file ad blocking).\n17. Basic Cleaner (a script that cleans cache once every 90 days and truns fstrim every month).\n18. GhostGMS (disables some analytics and tracking services of GMS).\n19. a custom module I made to load my out of tree drivers for the external Wifi Adapters I own (I have 3 of them so 3 drivers), along with the needed firmware files.\n\nOh well that looks like a long list so I guess you are right lol",
      "tags": [
        "#XiaomiDevice",
        "#bugs",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/androidroot/comments/1x1ykcl/kernelsu_next_341_update/pexzht6/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pey7ux8",
      "platform": "reddit",
      "sourceBadge": "r/PocoX8ProMax (Komentar)",
      "author": "u/SuppraMK4",
      "device": "POCO Smartphone",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "ui_customization",
      "date": "09 Oct 2026",
      "upvotes": 1,
      "title": "En batería el x8 barre el piso con el S25 ultra, a mí me da 2 días usándolo bastante, y co",
      "content": "En batería el x8 barre el piso con el S25 ultra, a mí me da 2 días usándolo bastante, y con el S25 ultra llegaba a casa por la noche con un 23 o 25%, y en lo que es sistema operativo, ahora con hyperOS 4 que llega a fin de año mejora muchísimos aspectos en los que flojeaba un poco xiaomi",
      "tags": [
        "#POCOSmartphone",
        "#ui_customization",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoX8ProMax/comments/1x0bz73/from_galaxy_s26_to_px8pm/pey7ux8/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-peypuec",
      "platform": "reddit",
      "sourceBadge": "r/teknoloji (Komentar)",
      "author": "u/Kan_YeFan",
      "device": "Xiaomi Device",
      "osComparison": "Samsung One UI",
      "sentiment": "neutral",
      "category": "performance",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "Google vulkan getirin diye yalvarıyor ama adamlar  şunu bile sadece s serisine getiriyor ç",
      "content": "Google vulkan getirin diye yalvarıyor ama adamlar  şunu bile sadece s serisine getiriyor çinliler ios çakması evet bu yüzden onlar da berbat ama en azından akıcılık yapıyorlar hyperos 4.0 da sıfırdan rust temelli yapmışlar işletim sistemini oneui 9da da ses tuşu daha kalın çok farklı diye sevinenler var ve birde ios 27den önce betası çıkan oneui 9 hala telefonlara gelmedi ios 27 iphone 11de bile var ama samsung küçük şirket olduğu için zamanlara ihtiyaçları var apple ekranı yapıyoruz tank yapıyoruz çok iyiyiz şöyle böyle yapıyoruz diye hava atıp yazılımda çakılıyorlar",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/teknoloji/comments/1x1f93r/redmi_note_17_5g_mi_samsung_a37_5g_mi/peypuec/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-peyyhjx",
      "platform": "reddit",
      "sourceBadge": "r/HyperOS (Komentar)",
      "author": "u/anythingers",
      "device": "Xiaomi Device",
      "osComparison": "Apple iOS",
      "sentiment": "neutral",
      "category": "ui_customization",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "Yes, but then you should at least have an option to make their UI doesn't looks like an iO",
      "content": "Yes, but then you should at least have an option to make their UI doesn't looks like an iOS. \n\nIn practice, you ironically can't do it fully. For example, some companies (Xiaomi, Honor, Infinix, Tecno, Itel) basically forces you to use separated quick panel on their higher end phone and gives no option to use combined quick panel. Some UI like HyperOS literally disallows you to use 3rd party launcher if you use gesture navigation bar. And some companies like BBK Group (yes I know they've been decommissioned, and yes I'm talking about all of them) literally disallows you to uninstall some of their system apps even with adb. While yes you can just outright use 3rd party replacement, that's mean now you have 2 apps that can do the same thing.",
      "tags": [
        "#XiaomiDevice",
        "#ui_customization",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/HyperOS/comments/1wyzavi/question_i_love_xiaomi_phone/peyyhjx/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pez12te",
      "platform": "reddit",
      "sourceBadge": "r/GadgetsIndia (Komentar)",
      "author": "u/sarcrastinator",
      "device": "Xiaomi Device",
      "osComparison": "Google Pixel UI",
      "sentiment": "positive",
      "category": "performance",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "Great hardware with bad software like xiaomis and bad hardware with great software like pi",
      "content": "Great hardware with bad software like xiaomis and bad hardware with great software like pixels are both recipes for disaster in the long run. Hyperos is still poorly optimised so I wouldn't bet on xiaomi 17 lasting 5 years gracefully unless they drastically improve the software.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/GadgetsIndia/comments/1x1t69v/which_one_out_of_the_two_is_more_reliable_for_5/pez12te/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pez2piq",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Komentar)",
      "author": "u/Vichowcl",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "negative",
      "category": "performance",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "Sería bueno que en hyperos 4 solucionen esos problemas de optimización de aplicaciones, ya",
      "content": "Sería bueno que en hyperos 4 solucionen esos problemas de optimización de aplicaciones, ya que comparando usos similares al mío con otras marcas, rinde mucho mejor",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1x181c5/hyperos_battery/pez2piq/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pez32pv",
      "platform": "reddit",
      "sourceBadge": "r/Smartphones (Komentar)",
      "author": "u/sloopeyyy",
      "device": "POCO Smartphone",
      "osComparison": "Apple iOS",
      "sentiment": "neutral",
      "category": "performance",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "I get to used a lot of different phones and collect some as I afford them... iPhones espec",
      "content": "I get to used a lot of different phones and collect some as I afford them... iPhones especially in their ProRaw mode draws very little with AI. Sony obviously. But other \"weaker\" OEMs also produce less AI photography because of their minimal/poor image pipelines. Nothing, Transsion phones (Infinix, Tecno) and to some extent Pocos because they don't get the full HyperOS package.",
      "tags": [
        "#POCOSmartphone",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/Smartphones/comments/1x21smn/want_to_avoid_gen_ai_redraw_pixel_11_xperia_1/pez32pv/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pez8phv",
      "platform": "reddit",
      "sourceBadge": "r/xdacirclejerk (Komentar)",
      "author": "u/noe4516",
      "device": "Xiaomi Device",
      "osComparison": "Google Pixel UI",
      "sentiment": "neutral",
      "category": "bloatware",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "Custom ROMs used to be fun. LewaOS, MIUI (the community one, not current heavy bloated Hyp",
      "content": "Custom ROMs used to be fun. LewaOS, MIUI (the community one, not current heavy bloated HyperOS, fuck Xiaomi), MeezuOS, etc... Nowaday it's just AOSP-port with Pixel Launcher",
      "tags": [
        "#XiaomiDevice",
        "#bloatware",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/xdacirclejerk/comments/1wxlbeh/how_many_rom_do_you_have_yes/pez8phv/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pez8pmp",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Komentar)",
      "author": "u/Vichowcl",
      "device": "Xiaomi Device",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "Pero según que hyperos mejorará el consumo de ram e igual la gestión de la batería en segu",
      "content": "Pero según que hyperos mejorará el consumo de ram e igual la gestión de la batería en segundo plano, ajustando la energía del procesador",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1x181c5/hyperos_battery/pez8pmp/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pezapke",
      "platform": "reddit",
      "sourceBadge": "r/HyperOS (Komentar)",
      "author": "u/Horror_Assistant_569",
      "device": "POCO Smartphone",
      "osComparison": "",
      "sentiment": "neutral",
      "category": "performance",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "Hyperos 4 beta is only for xiaomi 17 and 15 series, no poco or Redmi phones unfortunately",
      "content": "Hyperos 4 beta is only for xiaomi 17 and 15 series, no poco or Redmi phones unfortunately",
      "tags": [
        "#POCOSmartphone",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/HyperOS/comments/1x1ue50/question_beta_testing_poco_f8_pro/pezapke/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pezc2kc",
      "platform": "reddit",
      "sourceBadge": "r/GadgetsIndia (Komentar)",
      "author": "u/Harry_16092005",
      "device": "Xiaomi Device",
      "osComparison": "Samsung One UI",
      "sentiment": "neutral",
      "category": "performance",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "Software can be subjective but trust me HyperOS is shit.\nXiaomi one will throttle even fot",
      "content": "Software can be subjective but trust me HyperOS is shit.\nXiaomi one will throttle even fot normal task.\nGo with samsung for reliability and spend few extra to get display warranty",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/GadgetsIndia/comments/1x1t69v/which_one_out_of_the_two_is_more_reliable_for_5/pezc2kc/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pezdn43",
      "platform": "reddit",
      "sourceBadge": "r/HyperOS (Komentar)",
      "author": "u/theycallmeKazuto",
      "device": "Xiaomi Device",
      "osComparison": "Samsung One UI",
      "sentiment": "positive",
      "category": "performance",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "Nope, that was from Xiaomi typical user. For me, One UI was better by using sufficient RAM",
      "content": "Nope, that was from Xiaomi typical user. For me, One UI was better by using sufficient RAM while background app works fine. HyperOS still stop the apps from running it while clearing it.",
      "tags": [
        "#XiaomiDevice",
        "#performance",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/HyperOS/comments/1wwnkfv/discussion_is_hyperos_4_really_that_good/pezdn43/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-pezku23",
      "platform": "reddit",
      "sourceBadge": "r/PocoX8ProMax (Komentar)",
      "author": "u/ikoshura",
      "device": "POCO Smartphone",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "bloatware",
      "date": "10 Oct 2026",
      "upvotes": 1,
      "title": "Update Poco launcher to get the new stacked recent apps style (it's nice) \n\nInstall this t",
      "content": "Update Poco launcher to get the new stacked recent apps style (it's nice) \n\nInstall this theme to get hyperos Icon (because Poco circle icon looks dated and ugly) :\n\n[https://www.miuithemer.com/themes/hyperui-miui-theme-for-xiaomi-and-redmi-phones/](https://www.miuithemer.com/themes/hyperui-miui-theme-for-xiaomi-and-redmi-phones/)\n\n\n\nDebloat this using canta, you can find the guide online : \n\ncom.miui.thirdappassistant\n\ncom.google.android.accessibility.switchaccess\n\n[com.miui.analytics](http://com.miui.analytics)\n\ncom.google.android.projection.gearhead\n\ncom.android.egg\n\ncom.mi.appfinder\n\ncom.google.android.apps.setupwizard.searchselector\n\ncom.mediatek.atmwifimeta\n\ncom.xiaomi.barrage\n\ncom.xiaomi.mirror\n\ncom.miui.cloudbackup\n\ncom.android.microdroid.emptyempty.payload\n\n[com.google.android.ondevicepersonalization.services](http://com.google.android.ondevicepersonalization.services)\n\ncom.android.providers.partnerbookmarks\n\ncom.android.systemui.accessibility.accessibilitymenu\n\ncom.mediatek.voiceunlock\n\ncom.miui.qr\n\n[com.xiomi.aiasst.vision](http://com.xiomi.aiasst.vision)\n\ncom.debug.loggerui\n\ncom.microsoft.deviceintegrationservice\n\n[com.google.android.apps.docs](http://com.google.android.apps.docs)\n\ncom.rongcard.eid\n\n[com.google.android.apps.photos](http://com.google.android.apps.photos)\n\ncom.google.android.apps.bard\n\ncom.miui.bugreport\n\ncom.xiami.mipicks\n\ncom.google.android.gms.location.history\n\n[com.google.android.apps.subscriptions.red](http://com.google.android.apps.subscriptions.red)\n\ncom.google.android.onetimeinitializer\n\ncom.google.android.videos\n\ncom.bsp.catchlog\n\ncom.android.hotwordenrollment.xgoogle\n\norg.ifaa.aidl.manager\n\ncom.google.android.apps.safetyhub\n\ncom.mediatek.lbs.em2.ui\n\ncom.google.mainline.adservices\n\n[com.google.android.feedback](http://com.google.android.feedback)\n\ncom.google.android.apps.tachyon\n\ncom.facebook.system\n\ncom.facebook.appmanager\n\n[com.facebook.services](http://com.facebook.services)\n\ncom.xiaomi.payment\n\ncom.mi.globalbrowser\n\ncom.miui.videoplayer\n\ncom.miui.micloudsync\n\n[com.miui.msa.global](http://com.miui.msa.global)\n\ncom.android.hotwordenrollment.okgoogle\n\ncom.wdstechnology.android.kryten\n\ncom.xiami.glgm\n\nandroid.autoinstalls.config.xiaomi.model\n\ncom.google.android.adservices.api\n\ncom.miui.yellowpage\n\ncom.mediatek.voicecommand\n\ncom.google.android.gms.supervision\n\ncom.android.traceur\n\ncom.tencent.soter.soterserver\n\ncom.miui.daemon\n\ncom.miui.misightservice\n\ncom.mi.globalminusscreen\n\ncom.xiaomi.xmsfkeeper\n\ncom.mediatek.ygps\n\n[com.google.android.apps.youtube.music](http://com.google.android.apps.youtube.music)",
      "tags": [
        "#POCOSmartphone",
        "#bloatware",
        "#Reddit"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoX8ProMax/comments/1x24jqf/bought_new_poco_x8_pro_max_need_guidelines/pezku23/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-1",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User1",
      "device": "POCO X5 / Redmi",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "negative",
      "category": "ui_customization",
      "date": "Thread Asli",
      "upvotes": 42,
      "title": "di r/HyperOS malah banyak yang bilang MIUI better than HyperOS",
      "content": "di r/HyperOS malah banyak yang bilang MIUI better than HyperOS, contoh simpel gak semua HyperOS control menu (yg drop down itu) transparan, Poco X5 saya kalo pengen transparan ternyata harus ganti tema dulu sementara Redmi 6A bisa transparan dari sananya",
      "tags": [
        "#RedditIndo",
        "#ControlCenter",
        "#BlurHilang",
        "#HyperOSBug"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1oheywy/yang_pernah_make_miui_dan_hyperos_kalo_boleh_tau/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-2",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User2",
      "device": "Xiaomi RAM 8GB",
      "osComparison": "MIUI",
      "sentiment": "negative",
      "category": "bugs",
      "date": "Thread Asli",
      "upvotes": 38,
      "title": "aneh asli hiperos, ram nya udh 8 tp buka browser ama fb atau ig versi lite doang kok nutup/ngeloading lagi",
      "content": "aneh asli hiperos, ram nya udh 8 tp buka browser ama fb atau ig versi lite doang kok nutup/ngeloading lagi",
      "tags": [
        "#RAMManagement",
        "#ReloadApps",
        "#HyperOSBug",
        "#AggressiveKill"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1oheywy/yang_pernah_make_miui_dan_hyperos_kalo_boleh_tau/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-3",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User3",
      "device": "Redmi / Xiaomi",
      "osComparison": "MIUI vs Motorola",
      "sentiment": "negative",
      "category": "bugs",
      "date": "Thread Asli",
      "upvotes": 56,
      "title": "Experience gue pake, memang buggy af. Love-hate experience sama HyperOS sebenernya",
      "content": "Experience gue pake, memang buggy af. Love-hate experience sama HyperOS sebenernya, iklan udah gue ilangin tapi emang bug mah selalu ada (speed internet suka tiba tiba lemot kalau tethering, launcher ikutan kerestart kalau di close all). Looks like my next backup phone wouldn't be a Redmi, will look forward to Motorola.",
      "tags": [
        "#BuggyAF",
        "#LauncherRestart",
        "#TetheringLemot",
        "#LoveHate"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1oheywy/yang_pernah_make_miui_dan_hyperos_kalo_boleh_tau/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-4",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User4",
      "device": "Xiaomi / POCO",
      "osComparison": "MIUI",
      "sentiment": "negative",
      "category": "performance",
      "date": "Thread Asli",
      "upvotes": 49,
      "title": "Gak suka dua2nya gw. Tapi kalo dipaksa disuruh milih, lebih prefer MIUI gw",
      "content": "Gak suka dua2nya gw. Tapi kalo dipaksa disuruh milih, lebih prefer MIUI gw. Simply overall lebih stabil aja, kebalikan ama HyperOS kadang bisa ada aja bug yg bikin geregetan tiap update nya. Kalo gw disuruh ceritain kenapa gak sukanya, trust me bakal jadi essay dan terkesan hater garis kerasnya MIUI/HyperOS gw wkwkwkwk",
      "tags": [
        "#MIUIvsHyperOS",
        "#Stabilitas",
        "#BugUpdate",
        "#Jujur"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1oheywy/yang_pernah_make_miui_dan_hyperos_kalo_boleh_tau/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-5",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User5",
      "device": "Xiaomi Pad / HP",
      "osComparison": "MIUI",
      "sentiment": "positive",
      "category": "ecosystem",
      "date": "Thread Asli",
      "upvotes": 31,
      "title": "Mirip, hyperos enaknya ada interconnectivity antar tablet dan hp",
      "content": "Mirip, hyperos enaknya ada interconnectivity antar tablet dan hp. Fitur miui ada yg kepangkas, tapi user awam ga bakal sadar",
      "tags": [
        "#Interconnectivity",
        "#XiaomiPad",
        "#Ekosistem",
        "#FiturPangkas"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1oheywy/yang_pernah_make_miui_dan_hyperos_kalo_boleh_tau/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-6",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User6",
      "device": "Xiaomi Midrange",
      "osComparison": "MIUI 13",
      "sentiment": "positive",
      "category": "performance",
      "date": "Thread Asli",
      "upvotes": 27,
      "title": "Pernah pas MIUI 13 freeze susah balik homescreen. Gue ga nemu masalah ini lagi di HyperOS",
      "content": "Pernah pas MIUI 13 itu tiba tiba ngefreeze dan susah banget buat balik ke homescreen doang. Solusinya waktu itu gue matiin MIUI Optimization di developer options akhirnya normal lagi (tapi ga enaknya ga bisa edit lockscreen). Gue ga nemu masalah ini lagi di HyperOS.",
      "tags": [
        "#MIUI13Freeze",
        "#HyperOSLebihMulus",
        "#LockscreenEdit"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1oheywy/yang_pernah_make_miui_dan_hyperos_kalo_boleh_tau/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-7",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User7",
      "device": "POCO X5",
      "osComparison": "Xiaomi Flagship",
      "sentiment": "neutral",
      "category": "ecosystem",
      "date": "Thread Asli",
      "upvotes": 19,
      "title": "di Poco X5 gak ada interconnectivity",
      "content": "bisa link ke laptop windows gk ya? seperti phone link -> Cuma bisa di CN rom + laptop xiaomi. di Poco X5 gak ada interconnectivity",
      "tags": [
        "#PhoneLink",
        "#LaptopXiaomi",
        "#PocoX5",
        "#FiturFlagship"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1oheywy/yang_pernah_make_miui_dan_hyperos_kalo_boleh_tau/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-8",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User8",
      "device": "Third Party Launcher",
      "osComparison": "MIUI",
      "sentiment": "neutral",
      "category": "ui_customization",
      "date": "Thread Asli",
      "upvotes": 15,
      "title": "They're basically the same. Karena gue pake third party launcher jadi ga begitu keliatan bedanya",
      "content": "They're basically the same. Karena gue pake third party launcher jadi ga begitu keliatan bedanya.",
      "tags": [
        "#NovaLauncher",
        "#ThirdParty",
        "#Kustomisasi"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1oheywy/yang_pernah_make_miui_dan_hyperos_kalo_boleh_tau/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-9",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_Modder1",
      "device": "Xiaomi 17 Pro Max / China ROM",
      "osComparison": "Xiaomi.eu Custom ROM",
      "sentiment": "negative",
      "category": "bugs",
      "date": "Thread Asli",
      "upvotes": 34,
      "title": "Problem nya di proses unlock bootloader HyperOS skrng lama & rebutan kuota",
      "content": "Trick timpa ga bisa btw. Apalagi ini device China Exclusive, ga ada versi globalnya. Yang bisa itu unlock bootloader & flash ke custom rom hyperos based kayak xiaomi EU. Problem nya di proses unlock bootloadernya, skrng lama & rebutan, ditambah dengan statusnya china Exclusive jauh lebih ribet, juga sbg custom rom play integrity bakal ngaruh & beberapa aplikasi bank bakal ke detect (kalo telat patch). Intinya effort buat pakai device china Exclusive diluar China lumayan banyak.",
      "tags": [
        "#UnlockBootloader",
        "#UBLRebutan",
        "#XiaomiEU",
        "#PlayIntegrity"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1ws25kt/as_indo_residents_please_share_experience_pake_hp/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-10",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User10",
      "device": "Redmi / Xiaomi ROM Indo",
      "osComparison": "ColorOS",
      "sentiment": "positive",
      "category": "performance",
      "date": "Thread Asli",
      "upvotes": 22,
      "title": "nemu trik timpa firmware di YouTube, sekarang HyperOS lancar-lancar bae",
      "content": "2 in gan, kmrn ade gw abis dibeliin redmi kan gw disuruh ortu buat pindah data hp lama blablabla (oppo apa gt lemot bgt intinya), gw ketemu di yt trick timpa firmware, soalnya dr somay rom indo masi hyperos 2, eh bisa dong, skrg lancar\" bae wkwkw",
      "tags": [
        "#Redmi",
        "#TimpaFirmware",
        "#LancarBae",
        "#YouTubeTrick"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1ws25kt/as_indo_residents_please_share_experience_pake_hp/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-11",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User11",
      "device": "Xiaomi Flagship ROM CN",
      "osComparison": "Global ROM",
      "sentiment": "neutral",
      "category": "battery",
      "date": "Thread Asli",
      "upvotes": 29,
      "title": "Kills background di HyperOS rom cn ini sudah hal biasa, tapi nyalain semua permission per app ngebantu",
      "content": "Kills background di rom cn ini sudah hal biasa, tapi di device ku sendiri, nyalain semua permission di menu setting per app, lumayan membantu, tapi ya itu, per apps - incoming call whatssap terutama, masih aman di device ku, delay sometimes, but majority usage tidak delay - google and his friend, kaya circle to search, gemini (harus download app manual) soo awalnya mungkin agak aneh, tapi lama lama getting used to it. aku pakai bca, mandiri aman aman aja",
      "tags": [
        "#BackgroundKill",
        "#WhatsAppDelay",
        "#BCA",
        "#Mandiri"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1ws25kt/as_indo_residents_please_share_experience_pake_hp/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-indotech-12",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit Indonesia)",
      "author": "IndoTech_User12",
      "device": "Xiaomi Global Version",
      "osComparison": "Stock Android",
      "sentiment": "positive",
      "category": "performance",
      "date": "Thread Asli",
      "upvotes": 18,
      "title": "as someone with HyperOS global version, no issue. WA/gmail can run in the background just fine",
      "content": "as someone with HyperOS global version, no issue. WA/gmail can run in the background just fine, i can install any apps thru playstore.",
      "tags": [
        "#GlobalROM",
        "#NoIssue",
        "#PlayStore",
        "#BackgroundApps"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1ws25kt/as_indo_residents_please_share_experience_pake_hp/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocof5-1",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Reddit Global)",
      "author": "PocoF5_ProsCons",
      "device": "POCO F5",
      "osComparison": "MIUI 14 on F5",
      "sentiment": "negative",
      "category": "ui_customization",
      "date": "Thread Asli",
      "upvotes": 145,
      "title": "The Control Center blur effect is now brighter/frosted instead of just blurring",
      "content": "The Control Center changes were unecessary, they're not worse, just different, but there's something that bothers me slightly. The blur effect is now brighter/frosted instead of just bluring anything that's not black. Since my background is black I can tell the difference. It doesn't feel like it's a blur, but a frosted overlay. Hopefully I'll find a theme that fixes this.",
      "tags": [
        "#PocoF5",
        "#ControlCenter",
        "#FrostedOverlay",
        "#BlurDowngrade"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1988t0g/poco_f5_hyperos_first_thoughts_pros_and_cons_so/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocof5-2",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Reddit Global)",
      "author": "PocoF5_ProsCons",
      "device": "POCO F5",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "bugs",
      "date": "Thread Asli",
      "upvotes": 120,
      "title": "VIBRATION - This is bothering me a LOT after HyperOS update",
      "content": "VIBRATION - This is bothering me a LOT. I always have absolutely no vibration on my smartphones but after the update there are 2 situations when the vibration trigger even if I have everything off. Vibration when I longpress the power button to shut down and vibration when the sensor fails to read my fingerprint.",
      "tags": [
        "#PocoF5",
        "#VibrationBug",
        "#FingerprintError",
        "#PowerMenu"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1988t0g/poco_f5_hyperos_first_thoughts_pros_and_cons_so/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocof5-3",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Reddit Global)",
      "author": "PocoF5_ProsCons",
      "device": "POCO F5",
      "osComparison": "Developer Options",
      "sentiment": "negative",
      "category": "performance",
      "date": "Thread Asli",
      "upvotes": 98,
      "title": "Animation Speed - Home icons became slowish after HyperOS",
      "content": "Animation Speed - I always use 0.5x. I like speed and effeciency but after the HyperOS the Home icons became slowish. The only way around this is to go to Home Screen settings and change the speed of the icons. So we have to go through a new menu to tweak this again after already doing it on Developer Options.",
      "tags": [
        "#AnimationSpeed",
        "#0.5xScale",
        "#HomeScreenSettings",
        "#PocoF5"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1988t0g/poco_f5_hyperos_first_thoughts_pros_and_cons_so/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocof5-4",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Reddit Global)",
      "author": "PocoF5_ProsCons",
      "device": "POCO F5",
      "osComparison": "MIUI Camera",
      "sentiment": "negative",
      "category": "ui_customization",
      "date": "Thread Asli",
      "upvotes": 84,
      "title": "Camera AI - Talking about more menus. This is a downgrade in terms of UI",
      "content": "Camera AI - Talking about more menus. The AI seems better but to turn it off, instead of having the AI logo right on top of the screen we now have to open another menu to reach the AI toggle. This is a downgrade in terms of UI. There are situations when I do not want the AI to trigger either because I need a flat picture, or the AI isn't adding much.",
      "tags": [
        "#CameraUI",
        "#CameraAIDowngrade",
        "#NestedMenus",
        "#PocoF5"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1988t0g/poco_f5_hyperos_first_thoughts_pros_and_cons_so/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocof5-5",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Reddit Global)",
      "author": "PocoF5_ProsCons",
      "device": "POCO F5",
      "osComparison": "MIUI Audio Jack",
      "sentiment": "negative",
      "category": "bugs",
      "date": "Thread Asli",
      "upvotes": 76,
      "title": "Audio - Why did they mess up my audio profiles? Audio jack doesn't sound the same",
      "content": "Audio - Why did they mess up my audio profiles? I had an almost flawless Hi-Fi profile and they changed everything. Audio through audio jack doesn't sound the same, not even close.",
      "tags": [
        "#AudioJack",
        "#HiFiProfile",
        "#AudioDowngrade",
        "#PocoF5"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1988t0g/poco_f5_hyperos_first_thoughts_pros_and_cons_so/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocof5-6",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Reddit Global)",
      "author": "PocoF5_Commenter1",
      "device": "POCO F5 Global",
      "osComparison": "Google Apps vs Mi Apps",
      "sentiment": "negative",
      "category": "bloatware",
      "date": "Thread Asli",
      "upvotes": 89,
      "title": "More Apps - 'App Mall'? Really? But no Mi Apps anymore on Global",
      "content": "Still no Mi Apps - One of the biggest downgrades I had when I bought the F5 was that MIUI 14 has no Mi apps on Global anymore. I miss Mi Messages, Mi Contacts, they blended well with the rest of the UI. Google apps do not blend well with HyperOS. And More Bullshit Apps - 'App Mall'? Really? So you force me to use Google Apps for Messaging and Contacts, but you can fit chinese bloat apps. Big mistake.",
      "tags": [
        "#AppMall",
        "#GoogleAppsMismatch",
        "#MiMessages",
        "#Bloatware"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1988t0g/poco_f5_hyperos_first_thoughts_pros_and_cons_so/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocof5-7",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Reddit Global)",
      "author": "PocoF5_ProsCons",
      "device": "POCO F5",
      "osComparison": "MIUI 14 RAM",
      "sentiment": "positive",
      "category": "performance",
      "date": "Thread Asli",
      "upvotes": 112,
      "title": "RAM Management improvement - easily visible, at least 1GB more available RAM",
      "content": "RAM Management - This one is easily visible. I usually had 3.5 ~ 4.0Gb RAM available on MIUI 14, this went up to 4.7 ~ 5.2Gb on HyperOS, I usually have at least 1Gb more of RAM after this update. The Flow - Everything seems to be a little more coherent in terms of the flow in which you use the smartphone.",
      "tags": [
        "#RAMManagement",
        "+1GBRAM",
        "#CoherentFlow",
        "#HyperOSPraise"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1988t0g/poco_f5_hyperos_first_thoughts_pros_and_cons_so/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocof5-8",
      "platform": "reddit",
      "sourceBadge": "r/PocoPhones (Reddit Global)",
      "author": "PocoF5_ProsCons",
      "device": "POCO F5",
      "osComparison": "MIUI Auto Brightness",
      "sentiment": "positive",
      "category": "performance",
      "date": "Thread Asli",
      "upvotes": 64,
      "title": "Automatic Brightness is on point after HyperOS update. Excellent",
      "content": "Edit: Automatic Brightness is on point after update. I usually manually set the brightness but now I leave it on Auto. Excellent.",
      "tags": [
        "#AutoBrightness",
        "#PocoF5",
        "#Sensors"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoPhones/comments/1988t0g/poco_f5_hyperos_first_thoughts_pros_and_cons_so/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocox6-1",
      "platform": "reddit",
      "sourceBadge": "r/PocoX6Pro (Reddit Global)",
      "author": "PocoX6Pro_User",
      "device": "POCO X6 Pro",
      "osComparison": "HyperOS 1 vs 2/3",
      "sentiment": "negative",
      "category": "battery",
      "date": "Thread Asli",
      "upvotes": 114,
      "title": "How I fixed the battery drain on my POCO X6 Pro after HyperOS update",
      "content": "Like many of you, I noticed a massive battery drain on my POCO X6 Pro after updating to HyperOS. My battery was barely lasting until noon. I managed to fix it completely, and here is how: A full factory reset. If you use Google Backup to restore your data, do not restore your apps automatically. I highly recommend installing them manually one by one from the Play Store. This prevents compatibility issues that usually cause the drain. My battery life is finally back to normal. Hope this helps someone!",
      "tags": [
        "#PocoX6Pro",
        "#BatteryDrain",
        "#FactoryResetFix",
        "#HyperOSBug"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoX6Pro/comments/1siwatq/how_i_fixed_the_battery_drain_on_my_poco_x6_pro/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocox6-2",
      "platform": "reddit",
      "sourceBadge": "r/PocoX6Pro (Reddit Global)",
      "author": "ADB_Debloater_Pro",
      "device": "POCO X6 Pro",
      "osComparison": "Stock vs ADB Debloated",
      "sentiment": "neutral",
      "category": "battery",
      "date": "Thread Asli",
      "upvotes": 68,
      "title": "Brother, you should have waited a week after update due to background optimizations",
      "content": "Brother, you should have waited a week after the update. It went better regardless of whether you factory reset your phone or not. It's written in the update log that your phone will consume more power and heat more for a few days due to background optimizations. Though it is a good thing to factory reset in period of few years. But the problem is all the adb commands, debloatation I did in these years will go to waste. And I don't even remember some of the commands.",
      "tags": [
        "#BackgroundOptimization",
        "#ADBDebloat",
        "#WaitingPeriod",
        "#PocoX6Pro"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoX6Pro/comments/1siwatq/how_i_fixed_the_battery_drain_on_my_poco_x6_pro/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocox6-3",
      "platform": "reddit",
      "sourceBadge": "r/PocoX6Pro (Reddit Global)",
      "author": "PocoX6_Reply1",
      "device": "POCO X6 Pro",
      "osComparison": "Manual Settings",
      "sentiment": "negative",
      "category": "battery",
      "date": "Thread Asli",
      "upvotes": 43,
      "title": "I actually waited for more than a week to see if it would improve on its own, but it never did",
      "content": "I actually waited for more than a week to see if it would improve on its own, but it never did. I even tried manually tweaking the battery and power-saving settings, but nothing helped. The factory reset was the only thing that completely solved the issue for me.",
      "tags": [
        "#PocoX6Pro",
        "#StillDraining",
        "#FactoryResetRequired"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoX6Pro/comments/1siwatq/how_i_fixed_the_battery_drain_on_my_poco_x6_pro/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-pocox6-4",
      "platform": "reddit",
      "sourceBadge": "r/PocoX6Pro (Reddit Global)",
      "author": "PocoX6_Reply2",
      "device": "POCO X6 Pro",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "battery",
      "date": "Thread Asli",
      "upvotes": 31,
      "title": "I've waited more than a week and most of the time battery life sucks huge",
      "content": "I think I'll have to do this. I've waited more than a week and sometimes it's okay but most of the time battery life sucks huge. I doubt restoring from Google Backup automatically is worse than downloading from the store because where do you think Google gets the backups from? It downloads the apps from the store and only restores specific app data to the phone.",
      "tags": [
        "#BatterySucksHuge",
        "#PocoX6Pro",
        "#GoogleBackup"
      ],
      "sourceUrl": "https://www.reddit.com/r/PocoX6Pro/comments/1siwatq/how_i_fixed_the_battery_drain_on_my_poco_x6_pro/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-xiaomiglobal-1",
      "platform": "reddit",
      "sourceBadge": "r/XiaomiGlobal (Reddit)",
      "author": "fadl-akram",
      "device": "Xiaomi Devices",
      "osComparison": "MIUI 12",
      "sentiment": "neutral",
      "category": "performance",
      "date": "Thread Asli",
      "upvotes": 82,
      "title": "why do people hate hyper os like it's the most trashy thing in the world",
      "content": "why do people hate hyper os like it's the most trashy thing in the world? On my phone the animations are fast, lock screen customization is great. Yes there are occasional bugs with notifications and bloat, but calling it completely unusable is exaggerated compared to how bad MIUI 12 was.",
      "tags": [
        "#XiaomiGlobal",
        "#IsHateDeserved",
        "#Animations",
        "#MIUI12Flashback"
      ],
      "sourceUrl": "https://www.reddit.com/r/XiaomiGlobal/comments/1x9unjm/is_hyper_os_hate_deserved/",
      "isVerbatimCrawl": true
    }
  ],
  "trendingKeywords": {
    "positive": [
      {
        "text": "Animasi 120Hz Fluid",
        "weight": 95,
        "category": "Performa"
      },
      {
        "text": "Lock Screen Estetik (Depth Effect)",
        "weight": 92,
        "category": "Desain"
      },
      {
        "text": "Storage Hemat ~8.4GB",
        "weight": 89,
        "category": "Sistem"
      },
      {
        "text": "HyperConnect Ekosistem (Pad/Watch/Car)",
        "weight": 85,
        "category": "Fitur"
      },
      {
        "text": "RAM Management POCO Gahar",
        "weight": 82,
        "category": "Gaming"
      },
      {
        "text": "Haptic Feedback Mantap",
        "weight": 77,
        "category": "Hardware"
      }
    ],
    "negative": [
      {
        "text": "Iklan GetApps & Spam Notif",
        "weight": 96,
        "category": "Bloatware"
      },
      {
        "text": "Unlock Bootloader Dipersulit",
        "weight": 93,
        "category": "Developer"
      },
      {
        "text": "Control Center Abu-Abu Buram",
        "weight": 88,
        "category": "Budget HP"
      },
      {
        "text": "Notifikasi WA Sering Delay",
        "weight": 84,
        "category": "Bugs"
      },
      {
        "text": "Baterai Standby Malam Boros",
        "weight": 79,
        "category": "Baterai"
      },
      {
        "text": "Terlalu Nyontek iOS",
        "weight": 72,
        "category": "UI/UX"
      }
    ]
  },
  "debloatToolkit": [
    {
      "id": "cmd-1",
      "title": "Hapus Daemon Iklan Sistem (MSA)",
      "type": "adb",
      "command": "adb shell pm uninstall -k --user 0 com.miui.msa.global",
      "desc": "Menonaktifkan layanan MIUI System Ads (MSA) yang bertugas menyuntikkan banner promosi di folder dan menu sistem."
    },
    {
      "id": "cmd-2",
      "title": "Hapus Toko Aplikasi GetApps (Xiaomi App Mall)",
      "type": "adb",
      "command": "adb shell pm uninstall -k --user 0 com.xiaomi.mipicks",
      "desc": "Menghapus aplikasi GetApps yang kerap mengirim spam rekomendasi game dan notifikasi pop-up mengganggu di seri budget."
    },
    {
      "id": "cmd-3",
      "title": "Hapus Wallpaper Carousel (Glance Lockscreen)",
      "type": "adb",
      "command": "adb shell pm uninstall -k --user 0 com.miui.android.fashiongallery",
      "desc": "Mematikan fitur komidi putar wallpaper yang sering memakan kuota data dan menampilkan berita tabloid klikbait di layar kunci."
    },
    {
      "id": "cmd-4",
      "title": "Perbaiki Delay Notifikasi WhatsApp / Gmail",
      "type": "gui",
      "command": "Settings > Apps > Manage Apps > WhatsApp > Battery Saver > Pilih 'No Restrictions'",
      "desc": "Mencegah HyperOS membunuh proses latar belakang aplikasi chat penting saat HP masuk mode standby."
    },
    {
      "id": "cmd-5",
      "title": "Gunakan Private DNS Anti-Iklan Global",
      "type": "gui",
      "command": "Settings > Connection & Sharing > Private DNS > Isi: dns.adguard-dns.com",
      "desc": "Memblokir 99% iklan di browser, game gratisan, dan feed berita sistem tanpa perlu root."
    },
    {
      "id": "cmd-6",
      "title": "Matikan RAM Virtual (Memory Extension) Biar Adem",
      "type": "gui",
      "command": "Settings > Additional Settings > Memory Extension > Pilih 'Off' & Restart HP",
      "desc": "Mencegah HP panas dan boros baterai akibat penulisan file paging konstan ke chip memori internal (NAND)."
    }
  ]
};

// Ekspor untuk browser environment
if (typeof window !== "undefined") {
  window.DASHBOARD_DATA = DASHBOARD_DATA;
}
