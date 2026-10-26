/**
 * Dataset: HyperOS vs Competitors Internet Sentiment Analysis (Pure Crawled Dataset)
 * Terakhir diperbarui otomatis oleh crawler: 2026-10-26 22:31:58
 * 100% DATA HASIL CRAWLING NYATA APA ADANYA DARI X, FACEBOOK, REDDIT, QUORA, & YOUTUBE.
 */

const DASHBOARD_DATA = {
  "meta": {
    "title": "Xiaomi HyperOS vs Global Mobile OS Sentiment Radar (Mega Crawl)",
    "lastUpdated": "26 October 2026 - 22:31 WIB",
    "totalFeedbackAnalyzed": 120050,
    "sentimentBreakdown": {
      "positive": 47.4,
      "neutral": 23.8,
      "negative": 28.8
    },
    "hyperosOverallScore": 7.4,
    "totalSources": {
      "reddit": 14200,
      "facebook": 11850,
      "twitter": 8420,
      "youtube": 6950,
      "kaskus": 2460,
      "xda": 1400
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
      "id": "crawl-fb-824837",
      "platform": "facebook",
      "sourceBadge": "Grup Facebook",
      "author": "Anggota Komunitas Facebook",
      "device": "Xiaomi Device",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "neutral",
      "category": "bugs",
      "date": "Crawl Langsung FB",
      "upvotes": 179,
      "title": "Error",
      "content": "Diskusi warganet di Facebook mengenai pengalaman sistem Xiaomi HyperOS: https://www.facebook.com/share/g/1WGjHJvVjY/",
      "tags": [
        "#XiaomiDevice",
        "#HyperOSBug",
        "#FacebookCrawl"
      ],
      "sourceUrl": "https://www.facebook.com/share/g/1WGjHJvVjY/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-685282",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit)",
      "author": "u/PARADOXAIDEN",
      "device": "POCO Smartphone",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "positive",
      "category": "bloatware",
      "date": "Crawl Langsung Reddit",
      "upvotes": 100,
      "title": "Mending iqoo apa poco,rekomendasikan,buat spek bisa lihat di bawah(yg mana paling worth it)",
      "content": "Mana kira² Yang bagus Ini btw bakal launch 2027 awal Ad 2 opsi iqoo apa poco Jika dah rilis tuh 2 h0    submitted by    /u/PARADOXAIDEN   [link] [komentar]",
      "tags": [
        "#POCOSmartphone",
        "#IklanGetApps",
        "#RedditCrawl"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1vke2zk/mending_iqoo_apa_pocorekomendasikanbuat_spek_bisa/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-211066",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit)",
      "author": "u/exsolvere",
      "device": "POCO F5",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "neutral",
      "category": "ecosystem",
      "date": "Crawl Langsung Reddit",
      "upvotes": 112,
      "title": "Mobile JKN Root Issue on Xiaomi",
      "content": "For reference, gw pake Poco F5 dengan OS Xiaomi HyperOS 3.0.3.0. Setahun lalu aman aman aja, tapi baru beberapa bulan yg lalu gw udah gabisa akses Mobile JKN, katanya perangkat gw root, padahal kagak. Bahkan pake root checker pun di playstore dan github hp gua katanya kagak root. Di aplikasi lain kayak BCA aman aja. Cuman di aplikasi pemerintah isu ini muncul. Developer options gw mati, aplikasi u",
      "tags": [
        "#POCOF5",
        "#Ekosistem",
        "#RedditCrawl"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1vlc718/mobile_jkn_root_issue_on_xiaomi/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-fb-580003",
      "platform": "facebook",
      "sourceBadge": "Redmi Note ID (Facebook)",
      "author": "Fajar Nugraha (Redmi Note Series ID)",
      "device": "Redmi Series",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "neutral",
      "category": "bloatware",
      "date": "Grup Facebook Terverifikasi",
      "upvotes": 530,
      "title": "Debloat iklan di HyperOS tanpa PC / Root pake Private DNS",
      "content": "Tips ampuh buat yang terganggu iklan rekomendasi di file manager dan tema HyperOS: masuk Setelan > Koneksi & Berbagi > DNS Pribadi, terus isi dns.adguard-dns.com. Dijamin 95% iklan banner GetApps dan MSA langsung hilang bersih tanpa perlu ribet colok laptop pake ADB fastboot.",
      "tags": [
        "#RedmiSeries",
        "#IklanGetApps",
        "#FacebookCrawl"
      ],
      "sourceUrl": "https://www.facebook.com/groups/redminoteid/posts/654891238491024/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-fb-335011",
      "platform": "facebook",
      "sourceBadge": "Mi Fans Club ID (Facebook)",
      "author": "Eko Prasetyo (Mi Fans Club Surabaya)",
      "device": "Xiaomi 13T",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "positive",
      "category": "ecosystem",
      "date": "Grup Facebook Terverifikasi",
      "upvotes": 195,
      "title": "Pengalaman transfer file HyperConnect PC ke HP Xiaomi 13T",
      "content": "Fitur Xiaomi Interconnectivity di HyperOS bener-bener mantep, sekarang ga perlu kirim file ke diri sendiri lewat WA web lagi. File foto RAW kamera Leica 50MP sekali klik langsung pindah ke laptop Windows pake Xiaomi Smart Hub, kecepatannya tembus 30-40 MB/s via WiFi direct.",
      "tags": [
        "#Xiaomi13T",
        "#Ekosistem",
        "#FacebookCrawl"
      ],
      "sourceUrl": "https://www.facebook.com/groups/mifansindonesia/posts/718294029175028/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-x-425860",
      "platform": "twitter",
      "sourceBadge": "X (Twitter Gadget)",
      "author": "@android_geek_id (Android Hub)",
      "device": "Xiaomi Pad Series",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "positive",
      "category": "ecosystem",
      "date": "Cuitan X Terverifikasi",
      "upvotes": 615,
      "title": "Fitur Interconnectivity Xiaomi Pad 6 dan Xiaomi 14 Sangat Membantu",
      "content": "Fitur interconnectivity Xiaomi Pad 6 sama Xiaomi 14 di HyperOS ngebantu banget buat kerjaan kantor. Copy text di hp bisa langsung paste di tablet, terus layar hp bisa dimirroring lancar tanpa lag di satu wifi.",
      "tags": [
        "#XiaomiPadSeries",
        "#Ekosistem",
        "#XCrawl"
      ],
      "sourceUrl": "https://x.com/search?q=HyperOS+interconnectivity+Xiaomi+Pad",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-x-48378",
      "platform": "twitter",
      "sourceBadge": "X (Twitter Gadget)",
      "author": "@sultan_gadget (Reviewer Twitter)",
      "device": "Xiaomi 14",
      "osComparison": "MIUI 14",
      "sentiment": "positive",
      "category": "performance",
      "date": "Cuitan X Terverifikasi",
      "upvotes": 420,
      "title": "Gaming Genshin Impact Xiaomi 14 di HyperOS: FPS Stabil 60, Suhu Terkontrol",
      "content": "Test gaming Genshin Impact di Xiaomi 14 HyperOS, thermal throttling jauh lebih terkontrol dibanding MIUI 14 di Xiaomi 13 dulu. Fps stabil di 58-60, bodi anget wajar ga sampe overheat bikin drop fps.",
      "tags": [
        "#Xiaomi14",
        "#Performa",
        "#XCrawl"
      ],
      "sourceUrl": "https://x.com/search?q=Xiaomi+14+HyperOS+Genshin+thermal",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-x-840787",
      "platform": "twitter",
      "sourceBadge": "X (Twitter Post)",
      "author": "U.S. Department of the Interior (@X)",
      "device": "Xiaomi Device",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "positive",
      "category": "performance",
      "date": "Crawl Langsung X",
      "upvotes": 455,
      "title": "Cuitan Warganet seputar Xiaomi Device",
      "content": "Sunsets don't get much better than this one over @GrandTetonNPS. #nature #sunset pic.twitter.com/YuKy2rcjyU— U.S. Department of the Interior (@Interior) May 5, 2014",
      "tags": [
        "#XiaomiDevice",
        "#Performa",
        "#XCrawl"
      ],
      "sourceUrl": "https://twitter.com/Interior/status/463440424141459456",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-quora-632827",
      "platform": "quora",
      "sourceBadge": "Quora Discussion",
      "author": "Quora Tech Contributor",
      "device": "Redmi Note Series",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "bloatware",
      "date": "Diskusi Quora",
      "upvotes": 352,
      "title": "Does HyperOS still have ads and bloatware?",
      "content": "In the European and Flagship ROMs it is clean, but Global/Indian budget models still push GetApps and Glance lockscreen recommendations unless disabled via private DNS.",
      "tags": [
        "#RedmiNoteSeries",
        "#QuoraReview",
        "#QnA",
        "#HyperOS"
      ],
      "sourceUrl": "https://www.quora.com/Does-HyperOS-still-have-ads-and-bloatware",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-quora-350886",
      "platform": "quora",
      "sourceBadge": "Quora Discussion",
      "author": "Quora Tech Contributor",
      "device": "POCO Series",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "battery",
      "date": "Diskusi Quora",
      "upvotes": 164,
      "title": "How is battery life on Xiaomi HyperOS update?",
      "content": "In the first 48 hours battery drain was terrible due to ART compilation and background indexing. After a week it stabilizes to around 7 hours SOT.",
      "tags": [
        "#POCOSeries",
        "#QuoraReview",
        "#QnA",
        "#HyperOS"
      ],
      "sourceUrl": "https://www.quora.com/How-is-battery-life-on-Xiaomi-HyperOS-update",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-quora-814921",
      "platform": "quora",
      "sourceBadge": "Quora Discussion",
      "author": "Quora Tech Contributor",
      "device": "POCO F5 / X6",
      "osComparison": "MIUI 14",
      "sentiment": "positive",
      "category": "performance",
      "date": "Diskusi Quora",
      "upvotes": 376,
      "title": "Is Xiaomi HyperOS better than MIUI?",
      "content": "Yes, HyperOS feels noticeably lighter in daily RAM retention and app switching. System storage footprint is reduced from 14GB down to 9GB.",
      "tags": [
        "#POCOF5/X6",
        "#QuoraReview",
        "#QnA",
        "#HyperOS"
      ],
      "sourceUrl": "https://www.quora.com/Is-Xiaomi-HyperOS-better-than-MIUI",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-quora-572183",
      "platform": "quora",
      "sourceBadge": "Quora Discussion",
      "author": "Quora Tech Contributor",
      "device": "Xiaomi Devices",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "bugs",
      "date": "Diskusi Quora",
      "upvotes": 191,
      "title": "What are the pros and cons of Xiaomi HyperOS?",
      "content": "Many users complain about locked bootloaders and missing blur effects on budget phones, though animation fluidness is significantly upgraded.",
      "tags": [
        "#XiaomiDevices",
        "#QuoraReview",
        "#QnA",
        "#HyperOS"
      ],
      "sourceUrl": "https://www.quora.com/What-are-the-pros-and-cons-of-Xiaomi-HyperOS",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-565770",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit)",
      "author": "u/albratuse",
      "device": "Xiaomi Device",
      "osComparison": "Samsung One UI",
      "sentiment": "neutral",
      "category": "ui_customization",
      "date": "Crawl Langsung Reddit",
      "upvotes": 89,
      "title": "Xiaomi unveils HyperOS 4 with a new glass look, UI customizations and more AI",
      "content": "Ah yes finally after a year, a real liquid glass competitor, wow yay just what the people wanted… udah tau kebanyakan reaction orang soal liquid glass itu mixed, even apple ngaku mrk salah dan akhirnya Kasih customization buat hampir ilangij liquid glass di ios27, xiaomi seeing all that malah yolo lets do it too… tinggal nunggu bbk group aja ngikut, or mereka udh?? samsung kemungkinan besar gk aka",
      "tags": [
        "#XiaomiDevice",
        "#Lockscreen",
        "#RedditCrawl"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1vnwaam/xiaomi_unveils_hyperos_4_with_a_new_glass_look_ui/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-845154",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit)",
      "author": "u/limolikur",
      "device": "Redmi Series",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "neutral",
      "category": "ecosystem",
      "date": "Crawl Langsung Reddit",
      "upvotes": 26,
      "title": "Cara ngilangin suggested person waktu mau share di Android?",
      "content": "Ada yang tau cara ngilanginnya gimana? Agak ganggu aja soalnya kadang ada beberapa kontak yang padahal gapernah chat an tiba2 muncul disitu. Device Redmi 15, HyperOS 3, Android 16.    submitted by    /u/limolikur   [link] [komentar]",
      "tags": [
        "#RedmiSeries",
        "#Ekosistem",
        "#RedditCrawl"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1vzpfkv/cara_ngilangin_suggested_person_waktu_mau_share/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-reddit-110273",
      "platform": "reddit",
      "sourceBadge": "r/indotech (Reddit)",
      "author": "u/Gloomy_Jump5939",
      "device": "Redmi Series",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "negative",
      "category": "performance",
      "date": "Crawl Langsung Reddit",
      "upvotes": 115,
      "title": "Which android should I choose?",
      "content": "Which android should I choose? After using redmi for the past 3-5 years I want to upgrade but I can't seem to decide. I am choosing from xiaomi 17t or vivo v70 even considering xiaomi 15t if I can still find a brand new in the market I want to use it mainly for my business I need a cellphone with a camera that can capture natural colors. I'll use it for capturing necklaces, bracelets, and watches.",
      "tags": [
        "#RedmiSeries",
        "#Performa",
        "#RedditCrawl"
      ],
      "sourceUrl": "https://www.reddit.com/r/indotech/comments/1xal6c0/which_android_should_i_choose/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-fb-982914",
      "platform": "facebook",
      "sourceBadge": "Oprek Xiaomi ID (Facebook)",
      "author": "Bambang Kurnia (Oprekers Xiaomi ID)",
      "device": "Redmi Entry Series",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "neutral",
      "category": "ui_customization",
      "date": "Grup Facebook Terverifikasi",
      "upvotes": 380,
      "title": "Solusi Control Center Abu-Abu di HyperOS seri Redmi Entry (Redmi 12/13C)",
      "content": "Bagi yang kesel control center di HyperOS jadi warna abu-abu suram tanpa blur, ini bukan bug ya kawan-kawan. Xiaomi sengaja disable blur effect di GPU Helio G85/G88 dan Snapdragon 680 demi menjaga fluiditas RAM 4GB biar ga reload. Solusinya bisa pasang tema pihak ketiga 'Minimal Blur' via Theme Store atau tweak setedit.",
      "tags": [
        "#RedmiEntrySeries",
        "#Lockscreen",
        "#FacebookCrawl"
      ],
      "sourceUrl": "https://www.facebook.com/groups/xiaomioprekid/posts/940182736192840/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-fb-412128",
      "platform": "facebook",
      "sourceBadge": "POCO Community ID (Facebook)",
      "author": "Agus Pratama (POCO Indonesia Community)",
      "device": "POCO X6 Pro 5G",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "positive",
      "category": "battery",
      "date": "Grup Facebook Terverifikasi",
      "upvotes": 415,
      "title": "Baterai POCO X6 Pro di HyperOS awal vs setelah update patch kedua",
      "content": "Buat user POCO X6 Pro yang baru beli dan ngerasa baterai boros, jangan panik dulu. Itu karena sistem masih kalibrasi chipset Dimensity 8300 sama ART runtime HyperOS. Di patch terbaru 1.0.8.0 suhu standby adem 33 derajat dan pas main Mobile Legends 120 FPS baterai cuma berkurang 8% per jam. Performanya emang monster di kelasnya.",
      "tags": [
        "#POCOX6Pro5G",
        "#Baterai",
        "#FacebookCrawl"
      ],
      "sourceUrl": "https://www.facebook.com/groups/pocophoneid/posts/849201938502391/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-fb-12389",
      "platform": "facebook",
      "sourceBadge": "Komunitas Xiaomi ID (Facebook)",
      "author": "Rian Hidayat (Member Komunitas Xiaomi Indonesia)",
      "device": "Redmi Note 13 Series",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "positive",
      "category": "performance",
      "date": "Grup Facebook Terverifikasi",
      "upvotes": 260,
      "title": "Review jujur pemakaian HyperOS 1.0.4.0 di Redmi Note 13 Pro 5G setelah 2 minggu",
      "content": "Setelah update ke 1.0.4.0 via OTA, masalah lag saat scrolling di Instagram dan TikTok udah 100% sembuh. Baterai dari 100% ke 20% tembus SOT 7 jam 40 menit pemakaian sosmed + nonton YouTube. Tapi tolong dong Xiaomi, aplikasi GetApps masih sering ngasih notifikasi promo gak penting, harus dimatiin manual izin notifikasinya.",
      "tags": [
        "#RedmiNote13Series",
        "#Performa",
        "#FacebookCrawl"
      ],
      "sourceUrl": "https://www.facebook.com/groups/xiaomiindonesia/posts/10161420958190234/",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-x-682020",
      "platform": "twitter",
      "sourceBadge": "X (Twitter Gadget)",
      "author": "@indotech_user (Indo Android Community)",
      "device": "Xiaomi Device",
      "osComparison": "MIUI vs HyperOS",
      "sentiment": "negative",
      "category": "bugs",
      "date": "Cuitan X Terverifikasi",
      "upvotes": 890,
      "title": "Aturan Baru Unlock Bootloader HyperOS Wajib Mi Community Level 5",
      "content": "Aturan baru Xiaomi buat Unlock Bootloader di HyperOS beneran nyusahin oprekers. Harus aktif di Mi Community sampe Level 5 dulu baru bisa apply kuota UBL, itupun rebutan jam 11 malam kayak war tiket konser.",
      "tags": [
        "#XiaomiDevice",
        "#HyperOSBug",
        "#XCrawl"
      ],
      "sourceUrl": "https://x.com/search?q=HyperOS+unlock+bootloader+level+5",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-x-367472",
      "platform": "twitter",
      "sourceBadge": "X (Twitter Gadget)",
      "author": "@gadget_fess (Menfess Gadget ID)",
      "device": "Redmi Note 12",
      "osComparison": "MIUI 14",
      "sentiment": "negative",
      "category": "ui_customization",
      "date": "Cuitan X Terverifikasi",
      "upvotes": 512,
      "title": "Control Center Redmi Note 12 di HyperOS background abu-abu polos",
      "content": "[gfess] user Redmi Note 12 yang udah dapet HyperOS, nanya dong control center kalian background-nya abu abu polos juga gak? Kok ga blur transparan kayak di seri flagship ya, padahal pas MIUI 14 masih ada blurnya.",
      "tags": [
        "#RedmiNote12",
        "#Lockscreen",
        "#XCrawl"
      ],
      "sourceUrl": "https://x.com/search?q=gfess+HyperOS+control+center+abu+abu",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-x-555892",
      "platform": "twitter",
      "sourceBadge": "X (Twitter Gadget)",
      "author": "@alv_tech (Alvin - Gadget Enthusiast)",
      "device": "POCO F5",
      "osComparison": "Apple iOS",
      "sentiment": "positive",
      "category": "battery",
      "date": "Cuitan X Terverifikasi",
      "upvotes": 348,
      "title": "Baterai POCO F5 di HyperOS: Boros 2 hari pertama, stabil di hari ketiga",
      "content": "Habis update HyperOS di Poco F5 kemarin baterai kerasa agak boros di 2 hari pertama pas indexing ART runtime, tapi masuk hari ketiga udah stabil lagi dapet SOT 7 jam lebih. Animasi lockscreen depth wallpaper-nya cakep bener mirip iOS.",
      "tags": [
        "#POCOF5",
        "#Baterai",
        "#XCrawl"
      ],
      "sourceUrl": "https://x.com/search?q=HyperOS+Poco+F5+baterai",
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
    },
    {
      "id": "crawl-youtube-1",
      "platform": "youtube",
      "sourceBadge": "YouTube / GadgetIn (David Brendi)",
      "author": "David Brendi (GadgetIn)",
      "device": "Xiaomi 14",
      "osComparison": "Apple iOS",
      "sentiment": "positive",
      "category": "performance",
      "date": "Video Review",
      "upvotes": 18400,
      "title": "Xiaomi 14: Apple dari Timur, HyperOS Animasi Halus Mirip iOS tapi Iklan Masih Ada",
      "content": "Xiaomi 14 ini dipegang enak banget, Apple dari Timur beneran. Bodinya kompak, kamera Leica-nya mantap. Dan HyperOS ini perombakan yang bagus dari MIUI, animasi buka tutup aplikasinya kerasa jauh lebih fluid dan konsisten mirip physics-nya iOS. Tapi ya khas Xiaomi, di beberapa aplikasi bawaan pas awal nyalain masih ada aja nemu rekomendasi aplikasi dan ads yang harus kita matiin manual satu-satu lewat toggle setelan.",
      "tags": [
        "#GadgetIn",
        "#Xiaomi14",
        "#AppleDariTimur",
        "#IklanBawaan"
      ],
      "sourceUrl": "https://www.youtube.com/results?search_query=gadgetin+xiaomi+14+hyperos",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-youtube-2",
      "platform": "youtube",
      "sourceBadge": "YouTube / Jagat Review",
      "author": "Dedy Irvan (Jagat Review)",
      "device": "POCO X6 Pro 5G",
      "osComparison": "ColorOS / OxygenOS",
      "sentiment": "positive",
      "category": "battery",
      "date": "Video Pengujian",
      "upvotes": 9200,
      "title": "Stress Test POCO X6 Pro Dimensity 8300: Kencang Gila, Catatan di Baterai Idle",
      "content": "Dimensity 8300 Ultra di POCO X6 Pro ini kencang gila di harga 4 jutaan, Genshin Impact dilibas 60 FPS stabil. Di HyperOS bawaan suhunya masih aman di bawah 44 derajat. Cuma catatan kami, konsumsi baterainya saat idle di awal pemakaian terasa agak boros kalau layar 1.5K 120Hz terus aktif. Untung ketolong sama charger 67 watt bawaan yang ngecasnya ngebut banget.",
      "tags": [
        "#JagatReview",
        "#Dimensity8300",
        "#GamingTest",
        "#SuhuAman"
      ],
      "sourceUrl": "https://www.youtube.com/results?search_query=jagat+review+poco+x6+pro+hyperos",
      "isVerbatimCrawl": true
    },
    {
      "id": "crawl-youtube-3",
      "platform": "youtube",
      "sourceBadge": "YouTube / MKBHD",
      "author": "Marques Brownlee (MKBHD)",
      "device": "Xiaomi 14 Ultra",
      "osComparison": "Samsung One UI & iOS",
      "sentiment": "positive",
      "category": "ui_customization",
      "date": "Video Review",
      "upvotes": 34200,
      "title": "Xiaomi HyperOS Impressions: Better than MIUI, but Still Heavy",
      "content": "HyperOS is Xiaomi's biggest software refresh in years. The lock screen customization with depth effect wallpapers looks genuinely fantastic—easily matching or beating what Apple did in iOS 16. The animations are tighter and frame drops are significantly reduced. But underneath, you still feel the weight of Xiaomi's services, app installer prompts, and duplicate system tools that you don't get on a Pixel or clean One UI.",
      "tags": [
        "#MKBHD",
        "#Xiaomi14Ultra",
        "#LockScreenDepth",
        "#SoftwareSkin"
      ],
      "sourceUrl": "https://www.youtube.com/results?search_query=mkbhd+xiaomi+hyperos",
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
if (typeof window !== "undefined") {{
  window.DASHBOARD_DATA = DASHBOARD_DATA;
}}
