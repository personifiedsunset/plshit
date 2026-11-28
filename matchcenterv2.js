/* ============================================================
   2026/27 CUSTOM PREMIER LEAGUE — MATCH CENTER V2
   Rebuilt parser, standings, match logs, leaderboards and storage.

   Starting snapshot: end of GW11.
   Imported matches from GW12 onward update that snapshot.
   Matches from GW1-GW11 may be displayed, but are NOT added
   to the seeded totals (to prevent double-counting).
   ============================================================ */

"use strict";

const TEAMS = [
  "Arsenal", "Brighton", "Chelsea", "Clank Team", "Doors FC",
  "J-Team", "Liverpool", "Lona FC", "Magic Team", "Manchester City",
  "Mewna FC", "Miniso FC", "Noaks", "Planet Team", "Raptors",
  "Rosaceae FC", "Sondico", "Tigers", "Tottenham Hotspur", "Wheelavil City"
];

const TEAM_ALIASES = {
  "ARSENAL": "Arsenal",
  "BRIGHTON": "Brighton",
  "CHELSEA": "Chelsea",
  "CLANK TEAM": "Clank Team",
  "CLANK": "Clank Team",
  "DOORS FC": "Doors FC",
  "DOORS": "Doors FC",
  "J-TEAM": "J-Team",
  "LIVERPOOL": "Liverpool",
  "LONA FC": "Lona FC",
  "LONA": "Lona FC",
  "MAGIC TEAM": "Magic Team",
  "MANCHESTER CITY": "Manchester City",
  "MAN CITY": "Manchester City",
  "MEWNA FC": "Mewna FC",
  "MEWNA": "Mewna FC",
  "MINISO FC": "Miniso FC",
  "MINISO": "Miniso FC",
  "NOAKS": "Noaks",
  "PLANET TEAM": "Planet Team",
  "RAPTORS": "Raptors",
  "ROSACEAE FC": "Rosaceae FC",
  "ROSACEAE": "Rosaceae FC",
  "SONDICO": "Sondico",
  "TIGERS": "Tigers",
  "TOTTENHAM HOTSPUR": "Tottenham Hotspur",
  "TOTTENHAM": "Tottenham Hotspur",
  "SPURS": "Tottenham Hotspur",
  "WHEELAVIL CITY": "Wheelavil City",
  "WHEELAVIL": "Wheelavil City"
};

const BASE_THROUGH_GW = 11;
const STORAGE_KEY = "pl_2026_27_gw12_plus_v2";

const BASE_STANDINGS = {
  "Rosaceae FC":       { p: 11, w: 6, d: 2, l: 3, gf: 22, ga: 16, pts: 20, form: ["d", "w", "l", "w", "w"] },
  "Tottenham Hotspur": { p: 11, w: 6, d: 2, l: 3, gf: 18, ga: 13, pts: 20, form: ["w", "d", "d", "l", "w"] },
  "Mewna FC":          { p: 11, w: 6, d: 2, l: 3, gf: 14, ga: 10, pts: 20, form: ["w", "w", "w", "d", "d"] },
  "Clank Team":        { p: 11, w: 5, d: 4, l: 2, gf: 15, ga: 7, pts: 19, form: ["d", "d", "l", "d", "w"] },
  "J-Team":            { p: 11, w: 5, d: 2, l: 4, gf: 24, ga: 22, pts: 17, form: ["d", "l", "w", "l", "w"] },
  "Magic Team":        { p: 11, w: 5, d: 2, l: 4, gf: 15, ga: 13, pts: 17, form: ["d", "w", "l", "w", "w"] },
  "Chelsea":           { p: 11, w: 5, d: 2, l: 4, gf: 13, ga: 12, pts: 17, form: ["w", "l", "w", "w", "d"] },
  "Tigers":            { p: 11, w: 4, d: 4, l: 3, gf: 13, ga: 9, pts: 16, form: ["d", "d", "d", "w", "l"] },
  "Liverpool":         { p: 11, w: 4, d: 4, l: 3, gf: 15, ga: 12, pts: 16, form: ["w", "d", "l", "l", "d"] },
  "Doors FC":          { p: 11, w: 4, d: 4, l: 3, gf: 18, ga: 18, pts: 16, form: ["d", "l", "w", "l", "d"] },
  "Miniso FC":         { p: 11, w: 5, d: 1, l: 5, gf: 13, ga: 13, pts: 16, form: ["l", "w", "l", "w", "l"] },
  "Planet Team":       { p: 11, w: 4, d: 3, l: 4, gf: 11, ga: 10, pts: 15, form: ["w", "d", "l", "w", "d"] },
  "Noaks":             { p: 11, w: 4, d: 2, l: 5, gf: 23, ga: 20, pts: 14, form: ["l", "w", "l", "l", "d"] },
  "Manchester City":   { p: 11, w: 3, d: 4, l: 4, gf: 16, ga: 18, pts: 13, form: ["l", "d", "l", "l", "d"] },
  "Brighton":          { p: 11, w: 3, d: 4, l: 4, gf: 14, ga: 17, pts: 13, form: ["l", "w", "w", "d", "d"] },
  "Lona FC":           { p: 11, w: 4, d: 0, l: 7, gf: 9, ga: 18, pts: 12, form: ["l", "w", "w", "w", "w"] },
  "Sondico":           { p: 11, w: 2, d: 5, l: 4, gf: 10, ga: 13, pts: 11, form: ["d", "l", "d", "l", "l"] },
  "Raptors":           { p: 11, w: 3, d: 2, l: 6, gf: 16, ga: 24, pts: 11, form: ["d", "l", "w", "d", "l"] },
  "Arsenal":           { p: 11, w: 1, d: 7, l: 3, gf: 14, ga: 17, pts: 10, form: ["d", "l", "d", "l", "l"] },
  "Wheelavil City":    { p: 11, w: 2, d: 2, l: 7, gf: 6, ga: 17, pts: 8, form: ["d", "l", "w", "w", "l"] }
};

