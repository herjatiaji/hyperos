/**
 * HYPERPULSE - HyperOS vs Competitors Sentiment Intelligence Dashboard
 * Interactive Core Application Logic
 */

document.addEventListener("DOMContentLoaded", () => {
  // Ensure data exists
  if (!window.DASHBOARD_DATA) {
    console.error("DASHBOARD_DATA not loaded properly.");
    return;
  }

  // Application State
  const state = {
    activeCategory: "all",
    activeSentiment: "all",
    activePlatform: "all",
    activeRival: "all",
    activeFocus: "all",
    activeDimensionIndex: 0,
    activeDuelOS: "transsion", // Featured by default!
    activeDuelPersona: "balanced",
    activeAspectFilter: "all",
    searchQuery: "",
    sortBy: "upvotes",
    displayLimit: 12,
    radarChart: null,
    activeDatasets: ["hyperos", "transsion", "oneui", "coloros_oxygenos", "nothingos"],
    communityFeed: [...window.DASHBOARD_DATA.communityPosts],
    upvotedPosts: new Set(JSON.parse(localStorage.getItem("hyperpulse_upvotes") || "[]"))
  };

  // DOM Elements
  const feedContainer = document.getElementById("feedCardsGrid") || document.getElementById("feedCardsContainer");
  const feedCountBadge = document.getElementById("feedCountBadge");
  const loadMoreWrapper = document.getElementById("feedLoadMoreWrapper");
  const searchInput = document.getElementById("feedSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const quickSearchTags = document.getElementById("quickSearchTags");
  const sentimentSelect = document.getElementById("sentimentFilterSelect");
  const platformSelect = document.getElementById("platformFilterSelect");
  const rivalSelect = document.getElementById("rivalFilterSelect");
  const sortSelect = document.getElementById("sortFilterSelect") || document.getElementById("feedSortSelect");
  const categoryPills = document.querySelectorAll(".cat-chip, .category-pill");
  const arenaTabs = document.querySelectorAll(".arena-tab-btn");
  const exportBtn = document.getElementById("exportDataBtn");
  const openFeedbackModalBtn = document.getElementById("openFeedbackModalBtn");
  const postModalOverlay = document.getElementById("postModalOverlay");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalBodyContainer = document.getElementById("modalBodyContainer");

  // Comprehensive Bilingual Synonym Dictionary for 700+ Feed Search
  const searchSynonymMap = {
    "baterai": ["baterai", "battery", "batre", "daya", "drain", "sot", "charge", "charging"],
    "batre": ["baterai", "battery", "batre", "daya", "drain", "sot", "charge", "charging"],
    "battery": ["battery", "baterai", "batre", "daya", "drain", "sot", "charge", "charging"],
    "charging": ["charging", "charge", "fast charging", "magcharge", "bypass", "70w", "67w", "watt"],
    "iklan": ["iklan", "ads", "advertisement", "bloatware", "bloat", "msa", "getapps", "debloat", "palm store"],
    "ads": ["ads", "iklan", "advertisement", "bloatware", "bloat", "msa", "getapps", "debloat", "palm store"],
    "bloatware": ["bloatware", "bloat", "iklan", "ads", "msa", "getapps", "debloat", "palm store"],
    "bloat": ["bloatware", "bloat", "iklan", "ads", "msa", "getapps", "debloat"],
    "kamera": ["kamera", "camera", "ois", "sensor", "foto", "photo", "200mp", "lens"],
    "camera": ["camera", "kamera", "ois", "sensor", "photo", "200mp"],
    "panas": ["panas", "heat", "thermal", "warm", "overheat", "overheating", "suhu", "throttling", "throttle"],
    "suhu": ["suhu", "panas", "heat", "thermal", "warm", "overheat", "throttling"],
    "overheat": ["overheat", "panas", "heat", "thermal", "warm", "throttling", "suhu"],
    "lag": ["lag", "lemot", "stutter", "frame drop", "patah", "freeze", "hang"],
    "lemot": ["lemot", "lag", "stutter", "frame drop", "patah", "lelet"],
    "animasi": ["animasi", "animation", "fluid", "smooth", "120hz", "blur", "physics", "mulus"],
    "animation": ["animation", "animasi", "fluid", "smooth", "120hz", "physics"],
    "smooth": ["smooth", "mulus", "fluid", "animasi", "animation", "120hz"],
    "notifikasi": ["notifikasi", "notif", "notification", "push", "delay", "telat", "wa"],
    "notif": ["notif", "notifikasi", "notification", "push", "delay", "telat", "wa"],
    "layar": ["layar", "screen", "display", "amoled", "oled", "120hz", "refresh rate"],
    "screen": ["screen", "layar", "display", "amoled", "oled", "120hz"],
    "display": ["display", "layar", "screen", "amoled", "120hz"],
    "gaming": ["gaming", "game", "genshin", "mlbb", "fps", "bypass", "cooler", "performa"],
    "game": ["game", "gaming", "genshin", "mlbb", "fps", "bypass"],
    "update": ["update", "pembaruan", "ota", "patch", "upgrade", "android 15", "android 14"],
    "bug": ["bug", "bugs", "kutu", "glitch", "error", "rusak", "masalah", "crash"],
    "infinix": ["infinix", "xos", "transsion", "gt 20 pro", "note 40 pro"],
    "tecno": ["tecno", "hios", "transsion", "camon 30", "pova"],
    "transsion": ["transsion", "infinix", "tecno", "xos", "hios"],
    "samsung": ["samsung", "one ui", "oneui", "galaxy"],
    "oneui": ["one ui", "oneui", "samsung", "galaxy"],
    "poco": ["poco", "poco f6", "poco x6", "poco f5", "poco x6 pro", "f6", "x6"],
    "redmi": ["redmi", "redmi note", "note 13", "note 13 pro", "redmi note 13"],
    "xiaomi": ["xiaomi", "hyperos", "miui", "xiaomi 14", "xiaomi 13"],
    "nothing": ["nothing", "nothing os", "nothing phone"]
  };

  function highlightSearchTerms(text, query) {
    if (!query || !query.trim() || !text) return escapeHtml(text || "");
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return escapeHtml(text || "");

    const matchTerms = new Set();
    tokens.forEach(t => {
      if (t.length >= 2) matchTerms.add(t);
      if (searchSynonymMap[t]) {
        searchSynonymMap[t].forEach(syn => {
          if (syn.length >= 2) matchTerms.add(syn);
        });
      }
    });

    const escapedWords = Array.from(matchTerms)
      .filter(w => w.length >= 2)
      .map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    if (!escapedWords.length) return escapeHtml(text || "");

    const escapedText = escapeHtml(text || "");
    const regex = new RegExp(`(${escapedWords.join("|")})`, "gi");
    return escapedText.replace(regex, '<mark class="search-highlight">$1</mark>');
  }

  const dimensionMetadata = [
    {
      name: "Animasi & Fluiditas",
      icon: "fa-solid fa-wind",
      winner: "Apple iOS / ColorOS",
      analysis: "Physics engine animasi HyperOS meningkat drastis dibanding MIUI, namun ulasan Reddit & Jagat Review mencatat ColorOS dan iOS masih sedikit lebih konsisten tanpa micro-stutter saat load aplikasi berat. Transsion XOS mulai mengejar di seri GT tapi masih ada stutter di seri entry.",
      quote: "POCO X6 Pro animasinya jauh lebih fluid dibanding MIUI 14, tapi kalau dibanding ColorOS atau iOS masih kerasa sedikit frame drop sesekali."
    },
    {
      name: "Kebersihan (Bebas Iklan/Bloat)",
      icon: "fa-solid fa-broom",
      winner: "Nothing OS",
      analysis: "Nothing OS memimpin mutlak dengan Zero Bloatware tanpa promosi sistem sama sekali. HyperOS dan Transsion (Infinix XOS & Tecno HiOS) menjadi dua antarmuka yang paling dikritik warganet karena iklan GetApps dan Palm Store bawaan.",
      quote: "NothingOS claps HyperOS in bloatware, but both Xiaomi and Transsion need manual ADB debloating to feel truly clean."
    },
    {
      name: "Baterai & Termal",
      icon: "fa-solid fa-battery-half",
      winner: "Transsion (Gaming) / ColorOS (Standby)",
      analysis: "Infinix GT 20 Pro & Note 40 Pro dipuji gamer berkat fitur Bypass Charging (daya langsung ke board tanpa panas baterai). Untuk daya tahan standby harian, ColorOS dan Nothing OS mencatat screen-on-time paling stabil.",
      quote: "Bypass charging on XOS is something HyperOS desperately needs for Poco/Redmi gaming. 3 hours Genshin and battery stays 38°C."
    },
    {
      name: "Kustomisasi & UI",
      icon: "fa-solid fa-palette",
      winner: "Samsung One UI",
      analysis: "Samsung Good Lock tetap menjadi standar tertinggi kustomisasi mendalam task manager & quick panel. HyperOS unggul di estetika depth wallpaper lockscreen, sementara Transsion menawarkan fitur unik seperti Mecha RGB Loop dan Social Turbo.",
      quote: "I never said HyperOS isn't customisable, I just said Good Lock on OneUI is on another level for system-wide tweaks."
    },
    {
      name: "Stabilitas & Minim Bug",
      icon: "fa-solid fa-bug-slash",
      winner: "Apple iOS / Samsung One UI",
      analysis: "HyperOS masih menuai keluhan seputar delay notifikasi WhatsApp/Gmail akibat battery saver yang kelewat agresif, serta bug UBL kuis level akun. One UI dan iOS dinilai warganet paling minim gangguan harian.",
      quote: "HyperOS has aggressive RAM killing that delays notifications until you open the app, OneUI handles background sleep much better."
    },
    {
      name: "Ekosistem & Fitur",
      icon: "fa-solid fa-network-wired",
      winner: "Xiaomi HyperOS (IoT) / Apple (Integrasi)",
      analysis: "Xiaomi memimpin telak di dunia Android lewat HyperConnect (ratusan IoT rumah tangga, tablet interkoneksi, hingga EV SU7). Transsion masih fokus pada fitur esensial seperti clone apps dan wireless MagCharge.",
      quote: "Redmi Note 13 Pro dengan HyperOS terintegrasi mulus ke TV, tablet, dan TWS saya, ekosistem Xiaomi susah ditandingi brand budget lain."
    }
  ];


  // Initialize Dashboard Modules
  initKPIs();
  initGlobalFocusBar();
  initRadarChart();
  initDimensionInspector();
  initLeaderboard();
  initHeadToHead();
  initProsCons();
  initKeywords();
  initToolbox();
  initSourcesDirectory();
  initPostModal();
  renderFeed();
  setupEventListeners();

  /* -------------------------------------------------------------
   * 1. KPI & Executive Metrics
   * ------------------------------------------------------------- */
  function initKPIs() {
    const meta = window.DASHBOARD_DATA.meta;
    const totalCountEl = document.getElementById("totalFeedbackCount");
    const scoreValEl = document.getElementById("hyperosOverallScoreVal");
    
    if (totalCountEl) totalCountEl.innerText = meta.totalFeedbackAnalyzed.toLocaleString();
    if (scoreValEl) scoreValEl.innerText = meta.hyperosOverallScore + " / 10";
    
    // Sentiment Stacked Bars
    const posBar = document.getElementById("kpiPosBar");
    const neuBar = document.getElementById("kpiNeuBar");
    const negBar = document.getElementById("kpiNegBar");
    if (posBar && neuBar && negBar) {
      posBar.style.width = `${meta.sentimentBreakdown.positive}%`;
      neuBar.style.width = `${meta.sentimentBreakdown.neutral}%`;
      negBar.style.width = `${meta.sentimentBreakdown.negative}%`;
      
      const posText = document.getElementById("kpiPosText");
      const neuText = document.getElementById("kpiNeuText");
      const negText = document.getElementById("kpiNegText");
      if (posText) posText.innerText = `${meta.sentimentBreakdown.positive}% Positif`;
      if (neuText) neuText.innerText = `${meta.sentimentBreakdown.neutral}% Netral`;
      if (negText) negText.innerText = `${meta.sentimentBreakdown.negative}% Negatif`;
    }
  }

  /* -------------------------------------------------------------
   * 2. Interactive Global Command Focus Bar
   * ------------------------------------------------------------- */
  function initGlobalFocusBar() {
    const focusButtons = document.querySelectorAll(".focus-pill-btn");
    focusButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        focusButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const focusKey = btn.dataset.focus;
        state.activeFocus = focusKey;
        state.activeRival = focusKey;
        if (rivalSelect) rivalSelect.value = focusKey;

        if (focusKey !== "all") {
          state.activeDuelOS = focusKey;
          // Switch arena tab button active state
          arenaTabs.forEach(t => {
            if (t.dataset.os === focusKey) t.classList.add("active");
            else t.classList.remove("active");
          });
          renderDuelBoard(focusKey);
          
          const osName = window.DASHBOARD_DATA.osComparisonScores[focusKey]?.name || focusKey;
          showToast(`Fokus Analisis dialihkan ke: ${osName}`, "info");
        } else {
          showToast("Fokus Analisis: Semua Brand & Ekosistem", "info");
        }

        renderFeed();
      });
    });
  }

  /* -------------------------------------------------------------
   * 3. Radar Chart Visualization & Multi-OS Benchmark
   * ------------------------------------------------------------- */
  function initRadarChart() {
    const ctx = document.getElementById("osRadarCanvas");
    if (!ctx) return;

    const data = window.DASHBOARD_DATA;
    const datasets = Object.keys(data.osComparisonScores).map(key => {
      const os = data.osComparisonScores[key];
      const isVisible = state.activeDatasets.includes(key);
      return {
        label: os.name,
        osKey: key,
        data: os.scores,
        fill: true,
        backgroundColor: os.accent,
        borderColor: os.color,
        pointBackgroundColor: os.color,
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: os.color,
        borderWidth: key === "hyperos" ? 3 : (key === "transsion" ? 2.5 : 2),
        hidden: !isVisible
      };
    });

    state.radarChart = new Chart(ctx, {
      type: "radar",
      data: {
        labels: data.radarDimensions,
        datasets: datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        elements: {
          line: { tension: 0.15 }
        },
        scales: {
          r: {
            angleLines: { color: "rgba(255, 255, 255, 0.08)" },
            grid: { color: "rgba(255, 255, 255, 0.06)" },
            pointLabels: {
              color: "#94a3b8",
              font: { family: "'Plus Jakarta Sans', sans-serif", size: 11, weight: 600 }
            },
            ticks: {
              display: false,
              stepSize: 20,
              backdropColor: "transparent"
            },
            suggestedMin: 30,
            suggestedMax: 100
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "rgba(15, 22, 36, 0.95)",
            titleColor: "#ff6900",
            bodyColor: "#f8fafc",
            borderColor: "rgba(255, 255, 255, 0.12)",
            borderWidth: 1,
            padding: 12,
            boxPadding: 6,
            usePointStyle: true,
            callbacks: {
              label: function(context) {
                return ` ${context.dataset.label}: ${context.raw}/100`;
              }
            }
          }
        }
      }
    });

    renderRadarToggles();
  }

  function renderRadarToggles() {
    const container = document.getElementById("radarChipsContainer");
    if (!container) return;

    container.innerHTML = "";
    const osMap = window.DASHBOARD_DATA.osComparisonScores;

    Object.keys(osMap).forEach(key => {
      const os = osMap[key];
      const chip = document.createElement("button");
      chip.className = `os-toggle-chip ${state.activeDatasets.includes(key) ? "active" : ""}`;
      chip.style.setProperty("--os-color", os.color);
      chip.innerHTML = `
        <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:${os.color}"></span>
        ${os.name}
      `;

      chip.addEventListener("click", () => {
        if (state.activeDatasets.includes(key)) {
          if (state.activeDatasets.length > 1) {
            state.activeDatasets = state.activeDatasets.filter(k => k !== key);
          } else {
            showToast("Minimal satu OS harus aktif di radar!", "info");
            return;
          }
        } else {
          state.activeDatasets.push(key);
        }

        chip.classList.toggle("active");

        if (state.radarChart) {
          state.radarChart.data.datasets.forEach(ds => {
            if (ds.osKey === key) {
              ds.hidden = !state.activeDatasets.includes(key);
            }
          });
          state.radarChart.update();
        }
      });

      container.appendChild(chip);
    });
  }

  /* -------------------------------------------------------------
   * 4. Interactive Dimension Deep Dive Inspector
   * ------------------------------------------------------------- */
  /* -------------------------------------------------------------
   * 4. Interactive Dimension Deep Dive Inspector
   * ------------------------------------------------------------- */

  function initDimensionInspector() {
    const tabsContainer = document.getElementById("dimTabsGrid");
    if (!tabsContainer) return;

    const dimensions = window.DASHBOARD_DATA.radarDimensions;
    tabsContainer.innerHTML = dimensions.map((dim, idx) => {
      const meta = dimensionMetadata[idx] || { icon: "fa-solid fa-circle", name: dim };
      return `
        <button class="dim-tab-btn ${idx === state.activeDimensionIndex ? 'active' : ''}" data-dim-idx="${idx}">
          <i class="${meta.icon}" style="color:var(--brand-xiaomi)"></i>
          <span>${dim}</span>
        </button>
      `;
    }).join("");

    tabsContainer.querySelectorAll(".dim-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        tabsContainer.querySelectorAll(".dim-tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.activeDimensionIndex = parseInt(btn.dataset.dimIdx);
        renderDimensionDetail(state.activeDimensionIndex);
      });
    });

    renderDimensionDetail(state.activeDimensionIndex);
  }

  function renderDimensionDetail(dimIdx) {
    const panel = document.getElementById("dimDetailPanel");
    if (!panel) return;

    const dimName = window.DASHBOARD_DATA.radarDimensions[dimIdx];
    const meta = dimensionMetadata[dimIdx];
    const osScores = window.DASHBOARD_DATA.osComparisonScores;

    // Build horizontal comparison bars
    let barsHtml = "";
    Object.keys(osScores).forEach(key => {
      const os = osScores[key];
      const score = os.scores[dimIdx] || 50;
      barsHtml += `
        <div class="dim-bar-row">
          <div class="dim-bar-meta">
            <span style="font-weight:600; color:${os.color};"><i class="fa-solid fa-mobile-screen"></i> ${os.name}</span>
            <span style="font-weight:700; color:#fff;">${score} / 100</span>
          </div>
          <div class="dim-bar-track">
            <div class="dim-bar-fill" style="width:${score}%; background:${os.color};"></div>
          </div>
        </div>
      `;
    });

    panel.innerHTML = `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
          <h4 style="font-size:1rem; font-weight:700; color:#fff; display:flex; align-items:center; gap:0.5rem;">
            <i class="${meta.icon}" style="color:var(--brand-xiaomi)"></i> Perbandingan Pilar: ${dimName}
          </h4>
          <span style="font-size:0.75rem; background:rgba(255,105,0,0.15); color:var(--brand-xiaomi); padding:0.2rem 0.6rem; border-radius:var(--radius-full); font-weight:700;">
            Juara: ${meta.winner}
          </span>
        </div>
        <div class="dim-bars-list">
          ${barsHtml}
        </div>
      </div>

      <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.06); border-radius:var(--radius-sm); padding:1.15rem; display:flex; flex-direction:column; justify-content:space-between; gap:0.85rem;">
        <div>
          <span style="font-size:0.72rem; text-transform:uppercase; font-weight:700; color:var(--text-muted); letter-spacing:0.05em; display:block; margin-bottom:0.4rem;">
            <i class="fa-solid fa-brain"></i> Konsensus & Temuan Riset Komunitas:
          </span>
          <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.55; margin:0;">
            ${meta.analysis}
          </p>
        </div>
        <div style="border-top:1px solid rgba(255,255,255,0.06); padding-top:0.75rem;">
          <div style="font-size:0.72rem; color:var(--brand-xiaomi); font-weight:700; margin-bottom:0.2rem;">
            <i class="fa-solid fa-quote-left"></i> Suara Verbatim Warganet:
          </div>
          <div style="font-size:0.8rem; font-style:italic; color:var(--text-muted); line-height:1.45;">
            "${meta.quote}"
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------------------------------------------------
   * 5. OS Leaderboard Stack
   * ------------------------------------------------------------- */
  function initLeaderboard() {
    const container = document.getElementById("osCardsStack");
    if (!container) return;

    const osData = window.DASHBOARD_DATA.osComparisonScores;
    container.innerHTML = "";

    const sortedKeys = Object.keys(osData).sort((a, b) => osData[b].overallRating - osData[a].overallRating);

    sortedKeys.forEach((key, index) => {
      const os = osData[key];
      const isHyper = key === "hyperos";
      const card = document.createElement("div");
      card.className = `os-score-item ${isHyper ? "selected" : ""}`;
      card.style.setProperty("--os-color", os.color);

      card.innerHTML = `
        <div class="os-header-row">
          <div class="os-name-title">
            <span style="color: ${os.color}; font-size: 1.1rem;"><i class="fa-solid fa-mobile-screen"></i></span>
            <span>${os.name}</span>
            <span class="os-rank-badge">#${index + 1}</span>
          </div>
          <div class="os-overall-score">${os.overallRating} <span style="font-size:0.75rem; color:#94a3b8">/10</span></div>
        </div>
        <p class="os-verdict-text">${os.verdict}</p>
        <div class="os-mini-stats">
          <div><span class="mini-stat-label">Positif: </span><span class="mini-stat-val" style="color:#10b981">${os.sentimentDistribution.positive}%</span></div>
          <div><span class="mini-stat-label">Netral: </span><span class="mini-stat-val" style="color:#f59e0b">${os.sentimentDistribution.neutral}%</span></div>
          <div><span class="mini-stat-label">Negatif: </span><span class="mini-stat-val" style="color:#ef4444">${os.sentimentDistribution.negative}%</span></div>
        </div>
      `;

      card.addEventListener("click", () => {
        container.querySelectorAll(".os-score-item").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        
        if (key !== "hyperos") {
          state.activeDuelOS = key;
          arenaTabs.forEach(t => {
            if (t.dataset.os === key) t.classList.add("active");
            else t.classList.remove("active");
          });
          renderDuelBoard(key);
          const arenaSection = document.getElementById("arenaSection");
          if (arenaSection) arenaSection.scrollIntoView({ behavior: "smooth" });
        }
      });

      container.appendChild(card);
    });
  }

  /* -------------------------------------------------------------
   * 6. Head-to-Head Arena & Duel Persona Simulator
   * ------------------------------------------------------------- */
  function initHeadToHead() {
    arenaTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        arenaTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        state.activeDuelOS = tab.dataset.os;
        state.activeAspectFilter = "all";
        renderDuelBoard(state.activeDuelOS);
      });
    });

    renderDuelBoard(state.activeDuelOS);
  }

  function renderDuelBoard(osKey) {
    const duelContainer = document.getElementById("h2hComparisonBoard");
    if (!duelContainer) return;

    const matrixData = window.DASHBOARD_DATA.headToHeadMatrix[osKey];
    const rivalInfo = window.DASHBOARD_DATA.osComparisonScores[osKey];
    if (!matrixData || !rivalInfo) return;

    const rivalLogoClass = osKey.startsWith("coloros") ? "oppo" : (osKey === "transsion" ? "transsion" : osKey);

    // Calculate match scores based on Persona Simulator
    let hyperScore = 80;
    let rivalScore = 80;
    let matchWinnerTag = "Seimbang";

    if (state.activeDuelPersona === "gamer") {
      if (osKey === "transsion") {
        hyperScore = 85;
        rivalScore = 89;
        matchWinnerTag = "Infinix/Tecno Menang di Bypass Charging & Suhu Gaming!";
      } else {
        hyperScore = 88;
        rivalScore = 78;
        matchWinnerTag = "POCO/HyperOS Menang di Raw Chipset FPS!";
      }
    } else if (state.activeDuelPersona === "clean") {
      if (osKey === "nothingos") {
        hyperScore = 60;
        rivalScore = 95;
        matchWinnerTag = "Nothing OS Menang Telak (Zero Bloatware)!";
      } else if (osKey === "transsion") {
        hyperScore = 65;
        rivalScore = 63;
        matchWinnerTag = "Kedua OS Sama-sama Memiliki Bloatware!";
      } else {
        hyperScore = 65;
        rivalScore = 86;
        matchWinnerTag = "Rival Lebih Bersih dari Iklan Sistem!";
      }
    } else if (state.activeDuelPersona === "longevity") {
      if (osKey === "oneui") {
        hyperScore = 78;
        rivalScore = 94;
        matchWinnerTag = "Samsung Menang Jaminan 7 Tahun OS!";
      } else if (osKey === "transsion") {
        hyperScore = 88;
        rivalScore = 65;
        matchWinnerTag = "Xiaomi Menang 4 Tahun Update vs 1-2 Tahun Transsion!";
      }
    }

    // Filter Aspect Rows
    let filteredAspects = matrixData.winnerAspects;
    if (state.activeAspectFilter === "xiaomi") {
      filteredAspects = filteredAspects.filter(a => a.winner.includes("HyperOS"));
    } else if (state.activeAspectFilter === "rival") {
      filteredAspects = filteredAspects.filter(a => !a.winner.includes("HyperOS") && a.winner !== "Tie" && !a.winner.includes("Sama-sama"));
    } else if (state.activeAspectFilter === "tie") {
      filteredAspects = filteredAspects.filter(a => a.winner === "Tie" || a.winner.includes("Sama-sama"));
    }

    let rowsHtml = filteredAspects.map(item => {
      let badgeClass = "tie";
      if (item.winner.includes("HyperOS")) badgeClass = "xiaomi";
      else if (item.winner !== "Tie" && !item.winner.includes("Sama-sama")) badgeClass = "rival";

      return `
        <tr>
          <td class="aspect-title-cell">
            ${item.aspect}
            ${item.sourceCitation ? `<div style="font-size:0.72rem; color:var(--text-muted); font-weight:normal; margin-top:0.25rem;"><i class="fa-solid fa-flask"></i> ${item.sourceCitation}</div>` : ''}
          </td>
          <td>
            <span class="aspect-winner-badge ${badgeClass}">
              <i class="fa-solid fa-crown"></i> ${item.winner}
            </span>
          </td>
          <td class="aspect-desc-cell">${item.detail}</td>
        </tr>
      `;
    }).join("");

    // Render Verbatim Quotes from Real Netizens
    let quotesHtml = "";
    if (matrixData.verbatimQuotes && matrixData.verbatimQuotes.length > 0) {
      quotesHtml = `
        <div class="h2h-quotes-box">
          <div class="h2h-quotes-header">
            <i class="fa-solid fa-quote-left" style="color:var(--brand-xiaomi)"></i> Suara & Kutipan Asli Warganet (Verbatim Diskusi & Review Lab):
          </div>
          <div class="h2h-quotes-grid">
            ${matrixData.verbatimQuotes.map(q => {
              let sentBadge = q.sentiment === "positive" ? '<span class="post-sentiment-badge positive" style="font-size:0.7rem; padding:0.15rem 0.5rem;"><i class="fa-solid fa-circle-check"></i> Positif</span>' : (q.sentiment === "negative" ? '<span class="post-sentiment-badge negative" style="font-size:0.7rem; padding:0.15rem 0.5rem;"><i class="fa-solid fa-triangle-exclamation"></i> Negatif</span>' : '<span class="post-sentiment-badge neutral" style="font-size:0.7rem; padding:0.15rem 0.5rem;"><i class="fa-solid fa-circle-minus"></i> Netral</span>');
              return `
                <div class="h2h-quote-card">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
                    <div style="font-weight:700; font-size:0.85rem; color:var(--text-primary); display:flex; align-items:center; gap:0.4rem;">
                      <i class="fa-solid fa-user-tag" style="color:var(--brand-xiaomi);"></i> ${q.author}
                    </div>
                    ${sentBadge}
                  </div>
                  <div class="h2h-quote-text">"${q.quote}"</div>
                  <div class="h2h-quote-footer">
                    <span style="color:var(--text-muted); font-size:0.74rem;">${q.platform}</span>
                    <a href="${q.url}" target="_blank" rel="noopener noreferrer" class="source-citation-pill" style="margin:0; padding:0.15rem 0.5rem;" title="Lihat thread diskusi asli">
                      <i class="fa-solid fa-arrow-up-right-from-square"></i> Cek Sumber Asli
                    </a>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    // Render Sources for this specific Duel
    let sourcesPillsHtml = "";
    if (matrixData.sources && matrixData.sources.length > 0) {
      sourcesPillsHtml = matrixData.sources.map(src => `
        <a href="${src.url}" target="_blank" rel="noopener noreferrer" class="source-citation-pill" title="${src.type}: ${src.title}">
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
          <strong>${src.name}:</strong> ${src.title}
        </a>
      `).join("");
    }

    duelContainer.innerHTML = `
      <div class="h2h-header-duel">
        <div class="fighter-side">
          <div class="fighter-logo xiaomi"><i class="fa-solid fa-bolt"></i></div>
          <div>
            <h4 class="fighter-title">Xiaomi HyperOS</h4>
            <div class="fighter-subtitle">Fluid, HyperConnect, Bang-for-buck</div>
          </div>
        </div>

        <div class="duel-vs-badge">VS</div>

        <div class="fighter-side" style="flex-direction:row-reverse; text-align:right;">
          <div class="fighter-logo ${rivalLogoClass}"><i class="fa-solid ${osKey === 'transsion' ? 'fa-bolt-lightning' : 'fa-mobile-screen'}"></i></div>
          <div>
            <h4 class="fighter-title">${rivalInfo.name}</h4>
            <div class="fighter-subtitle">${rivalInfo.brand}</div>
          </div>
        </div>
      </div>

      <!-- Interactive Duel Simulator & Persona Tuner -->
      <div class="duel-simulator-bar">
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">
            <i class="fa-solid fa-gamepad" style="color:#06b6d4"></i> Simulasi Profil Pengguna:
          </span>
          <div class="sim-presets-group">
            <button class="sim-preset-btn ${state.activeDuelPersona === 'balanced' ? 'active' : ''}" data-persona="balanced">⚖️ Seimbang</button>
            <button class="sim-preset-btn ${state.activeDuelPersona === 'gamer' ? 'active' : ''}" data-persona="gamer">🎮 Gamer Budget (Bypass Charging)</button>
            <button class="sim-preset-btn ${state.activeDuelPersona === 'clean' ? 'active' : ''}" data-persona="clean">🛡️ Bebas Iklan & Notifikasi</button>
            <button class="sim-preset-btn ${state.activeDuelPersona === 'longevity' ? 'active' : ''}" data-persona="longevity">📱 Jangka Panjang (Update OS)</button>
          </div>
        </div>
        <div class="sim-score-meter">
          <span style="font-size:0.8rem; color:var(--text-secondary);">${matchWinnerTag}</span>
          <div class="match-score-badge">${hyperScore} vs ${rivalScore}</div>
        </div>
      </div>

      <div class="h2h-verdict-banner">
        <div class="verdict-icon"><i class="fa-solid fa-comments"></i></div>
        <div class="verdict-text">
          <strong>Konsensus Warganet:</strong> ${matrixData.internetVerdict}
          ${matrixData.sampleMeta ? `<div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.4rem;"><i class="fa-solid fa-database" style="color:var(--brand-xiaomi)"></i> Basis Data: ${matrixData.sampleMeta}</div>` : ''}
        </div>
      </div>

      <div style="margin-top:1.25rem;">
        <div class="aspect-filter-row">
          <span style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">Filter Aspek:</span>
          <button class="aspect-filter-btn ${state.activeAspectFilter === 'all' ? 'active' : ''}" data-filter="all">Semua Aspek (${matrixData.winnerAspects.length})</button>
          <button class="aspect-filter-btn ${state.activeAspectFilter === 'xiaomi' ? 'active' : ''}" data-filter="xiaomi">HyperOS Menang</button>
          <button class="aspect-filter-btn ${state.activeAspectFilter === 'rival' ? 'active' : ''}" data-filter="rival">Rival Menang</button>
          <button class="aspect-filter-btn ${state.activeAspectFilter === 'tie' ? 'active' : ''}" data-filter="tie">Seimbang</button>
        </div>

        <div style="overflow-x: auto;">
          <table class="h2h-aspect-table">
            <thead>
              <tr>
                <th>Aspek Evaluasi & Riset</th>
                <th>Pemenang</th>
                <th>Analisis & Feedback Komunitas</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>

      ${quotesHtml}

      <div class="h2h-sources-box">
        <div class="h2h-sources-header">
          <i class="fa-solid fa-book-bookmark" style="color:var(--brand-xiaomi)"></i> Sumber Diskusi Riil & Pengujian Terverifikasi:
        </div>
        <div class="h2h-sources-pills">
          ${sourcesPillsHtml}
        </div>
      </div>
    `;

    // Attach event listeners for persona buttons
    duelContainer.querySelectorAll(".sim-preset-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeDuelPersona = btn.dataset.persona;
        renderDuelBoard(osKey);
      });
    });

    // Attach event listeners for aspect filters
    duelContainer.querySelectorAll(".aspect-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeAspectFilter = btn.dataset.filter;
        renderDuelBoard(osKey);
      });
    });
  }

  /* -------------------------------------------------------------
   * 7. Pros & Cons (Suara Warganet)
   * ------------------------------------------------------------- */
  function initProsCons() {
    const prosList = document.getElementById("hyperosProsList");
    const consList = document.getElementById("hyperosConsList");
    if (!prosList || !consList) return;

    const data = window.DASHBOARD_DATA.hyperosProsCons;

    prosList.innerHTML = data.pros.map(pro => `
      <div class="pc-card-item pro-card" data-category="${pro.category}" style="cursor:pointer;" title="Klik untuk memfilter ulasan kategori ini">
        <div class="pc-item-top">
          <div class="pc-item-title">${pro.title}</div>
          <span class="pc-metric-pill pro">${pro.metric}</span>
        </div>
        <p class="pc-item-desc">${pro.desc}</p>
        <div style="font-size:0.74rem; color:var(--sentiment-pos); margin-top:0.4rem; font-weight:600;">
          <i class="fa-solid fa-filter"></i> Filter Feed Diskusi Ini ↗
        </div>
      </div>
    `).join("");

    consList.innerHTML = data.cons.map(con => `
      <div class="pc-card-item con-card" data-category="${con.category}" style="cursor:pointer;" title="Klik untuk memfilter ulasan keluhan ini">
        <div class="pc-item-top">
          <div class="pc-item-title">${con.title}</div>
          <span class="pc-metric-pill con">${con.metric}</span>
        </div>
        <p class="pc-item-desc">${con.desc}</p>
        <div style="font-size:0.74rem; color:var(--sentiment-neg); margin-top:0.4rem; font-weight:600;">
          <i class="fa-solid fa-filter"></i> Filter Feed Keluhan Ini ↗
        </div>
      </div>
    `).join("");

    // Clicking a card filters the community feed below
    document.querySelectorAll(".pc-card-item").forEach(card => {
      card.addEventListener("click", () => {
        const cat = card.dataset.category;
        state.activeCategory = cat;
        categoryPills.forEach(p => {
          if (p.dataset.cat === cat) p.classList.add("active");
          else p.classList.remove("active");
        });
        renderFeed();
        const feedSection = document.getElementById("feedSection");
        if (feedSection) feedSection.scrollIntoView({ behavior: "smooth" });
        showToast(`Feed difilter berdasarkan isu: ${card.querySelector('.pc-item-title').innerText}`, "info");
      });
    });
  }

  /* -------------------------------------------------------------
   * 8. Community Live Feed
   * ------------------------------------------------------------- */
  function renderFeed() {
    if (!feedContainer) return;

    let posts = [...state.communityFeed];
    const isSearching = state.searchQuery && state.searchQuery.trim().length > 0;
    const query = isSearching ? state.searchQuery.toLowerCase().trim() : "";

    // Show/hide Clear button
    if (clearSearchBtn) {
      clearSearchBtn.style.display = isSearching ? "flex" : "none";
    }

    // Update active state on Quick Tag chips
    if (quickSearchTags) {
      quickSearchTags.querySelectorAll(".quick-tag-chip").forEach(chip => {
        const chipVal = chip.dataset.search.toLowerCase();
        if (isSearching && query.includes(chipVal)) {
          chip.classList.add("active");
        } else {
          chip.classList.remove("active");
        }
      });
    }

    // 1. Apply Smart Search Query across all 739 posts
    if (isSearching) {
      const tokens = query.split(/\s+/).filter(Boolean);
      posts = posts.filter(p => {
        const haystack = [
          p.title || "",
          p.content || "",
          p.device || "",
          p.author || "",
          p.osComparison || "",
          p.category || "",
          p.platform || "",
          (p.tags || []).join(" ")
        ].join(" ").toLowerCase();

        return tokens.every(token => {
          const candidates = searchSynonymMap[token] || [token];
          return candidates.some(cand => haystack.includes(cand));
        });
      });
    }

    // 2. Filter by Category
    if (state.activeCategory !== "all") {
      posts = posts.filter(p => p.category === state.activeCategory);
    }

    // 3. Filter by Sentiment
    if (state.activeSentiment !== "all") {
      posts = posts.filter(p => p.sentiment === state.activeSentiment);
    }

    // 4. Filter by Platform
    if (state.activePlatform !== "all") {
      posts = posts.filter(p => p.platform === state.activePlatform);
    }

    // 5. Filter by Rival Mention
    if (state.activeRival !== "all") {
      const r = state.activeRival.toLowerCase();
      if (r === "transsion") {
        posts = posts.filter(p => 
          (p.osComparison && p.osComparison.toLowerCase().includes("transsion")) || 
          (p.content + " " + p.title + " " + (p.device || "")).toLowerCase().includes("infinix") || 
          (p.content + " " + p.title + " " + (p.device || "")).toLowerCase().includes("tecno") ||
          (p.content + " " + p.title).toLowerCase().includes("xos") ||
          (p.content + " " + p.title).toLowerCase().includes("hios")
        );
      } else if (r === "oneui") {
        posts = posts.filter(p => 
          (p.osComparison && p.osComparison.toLowerCase().includes("samsung")) || 
          (p.content + " " + p.title).toLowerCase().includes("one ui") || 
          (p.content + " " + p.title).toLowerCase().includes("samsung")
        );
      } else if (r === "coloros_oxygenos") {
        posts = posts.filter(p => 
          (p.osComparison && p.osComparison.toLowerCase().includes("coloros")) || 
          (p.content + " " + p.title).toLowerCase().includes("coloros") || 
          (p.content + " " + p.title).toLowerCase().includes("oxygenos") ||
          (p.content + " " + p.title).toLowerCase().includes("oppo") ||
          (p.content + " " + p.title).toLowerCase().includes("oneplus")
        );
      } else if (r === "nothingos") {
        posts = posts.filter(p => (p.content + " " + p.title).toLowerCase().includes("nothing"));
      } else if (r === "ios") {
        posts = posts.filter(p => 
          (p.osComparison && p.osComparison.toLowerCase().includes("apple")) || 
          (p.content + " " + p.title).toLowerCase().includes("ios") || 
          (p.content + " " + p.title).toLowerCase().includes("iphone") ||
          (p.content + " " + p.title).toLowerCase().includes("ipad")
        );
      }
    }

    // 6. Sort
    if (state.sortBy === "upvotes") {
      posts.sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0));
    }

    // 7. Update feedCountBadge
    if (feedCountBadge) {
      if (isSearching) {
        feedCountBadge.innerHTML = `<i class="fa-solid fa-magnifying-glass" style="color:var(--brand-xiaomi)"></i> Ditemukan <strong>${posts.length}</strong> ulasan untuk &ldquo;${escapeHtml(state.searchQuery)}&rdquo;`;
      } else {
        feedCountBadge.innerText = `${posts.length} Diskusi Ditemukan`;
      }
    }

    // 8. Handle Empty Results
    if (posts.length === 0) {
      feedContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1.5rem; background: rgba(255, 255, 255, 0.02); border: 1px dashed rgba(255, 255, 255, 0.1); border-radius: var(--radius-lg); margin: 1rem 0;">
          <i class="fa-solid fa-folder-open" style="font-size: 2.8rem; margin-bottom: 1rem; color: var(--text-muted); opacity: 0.6; display: block;"></i>
          <h4 style="color: #fff; font-size: 1.15rem; font-weight: 700; margin-bottom: 0.5rem;">Tidak ada ulasan yang sesuai dengan kriteria</h4>
          <p style="font-size: 0.88rem; color: var(--text-secondary); max-width: 520px; margin: 0 auto 1.5rem auto; line-height: 1.6;">
            ${isSearching ? `Kata kunci &ldquo;<strong>${escapeHtml(state.searchQuery)}</strong>&rdquo; tidak ditemukan pada filter aktif.` : 'Tidak ada ulasan yang sesuai pada filter saat ini.'}
          </p>
          <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
            <button class="btn btn-primary" id="resetAllFiltersBtn" style="padding: 0.55rem 1.25rem; font-size: 0.84rem;">
              <i class="fa-solid fa-rotate-left"></i> Reset Filter &amp; Cari di Seluruh 739 Ulasan
            </button>
          </div>
        </div>
      `;

      const resetBtn = document.getElementById("resetAllFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.searchQuery = "";
          state.activeCategory = "all";
          state.activeSentiment = "all";
          state.activePlatform = "all";
          state.activeRival = "all";
          state.displayLimit = 12;
          if (searchInput) searchInput.value = "";
          if (sentimentSelect) sentimentSelect.value = "all";
          if (platformSelect) platformSelect.value = "all";
          if (rivalSelect) rivalSelect.value = "all";
          categoryPills.forEach(p => p.classList.remove("active"));
          const firstCat = document.querySelector('.cat-chip[data-cat="all"], .category-pill[data-cat="all"]');
          if (firstCat) firstCat.classList.add("active");
          renderFeed();
        });
      }

      if (loadMoreWrapper) loadMoreWrapper.innerHTML = "";
      return;
    }

    // 9. Render Cards with Highlighting
    const displayedPosts = posts.slice(0, state.displayLimit);
    feedContainer.innerHTML = displayedPosts.map(post => {
      const isUpvoted = state.upvotedPosts.has(post.id);
      const sentimentLabel = post.sentiment === "positive" ? "Positif" : (post.sentiment === "negative" ? "Keluhan / Negatif" : "Campuran / Netral");
      const tagsHtml = (post.tags || []).map(t => `<span class="feed-tag-pill">${escapeHtml(t)}</span>`).join("");

      // Platform Icon
      let platformIcon = "fa-solid fa-hashtag";
      if (post.platform === "reddit") platformIcon = "fa-brands fa-reddit";
      else if (post.platform === "lemmy") platformIcon = "fa-solid fa-lemon";
      else if (post.platform === "stackexchange") platformIcon = "fa-brands fa-stack-overflow";
      else if (post.platform === "mastodon") platformIcon = "fa-brands fa-mastodon";
      else if (post.platform === "media_review") platformIcon = "fa-solid fa-flask";

      // Device badge & OS Comp badge
      const deviceBadge = post.device ? `<span class="feed-device-badge"><i class="fa-solid fa-mobile"></i> ${escapeHtml(post.device)}</span>` : "";
      const osCompBadge = post.osComparison ? `<span class="feed-os-badge"><i class="fa-solid fa-code-compare"></i> vs ${escapeHtml(post.osComparison)}</span>` : "";

      const sourceLinkHtml = post.sourceUrl ? `
        <a href="${post.sourceUrl}" target="_blank" rel="noopener noreferrer" class="feed-source-link" title="Buka tautan asli di ${post.platform}">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Sumber
        </a>
      ` : "";

      const highlightedTitle = highlightSearchTerms(post.title, state.searchQuery);
      const highlightedContent = highlightSearchTerms(post.content, state.searchQuery);

      return `
        <div class="glass-card feed-card" data-id="${post.id}">
          <div class="feed-card-header">
            <div class="feed-author-meta">
              <div class="feed-avatar"><i class="${platformIcon}"></i></div>
              <div>
                <div class="feed-author-name">${escapeHtml(post.author)}</div>
                <div class="feed-source-badge">${escapeHtml(post.sourceBadge)} • ${escapeHtml(post.date)}</div>
              </div>
            </div>
            <div class="feed-meta-badges">
              ${deviceBadge}
              ${osCompBadge}
              <span class="feed-verbatim-badge" title="Data hasil crawling apa adanya dari internet"><i class="fa-solid fa-check-double"></i> Crawl Asli</span>
            </div>
          </div>

          <h4 class="feed-card-title">${highlightedTitle}</h4>
          <p class="feed-card-content">${highlightedContent}</p>

          <div class="feed-tags-wrap">
            ${tagsHtml}
          </div>

          <div class="feed-card-footer">
            <div class="feed-sentiment-badge ${post.sentiment}">
              <i class="fa-solid ${post.sentiment === 'positive' ? 'fa-circle-check' : (post.sentiment === 'negative' ? 'fa-triangle-exclamation' : 'fa-circle-half-stroke')}"></i>
              ${sentimentLabel}
            </div>

            <div class="feed-actions-group">
              ${sourceLinkHtml}
              <button class="upvote-btn ${isUpvoted ? 'active' : ''}" data-id="${post.id}" title="Upvote feedback ini">
                <i class="fa-solid fa-heart"></i>
                <span class="upvote-count">${post.upvotes + (isUpvoted ? 1 : 0)}</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    // Load More Visibility & Button rendering
    if (loadMoreWrapper) {
      if (state.displayLimit >= posts.length) {
        loadMoreWrapper.innerHTML = "";
      } else {
        loadMoreWrapper.innerHTML = `
          <button class="btn btn-secondary" id="dynamicLoadMoreBtn" style="padding: 0.75rem 1.75rem; border-radius: var(--radius-full); font-size: 0.88rem; display: inline-flex; align-items: center; gap: 0.5rem; cursor: pointer;">
            <i class="fa-solid fa-arrows-rotate"></i> Muat Lebih Banyak Ulasan (${posts.length - state.displayLimit} lagi tersisa)
          </button>
        `;
        const dBtn = document.getElementById("dynamicLoadMoreBtn");
        if (dBtn) {
          dBtn.addEventListener("click", () => {
            state.displayLimit += 12;
            renderFeed();
          });
        }
      }
    }

    // Attach card click for modal preview
    feedContainer.querySelectorAll(".feed-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest(".upvote-btn")) return;
        const postId = card.dataset.id;
        openPostModal(postId);
      });
    });

    // Attach Upvote listeners
    feedContainer.querySelectorAll(".upvote-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const postId = btn.dataset.id;
        if (state.upvotedPosts.has(postId)) {
          state.upvotedPosts.delete(postId);
        } else {
          state.upvotedPosts.add(postId);
        }
        localStorage.setItem("hyperpulse_upvotes", JSON.stringify([...state.upvotedPosts]));
        
        const countSpan = btn.querySelector(".upvote-count");
        let currentCount = parseInt(countSpan.innerText);
        if (state.upvotedPosts.has(postId)) {
          btn.classList.add("active");
          countSpan.innerText = currentCount + 1;
          showToast("Terima kasih! Upvote Anda telah dicatat.", "success");
        } else {
          btn.classList.remove("active");
          countSpan.innerText = currentCount - 1;
        }
      });
    });
  }

  function initPostModal() {
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closePostModal);
    }
    if (postModalOverlay) {
      postModalOverlay.addEventListener("click", (e) => {
        if (e.target === postModalOverlay) closePostModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && postModalOverlay && postModalOverlay.classList.contains("active")) {
        closePostModal();
      }
    });
  }

  function openPostModal(postId) {
    const post = state.communityFeed.find(p => p.id === postId);
    if (!post || !modalBodyContainer || !postModalOverlay) return;

    const sentimentLabel = post.sentiment === "positive" ? "Positif" : (post.sentiment === "negative" ? "Keluhan / Negatif" : "Campuran / Netral");
    const tagsHtml = (post.tags || []).map(t => `<span class="feed-tag-pill" style="font-size:0.8rem; padding:0.3rem 0.7rem;">${t}</span>`).join(" ");

    modalBodyContainer.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem; padding-right:2.5rem;">
        <div>
          <div style="font-size:1.15rem; font-weight:800; color:#fff; display:flex; align-items:center; gap:0.5rem;">
            ${post.author}
          </div>
          <div style="font-size:0.8rem; color:var(--text-muted); margin-top:0.2rem;">
            ${post.sourceBadge} • ${post.date}
          </div>
        </div>
        <div class="feed-sentiment-badge ${post.sentiment}">
          <i class="fa-solid ${post.sentiment === 'positive' ? 'fa-circle-check' : (post.sentiment === 'negative' ? 'fa-triangle-exclamation' : 'fa-circle-half-stroke')}"></i>
          ${sentimentLabel}
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.25rem;">
        ${post.device ? `<span class="feed-device-badge"><i class="fa-solid fa-mobile"></i> ${post.device}</span>` : ''}
        ${post.osComparison ? `<span class="feed-os-badge"><i class="fa-solid fa-code-compare"></i> vs ${post.osComparison}</span>` : ''}
        <span class="feed-verbatim-badge"><i class="fa-solid fa-check-double"></i> Crawl Data Otentik</span>
      </div>

      <h3 style="font-size:1.25rem; font-weight:700; color:#fff; line-height:1.4; margin-bottom:1rem;">
        ${post.title}
      </h3>

      <div class="modal-content-body">
        ${escapeHtml(post.content)}
      </div>

      <div style="margin-top:1.25rem;">
        ${tagsHtml}
      </div>

      <div class="modal-footer-actions">
        <button id="copyModalQuoteBtn" class="btn btn-secondary" style="font-size:0.82rem; padding:0.45rem 1rem;">
          <i class="fa-solid fa-copy"></i> Salin Kutipan
        </button>

        ${post.sourceUrl ? `
          <a href="${post.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size:0.82rem; padding:0.45rem 1rem;">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Buka Diskusi Asli di ${post.platform.toUpperCase()}
          </a>
        ` : ''}
      </div>
    `;

    postModalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";

    const copyBtn = document.getElementById("copyModalQuoteBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(`"${post.content}" — ${post.author} (${post.sourceUrl || ''})`);
        copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Tersalin!';
        setTimeout(() => {
          copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Salin Kutipan';
        }, 2000);
      });
    }
  }

  function closePostModal() {
    if (postModalOverlay) postModalOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  /* -------------------------------------------------------------
   * 10. Trending Keywords
   * ------------------------------------------------------------- */
  function initKeywords() {
    const list = document.getElementById("keywordsList");
    if (!list) return;

    const keywords = window.DASHBOARD_DATA.trendingKeywords;
    list.innerHTML = keywords.map(kw => `
      <div class="keyword-item" data-tag="${kw.tag}" style="cursor:pointer;" title="Klik untuk memfilter ulasan dengan tag ini">
        <span class="kw-tag">${kw.tag}</span>
        <div class="kw-stat-box">
          <span class="kw-mentions">${kw.mentions} ulasan</span>
          <span class="kw-sentiment-pill ${kw.sentiment}">${kw.sentiment === 'positive' ? 'Positif' : (kw.sentiment === 'negative' ? 'Keluhan' : 'Netral')}</span>
        </div>
      </div>
    `).join("");

    list.querySelectorAll(".keyword-item").forEach(item => {
      item.addEventListener("click", () => {
        const tag = item.dataset.tag.toLowerCase();
        state.searchQuery = tag;
        if (searchInput) searchInput.value = tag;
        renderFeed();
        const feedSection = document.getElementById("feedSection");
        if (feedSection) feedSection.scrollIntoView({ behavior: "smooth" });
        showToast(`Memfilter feed untuk kata kunci: ${tag}`, "info");
      });
    });
  }

  /* -------------------------------------------------------------
   * 11. Debloat & Optimization Toolbox
   * ------------------------------------------------------------- */
  function initToolbox() {
    const container = document.getElementById("toolboxList");
    if (!container) return;

    const tools = window.DASHBOARD_DATA.debloatToolkit;
    container.innerHTML = tools.map(tool => `
      <div class="tool-card">
        <div class="tool-top">
          <div class="tool-title">${tool.title}</div>
          <span class="tool-type-badge ${tool.type}">${tool.type.toUpperCase()}</span>
        </div>
        <p class="tool-desc">${tool.desc}</p>
        <div class="tool-code-box">
          <code>${escapeHtml(tool.command)}</code>
          <button class="tool-copy-btn" data-copy="${escapeHtml(tool.command)}" title="Salin perintah">
            <i class="fa-solid fa-copy"></i>
          </button>
        </div>
      </div>
    `).join("");

    container.querySelectorAll(".tool-copy-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const text = btn.dataset.copy;
        navigator.clipboard.writeText(text);
        btn.innerHTML = '<i class="fa-solid fa-check"></i>';
        showToast("Perintah berhasil disalin ke clipboard!", "success");
        setTimeout(() => {
          btn.innerHTML = '<i class="fa-solid fa-copy"></i>';
        }, 2000);
      });
    });
  }

  /* -------------------------------------------------------------
   * 12. Sources Directory
   * ------------------------------------------------------------- */
  function initSourcesDirectory() {
    const grid = document.getElementById("sourcesGrid");
    if (!grid) return;

    const sources = window.DASHBOARD_DATA.sourcesDirectory;
    grid.innerHTML = sources.map(src => `
      <div class="source-card">
        <div class="src-card-header">
          <div class="src-name-wrap">
            <span class="src-icon"><i class="fa-solid fa-globe"></i></span>
            <div>
              <div class="src-name">${src.name}</div>
              <div class="src-category">${src.category}</div>
            </div>
          </div>
          <span class="src-type-badge">${src.type}</span>
        </div>
        <p class="src-desc">${src.desc}</p>
        <div class="src-footer">
          <span class="src-meta-tag"><i class="fa-solid fa-database"></i> ${src.sampleSize}</span>
          <a href="${src.url}" target="_blank" rel="noopener noreferrer" class="src-link">
            Buka Sumber <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    `).join("");
  }

  /* -------------------------------------------------------------
   * 13. Event Listeners & Interactive Handlers
   * ------------------------------------------------------------- */
  function setupEventListeners() {
    // Search input with debounce and Enter support
    if (searchInput) {
      let debounceTimer = null;
      searchInput.addEventListener("input", (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          state.searchQuery = e.target.value.trim();
          state.displayLimit = 12;
          renderFeed();
        }, 150);
      });

      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          clearTimeout(debounceTimer);
          state.searchQuery = searchInput.value.trim();
          state.displayLimit = 12;
          renderFeed();
        }
      });
    }

    // Clear search button
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", () => {
        state.searchQuery = "";
        state.displayLimit = 12;
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        renderFeed();
      });
    }

    // Quick Search Suggestions
    if (quickSearchTags) {
      quickSearchTags.querySelectorAll(".quick-tag-chip").forEach(chip => {
        chip.addEventListener("click", () => {
          const val = chip.dataset.search;
          if (searchInput) searchInput.value = val;
          state.searchQuery = val;
          state.displayLimit = 12;
          renderFeed();
        });
      });
    }

    // Rival select
    if (rivalSelect) {
      rivalSelect.addEventListener("change", (e) => {
        state.activeRival = e.target.value;
        state.displayLimit = 12;
        renderFeed();
      });
    }

    // Sentiment select
    if (sentimentSelect) {
      sentimentSelect.addEventListener("change", (e) => {
        state.activeSentiment = e.target.value;
        state.displayLimit = 12;
        renderFeed();
      });
    }

    // Platform select
    if (platformSelect) {
      platformSelect.addEventListener("change", (e) => {
        state.activePlatform = e.target.value;
        state.displayLimit = 12;
        renderFeed();
      });
    }

    // Sort select
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        renderFeed();
      });
    }

    // Category chips
    categoryPills.forEach(pill => {
      pill.addEventListener("click", () => {
        categoryPills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        state.activeCategory = pill.dataset.cat || "all";
        state.displayLimit = 12;
        renderFeed();
      });
    });

    // Load more button handled dynamically inside renderFeed()

    // Export dataset
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const jsonStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(window.DASHBOARD_DATA, null, 2));
        const dlAnchor = document.createElement("a");
        dlAnchor.setAttribute("href", jsonStr);
        dlAnchor.setAttribute("download", `hyperpulse_sentiment_dataset_${new Date().toISOString().slice(0, 10)}.json`);
        document.body.appendChild(dlAnchor);
        dlAnchor.click();
        dlAnchor.remove();
        showToast("Dataset lengkap berhasil diexport!", "success");
      });
    }

    // Feedback modal trigger
    if (openFeedbackModalBtn) {
      openFeedbackModalBtn.addEventListener("click", () => {
        showToast("Form penambahan ulasan komunitas aktif. Silakan pilih opsi sumber untuk berkontribusi.", "info");
      });
    }
  }

  /* -------------------------------------------------------------
   * 14. UI Helper Functions
   * ------------------------------------------------------------- */
  function showToast(msg, type = "info") {
    let container = document.getElementById("toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.style.cssText = "position:fixed; bottom:24px; right:24px; z-index:10000; display:flex; flex-direction:column; gap:8px;";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `custom-toast ${type}`;
    let icon = "fa-solid fa-circle-info";
    let bg = "rgba(15, 23, 42, 0.95)";
    let border = "rgba(255, 255, 255, 0.15)";
    let color = "#38bdf8";

    if (type === "success") {
      icon = "fa-solid fa-circle-check";
      color = "#10b981";
      border = "rgba(16, 185, 129, 0.4)";
    } else if (type === "warning") {
      icon = "fa-solid fa-triangle-exclamation";
      color = "#f59e0b";
      border = "rgba(245, 158, 11, 0.4)";
    }

    toast.style.cssText = `background:${bg}; border:1px solid ${border}; color:#fff; padding:12px 18px; border-radius:12px; font-size:13px; font-weight:600; display:flex; align-items:center; gap:10px; box-shadow:0 10px 30px rgba(0,0,0,0.5); backdrop-filter:blur(10px); animation:toastIn 0.3s ease;`;
    toast.innerHTML = `<i class="${icon}" style="color:${color}; font-size:16px;"></i> <span>${msg}</span>`;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
});
