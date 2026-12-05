/* page connect  */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Render all sections
  CCL_UI.renderHomeSnapshot();
    CCL_UI.renderPastWinners();
  CCL_UI.renderHomeHighlights();
  CCL_UI.renderTeams();
  CCL_UI.renderMatches("all");
  CCL_UI.initSeasonSelect();
  CCL_UI.renderPointsTable("2026");
  CCL_UI.renderMerch("all");
  CCL_UI.renderMedia();
  CCL_CART.updateUI();

  // 2. Open the page matching the URL hash (default: "home")
  const initialHash = window.location.hash.replace("#", "") || "home";
  CCL_UI.showPage(initialHash);

  const dropdown = document.querySelector(".dropdown");
  const moreBtn = document.getElementById("moreMenuBtn");
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");

  // 3. Handle all page-switch clicks
  document.addEventListener("click", (e) => {
    const navLink = e.target.closest("[data-nav]");
    if (navLink) {
      e.preventDefault();
      CCL_UI.showPage(navLink.dataset.nav);
      dropdown.classList.remove("open");
      navLinks.classList.remove("open");
      return;
    }

    // Close "More" dropdown option
    if (!e.target.closest(".dropdown")) {
      dropdown.classList.remove("open");
    }
  });

  // Support browser back/forward buttons
  window.addEventListener("hashchange", () => {
    const page = window.location.hash.replace("#", "") || "home";
    CCL_UI.showPage(page);
  });

  // 4. "More" dropdown & mobile menu toggles
  moreBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("open");
  });

  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // 5. Team cards & footer team quick-links
  document.getElementById("teamsGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".team-card");
    if (card) {
      CCL_UI.renderSquad(card.dataset.team);
    }
  });

  document.getElementById("footerTeamsList").addEventListener("click", (e) => {
    const link = e.target.closest("a[data-footer-team]");
    if (link) {
      e.preventDefault();
      CCL_UI.renderSquad(link.dataset.footerTeam);
      CCL_UI.showPage("teams");
    }
  });

  // 6. Match filter tabs
  document.getElementById("matchFilters").addEventListener("click", (e) => {
    if (!e.target.classList.contains("pill")) return;
    document
      .querySelectorAll("#matchFilters .pill")
      .forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    CCL_UI.renderMatches(e.target.dataset.filter);
  });

  // 7. Synced Season dropdowns (Points Table page & Stats page)
  document.getElementById("seasonSelect").addEventListener("change", (e) => {
    CCL_UI.renderPointsTable(e.target.value);
  });

  document
    .getElementById("statsSeasonSelect")
    .addEventListener("change", (e) => {
      CCL_UI.renderPointsTable(e.target.value);
    });

  // 8. Player Stats tabs
  document.getElementById("statsTabs").addEventListener("click", (e) => {
    if (!e.target.classList.contains("pill")) return;
    document
      .querySelectorAll("#statsTabs .pill")
      .forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    CCL_UI.renderStats(e.target.dataset.stat);
  });

  // 9. Merch category filters
  document.getElementById("merchFilters").addEventListener("click", (e) => {
    if (!e.target.classList.contains("pill")) return;
    document
      .querySelectorAll("#merchFilters .pill")
      .forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    CCL_UI.renderMerch(e.target.dataset.merch);
  });

  // 10. Merch Bag drawer
  const cartModal = document.getElementById("cartModal");
  document
    .getElementById("openCartBtn")
    .addEventListener("click", () => cartModal.classList.add("open"));
  document
    .getElementById("closeCartBtn")
    .addEventListener("click", () => cartModal.classList.remove("open"));
  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) cartModal.classList.remove("open");
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (CCL_CART.getTotalCount() === 0) {
      CCL_UI.showToast("Add a jersey or cap first!");
      return;
    }
    CCL_CART.clear();
    cartModal.classList.remove("open");
    CCL_UI.showToast("order placed! Thank you for supporting CCL.");
  });

  // 11. Wild Card registration modal (handles buttons on both Home & Wild Card page)
  const wildcardModal = document.getElementById("wildcardModal");
  document.querySelectorAll(".open-wildcard-btn").forEach((btn) => {
    btn.addEventListener("click", () => wildcardModal.classList.add("open"));
  });

  document
    .getElementById("closeWildcardModal")
    .addEventListener("click", () => wildcardModal.classList.remove("open"));
  wildcardModal.addEventListener("click", (e) => {
    if (e.target === wildcardModal) wildcardModal.classList.remove("open");
  });

  document.getElementById("wildcardForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("wcName").value.trim();
    const city = document.getElementById("wcCity").value;
    e.target.reset();
    wildcardModal.classList.remove("open");
    CCL_UI.showToast(`Registered ${name} for ${city} Phase 2 Trials!`);
  });

  // 12. Official Guidelines modal
  const ruleModal = document.getElementById("ruleModal");
  document
    .getElementById("closeRuleModal")
    .addEventListener("click", () => ruleModal.classList.remove("open"));
  ruleModal.addEventListener("click", (e) => {
    if (e.target === ruleModal) ruleModal.classList.remove("open");
  });

  document.querySelectorAll("a[data-rule]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      CCL_UI.openGuideline(link.dataset.rule);
    });
  });

  // 13. Play a video inside its card when the thumbnail is clicked
  document.getElementById("videosGrid").addEventListener("click", (e) => {
    const thumbBox = e.target.closest(".video-thumb");
    if (!thumbBox || thumbBox.querySelector("iframe")) return;
    CCL_UI.playVideo(thumbBox);
  });
  //14. Wildcard poster popup
  const wildcardPopup = document.getElementById("wildcardPopup");

  function showPopup() {
    wildcardPopup.classList.add("open");
  }
  function hidePopup() {
    wildcardPopup.classList.remove("open");
  }
  showPopup();

  document.getElementById("wildcardClose").addEventListener("click", (e) => {
    e.stopPropagation();
    hidePopup();
  });
  document.getElementById("wildcardBox").addEventListener("click", (e) => {
    hidePopup();
    CCL_UI.showPage("wildcard");
  });

  wildcardPopup.addEventListener("click", (e) => {
    if (e.target === wildcardPopup) hidePopup();
  });
  // 15. Past Winners
  const winnersTrack = document.getElementById("winnersTrack");
  const winnersPrev = document.getElementById("winnersPrev");
  const winnersNext = document.getElementById("winnersNext");

  function scrollWinners(direction) {
    const item = winnersTrack.querySelector(".winner-item");
    if (!item) return;
    const step = item.offsetWidth + 20;
    winnersTrack.scrollBy({ left: direction * step, behavior: "smooth" });
  }
  // Disable arrow 
  function updateWinnerArrows() {
    const maxScroll = winnersTrack.scrollWidth - winnersTrack.clientWidth;
    winnersPrev.disabled = winnersTrack.scrollLeft <= 2;
    winnersNext.disabled = winnersTrack.scrollLeft >= maxScroll - 2;
  }
   winnersPrev.addEventListener("click", () => scrollWinners(-1));
  winnersNext.addEventListener("click", () => scrollWinners(1));
  winnersTrack.addEventListener("scroll", updateWinnerArrows);
  window.addEventListener("resize", updateWinnerArrows);
  updateWinnerArrows();

});
