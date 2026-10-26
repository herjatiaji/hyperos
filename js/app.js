/**
 * HyperPulse - Application Controller & Interactive Logic
 * Handles Chart.js visualization, real-time filtering, user upvoting,
 * Head-to-Head arena switching, feedback modal, and clipboard utilities.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Ensure data exists
  if (!window.DASHBOARD_DATA) {
    console.error("Dashboard data not loaded.");
    return;
  }

  const state = {
    activeCategory: "all",
    activeSentiment: "all",
    activePlatform: "all",
    searchQuery: "",
    sortBy: "upvotes",
    displayLimit: 12,
    activeDuelOS: "oneui",
    radarChart: null,
    activeDatasets: ["hyperos", "oneui", "coloros_oxygenos", "transsion", "nothingos"],
    communityFeed: [...window.DASHBOARD_DATA.communityPosts],
    upvotedPosts: new Set(JSON.parse(localStorage.getItem("hyperpulse_upvotes") || "[]"))
  };

  // DOM Elements
  const feedContainer = document.getElementById("feedCardsGrid");
  const feedCountBadge = document.getElementById("feedCountBadge");
  const searchInput = document.getElementById("feedSearchInput");
  const sentimentSelect = document.getElementById("sentimentFilterSelect");
  const platformSelect = document.getElementById("platformFilterSelect");
  const sortSelect = document.getElementById("sortFilterSelect");
  const categoryChips = document.querySelectorAll(".cat-chip");
  const arenaTabs = document.querySelectorAll(".arena-tab-btn");
  const toastContainer = document.getElementById("toastContainer");

  // Initialize all modules
  initKPIs();
  initRadarChart();
  initLeaderboard();
  initHeadToHead();
  initProsCons();
  initKeywords();
  initToolbox();
  initSourcesDirectory();
  renderFeed();
  setupEventListeners();

  /* -------------------------------------------------------------
   * 1. KPI & Hero Metrics
   * ------------------------------------------------------------- */
  function initKPIs() {
    const meta = window.DASHBOARD_DATA.meta;
    document.getElementById("totalFeedbackCount").innerText = meta.totalFeedbackAnalyzed.toLocaleString();
    document.getElementById("hyperosOverallScoreVal").innerText = meta.hyperosOverallScore + " / 10";
    
    // Sentiment Bars
    const posBar = document.getElementById("kpiPosBar");
    const neuBar = document.getElementById("kpiNeuBar");
    const negBar = document.getElementById("kpiNegBar");
    if (posBar && neuBar && negBar) {
      posBar.style.width = `${meta.sentimentBreakdown.positive}%`;
      neuBar.style.width = `${meta.sentimentBreakdown.neutral}%`;
      negBar.style.width = `${meta.sentimentBreakdown.negative}%`;
      
      document.getElementById("kpiPosText").innerText = `${meta.sentimentBreakdown.positive}% Positif`;
      document.getElementById("kpiNeuText").innerText = `${meta.sentimentBreakdown.neutral}% Netral`;
      document.getElementById("kpiNegText").innerText = `${meta.sentimentBreakdown.negative}% Negatif`;
    }
  }

  /* -------------------------------------------------------------
   * 2. Radar Chart Visualization (Chart.js)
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
        borderWidth: key === "hyperos" ? 3 : 2,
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
          line: { tension: 0.1 }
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

        // Update Chart
        state.radarChart.data.datasets.forEach(ds => {
          ds.hidden = !state.activeDatasets.includes(ds.osKey);
        });
        state.radarChart.update();
        renderRadarToggles();
      });

      container.appendChild(chip);
    });
  }

  /* -------------------------------------------------------------
   * 3. OS Leaderboard Cards
   * ------------------------------------------------------------- */
  function initLeaderboard() {
    const container = document.getElementById("osCardsStack");
    if (!container) return;

    const osData = window.DASHBOARD_DATA.osComparisonScores;
    container.innerHTML = "";

    // Sort by overallRating descending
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
        // Highlight in radar chart
        if (!state.activeDatasets.includes(key)) {
          state.activeDatasets.push(key);
          state.radarChart.data.datasets.forEach(ds => {
            ds.hidden = !state.activeDatasets.includes(ds.osKey);
          });
          state.radarChart.update();
          renderRadarToggles();
        }
        document.querySelectorAll(".os-score-item").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        showToast(`Memfokuskan data ${os.name}`, "info");
      });

      container.appendChild(card);
    });
  }

  /* -------------------------------------------------------------
   * 4. Head-to-Head Arena Duel
   * ------------------------------------------------------------- */
  function initHeadToHead() {
    arenaTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        arenaTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        state.activeDuelOS = tab.dataset.os;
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

    const rivalLogoClass = osKey.startsWith("coloros") ? "oppo" : osKey;

    let rowsHtml = "";
    matrixData.winnerAspects.forEach(item => {
      let badgeClass = "tie";
      if (item.winner.includes("HyperOS")) badgeClass = "xiaomi";
      else if (item.winner !== "Tie") badgeClass = "rival";

      rowsHtml += `
        <tr>
          <td class="aspect-title-cell">${item.aspect}</td>
          <td>
            <span class="aspect-winner-badge ${badgeClass}">
              <i class="fa-solid fa-crown"></i> ${item.winner}
            </span>
          </td>
          <td class="aspect-desc-cell">${item.detail}</td>
        </tr>
      `;
    });

    // Render Verbatim Quotes from Real Netizens
    let quotesHtml = "";
    if (matrixData.verbatimQuotes && matrixData.verbatimQuotes.length > 0) {
      quotesHtml = `
        <div class="h2h-quotes-box">
          <div class="h2h-quotes-header">
            <i class="fa-solid fa-quote-left" style="color:var(--brand-xiaomi)"></i> Suara & Kutipan Asli Warganet (Verbatim Diskusi):
          </div>
          <div class="h2h-quotes-grid">
            ${matrixData.verbatimQuotes.map(q => {
              let sentBadge = q.sentiment === "positive" ? '<span class="post-sentiment-badge positive" style="font-size:0.7rem; padding:0.15rem 0.5rem;"><i class="fa-solid fa-circle-check"></i> Positif</span>' : (q.sentiment === "negative" ? '<span class="post-sentiment-badge negative" style="font-size:0.7rem; padding:0.15rem 0.5rem;"><i class="fa-solid fa-triangle-exclamation"></i> Negatif</span>' : '<span class="post-sentiment-badge neutral" style="font-size:0.7rem; padding:0.15rem 0.5rem;"><i class="fa-solid fa-circle-minus"></i> Netral</span>');
              return `
                <div class="h2h-quote-card">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
                    <div style="font-weight:700; font-size:0.85rem; color:var(--text-primary); display:flex; align-items:center; gap:0.4rem;">
                      <i class="fa-brands fa-reddit" style="color:#ff4500;"></i> ${q.author}
                    </div>
                    ${sentBadge}
                  </div>
                  <div class="h2h-quote-text">"${q.quote}"</div>
                  <div class="h2h-quote-footer">
                    <span style="color:var(--text-muted); font-size:0.74rem;">${q.platform}</span>
                    <a href="${q.url}" target="_blank" rel="noopener noreferrer" class="source-citation-pill" style="margin:0; padding:0.15rem 0.5rem;" title="Lihat thread diskusi asli">
                      <i class="fa-solid fa-arrow-up-right-from-square"></i> Cek Thread Asli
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
          <div class="fighter-logo ${rivalLogoClass}"><i class="fa-solid fa-mobile-screen"></i></div>
          <div>
            <h4 class="fighter-title">${rivalInfo.name}</h4>
            <div class="fighter-subtitle">${rivalInfo.brand}</div>
          </div>
        </div>
      </div>

      <div class="h2h-verdict-banner">
        <div class="verdict-icon"><i class="fa-solid fa-comments"></i></div>
        <div class="verdict-text">
          <strong>Konsensus Warganet:</strong> ${matrixData.internetVerdict}
          ${matrixData.sampleMeta ? `<div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.4rem;"><i class="fa-solid fa-database" style="color:var(--brand-xiaomi)"></i> Basis Data: ${matrixData.sampleMeta}</div>` : ''}
        </div>
      </div>

      <div style="overflow-x: auto;">
        <table class="h2h-aspect-table">
          <thead>
            <tr>
              <th>Aspek Evaluasi</th>
              <th>Pemenang</th>
              <th>Analisis & Feedback Komunitas</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>

      ${quotesHtml}

      <div class="h2h-sources-box">
        <div class="h2h-sources-header">
          <i class="fa-solid fa-book-bookmark" style="color:var(--brand-xiaomi)"></i> Sumber Diskusi Riil Terverifikasi:
        </div>
        <div class="h2h-sources-pills">
          ${sourcesPillsHtml}
        </div>
      </div>
    `;
  }

  /* -------------------------------------------------------------
   * 5. Pros & Cons (Suara Warganet)
   * ------------------------------------------------------------- */
  function initProsCons() {
    const prosList = document.getElementById("hyperosProsList");
    const consList = document.getElementById("hyperosConsList");
    if (!prosList || !consList) return;

    const data = window.DASHBOARD_DATA.hyperosProsCons;

    prosList.innerHTML = data.pros.map(pro => `
      <div class="pc-card-item pro-card">
        <div class="pc-item-top">
          <div class="pc-item-title">
            <i class="fa-solid ${pro.icon}" style="color:var(--sentiment-pos)"></i>
            ${pro.title}
          </div>
          <span class="agreement-pill pros">${pro.upvotePercentage}% Sepakat</span>
        </div>
        <p class="pc-item-desc">${pro.desc}</p>
      </div>
    `).join("");

    consList.innerHTML = data.cons.map(con => `
      <div class="pc-card-item con-card">
        <div class="pc-item-top">
          <div class="pc-item-title">
            <i class="fa-solid ${con.icon}" style="color:var(--sentiment-neg)"></i>
            ${con.title}
          </div>
          <span class="agreement-pill cons">${con.upvotePercentage}% Mengeluhkan</span>
        </div>
        <p class="pc-item-desc">${con.desc}</p>
      </div>
    `).join("");
  }

  /* -------------------------------------------------------------
   * 6. Community Feedback Live Feed & Filtering
   * ------------------------------------------------------------- */
  function renderFeed() {
    if (!feedContainer) return;

    let posts = [...state.communityFeed];

    // Filter by Category
    if (state.activeCategory !== "all") {
      posts = posts.filter(p => p.category === state.activeCategory);
    }

    // Filter by Sentiment
    if (state.activeSentiment !== "all") {
      posts = posts.filter(p => p.sentiment === state.activeSentiment);
    }

    // Filter by Platform
    if (state.activePlatform !== "all") {
      posts = posts.filter(p => p.platform === state.activePlatform);
    }

    // Search Query (Text, device, tags, author)
    if (state.searchQuery.trim() !== "") {
      const q = state.searchQuery.toLowerCase();
      posts = posts.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.device.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
      );
    }

    // Sort
    if (state.sortBy === "upvotes") {
      posts.sort((a, b) => b.upvotes - a.upvotes);
    } else if (state.sortBy === "newest") {
      // Keep natural order or ID index
    }

    // Update count badge
    if (feedCountBadge) {
      feedCountBadge.innerText = `${posts.length} Diskusi Ditemukan`;
    }

    if (posts.length === 0) {
      feedContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted)">
          <i class="fa-regular fa-folder-open" style="font-size: 2.5rem; margin-bottom: 1rem; display:block;"></i>
          <h4 style="color: #fff; margin-bottom: 0.5rem;">Tidak ada feedback yang sesuai kriteria pencarian</h4>
          <p style="font-size: 0.88rem;">Coba ganti kata kunci atau reset filter kategori & sentimen.</p>
        </div>
      `;
      return;
    }

    // Pagination slice
    const totalFound = posts.length;
    const displayedPosts = posts.slice(0, state.displayLimit);

    feedContainer.innerHTML = displayedPosts.map(post => {
      const isUpvoted = state.upvotedPosts.has(post.id);
      const sentimentLabel = post.sentiment === "positive" ? "Positif" : (post.sentiment === "negative" ? "Keluhan / Negatif" : "Campuran / Netral");
      
      const tagsHtml = (post.tags || []).map(t => `<span class="feed-tag-pill">${t}</span>`).join("");

      // Platform Icon mapping
      let platformIcon = "fa-solid fa-hashtag";
      if (post.platform === "facebook") platformIcon = "fa-brands fa-facebook";
      else if (post.platform === "reddit") platformIcon = "fa-brands fa-reddit-alien";
      else if (post.platform === "twitter") platformIcon = "fa-brands fa-x-twitter";
      else if (post.platform === "youtube") platformIcon = "fa-brands fa-youtube";
      else if (post.platform === "quora") platformIcon = "fa-brands fa-quora";
      else if (post.platform === "xda") platformIcon = "fa-solid fa-code";
      else if (post.platform === "telegram") platformIcon = "fa-brands fa-telegram";
      else if (post.platform === "kaskus") platformIcon = "fa-solid fa-comments";
      else if (post.platform === "forum") platformIcon = "fa-solid fa-globe";
      else if (post.platform === "mastodon") platformIcon = "fa-brands fa-mastodon";
      else if (post.platform === "lemmy") platformIcon = "fa-solid fa-comments";
      else if (post.platform === "stackexchange") platformIcon = "fa-brands fa-stack-exchange";

      return `
        <div class="feed-card" id="card-${post.id}">
          <div>
            <div class="feed-card-header">
              <div class="feed-author-wrap">
                <div class="feed-avatar">${post.author.charAt(0).toUpperCase()}</div>
                <div class="feed-author-info">
                  <span class="feed-author-name">${escapeHtml(post.author)}</span>
                  <span class="feed-date-meta">${post.date}</span>
                </div>
              </div>
              <a href="${post.sourceUrl || '#'}" target="_blank" rel="noopener noreferrer" class="feed-platform-badge platform-${post.platform}" title="Buka sumber diskusi asli di ${post.platform}" style="text-decoration:none; cursor:pointer;">
                <i class="${platformIcon}"></i> ${post.sourceBadge} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.65rem; margin-left:4px; opacity:0.8;"></i>
              </a>
            </div>

            <div style="margin: 0.75rem 0 0.5rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
              <span class="feed-device-badge"><i class="fa-solid fa-mobile-screen"></i> ${post.device}</span>
              ${post.osComparison ? `<span class="feed-tag-pill" style="color:#60a5fa"><i class="fa-solid fa-arrows-split-up-and-left"></i> vs ${post.osComparison}</span>` : ""}
              ${post.isVerbatimCrawl ? `<span class="feed-tag-pill" style="background: rgba(16, 185, 129, 0.15); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.3); font-weight: 600;"><i class="fa-solid fa-quote-left"></i> Crawl Asli</span>` : ""}
            </div>

            <h4 class="feed-card-title">${escapeHtml(post.title)}</h4>
            <p class="feed-card-content">${escapeHtml(post.content)}</p>
          </div>

          <div>
            <div class="feed-card-tags" style="margin-bottom: 0.75rem;">
              ${tagsHtml}
            </div>

            <div class="feed-card-footer">
              <span class="feed-sentiment-badge ${post.sentiment}">
                <i class="fa-solid ${post.sentiment === 'positive' ? 'fa-thumbs-up' : (post.sentiment === 'negative' ? 'fa-triangle-exclamation' : 'fa-scale-balanced')}"></i>
                ${sentimentLabel}
              </span>

              <div class="feed-actions">
                ${post.sourceUrl ? `
                  <a href="${post.sourceUrl}" target="_blank" rel="noopener noreferrer" class="feed-action-btn feed-source-link" title="Buka tautan sumber asli di ${post.platform}" style="text-decoration:none; color:var(--text-secondary); font-size:0.75rem; padding: 0.35rem 0.6rem; gap: 0.35rem; display: inline-flex; align-items: center;">
                    <i class="fa-solid fa-arrow-up-right-from-square" style="color:var(--brand-xiaomi);"></i>
                    <span>Sumber</span>
                  </a>
                ` : ""}
                <button class="feed-action-btn ${isUpvoted ? 'upvoted' : ''}" onclick="window.hyperpulseToggleUpvote('${post.id}')" title="Setuju / Upvote">
                  <i class="fa-solid fa-heart"></i>
                  <span id="upvote-count-${post.id}">${post.upvotes}</span>
                </button>
                <button class="feed-action-btn" onclick="window.hyperpulseCopyQuote('${post.id}')" title="Salin Kutipan">
                  <i class="fa-regular fa-copy"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    // Render Load More button if more posts exist
    const loadMoreContainer = document.getElementById("feedLoadMoreWrapper");
    if (loadMoreContainer) {
      if (displayedPosts.length < totalFound) {
        loadMoreContainer.innerHTML = `
          <button class="btn btn-secondary" onclick="window.hyperpulseLoadMore()" style="padding: 0.75rem 2rem;">
            <i class="fa-solid fa-spinner"></i> Muat Lebih Banyak Ulasan (${totalFound - displayedPosts.length} lagi tersisa)
          </button>
        `;
      } else {
        loadMoreContainer.innerHTML = `
          <div style="font-size: 0.84rem; color: var(--text-muted); text-align: center; padding: 1rem;">
            <i class="fa-solid fa-check-double" style="color:var(--sentiment-pos)"></i> Menampilkan seluruh ${totalFound} ulasan komunitas
          </div>
        `;
      }
    }
  }

  /* -------------------------------------------------------------
   * 7. Direktori Sumber Data & Metodologi
   * ------------------------------------------------------------- */
  function initSourcesDirectory() {
    const container = document.getElementById("sourcesDirectoryGrid");
    if (!container || !window.DASHBOARD_DATA.sourcesDirectory) return;

    container.innerHTML = window.DASHBOARD_DATA.sourcesDirectory.map(cat => {
      const itemsHtml = cat.items.map(item => `
        <li class="source-link-item">
          <div class="source-item-title">
            <span>${item.name}</span>
            <span style="font-size:0.7rem; color:var(--text-muted);">${item.members || item.reach || ''}</span>
          </div>
          <div class="source-item-meta">${item.focus}</div>
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="source-item-url">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> ${item.url}
          </a>
        </li>
      `).join("");

      return `
        <div class="source-category-card">
          <div class="source-cat-header">
            <div class="source-cat-icon ${cat.iconClass.split(' ').pop()}">
              <i class="${cat.iconClass}"></i>
            </div>
            <div>
              <h4 style="font-size: 0.98rem; font-weight: 700;">${cat.category}</h4>
              <p style="font-size: 0.74rem; color: var(--text-muted);">${cat.desc}</p>
            </div>
          </div>
          <ul class="source-links-list">
            ${itemsHtml}
          </ul>
        </div>
      `;
    }).join("");
  }

  /* -------------------------------------------------------------
   * 8. Interactive Keywords & Topics
   * ------------------------------------------------------------- */
  function initKeywords() {
    const posContainer = document.getElementById("posKeywordsWrap");
    const negContainer = document.getElementById("negKeywordsWrap");
    if (!posContainer || !negContainer) return;

    const kwData = window.DASHBOARD_DATA.trendingKeywords;

    posContainer.innerHTML = kwData.positive.map(kw => `
      <span class="kw-chip pos" onclick="window.hyperpulseFilterKeyword('${kw.text}')">
        <i class="fa-solid fa-arrow-trend-up"></i> ${kw.text}
        <span class="kw-count">${kw.weight}%</span>
      </span>
    `).join("");

    negContainer.innerHTML = kwData.negative.map(kw => `
      <span class="kw-chip neg" onclick="window.hyperpulseFilterKeyword('${kw.text}')">
        <i class="fa-solid fa-arrow-trend-down"></i> ${kw.text}
        <span class="kw-count">${kw.weight}%</span>
      </span>
    `).join("");
  }

  /* -------------------------------------------------------------
   * 8. Debloat & Solusi Bug Toolkit
   * ------------------------------------------------------------- */
  function initToolbox() {
    const container = document.getElementById("toolkitGrid");
    if (!container) return;

    const tools = window.DASHBOARD_DATA.debloatToolkit;
    container.innerHTML = tools.map(tool => `
      <div class="tool-card">
        <div>
          <div class="tool-badge-row">
            <span class="tool-type-badge ${tool.type}">
              <i class="fa-solid ${tool.type === 'adb' ? 'fa-terminal' : 'fa-sliders'}"></i>
              ${tool.type.toUpperCase()} Solution
            </span>
          </div>
          <h4 class="tool-title" style="margin-top: 0.6rem;">${tool.title}</h4>
          <p class="tool-desc" style="margin-top: 0.35rem;">${tool.desc}</p>
        </div>

        <div class="code-box-wrapper">
          <span class="code-text" id="cmd-${tool.id}">${escapeHtml(tool.command)}</span>
          <button class="copy-cmd-btn" onclick="window.hyperpulseCopyCmd('cmd-${tool.id}')">
            <i class="fa-regular fa-copy"></i> Salin
          </button>
        </div>
      </div>
    `).join("");
  }

  /* -------------------------------------------------------------
   * 9. Event Listeners
   * ------------------------------------------------------------- */
  function setupEventListeners() {
    // Search input
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderFeed();
      });
    }

    // Sentiment select
    if (sentimentSelect) {
      sentimentSelect.addEventListener("change", (e) => {
        state.activeSentiment = e.target.value;
        renderFeed();
      });
    }

    // Platform select
    if (platformSelect) {
      platformSelect.addEventListener("change", (e) => {
        state.activePlatform = e.target.value;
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
    categoryChips.forEach(chip => {
      chip.addEventListener("click", () => {
        categoryChips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        state.activeCategory = chip.dataset.cat;
        renderFeed();
      });
    });

    // Feedback modal toggles
    const modal = document.getElementById("feedbackModal");
    const openBtn = document.getElementById("openFeedbackModalBtn");
    const closeBtn = document.getElementById("closeFeedbackModalBtn");
    const form = document.getElementById("userFeedbackForm");

    if (openBtn && modal) {
      openBtn.addEventListener("click", () => modal.classList.add("active"));
    }

    if (closeBtn && modal) {
      closeBtn.addEventListener("click", () => modal.classList.remove("active"));
    }

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("active");
      });
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const author = document.getElementById("fbAuthor").value.trim() || "Warganet Anonim";
        const device = document.getElementById("fbDevice").value.trim() || "Xiaomi Phone";
        const osComparison = document.getElementById("fbRivalOS").value;
        const category = document.getElementById("fbCategory").value;
        const sentiment = document.getElementById("fbSentiment").value;
        const title = document.getElementById("fbTitle").value.trim();
        const content = document.getElementById("fbContent").value.trim();

        if (!title || !content) {
          showToast("Mohon lengkapi judul dan ulasan Anda!", "info");
          return;
        }

        const newPost = {
          id: `feed-user-${Date.now()}`,
          platform: "kaskus",
          sourceBadge: "Komunitas Web (Baru)",
          author: author,
          device: device,
          osComparison: osComparison,
          sentiment: sentiment,
          category: category,
          date: "Baru saja",
          upvotes: 1,
          title: title,
          content: content,
          tags: ["#FeedbackPengguna", `#${device.replace(/\s+/g, '')}`]
        };

        // Add to front of community feed
        state.communityFeed.unshift(newPost);
        window.DASHBOARD_DATA.meta.totalFeedbackAnalyzed += 1;
        initKPIs();
        renderFeed();

        form.reset();
        modal.classList.remove("active");
        showToast("Terima kasih! Feedback Anda berhasil dipublikasikan.", "success");
      });
    }

    // Export dataset button
    const exportBtn = document.getElementById("exportDataBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(window.DASHBOARD_DATA, null, 2));
        const downloadAnchor = document.createElement("a");
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `hyperpulse_sentiment_dataset_${Date.now()}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        showToast("Dataset berhasil di-export ke format JSON!", "success");
      });
    }
  }

  /* -------------------------------------------------------------
   * 10. Global Utility Helpers for In-line Handlers
   * ------------------------------------------------------------- */
  window.hyperpulseToggleUpvote = function(postId) {
    const post = state.communityFeed.find(p => p.id === postId);
    if (!post) return;

    if (state.upvotedPosts.has(postId)) {
      state.upvotedPosts.delete(postId);
      post.upvotes = Math.max(0, post.upvotes - 1);
      showToast("Upvote dibatalkan", "info");
    } else {
      state.upvotedPosts.add(postId);
      post.upvotes += 1;
      showToast("Terima kasih telah memberikan upvote!", "success");
    }

    localStorage.setItem("hyperpulse_upvotes", JSON.stringify([...state.upvotedPosts]));
    const countEl = document.getElementById(`upvote-count-${postId}`);
    if (countEl) countEl.innerText = post.upvotes;

    const card = document.getElementById(`card-${postId}`);
    if (card) {
      const upBtn = card.querySelector(".feed-action-btn");
      if (upBtn) {
        if (state.upvotedPosts.has(postId)) upBtn.classList.add("upvoted");
        else upBtn.classList.remove("upvoted");
      }
    }
  };

  window.hyperpulseCopyQuote = function(postId) {
    const post = state.communityFeed.find(p => p.id === postId);
    if (!post) return;

    const textToCopy = `"${post.content}" - ${post.author} (${post.device}, ${post.sourceBadge})`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      showToast("Kutipan berhasil disalin ke clipboard!", "success");
    }).catch(() => {
      showToast("Gagal menyalin kutipan.", "info");
    });
  };

  window.hyperpulseCopyCmd = function(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    navigator.clipboard.writeText(el.innerText.trim()).then(() => {
      showToast("Perintah berhasil disalin!", "success");
    }).catch(() => {
      showToast("Gagal menyalin perintah.", "info");
    });
  };

  window.hyperpulseFilterKeyword = function(keywordText) {
    // Extract first 2-3 words
    const cleanWord = keywordText.split("(")[0].trim().split(" ")[0];
    if (searchInput) {
      searchInput.value = cleanWord;
      state.searchQuery = cleanWord;
      renderFeed();
      document.getElementById("feedSection").scrollIntoView({ behavior: "smooth" });
      showToast(`Memfilter feed untuk: "${cleanWord}"`, "info");
    }
  };

  window.hyperpulseLoadMore = function() {
    state.displayLimit += 12;
    renderFeed();
  };

  /* -------------------------------------------------------------
   * 11. Live Crawler & Ingestion Gateway
   * ------------------------------------------------------------- */
  window.hyperpulseTriggerCrawler = async function(source = "all") {
    const statusMsg = document.getElementById("crawlerStatusMsg");
    if (statusMsg) {
      statusMsg.style.display = "block";
      statusMsg.innerHTML = `<i class="fa-solid fa-spinner fa-spin" style="color:var(--brand-xiaomi);"></i> Menjalankan crawler sentimen warganet (${source.toUpperCase()})...`;
    }
    showToast(`Memulai crawling data sentimen dari ${source.toUpperCase()}...`, "info");

    try {
      let result = null;
      try {
        const resp = await fetch("/api/crawl", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ source: source, limit: 25 })
        });
        if (resp.ok) {
          result = await resp.json();
        }
      } catch (err) {
        console.log("Local API server error or static mode:", err);
      }

      if (result && result.items && result.items.length > 0) {
        let addedCount = 0;
        const existingIds = new Set(window.DASHBOARD_DATA.communityPosts.map(p => p.id));
        const existingUrls = new Set(window.DASHBOARD_DATA.communityPosts.map(p => p.sourceUrl));

        for (const item of result.items) {
          if (!existingIds.has(item.id) && !existingUrls.has(item.sourceUrl)) {
            window.DASHBOARD_DATA.communityPosts.unshift(item);
            existingIds.add(item.id);
            existingUrls.add(item.sourceUrl);
            addedCount++;
          }
        }
        
        renderFeed();
        if (statusMsg) {
          statusMsg.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--sentiment-pos);"></i> Berhasil crawl! Menambahkan ${addedCount} ulasan baru ke feed. Total: ${window.DASHBOARD_DATA.communityPosts.length}`;
        }
        showToast(`Berhasil menambahkan ${addedCount} ulasan warganet baru ke web!`, "success");
        return;
      }

      // Tidak ada data baru / server crawler tidak aktif -> jujur, jangan membuat data palsu
      const msg = result
        ? `Crawl selesai, tidak ada ulasan baru dari sumber "${source}" (${JSON.stringify(result.report || {})}).`
        : "Server crawler tidak aktif. Jalankan `python server.py` lalu buka http://localhost:8088 (tombol ini tidak berfungsi di hosting statis Vercel).";
      if (statusMsg) {
        statusMsg.innerHTML = `<i class="fa-solid fa-circle-info" style="color:var(--brand-xiaomi);"></i> ${escapeHtml(msg)}`;
      }
      showToast(msg, "info");

    } catch (e) {
      console.error(e);
      if (statusMsg) {
        statusMsg.innerHTML = `<i class="fa-solid fa-triangle-exclamation" style="color:var(--sentiment-neg);"></i> Terjadi kesalahan: ${e.message}`;
      }
      showToast("Gagal memicu crawler.", "info");
    }
  };

  window.hyperpulseIngestUrl = async function() {
    const input = document.getElementById("crawlerCustomUrlInput");
    if (!input || !input.value.trim()) {
      showToast("Silakan masukkan URL tweet X, Facebook, Reddit, atau Quora.", "info");
      return;
    }
    const targetUrl = input.value.trim();
    const statusMsg = document.getElementById("crawlerStatusMsg");
    if (statusMsg) {
      statusMsg.style.display = "block";
      statusMsg.innerHTML = `<i class="fa-solid fa-spinner fa-spin" style="color:var(--brand-xiaomi);"></i> Scraping ulasan warganet dari tautan ${escapeHtml(targetUrl)}...`;
    }
    showToast("Meng-crawl ulasan dari URL...", "info");

    try {
      let result = null;
      try {
        const resp = await fetch("/api/crawl", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: targetUrl })
        });
        if (resp.ok) {
          result = await resp.json();
        }
      } catch (err) {
        console.log("Local API server error:", err);
      }

      if (result && result.items && result.items.length > 0) {
        const newItem = result.items[0];
        window.DASHBOARD_DATA.communityPosts.unshift(newItem);
        renderFeed();
        input.value = "";
        if (statusMsg) {
          statusMsg.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--sentiment-pos);"></i> Sukses ingest ke web! Kartu baru muncul di paling atas feed.`;
        }
        showToast("Postingan berhasil di-crawl dan masuk ke web feed!", "success");
      } else {
        const msg = result
          ? "Konten publik dari tautan ini tidak bisa dibaca (halaman butuh login atau diblokir anti-bot, mis. Facebook/Quora/X)."
          : "Server crawler tidak aktif. Jalankan `python server.py` (fitur ini tidak berfungsi di hosting statis Vercel).";
        if (statusMsg) {
          statusMsg.innerHTML = `<i class="fa-solid fa-triangle-exclamation" style="color:var(--sentiment-neg);"></i> ${escapeHtml(msg)}`;
        }
        showToast(msg, "info");
      }
    } catch (e) {
      showToast("Gagal memproses tautan: " + e.message, "info");
    }
  };

  function showToast(message, type = "success") {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}"></i>
      <span>${escapeHtml(message)}</span>
    `;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  function escapeHtml(string) {
    const div = document.createElement("div");
    div.innerText = string;
    return div.innerHTML;
  }
});