const BASE_GOALS = {
  "Raze|Noaks": 10,
  "Sanmi|Clank Team": 9,
  "Kifo|Raptors": 8,
  "Salamiya|Manchester City": 8,
  "Sienna|Tottenham Hotspur": 8,
  "Vyra|Tigers": 8,
  "Hornet|Doors FC": 7,
  "Mewra|Mewna FC": 7,
  "Emmillia|Brighton": 6,
  "Earth|Planet Team": 6,
  "Gordon|Raptors": 6,
  "Gulianna|Rosaceae FC": 6,
  "Mimmia|J-Team": 6,
  "Ruvianna|Rosaceae FC": 6,
  "Tride|J-Team": 6,
  "Varissa|Sondico": 6,
  "Zaedra|Miniso FC": 5,
  "Cyan|Doors FC": 4,
  "Demilade|Doors FC": 4,
  "Gashparada|Liverpool": 4,
  "Jannie|Chelsea": 4,
  "Jodia|Rosaceae FC": 4,
  "Mars|Magic Team": 4,
  "Mewni|Mewna FC": 4,
  "Nastya|Manchester City": 4,
  "Pavo|Lona FC": 4,
  "Uicanna|J-Team": 4,
  "Wizardi|Magic Team": 4,
  "Xíama|Tottenham Hotspur": 4
};

const BASE_ASSISTS = {
  "Demilade|Doors FC": 8,
  "Tride|J-Team": 8,
  "Uicanna|J-Team": 8,
  "Vivaynia|Rosaceae FC": 7,
  "Miriadus|Rosaceae FC": 6,
  "Vena|Magic Team": 6,
  "Jannie|Chelsea": 5,
  "Madia|Liverpool": 5,
  "Mewra|Mewna FC": 5,
  "Neptri|Noaks": 5,
  "Pleco|Noaks": 5,
  "Quivana|Tigers": 5,
  "Raze|Noaks": 5,
  "Dusk|Raptors": 4,
  "Gordon|Raptors": 4,
  "Jodia|Rosaceae FC": 4,
  "Kayte|Manchester City": 4,
  "Levlyn|Brighton": 4,
  "Nastya|Manchester City": 4,
  "Ribi|Arsenal": 4,
  "Sanarata|Sondico": 4,
  "Sanmi|Clank Team": 4,
  "Undesse|Raptors": 4,
  "Venus|Planet Team": 4,
  "Xíama|Tottenham Hotspur": 4,
  "Callisto|Doors FC": 3,
  "Clank|Clank Team": 3,
  "Elliane|Manchester City": 3,
  "Fer|Miniso FC": 3,
  "Ganymede|Planet Team": 3,
  "Madeleine|Brighton": 3,
  "Melianna|Chelsea": 3,
  "Mimmia|J-Team": 3,
  "Norasuta|Liverpool": 3,
  "Rachet|Clank Team": 3,
  "Rollo|Lona FC": 3,
  "Sunev|Tottenham Hotspur": 3,
  "Vaelyn|Arsenal": 3
};


