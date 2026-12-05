/* Handles page switching (IPL-style views) and rendering every section */
const CCL_UI = {
  currentPage: "home",
  selectedTeamId: "karnataka",
  selectedSeason: "2026",
  selectedStatTab: "batters",

    // herobanner
renderHomeHighlights() {
  const box = document.getElementById("homeHighlights");
  if (!box) return;
  const latest = [...CCL_DATA.videos]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);
    box.innerHTML = latest
    .map(
      (v) => `
      <a href="#videos" class="highlight-row" data-nav="videos">
        <h4>${v.title}</h4>
        <img
          src="https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg"
          alt="${v.title}"
          loading="lazy"
        />
      </a>
    `
    )
    .join("");
},

  // Switch active page view and highlight its navigation link
  showPage(pageName = "home") {
    const validPages = Array.from(document.querySelectorAll(".page-view")).map(
      (section) => section.dataset.page
    );
    const targetPage = validPages.includes(pageName) ? pageName : "home";
    this.currentPage = targetPage;

    // 1. Show only the selected page section
    document.querySelectorAll(".page-view").forEach((section) => {
      section.classList.toggle("active", section.dataset.page === targetPage);
    });

    // 2. Highlight active nav / dropdown item
    document.querySelectorAll("[data-nav]").forEach((link) => {
      link.classList.toggle("active-nav", link.dataset.nav === targetPage);
    });

    // 3. Keep URL hash updated and scroll to top like opening a fresh page
    if (window.location.hash !== `#${targetPage}`) {
      history.replaceState(null, "", `#${targetPage}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  // "Vikranth Santhosh" -> "assets/players/vikranth-santhosh.jpg"
  getPlayerPhotoPath(name) {
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    return `assets/players/${slug}.jpg`;
  },

  // Clean initials avatar fallback if a photo file is missing
  getFallbackAvatar(label) {
    const initials = label
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'>
      <rect width='100' height='100' fill='#1e3a8a'/>
      <text x='50' y='57' font-family='Inter,Arial,sans-serif' font-size='34' font-weight='700' fill='#f8fafc' text-anchor='middle'>${initials}</text>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  },

  // Renders quick Home preview cards (Final match + Top 4 teams)
  renderHomeSnapshot() {
    const matchBox = document.getElementById("homeQuickMatch");
    const pointsBox = document.getElementById("homeQuickPoints");

    if (matchBox && CCL_DATA.matches.length > 0) {
      const finalMatch = CCL_DATA.matches[0];
      matchBox.innerHTML = `
        <div class="match-meta">
          <span>${finalMatch.label}</span>
          <span>${finalMatch.date}</span>
        </div>
        <div class="match-row">
          <span>${finalMatch.team1}</span>
          <span class="match-score">${finalMatch.score1}</span>
        </div>
        <div class="match-row">
          <span>${finalMatch.team2}</span>
          <span class="match-score">${finalMatch.score2}</span>
        </div>
        <div class="match-result">${finalMatch.result}</div>
      `;
    }

    if (pointsBox && CCL_DATA.seasons["2026"]) {
      const topFour = CCL_DATA.seasons["2026"].points.slice(0, 4);
      pointsBox.innerHTML = topFour
        .map(
          (row, idx) => `
          <div class="mini-points-row">
            <span><strong>${idx + 1}.</strong> ${row.team}</span>
            <span><strong>${row.pts} pts</strong> (${row.nrr})</span>
          </div>
        `
        )
        .join("");
    }
  },
    // Builds one card per season: logo + champion name + year
  renderPastWinners() {
    const track = document.getElementById("winnersTrack");
    if (!track) return;

    // Newest season first: 2026, 2025, 2024 ...
    const years = Object.keys(CCL_DATA.seasons).sort((a, b) => Number(b) - Number(a));

    track.innerHTML = years
      .map((year) => {
        const season = CCL_DATA.seasons[year];

        // Match the champion's name with our teams list to get its logo
        const team = CCL_DATA.teams.find((t) => t.name === season.champion);
        const teamClass = team ? `team-${team.id}` : "team-default";
        const logo = team ? team.logo : "";
        const fallback = this.getFallbackAvatar(season.champion);

        return `
          <div class="winner-item">
            <div class="winner-card ${teamClass}">
              <div class="winner-art">
                <img src="${logo}" alt="${season.champion}" loading="lazy"
                     onerror="this.onerror=null; this.src='${fallback}';" />
              </div>
              <div class="winner-name">${season.champion}</div>
            </div>
            <span class="winner-year">${year}</span>
          </div>
        `;
      })
      .join("");
  },

  renderTeams() {
    const grid = document.getElementById("teamsGrid");
    const footerList = document.getElementById("footerTeamsList");
    if (!grid) return;

    grid.innerHTML = CCL_DATA.teams
      .map((team) => {
        const fallback = this.getFallbackAvatar(team.shortName);
        return `
          <div class="team-card ${team.id === this.selectedTeamId ? "active" : ""}" data-team="${team.id}">
            <img src="${team.logo}" alt="${team.name}" onerror="this.onerror=null; this.src='${fallback}';" />
            <div>
              <h3>${team.name}</h3>
              <span>Capt: ${team.captain}</span>
            </div>
          </div>
        `;
      })
      .join("");

    if (footerList) {
      footerList.innerHTML = CCL_DATA.teams
        .map((team) => `<li><a href="#teams" data-footer-team="${team.id}">${team.name}</a></li>`)
        .join("");
    }

    this.renderSquad(this.selectedTeamId);
  },

  renderSquad(teamId) {
    this.selectedTeamId = teamId;
    const team = CCL_DATA.teams.find((t) => t.id === teamId) || CCL_DATA.teams[0];
    const header = document.getElementById("squadHeader");
    const grid = document.getElementById("squadGrid");
    if (!header || !grid) return;

    document.querySelectorAll(".team-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.team === team.id);
    });

    const teamFallback = this.getFallbackAvatar(team.shortName);

    header.innerHTML = `
      <div class="squad-title-wrap">
        <img src="${team.logo}" alt="${team.name}" onerror="this.onerror=null; this.src='${teamFallback}';" />
        <div>
          <h3>${team.name} — Official Squad</h3>
          <span class="sub-note">Captain: <strong>${team.captain}</strong> • ${team.squad.length} Listed Players</span>
        </div>
      </div>
    `;

    grid.innerHTML = team.squad
      .map((player) => {
        const fallback = this.getFallbackAvatar(player.name);
        return `
          <div class="player-card">
            <img
              src="${player.photo}"
              alt="${player.name}"
              class="player-avatar"
              onerror="this.onerror=null; this.src='${fallback}';"
            />
            <div class="player-info">
              <h4>
                ${player.name}
                ${player.captain ? '<span class="captain-tag">C</span>' : ""}
              </h4>
              <span class="player-role">${player.role}</span>
            </div>
          </div>
        `;
      })
      .join("");
  },

  renderMatches(filter = "all") {
    const grid = document.getElementById("matchesGrid");
    if (!grid) return;

    const list =
      filter === "all"
        ? CCL_DATA.matches
        : CCL_DATA.matches.filter((m) => m.stage.toLowerCase() === filter.toLowerCase());

    grid.innerHTML = list
      .map(
        (match) => `
        <article class="match-card">
          <div class="match-meta">
            <span>${match.label}</span>
            <span>${match.date}</span>
          </div>
          <div class="match-row">
            <span>${match.team1}</span>
            <span class="match-score">${match.score1}</span>
          </div>
          <div class="match-row">
            <span>${match.team2}</span>
            <span class="match-score">${match.score2}</span>
          </div>
          <div class="match-result">${match.result}</div>
        </article>
      `
      )
      .join("");
  },

  initSeasonSelect() {
    const years = Object.keys(CCL_DATA.seasons).sort((a, b) => Number(b) - Number(a));
    const optionsHtml = years
      .map((yr) => `<option value="${yr}">${CCL_DATA.seasons[yr].seasonName}</option>`)
      .join("");

    const pointsSelect = document.getElementById("seasonSelect");
    const statsSelect = document.getElementById("statsSeasonSelect");

    if (pointsSelect) pointsSelect.innerHTML = optionsHtml;
    if (statsSelect) statsSelect.innerHTML = optionsHtml;
  },

  renderPointsTable(season = "2026") {
    this.selectedSeason = season;

    // Keep both season dropdowns in sync
    const pointsSelect = document.getElementById("seasonSelect");
    const statsSelect = document.getElementById("statsSeasonSelect");
    if (pointsSelect) pointsSelect.value = season;
    if (statsSelect) statsSelect.value = season;

    const tbody = document.getElementById("pointsTableBody");
    const metaBox = document.getElementById("seasonMeta");
    if (!tbody) return;

    const seasonData = CCL_DATA.seasons[season] || CCL_DATA.seasons["2026"];

    if (metaBox) {
      metaBox.innerHTML = `
        <div style="background:#fff; padding:12px 16px; border-radius:10px; margin-bottom:14px; border-left:4px solid #f59e0b; box-shadow:0 2px 8px rgba(15,23,42,0.05);">
          <div style="font-size:0.86rem; font-weight:700; color:#060d2b;">
            🏆 Champion: <span style="color:#15803d;">${seasonData.champion}</span> &nbsp;|&nbsp; Runner-Up: ${seasonData.runnerUp}
          </div>
          <div style="font-size:0.8rem; color:#475569; margin-top:2px;">${seasonData.note}</div>
        </div>
      `;
    }

    tbody.innerHTML = seasonData.points
      .map(
        (row, idx) => `
        <tr class="${idx < 4 ? "qualify" : ""}">
          <td><strong>${idx + 1}</strong></td>
          <td><strong>${row.team}</strong></td>
          <td>${row.m}</td>
          <td>${row.w}</td>
          <td>${row.l}</td>
          <td>${row.nrr ?? "—"}</td>
          <td><strong>${row.pts}</strong></td>
        </tr>
      `
      )
      .join("");

    this.renderStats(this.selectedStatTab);
  },

  renderStats(category = "batters") {
    this.selectedStatTab = category;
    const list = document.getElementById("statsList");
    if (!list) return;

    const seasonData = CCL_DATA.seasons[this.selectedSeason] || CCL_DATA.seasons["2026"];
    const entries = seasonData.stats[category] || [];
    const unit = category === "batters" ? "Runs" : category === "bowlers" ? "Wkts" : "Pts";

    list.innerHTML = entries
      .map(([val, name, team], idx) => {
        const photo = this.getPlayerPhotoPath(name);
        const fallback = this.getFallbackAvatar(name);
        return `
          <div class="stat-row">
            <div class="stat-player">
              <span class="stat-rank">${idx + 1}</span>
              <img
                src="${photo}"
                alt="${name}"
                onerror="this.onerror=null; this.src='${fallback}';"
              />
              <div>
                <h4>${name}</h4>
                <span>${team}</span>
              </div>
            </div>
            <div class="stat-metric">${val} ${unit}</div>
          </div>
        `;
      })
      .join("");
  },

  renderMerch(category = "all") {
    const grid = document.getElementById("merchGrid");
    if (!grid) return;

    const products =
      category === "all"
        ? CCL_DATA.merch
        : CCL_DATA.merch.filter((p) => p.type.toLowerCase() === category.toLowerCase());

    grid.innerHTML = products
      .map((item) => {
        const fallback = this.getFallbackAvatar(item.type);
        return `
          <div class="merch-card">
            <div>
              <img src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.onerror=null; this.src='${fallback}';" />
              <span class="merch-type">Official ${item.type}</span>
              <h4>${item.name}</h4>
            </div>
            <div class="merch-foot">
              <span class="price">₹${item.price}</span>
              <button type="button" class="add-cart-btn" onclick="CCL_CART.addItem('${item.id}')">Add to Bag</button>
            </div>
          </div>
        `;
      })
      .join("");
  },

  renderMedia() {
    const newsGrid = document.getElementById("newsGrid");
    const videosGrid = document.getElementById("videosGrid");
    const galleryGrid = document.getElementById("galleryGrid");

    if (newsGrid) {
      newsGrid.innerHTML = CCL_DATA.news
        .map(
          (n) => `
          <article class="news-card">
            <span class="news-date">${n.date}</span>
            <h4>${n.title}</h4>
            <p>${n.summary}</p>
          </article>
        `
        )
        .join("");
    }

    if (videosGrid) {
  videosGrid.innerHTML = CCL_DATA.videos
    .map((v) => {
      // "2026-02-01" -> "01 Feb 2026"
      const niceDate = new Date(v.date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });

      return `
        <div class="video-card">
          <div class="video-thumb" data-video="${v.youtubeId}">
            <img
              src="https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg"
              alt="${v.title}"
              loading="lazy"
            />
            <button type="button" class="play-circle" aria-label="Play ${v.title}">▶</button>
          </div>
          <span class="news-date">${niceDate}</span>
          <h4>${v.title}</h4>
          <p>${v.desc}</p>
        </div>
      `;
    })
    .join("");
}

    // if (videosGrid) {
    //   videosGrid.innerHTML = CCL_DATA.videos
    //     .map((v) => `
    //       <div class="video-card">
    //         <div class="video-thumb">
    //           <span class="play-circle">▶</span>
    //         </div>
    //         <span class="news-date">Duration: ${v.duration}</span>
    //         <h4>${v.title}</h4>
    //         <p>${v.desc}</p>
    //       </div>
    //     `
    //     )
    //     .join("");
    // }

    if (galleryGrid) {
      galleryGrid.innerHTML = CCL_DATA.gallery
        .map(
          (g) => `
          <div class="gallery-card">
            <img src="${g.img}" alt="${g.caption}" loading="lazy" />
            <p>${g.caption}</p>
          </div>
        `
        )
        .join("");
    }
  },

  // Swap the thumbnail for the real YouTube player (only when clicked)
 playVideo(thumbBox) {
  const id = thumbBox.dataset.video;
  thumbBox.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0"
      title="CCL match highlights"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowfullscreen
    ></iframe>
  `;
 },

  openGuideline(ruleKey) {
    const rule = CCL_DATA.guidelines[ruleKey];
    if (!rule) return;

    const modal = document.getElementById("ruleModal");
    const title = document.getElementById("ruleModalTitle");
    const body = document.getElementById("ruleModalBody");

    title.textContent = rule.title;
    body.innerHTML = `
      <ul style="padding-left:18px; display:grid; gap:10px;">
        ${rule.points.map((pt) => `<li>${pt}</li>`).join("")}
      </ul>
    `;
    modal.classList.add("open");
  },

  showToast(message) {
    const toast = document.getElementById("toastBox");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }
};