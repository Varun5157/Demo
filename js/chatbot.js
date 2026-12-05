/*
  CCLDesk - the helper chatbot for the CCL website.
  Phase 1: a rule-based brain that answers from CCL_DATA.
  Phase 2 (later): only getBotReply() needs to change to call a real AI backend.
*/
const CCL_CHATBOT = {
  quickQuestions: [
    "Who won CCL 2026?",
    "Wild Card trial fee",
    "Show the points table",
    "Jersey price"
  ],

  //bot

  init() {
    this.buildWidget();
    this.bindEvents();
    this.addMessage(
      "bot",
      "Hi, I'm CCLDesk! Ask me about teams, squads, match results, the points table, Wild Card trials or merchandise."
    );
  },

  // Buildwidget
  buildWidget() {
    const wrapper = document.createElement("div");
    wrapper.id = "cclDesk";
    wrapper.innerHTML = `
      <button type="button" class="desk-launcher" id="deskLauncher" aria-label="Open CCLDesk chat"><img src="assets/chat-icon.png" alt="Chat" /></button>

      <section class="desk-panel" id="deskPanel" aria-label="CCLDesk chat">
        <header class="desk-head">
          <div>
            <strong>CCLDesk</strong>
            <span>Your CCL helper</span>
          </div>
          <button type="button" class="desk-close" id="deskClose" aria-label="Close chat">✕</button>
        </header>

        <div class="desk-messages" id="deskMessages" aria-live="polite"></div>

        <div class="desk-chips" id="deskChips">
          ${this.quickQuestions
            .map((q) => `<button type="button" class="desk-chip">${q}</button>`)
            .join("")}
        </div>

        <form class="desk-form" id="deskForm" autocomplete="off">
          <input type="text" id="deskInput" placeholder="Type your question..." maxlength="200" />
          <button type="submit" class="desk-send">Send</button>
        </form>
      </section>
    `;
    document.body.appendChild(wrapper);
  },

  bindEvents() {
    const panel = document.getElementById("deskPanel");
    const input = document.getElementById("deskInput");

    document.getElementById("deskLauncher").addEventListener("click", () => {
      panel.classList.toggle("open");
      if (panel.classList.contains("open")) input.focus();
    });

    document.getElementById("deskClose").addEventListener("click", () => {
      panel.classList.remove("open");
    });

    // Pressing Esc closes
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") panel.classList.remove("open");
    });

    document.getElementById("deskForm").addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleUserMessage(input.value);
      input.value = "";
    });

    // One listener for all suggestion chips (event delegation)
    document.getElementById("deskChips").addEventListener("click", (e) => {
      const chip = e.target.closest(".desk-chip");
      if (chip) this.handleUserMessage(chip.textContent);
    });
  },

  //Chat window helpers

  addMessage(sender, text) {
    const box = document.getElementById("deskMessages");
    const bubble = document.createElement("div");
    bubble.className = `desk-msg desk-msg-${sender}`;
    // textContent (not innerHTML) so nobody can inject HTML through the chat
    bubble.textContent = text;
    box.appendChild(bubble);
    box.scrollTop = box.scrollHeight;
    return bubble;
  },

  showTyping() {
    const bubble = this.addMessage("bot", "");
    bubble.classList.add("desk-typing");
    bubble.innerHTML = "<span></span><span></span><span></span>";
    return bubble;
  },

  async handleUserMessage(rawText) {
    const text = rawText.trim();
    if (!text) return;

    this.addMessage("user", text);
    const typing = this.showTyping();

    const reply = await this.getBotReply(text);

    // A short pause
    setTimeout(() => {
      typing.remove();
      this.addMessage("bot", reply);
    }, 450);
  },

  // backend.

  async getBotReply(message) {
    const text = message.toLowerCase();
    const team = this.findTeam(text);

    if (this.hasWord(text, ["live scores?", "score now", "today'?s score"])) {
      return "I can't see live scores, sorry. Please watch the match live on JioHotstar. I can tell you about completed matches though!";
    }

    if (this.hasWord(text, ["wild ?card", "trials?", "register", "registration", "fee", "audition", "12[- ]ball"])) {
      return this.wildcardReply();
    }

    if (this.hasWord(text, ["contact", "email", "phone", "call", "address", "reach", "support"])) {
      return "You can reach the CCL team here:\nEmail: hello@ccl.in\nPhone: +91-9505885533\nOffice: Jubilee Hills, Hyderabad, Telangana";
    }

    // Captain is checked before merch so "captain" never gets mistaken for "cap"
    if (this.hasWord(text, ["captains?", "skipper"])) {
      return this.captainReply(team);
    }

    if (this.hasWord(text, ["jerseys?", "caps?", "merch", "merchandise", "shop", "store", "buy", "prices?", "cart", "bag", "shipping"])) {
      return this.merchReply();
    }

    if (this.hasWord(text, ["watch", "stream", "streaming", "hotstar", "jiohotstar", "broadcast", "telecast", "tv"])) {
      return "You can watch every CCL match live on JioHotstar (our official digital streaming partner). Star Sports is our broadcast partner.";
    }

    if (this.hasWord(text, ["formats?", "rules?", "powerplay", "d/l", "duckworth", "rain", "semi-?finals?", "qualify", "qualification", "overs?", "t20"])) {
      return this.rulesReply(text);
    }

    if (this.hasWord(text, ["top scorers?", "most runs", "run scorers?", "batters?", "batsm[ae]n", "runs"])) {
      return this.leadersReply(text, "batters", "runs");
    }

    if (this.hasWord(text, ["wickets?", "bowlers?", "most wickets"])) {
      return this.leadersReply(text, "bowlers", "wickets");
    }

    if (this.hasWord(text, ["mvp", "rankings?"])) {
      return this.leadersReply(text, "rankings", "points");
    }

    if (this.hasWord(text, ["squad", "players?", "roster", "line-?up"])) {
      return this.squadReply(team);
    }

    if (this.hasWord(text, ["points", "table", "standings?", "nrr", "position"])) {
      return this.pointsReply(text);
    }

    if (this.hasWord(text, ["champions?", "winners?", "won", "trophy", "trophies", "title", "titles", "runner", "lifted"])) {
      return this.championReply(text, team);
    }

    if (this.hasWord(text, ["matches", "match", "results?", "scores?", "fixtures?", "final"])) {
      return this.matchesReply();
    }

    if (this.hasWord(text, ["teams?", "franchises?"])) {
      return "The 8 CCL franchises are:\n" + CCL_DATA.teams.map((t) => `• ${t.name} (Capt: ${t.captain})`).join("\n");
    }

    // The user only typed a team name,
    if (team) {
      return `${team.name}\nCaptain: ${team.captain}\nSquad listed on our site: ${team.squad.length} players.\nAsk me for the "${team.name} squad" to see everyone.`;
    }

    if (this.hasWord(text, ["thanks?", "thank", "thx"])) {
      return "You're welcome! Ask me anything else about CCL.";
    }

    if (this.hasWord(text, ["hi+", "hello", "hey", "namaste", "good (morning|afternoon|evening)"])) {
      return "Hello! I'm CCLDesk. Try asking: \"Who won 2025?\" or \"Karnataka squad\".";
    }

    return "Sorry, I didn't understand that one. I can help with teams, squads, captains, match results, points tables, top players, Wild Card trials, merchandise and contact details. For anything else, email hello@ccl.in.";
  },

  //  Small helper tools

  // true if the text contains any of the words (whole words only, so "cap" won't match "captain")
  hasWord(text, patterns) {
    return new RegExp(`\\b(${patterns.join("|")})\\b`).test(text);
  },

  // Looks for a team by full name, id (e.g. "karnataka") or last word (e.g. "bulldozers")
  findTeam(text) {
    return CCL_DATA.teams.find((team) => {
      const fullName = team.name.toLowerCase();
      const lastWord = fullName.split(" ").pop();
      return text.includes(fullName) || text.includes(team.id) || text.includes(lastWord);
    });
  },

  // Reads a year like 2025 from the message. Defaults to the latest season.
  getSeason(text) {
    const typedYear = text.match(/\b(20\d{2})\b/);
    const year = typedYear ? typedYear[1] : "2026";
    return { year, season: CCL_DATA.seasons[year] };
  },

  unknownSeasonReply(year) {
    const years = Object.keys(CCL_DATA.seasons).sort().join(", ");
    return `I don't have data for ${year} yet. Seasons I know: ${years}.`;
  },

  // One small function per topic 

  wildcardReply() {
    return "CCL 2027 Wild Card - Phase 2 Trials:\n• Registration fee: ₹1,499\n• Format: 12 balls (6 powerplay + 6 open field) in front of CCL coaches\n• Cities: Ahmedabad, Bengaluru, Hyderabad, Patna, Lucknow, Visakhapatnam, Vijayawada, Chennai, Kolkata, Chandigarh, Trivandrum, Kochi, Delhi, Mumbai and Pune\nTap \"Secure My Entry Now\" on the Home page to register.";
  },

  captainReply(team) {
    if (team) return `${team.captain} is the captain of ${team.name}.`;
    return "Team captains:\n" + CCL_DATA.teams.map((t) => `• ${t.name}: ${t.captain}`).join("\n");
  },

  squadReply(team) {
    if (!team) return "Which team? For example, ask \"Bengal Tigers squad\".";
    const players = team.squad.map((p) => `• ${p.name} - ${p.role}${p.captain ? " (C)" : ""}`);
    return `${team.name} squad:\n${players.join("\n")}`;
  },

  merchReply() {
    const jersey = CCL_DATA.merch.find((item) => item.type === "Jersey");
    const cap = CCL_DATA.merch.find((item) => item.type === "Cap");
    return `Official CCL merchandise:\n• Team jerseys: ₹${jersey.price}\n• Fan caps: ₹${cap.price}\nAll 8 teams are available in the Merchandise page (More > Merchandise).`;
  },

  rulesReply(text) {
    const rules = CCL_DATA.guidelines;
    if (this.hasWord(text, ["rain", "d/l", "duckworth"])) return rules.weather.points.join("\n");
    if (this.hasWord(text, ["semi-?finals?", "qualify", "qualification"])) return rules.stage.points.join("\n");
    return rules.format.points.join("\n");
  },

  leadersReply(text, category, unit) {
    const { year, season } = this.getSeason(text);
    if (!season) return this.unknownSeasonReply(year);

    const top = season.stats[category].slice(0, 3);
    const lines = top.map(([value, name, teamName], i) => `${i + 1}. ${name} (${teamName}) - ${value} ${unit}`);
    return `${season.seasonName} - top ${category}:\n${lines.join("\n")}`;
  },

  pointsReply(text) {
    const { year, season } = this.getSeason(text);
    if (!season) return this.unknownSeasonReply(year);

    const topFour = season.points.slice(0, 4).map((row, i) => {
      const nrr = row.nrr ?? "n/a";
      return `${i + 1}. ${row.team} - ${row.pts} pts (NRR ${nrr})`;
    });
    return `${season.seasonName} - top 4:\n${topFour.join("\n")}\nSee the Points Table page for the full standings.`;
  },

  championReply(text, team) {
    // "How many titles has Karnataka won?"
    if (team && this.hasWord(text, ["how many", "times", "titles"])) {
      const wonYears = Object.keys(CCL_DATA.seasons)
        .sort()
        .filter((yr) => CCL_DATA.seasons[yr].champion === team.name);
      if (wonYears.length === 0) return `${team.name} has no title in the seasons listed on our site.`;
      return `${team.name} won ${wonYears.length} title(s) in the seasons listed on our site: ${wonYears.join(", ")}.`;
    }

    const { year, season } = this.getSeason(text);
    if (!season) return this.unknownSeasonReply(year);

    let reply = `${season.seasonName}\nChampion: ${season.champion}\nRunner-up: ${season.runnerUp}`;
    if (year === "2026") reply += `\nFinal: ${CCL_DATA.matches[0].result}`;
    return reply;
  },

  matchesReply() {
    const recent = CCL_DATA.matches.slice(0, 3).map((m) => `• ${m.label.replace("CCL 2026 • ", "")} (${m.date}): ${m.result}`);
    return `Latest CCL 2026 results:\n${recent.join("\n")}\nOpen the Matches page for all scorecards.`;
  }
};

document.addEventListener("DOMContentLoaded", () => CCL_CHATBOT.init());