const DEFAULT_LOGS = `GW 12
CLANK TEAM 3-2 LONA
Lineups:
Clank Team (3-4-3):
GK: Quark - 6.8
CB: Naze - 6.7
CB: Klash - 6.6
CB: Vask - 6.7
LM: Jaint - 7.1
CM: Clank - 8.8
CM: Nefari - 7.2
RM: Flanc - 7.3
LW: Sanmi - 8.7
RW: Ranmo - 7.2
ST: Rachet - 8.4

Lona FC (4-3-3 Attack):
GK: Arven - 6.0
LB: Ivara - 6.4
CB: Mirek - 6.2
CB: Tolv - 6.3
RB: Kairo - 6.5
CM: Rollo - 6.9
CM: Nyara - 7.5
CAM: Zenis - 7.7
LW: Lunie - 6.8
RW: Kess - 6.9
ST: Pavo - 8.5

Timeline:
1’ - Kickoff
21’ - Clank goal 1-0. Sanmi cut inside from the left and laid it off to Clank 25 yards out, who unleashed an absolute screamer into the top corner past Arven.
39’ - Rachet goal 2-0. Clank glided past Nyara in midfield and slipped a crisp through ball to Rachet, who finished it calmly past Arven.
45’ - 2 mins of stoppage time
45 + 2’ - HT
46’ - Kickoff
49’ - Sanmi goal 3-0. Rachet held up the ball on the edge of the box before flicking it into the path of Sanmi, who slotted it cleanly past Arven.
78’ - Pavo goal 3-1. Zenis threaded a lovely pass between Klash and Vask to Pavo, who spun and fired into the bottom corner past Quark.
87’ - Pavo goal 3-2. Nyara won the ball back in midfield and played a ball over the top to Pavo, who volleyed it first time past Quark to set up a tense finish.
90’ - 4 mins of stoppage time
90 + 4’ - FT`;

function normalizeTeam(raw) {
  const clean = String(raw || "").trim();
  return TEAM_ALIASES[clean.toUpperCase()] || clean;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function getSavedRawLogs() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_LOGS;
  } catch (error) {
    console.warn("Match Center: localStorage is unavailable.", error);
    return DEFAULT_LOGS;
  }
}

function saveRawLogs(raw) {
  try {
    localStorage.setItem(STORAGE_KEY, raw);
    return true;
  } catch (error) {
    console.error("Match Center: could not save match logs.", error);
    return false;
  }
}

function parseRawLogs(rawText) {
  const lines = String(rawText || "").split(/\r?\n/);
  const matches = [];
  let currentGW = 12;
  let currentMatch = null;
  let mode = "none";

  const headerRegex =
    /^([A-Za-zÀ-ÿ0-9\s\-&'.]+?)\s+(\d+)\s*[-–]\s*(\d+)\s+([A-Za-zÀ-ÿ0-9\s\-&'.]+)$/;

  function finishCurrentMatch() {
    if (!currentMatch) return;
    currentMatch.goals.sort((a, b) => a.minuteValue - b.minuteValue);
    matches.push(currentMatch);
    currentMatch = null;
  }

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const gwMatch = line.match(/^GW\s*(\d+)/i);

    if (gwMatch) {
      finishCurrentMatch();
      currentGW = Number.parseInt(gwMatch[1], 10);
      mode = "none";
      continue;
    }

    const headerMatch = line.match(headerRegex);

    if (headerMatch) {
      finishCurrentMatch();

      currentMatch = {
        id: `${currentGW}|${normalizeTeam(headerMatch[1])}|${normalizeTeam(headerMatch[4])}`,
        gw: currentGW,
        home: normalizeTeam(headerMatch[1]),
        homeScore: Number.parseInt(headerMatch[2], 10),
        awayScore: Number.parseInt(headerMatch[3], 10),
        away: normalizeTeam(headerMatch[4]),
        lineups: [],
        timeline: [],
        goals: [],
        assists: [],
        parseWarnings: []
      };

      mode = "none";
      continue;
    }

    if (!currentMatch) continue;

    if (/^Lineups:/i.test(line)) {
      mode = "lineups";
      continue;
    }

    if (/^Timeline:/i.test(line)) {
      mode = "timeline";
      continue;
    }

    if (/^\d+(?:\s*\+\s*\d+)?\s*[’']\s*-/.test(line)) {
      mode = "timeline";
    }

    if (mode === "lineups") {
      currentMatch.lineups.push(line);
    } else if (mode === "timeline") {
      currentMatch.timeline.push(line);

      const goal = extractGoalAndAssist(line, currentMatch);
      if (goal) currentMatch.goals.push(goal);
    }
  }

  finishCurrentMatch();
  return matches;
}

function minuteToNumber(minuteText) {
  const parts = String(minuteText).match(/(\d+)(?:\s*\+\s*(\d+))?/);

  if (!parts) return 0;

  return Number(parts[1]) + (Number(parts[2] || 0) / 100);
}

function extractGoalAndAssist(line, match) {
  const goalRegex =
    /^(\d+(?:\s*\+\s*\d+)?)\s*[’']\s*-\s*(.+?)\s+(goal|own goal)\s+(\d+)\s*[-–]\s*(\d+)(?:[.!:]?\s*(.*))?$/i;

  const found = line.match(goalRegex);
  if (!found) return null;

  const minute = found[1].replace(/\s+/g, " ");
  const scorer = found[2].trim();
  const goalType = found[3].toLowerCase();
  const newHomeScore = Number.parseInt(found[4], 10);
  const newAwayScore = Number.parseInt(found[5], 10);
  const description = String(found[6] || "").replace(/^[\s.!:]+/, "");

  const previousGoal = match.goals.length
    ? match.goals[match.goals.length - 1]
    : null;

  const previousHomeScore = previousGoal
    ? previousGoal.homeScore
    : 0;

  const previousAwayScore = previousGoal
    ? previousGoal.awayScore
    : 0;

  let scoringTeam = null;

  if (newHomeScore > previousHomeScore) {
    scoringTeam = match.home;
  } else if (newAwayScore > previousAwayScore) {
    scoringTeam = match.away;
  } else {
    const homeGoalsSoFar = match.goals.filter(
      goal => goal.team === match.home
    ).length;

    const awayGoalsSoFar = match.goals.filter(
      goal => goal.team === match.away
    ).length;

    if (newHomeScore > homeGoalsSoFar) {
      scoringTeam = match.home;
    } else if (newAwayScore > awayGoalsSoFar) {
      scoringTeam = match.away;
    }
  }

  if (!scoringTeam) {
    match.parseWarnings.push(
      `Could not identify scoring team for: ${line}`
    );
    return null;
  }

  const ownGoal = goalType === "own goal";
  const assister = ownGoal
    ? ""
    : findAssister(description, scorer);

  return {
    minute,
    minuteValue: minuteToNumber(minute),
    player: scorer,
    team: scoringTeam,
    assister,
    ownGoal,
    homeScore: newHomeScore,
    awayScore: newAwayScore,
    description
  };
}

function findAssister(description, scorer) {
  if (!description) return "";

  const text = description.replace(/\s+/g, " ").trim();

  const explicit = text.match(
    /\b(?:assisted by|assist by)\s+([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]*)/i
  );

  if (explicit && explicit[1].toLowerCase() !== scorer.toLowerCase()) {
    return explicit[1];
  }

  const patterns = [
    /([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]*)\s+(?:cut inside|glided|drove|ran|surged|dribbled|carried|raced|broke|won the ball back|intercepted|recovered|held up|controlled|laid it off|flicked it|threaded|slipped|played|sent|delivered|crossed|passed|squared|pulled back|picked out|found|set up|fed)\b/i,

    /([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]*)'s\s+(?:pass|cross|through ball|delivery|layoff|flick)\b/i
  ];

  for (const pattern of patterns) {
    const found = text.match(pattern);

    if (found && found[1].toLowerCase() !== scorer.toLowerCase()) {
      return found[1];
    }
  }

  const toPattern = text.match(
    /\b([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]*)\s+(?:passed|played|slipped|threaded|laid|flicked)\b/i
  );

  if (toPattern && toPattern[1].toLowerCase() !== scorer.toLowerCase()) {
    return toPattern[1];
  }

  return "";
}

function cloneBaseStandings() {
  const copy = {};

  for (const team of TEAMS) {
    const source = BASE_STANDINGS[team];

    copy[team] = {
      team,
      p: source.p,
      w: source.w,
      d: source.d,
      l: source.l,
      gf: source.gf,
      ga: source.ga,
      gd: source.gf - source.ga,
      pts: source.pts,
      form: [...source.form]
    };
  }

  return copy;
}

function cloneCountMap(source) {
  return Object.fromEntries(
    Object.entries(source).map(([key, value]) => [key, value])
  );
}

function addCount(map, player, team, amount = 1) {
  if (!player || !team) return;

  const key = `${player}|${team}`;
  map[key] = (map[key] || 0) + amount;
}

function addMatchToTable(table, match) {
  const home = table[match.home];
  const away = table[match.away];

  if (!home || !away) {
    match.parseWarnings.push(
      "One or both teams are not in the configured team list."
    );
    return;
  }

  home.p++;
  away.p++;

  home.gf += match.homeScore;
  home.ga += match.awayScore;

  away.gf += match.awayScore;
  away.ga += match.homeScore;

  if (match.homeScore > match.awayScore) {
    home.w++;
    away.l++;

    home.pts += 3;

    home.form.push("w");
    away.form.push("l");

  } else if (match.homeScore < match.awayScore) {
    away.w++;
    home.l++;

    away.pts += 3;

    home.form.push("l");
    away.form.push("w");

  } else {
    home.d++;
    away.d++;

    home.pts++;
    away.pts++;

    home.form.push("d");
    away.form.push("d");
  }

  home.form = home.form.slice(-5);
  away.form = away.form.slice(-5);

  home.gd = home.gf - home.ga;
  away.gd = away.gf - away.ga;
}

function buildAllData() {
  const raw = getSavedRawLogs();
  const matches = parseRawLogs(raw);

  const table = cloneBaseStandings();
  const goals = cloneCountMap(BASE_GOALS);
  const assists = cloneCountMap(BASE_ASSISTS);

  const countedMatches = matches
    .filter(match => match.gw > BASE_THROUGH_GW)
    .slice()
    .sort((a, b) => a.gw - b.gw);

  for (const match of countedMatches) {
    addMatchToTable(table, match);

    for (const goal of match.goals) {
      if (goal.ownGoal) continue;

      addCount(goals, goal.player, goal.team);

      if (goal.assister) {
        addCount(assists, goal.assister, goal.team);
      }
    }
  }

  const sortedTable = Object.values(table).sort((a, b) =>
    b.pts - a.pts ||
    b.gd - a.gd ||
    b.gf - a.gf ||
    a.team.localeCompare(b.team)
  );

  renderTable(sortedTable);
  populateFilters(matches);
  renderMatches(matches);
  renderLeaderboard("scorers-body", goals);
  renderLeaderboard("assisters-body", assists);

  return {
    matches,
    table: sortedTable,
    goals,
    assists
  };
}

function renderTable(rows) {
  const tbody = document.getElementById("live-table-body");

  if (!tbody) return;

  tbody.innerHTML = rows.map((row, index) => {
    const position = index + 1;
    let zoneClass = "";

        if (position <= 5) {
      zoneClass = "zone-ucl";
    } else if (position <= 7) {
      zoneClass = "zone-uel";
    } else if (position === 8) {
      zoneClass = "zone-uecl";
    } else if (position >= 18) {
      zoneClass = "zone-rel";
    }


    const gd = row.gd > 0
      ? `+${row.gd}`
      : String(row.gd);

    const form = row.form.map(result =>
      `<span class="form-badge ${result}">${result.toUpperCase()}</span>`
    ).join("");

    return `
      <tr class="${zoneClass}">
        <td><strong>${position}</strong></td>
        <td><strong>${escapeHTML(row.team)}</strong></td>
        <td>${row.p}</td>
        <td>${row.w}</td>
        <td>${row.d}</td>
        <td>${row.l}</td>
        <td>${row.gf}</td>
        <td>${row.ga}</td>
        <td>${gd}</td>
        <td><strong>${row.pts}</strong></td>
        <td>${form || "—"}</td>
      </tr>
    `;
  }).join("");
}

function populateFilters(matches) {
  const gwSelect = document.getElementById("gw-filter");
  const teamSelect = document.getElementById("team-filter");

  if (!gwSelect || !teamSelect) return;

  const previousGW = gwSelect.value || "ALL";
  const previousTeam = teamSelect.value || "ALL";

  const gameweeks = [...new Set(
    matches.map(match => match.gw)
  )].sort((a, b) => a - b);

  gwSelect.innerHTML =
    `<option value="ALL">All Gameweeks (${gameweeks.length})</option>` +
    gameweeks.map(gw =>
      `<option value="${gw}">GW ${gw}</option>`
    ).join("");

  teamSelect.innerHTML =
    `<option value="ALL">All Teams</option>` +
    TEAMS.map(team =>
      `<option value="${escapeHTML(team)}">${escapeHTML(team)}</option>`
    ).join("");

  if (gameweeks.includes(Number(previousGW))) {
    gwSelect.value = previousGW;
  } else {
    gwSelect.value = "ALL";
  }

  if (TEAMS.includes(previousTeam)) {
    teamSelect.value = previousTeam;
  } else {
    teamSelect.value = "ALL";
  }
}

function renderMatches(cachedMatches) {
  const matches = cachedMatches || parseRawLogs(getSavedRawLogs());

  const gwSelect = document.getElementById("gw-filter");
  const teamSelect = document.getElementById("team-filter");
  const searchInput = document.getElementById("match-search");
  const container = document.getElementById("matches-list");

  if (!container) return;

  const gwValue = gwSelect ? gwSelect.value : "ALL";
  const teamValue = teamSelect ? teamSelect.value : "ALL";
  const query = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  const filtered = matches.filter(match => {
    if (gwValue !== "ALL" && String(match.gw) !== gwValue) {
      return false;
    }

    if (
      teamValue !== "ALL" &&
      match.home !== teamValue &&
      match.away !== teamValue
    ) {
      return false;
    }

    if (query) {
      const goalText = match.goals.map(goal =>
        `${goal.player} ${goal.assister} ${goal.team}`
      ).join(" ");

      const searchable = [
        match.home,
        match.away,
        goalText,
        match.lineups.join(" "),
        match.timeline.join(" ")
      ].join(" ").toLowerCase();

      if (!searchable.includes(query)) {
        return false;
      }
    }

    return true;
  }).slice().reverse();

  if (!filtered.length) {
    container.innerHTML = `
      <div class="match-card">
        <div class="match-header">
          No matches found for these filters.
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((match, index) => {
    const goalSummary = match.goals.length
      ? match.goals.map(goal =>
          `${escapeHTML(goal.player)}${
            goal.assister
              ? ` (${escapeHTML(goal.assister)})`
              : ""
          }`
        ).join(", ")
      : "No goals recorded";

    const lineups = match.lineups.length
      ? match.lineups.map(line =>
          escapeHTML(line)
        ).join("\n")
      : "No lineup recorded.";

    const timeline = match.timeline.length
      ? match.timeline.map(event => {
          let className = "";

          if (/\bgoal\b|own goal/i.test(event)) {
            className = "goal-event";
          } else if (/yellow card|red card/i.test(event)) {
            className = "card-event";
          }

          return `
            <li class="${className}">
              ${escapeHTML(event)}
            </li>
          `;
        }).join("")
      : "<li>No timeline recorded.</li>";

    return `
      <article class="match-card" data-match-index="${index}">
        <div class="match-header" role="button" tabindex="0" aria-expanded="false">
          <span class="gw-pill">GW ${match.gw}</span>

          <span class="scoreline">
            ${escapeHTML(match.home)}
            ${match.homeScore} – ${match.awayScore}
            ${escapeHTML(match.away)}
          </span>

          <span class="goals-summary">
            ⚽ ${goalSummary} ▾
          </span>
        </div>

        <div class="match-details">
          <div class="details-grid">

            <div class="detail-col">
              <h4>Lineups &amp; Ratings</h4>
              <div class="lineup-block">${lineups}</div>
            </div>

            <div class="detail-col">
              <h4>Match Timeline</h4>
              <ul class="timeline-list">${timeline}</ul>
            </div>

          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderLeaderboard(tbodyId, countMap) {
  const tbody = document.getElementById(tbodyId);

  if (!tbody) return;

  const rows = Object.entries(countMap).map(([key, count]) => {
    const separator = key.lastIndexOf("|");

    return {
      player: key.slice(0, separator),
      team: key.slice(separator + 1),
      count
    };
  }).sort((a, b) =>
    b.count - a.count ||
    a.player.localeCompare(b.player) ||
    a.team.localeCompare(b.team)
  );

  if (!rows.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4">No data recorded yet.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = rows.slice(0, 25).map((row, index) => `
    <tr>
      <td><strong>${index + 1}</strong></td>
      <td><strong>${escapeHTML(row.player)}</strong></td>
      <td>${escapeHTML(row.team)}</td>
      <td><strong>${row.count}</strong></td>
    </tr>
  `).join("");
}

function importMatches(append) {
  const inputEl = document.getElementById("raw-match-input");
  const statusEl = document.getElementById("import-status");

  if (!inputEl || !statusEl) return;

  const incoming = inputEl.value.trim();

  if (!incoming) {
    statusEl.textContent = "Paste match text first.";
    return;
  }

  const incomingMatches = parseRawLogs(incoming);

  if (!incomingMatches.length) {
    statusEl.textContent =
      "No fixtures were recognised. Check the GW and TEAM 2-1 TEAM header format.";
    return;
  }

  const existingRaw = getSavedRawLogs();
  const existingMatches = append
    ? parseRawLogs(existingRaw)
    : [];

  const existingIds = new Set(
    existingMatches.map(match => match.id)
  );

  const freshMatches = incomingMatches.filter(
    match => !existingIds.has(match.id)
  );

  const duplicates = incomingMatches.length - freshMatches.length;

  if (append && freshMatches.length === 0) {
    statusEl.textContent =
      "Nothing imported: all recognised fixtures already exist in the saved logs.";
    return;
  }

  if (append && duplicates > 0 && freshMatches.length > 0) {
    statusEl.textContent =
      `${duplicates} duplicate fixture(s) detected. Import the new fixtures separately to avoid duplicate records.`;
    return;
  }

  const updated = append
    ? `${existingRaw.trim()}\n\n${incoming}`
    : incoming;

  if (!saveRawLogs(updated)) {
    statusEl.textContent =
      "Could not save. Your browser may have blocked local storage.";
    return;
  }

  inputEl.value = "";

  buildAllData();

  const oldGWMatches = incomingMatches.filter(
    match => match.gw <= BASE_THROUGH_GW
  ).length;

  let message =
    `${incomingMatches.length} match(es) imported and saved. Table and player statistics updated.`;

  if (oldGWMatches) {
    message +=
      ` ${oldGWMatches} match(es) from GW ${BASE_THROUGH_GW} or earlier are retained in the logs but excluded from calculations because those gameweeks are already in the starting snapshot.`;
  }

  statusEl.textContent = message;
}

function resetToDefault() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Could not clear saved match logs.", error);
  }

  const inputEl = document.getElementById("raw-match-input");
  const statusEl = document.getElementById("import-status");

  if (inputEl) inputEl.value = "";

  buildAllData();

  if (statusEl) {
    statusEl.textContent =
      "Reset to the GW12 sample match and GW11 starting snapshot.";
  }
}

function switchTab(tabId, button) {
  document.querySelectorAll(".section").forEach(section => {
    section.classList.remove("active");
  });

  const target = document.getElementById(`tab-${tabId}`);

  if (target) {
    target.classList.add("active");
  }

  document.querySelectorAll("header .nav-btn").forEach(navButton => {
    navButton.classList.remove("active");
  });

  if (button) {
    button.classList.add("active");
  }
}

function attachMatchCardEvents() {
  const container = document.getElementById("matches-list");

  if (!container || container.dataset.eventsAttached === "true") {
    return;
  }

  function toggleCard(header) {
    const card = header.closest(".match-card");

    if (!card) return;

    const isOpen = card.classList.toggle("open");

    header.setAttribute("aria-expanded", String(isOpen));
  }

  container.addEventListener("click", event => {
    const header = event.target.closest(".match-header");

    if (header && header.closest(".match-card")) {
      toggleCard(header);
    }
  });

  container.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    const header = event.target.closest(".match-header");

    if (!header) return;

    event.preventDefault();
    toggleCard(header);
  });

  container.dataset.eventsAttached = "true";
}

// Keep these functions available to the existing HTML's inline handlers.
window.switchTab = switchTab;
window.renderMatches = renderMatches;
window.importMatches = importMatches;
window.resetToDefault = resetToDefault;

// Start the app after the HTML elements exist.
attachMatchCardEvents();
buildAllData();