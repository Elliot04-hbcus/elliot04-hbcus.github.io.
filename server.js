<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#121212">
<meta name="color-scheme" content="light dark">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="HBCU Surge">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<title>HBCU Surge | SWAC &amp; MEAC</title>

<script>
/* Sets light or dark before the page paints, so there is no flash */
(function () {
  var mode = "auto";
  try { mode = localStorage.getItem("hs-theme") || "auto"; } catch (e) {}
  var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var resolved = mode === "auto" ? (dark ? "dark" : "light") : mode;
  document.documentElement.setAttribute("data-theme", resolved);
})();
</script>

<style>
/* =====================================================================
   HBCU Surge - styles
   Sections: 1 Colors  2 Basics  3 Header  4 Bottom nav  5 Scores
             6 Teams   7 Standings  8 Tables  9 Pop-ups  10 Skeletons
             11 Phones
   ===================================================================== */

/* ---------- 1. COLORS (light and dark) ---------- */
:root {
  color-scheme: light;
  --bg: #f2f2f2;
  --card: #ffffff;
  --card2: #f5f5f5;
  --text: #111111;
  --muted: #666666;
  --line: #e6e6e6;
  --chip: #dddddd;
  --thead: #121212;
  --header: #121212;
  --accent: #cc0000;
  --live: #d32f2f;
  --win: #1b7f3b;
  --next: #fff4f4;
  --hover: #f7f7f7;
  --field: #bbbbbb;
  --shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
  --shadow-hover: 0 3px 8px rgba(0, 0, 0, 0.18);
  --overlay: rgba(0, 0, 0, 0.6);
  --bottom-h: 60px;
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --bg: #0e0e10;
  --card: #1a1a1d;
  --card2: #252529;
  --text: #ececec;
  --muted: #a3a3ab;
  --line: #2c2c31;
  --chip: #2c2c31;
  --thead: #2a2a2f;
  --header: #000000;
  --accent: #e53935;
  --live: #ff6b6b;
  --win: #5ccf7c;
  --next: #2b1a1c;
  --hover: #222226;
  --field: #4a4a50;
  --shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
  --shadow-hover: 0 3px 8px rgba(0, 0, 0, 0.6);
  --overlay: rgba(0, 0, 0, 0.75);
}

/* ---------- 2. BASICS ---------- */
* { box-sizing: border-box; margin: 0; padding: 0; }

[hidden] { display: none !important; }

html { -webkit-text-size-adjust: 100%; }

body {
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
}

body.modal-open { overflow: hidden; }

button, a { -webkit-tap-highlight-color: transparent; }
button { font-family: inherit; color: inherit; cursor: pointer; touch-action: manipulation; }

h2 { margin-bottom: 0.8rem; font-size: 1.1rem; text-transform: uppercase; }
h4 { margin: 1.2rem 0 0.5rem; font-size: 0.95rem; }
.muted { color: var(--muted); font-size: 0.9rem; }
.status-line { margin-bottom: 0.8rem; color: var(--muted); font-size: 0.85rem; }
.table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
.fav-star { color: #f5a623; font-size: 0.85em; }

/* ---------- 3. HEADER ---------- */
.site-header {
  background: var(--header); color: #fff; padding: 1rem 2rem;
  display: flex; justify-content: space-between; align-items: center;
  flex-wrap: wrap; gap: 1rem;
}
.brand { font-size: 1.5rem; text-transform: uppercase; }
.brand span { color: var(--accent); }
.header-right { display: flex; align-items: center; gap: 0.6rem; }
.view-tabs { display: flex; gap: 0.4rem; }

.view-btn, .nav-link {
  background: #2a2a2a; color: #dddddd; border: none; border-radius: 999px;
  padding: 0.4rem 1rem; font-size: 0.8rem; font-weight: 700; text-transform: uppercase;
  text-decoration: none; display: inline-flex; align-items: center; justify-content: center;
}
.view-btn.active { background: var(--accent); color: #fff; }

.theme-btn {
  background: #2a2a2a; color: #fff; border: none; border-radius: 50%;
  width: 36px; height: 36px; font-size: 1.1rem; line-height: 1;
}

.tab {
  background: transparent; border: none; border-bottom: 3px solid transparent;
  color: #cccccc; padding: 0.6rem 1rem; font-weight: 700; text-transform: uppercase;
}
.tab.active { color: #fff; border-bottom-color: var(--accent); }

/* ---------- 4. BOTTOM NAV (phones only) ---------- */
.bottom-nav {
  display: none; position: fixed; left: 0; right: 0; bottom: 0; z-index: 30;
  background: var(--header); border-top: 1px solid #2a2a2a;
  padding-bottom: env(safe-area-inset-bottom);
}
.bottom-nav svg {
  width: 24px; height: 24px; fill: none; stroke: currentColor;
  stroke-width: 2; stroke-linejoin: round; stroke-linecap: round;
}
.bottom-nav .view-btn, .bottom-nav .nav-link {
  flex: 1; flex-direction: column; gap: 2px; background: none; border-radius: 0;
  color: #aaaaaa; font-size: 0.68rem; min-height: var(--bottom-h); padding: 0.4rem 0;
  letter-spacing: 0.03em;
}
.bottom-nav .view-btn.active, .bottom-nav .nav-link.active { background: none; color: #ff6b63; }

/* Pull to refresh bubble */
.ptr {
  position: fixed; top: 0; left: 50%; transform: translate(-50%, -120%); z-index: 40;
  background: var(--thead); color: #fff; padding: 0.5rem 1rem; border-radius: 999px;
  font-size: 0.8rem; font-weight: 700; pointer-events: none; opacity: 0; transition: opacity 0.15s;
}

/* ---------- 5. SCORES PAGE ---------- */
.controls {
  display: flex; justify-content: space-between; align-items: center;
  flex-wrap: wrap; gap: 1rem; padding: 1rem 2rem 0;
}
.conf-filters { display: flex; gap: 0.5rem; }
.chip {
  background: var(--chip); color: var(--text); border: none; border-radius: 999px;
  padding: 0.4rem 0.9rem; font-size: 0.8rem; font-weight: 700; text-transform: uppercase;
}
.chip.active { background: var(--accent); color: #fff; }
.week-nav { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
.week-label { min-width: 190px; text-align: center; font-weight: 800; }
.nav-btn {
  background: var(--thead); color: #fff; border: none; border-radius: 6px;
  padding: 0.45rem 0.8rem; font-size: 0.8rem; font-weight: 700;
}
.nav-btn-alt { background: var(--card); color: var(--text); border: 1px solid var(--field); }

.layout { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; padding: 1rem 2rem 2rem; }
.status-bar {
  display: flex; justify-content: space-between; align-items: center;
  gap: 1rem; margin-bottom: 0.4rem; font-size: 0.8rem; color: var(--muted);
}
.hint { margin-bottom: 1rem; color: var(--muted); font-size: 0.8rem; }
.hint-touch { display: none; }
.link-btn {
  background: none; border: none; color: var(--accent);
  font-size: 0.8rem; font-weight: 700; text-decoration: underline;
}
.empty {
  background: var(--card); border-radius: 8px; padding: 1.5rem;
  color: var(--muted); text-align: center;
}

.day { margin-bottom: 1.5rem; }
.day-title {
  display: flex; align-items: center; gap: 0.6rem; padding-bottom: 0.4rem;
  margin-bottom: 0.8rem; border-bottom: 2px solid var(--thead);
  font-size: 1rem; text-transform: uppercase;
}
.day-title.today { border-bottom-color: var(--accent); }
.today-tag {
  background: var(--accent); color: #fff; border-radius: 4px;
  padding: 1px 6px; font-size: 0.65rem;
}
.day-count { margin-left: auto; color: var(--muted); font-size: 0.75rem; font-weight: 500; text-transform: none; }
.cards { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }

.game { background: var(--card); border-radius: 8px; padding: 1rem; box-shadow: var(--shadow); }
.game.clickable { cursor: pointer; }
.game.clickable:hover { transform: translateY(-2px); box-shadow: var(--shadow-hover); }
.game-meta { display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.6rem; }
.badge { background: var(--card2); border-radius: 4px; padding: 2px 6px; font-size: 0.68rem; font-weight: 700; }
.badge.live { background: var(--live); color: #fff; }
.badge.final { background: var(--thead); color: #fff; }
.tag { margin-left: auto; color: var(--muted); font-size: 0.65rem; font-weight: 700; text-transform: uppercase; }
.team-row {
  display: flex; justify-content: space-between; align-items: center;
  gap: 0.5rem; padding: 0.35rem 0; font-size: 1.05rem;
}
.team-row.winner { font-weight: 800; }
.team-info { display: flex; flex-direction: column; }
.team-conf { color: var(--accent); font-size: 0.6rem; font-weight: 800; letter-spacing: 0.04em; }
.team-record { color: var(--muted); font-size: 0.7rem; font-weight: 400; }
.score { font-size: 1.2rem; font-weight: 800; }

.summary { background: var(--card); border-radius: 8px; padding: 0.5rem 1rem; box-shadow: var(--shadow); }
.summary-row { display: flex; justify-content: space-between; padding: 0.6rem 0; border-bottom: 1px solid var(--line); }
.summary-row:last-child { border-bottom: none; }
.summary-row strong { font-size: 1.1rem; }

.site-footer { padding: 1.5rem 2rem 2rem; color: var(--muted); font-size: 0.75rem; text-align: center; }

/* ---------- 6. TEAMS PAGE ---------- */
.teams-view { padding: 1rem 2rem 2rem; }
.conf-section { margin-bottom: 2rem; }
.conf-heading {
  display: flex; align-items: baseline; gap: 0.8rem;
  padding-bottom: 0.4rem; margin-bottom: 1rem;
  border-bottom: 3px solid var(--accent); font-size: 1.3rem;
}
.conf-count { color: var(--muted); font-size: 0.8rem; font-weight: 500; text-transform: none; }

.teams-grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
.team-card {
  display: flex; flex-direction: column; gap: 0.3rem; background: var(--card); color: var(--text);
  border: none; border-left: 6px solid var(--thead); border-radius: 8px; padding: 1rem; text-align: left;
  font-size: 1rem; font-weight: 700; box-shadow: var(--shadow);
}
.team-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-hover); }
.team-card-conf { color: var(--accent); font-size: 0.7rem; font-weight: 800; letter-spacing: 0.04em; }
.team-card-top { display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
.team-logo { width: 36px; height: 36px; flex: none; object-fit: contain; background: #fff; border-radius: 6px; padding: 2px; }
.team-logo.big { width: 52px; height: 52px; }
.player-cell { display: flex; align-items: center; gap: 0.6rem; }
.avatar {
  position: relative; flex: none; width: 34px; height: 34px; border-radius: 50%; overflow: hidden;
  background: var(--thead); color: #e6e6e6; font-size: 0.7rem; font-weight: 800;
  display: inline-flex; align-items: center; justify-content: center;
}
.avatar img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; background: var(--card); }

.subtabs { display: flex; flex-wrap: wrap; gap: 0.3rem; margin: 0.8rem 0 1rem; border-bottom: 2px solid var(--line); }
.subtab {
  background: none; border: none; border-bottom: 3px solid transparent; margin-bottom: -2px;
  padding: 0.6rem 1.1rem; color: var(--muted); font-size: 0.9rem; font-weight: 700; text-transform: uppercase;
}
.subtab:hover { color: var(--text); }
.subtab.active { color: var(--text); border-bottom-color: var(--accent); }

.team-head { display: flex; align-items: center; gap: 0.8rem; margin-top: 1rem; }
.team-head h2 { margin-bottom: 0; font-size: 1.4rem; }
.team-conf-tag { background: var(--accent); color: #fff; border-radius: 4px; padding: 2px 8px; font-size: 0.7rem; font-weight: 800; }

/* ---------- 7. STANDINGS PAGE ---------- */
.standings-view { padding: 1rem 2rem 2rem; }
.standings-table th, .standings-table td {
  text-align: center; white-space: nowrap; padding: 0.6rem 0.7rem; font-size: 0.9rem;
}
.standings-table th:first-child, .standings-table td:first-child { text-align: left; }
.standings-table td:first-child { white-space: normal; min-width: 150px; font-weight: 700; }
.standings-table tbody tr.clickable { cursor: pointer; }
.standings-table tbody tr.clickable:hover td { background: var(--hover); }
.standings-table tr.leader td:first-child { box-shadow: inset 4px 0 0 var(--accent); }
.standings-table tr.pending td { color: var(--muted); font-weight: 400; }
.standings-table th:first-child, .standings-table td:first-child { position: sticky; left: 0; z-index: 1; }
.standings-table tbody td:first-child { background: var(--card); }
.standings-table thead th:first-child { background: var(--thead); z-index: 2; }
.rank { display: inline-block; min-width: 1.5rem; color: var(--muted); font-weight: 700; }
.streak-w { color: var(--win); font-weight: 700; }
.streak-l { color: var(--live); font-weight: 700; }
.division-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; align-items: start; }
.division-title { margin-bottom: 0.6rem; font-size: 1rem; text-transform: uppercase; }
@media (max-width: 900px) {
  .division-grid { grid-template-columns: 1fr; }
}

/* ---------- 8. TABLES ---------- */
table { width: 100%; background: var(--card); border-collapse: collapse; border-radius: 8px; overflow: hidden; }
th, td { padding: 0.6rem 0.8rem; text-align: left; border-bottom: 1px solid var(--line); }
th { background: var(--thead); color: #fff; font-size: 0.8rem; text-transform: uppercase; }

.result { display: inline-block; min-width: 1.4rem; margin-right: 0.3rem; font-weight: 800; }
.result.win { color: var(--win); }
.result.loss, .result.live { color: var(--live); }
.season-picker { display: inline-flex; align-items: center; gap: 0.5rem; margin: 0.2rem 0 0.6rem; color: var(--muted); font-size: 0.8rem; font-weight: 700; text-transform: uppercase; }
.season-picker select { appearance: none; -webkit-appearance: none; font: inherit; font-size: 0.95rem; font-weight: 600; text-transform: none; color: var(--text); background: var(--card) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%234a6fd8' stroke-width='2'/%3E%3C/svg%3E") no-repeat right 0.9rem center; border: 1px solid var(--line); border-radius: 999px; padding: 0.45rem 2.4rem 0.45rem 1.1rem; min-height: 40px; cursor: pointer; }
.schedule-table tr.next-game td { background: var(--next); font-weight: 700; }
.schedule-table tr.clickable { cursor: pointer; }
.schedule-table tr.clickable:hover td { background: var(--hover); }

.roster-tools { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; margin: 0.8rem 0; }
.roster-tools .status-line { margin-bottom: 0; }
.search-box {
  padding: 0.5rem 0.8rem; border: 1px solid var(--field); border-radius: 6px; font-size: 0.9rem;
  min-width: 220px; background: var(--card); color: var(--text);
}
.player-link { background: none; border: none; padding: 0.2rem 0; color: var(--accent); font-size: inherit; font-weight: 700; text-align: left; }
.player-link:hover { text-decoration: underline; }
.pos { margin-left: 0.4rem; color: var(--muted); font-size: 0.7rem; font-weight: 400; }

.stats-table th, .stats-table td,
.box-table th, .box-table td,
.log-table th, .log-table td { white-space: nowrap; text-align: center; padding: 0.45rem 0.6rem; font-size: 0.85rem; }
.box-table td:first-child, .box-table th:first-child,
.log-table td:first-child, .log-table th:first-child { text-align: left; }
.box-table td:first-child { white-space: normal; min-width: 120px; }
.log-table td:nth-child(2) { text-align: left; }
.stats-table tbody th { background: var(--card2); color: var(--text); text-align: left; text-transform: none; }
.total-row th, .total-row td { background: var(--card2); color: var(--text); font-weight: 800; text-transform: none; }
.note { margin-top: 0.5rem; color: var(--muted); font-size: 0.75rem; }

/* First column stays visible while the stats scroll sideways */
.box-table th:first-child, .box-table td:first-child,
.log-table th:first-child, .log-table td:first-child,
.stats-table th:first-child, .stats-table td:first-child { position: sticky; left: 0; z-index: 1; }
.box-table tbody td:first-child, .log-table tbody td:first-child { background: var(--card); }
.box-table thead th:first-child, .log-table thead th:first-child, .stats-table thead th:first-child { background: var(--thead); z-index: 2; }
.stats-table tbody th:first-child { background: var(--card2); }
.total-row th:first-child, .total-row td:first-child { background: var(--card2); }

/* ---------- 9. POP-UPS ---------- */
.modal {
  position: fixed; inset: 0; z-index: 50; display: flex; align-items: center;
  justify-content: center; padding: 1rem; background: var(--overlay);
}
.modal-top { z-index: 60; }
.modal-box {
  position: relative; width: 100%; max-width: 720px; max-height: 90vh;
  overflow-y: auto; background: var(--card); color: var(--text); border-radius: 10px; padding: 1.5rem;
}
.modal-box.wide { max-width: 940px; }
.modal-close {
  position: absolute; top: 0.6rem; right: 0.8rem; background: none; border: none;
  font-size: 1.8rem; line-height: 1; color: var(--text);
}

.player-head { display: flex; align-items: center; flex-wrap: wrap; gap: 1rem 1.4rem; margin-bottom: 1rem; }
.player-name-block { flex: 0 1 auto; min-width: 0; }
.player-details { flex: 0 1 auto; margin-left: 1rem; }
.player-details dl { margin: 0; display: grid; gap: 0.55rem; border-left: 2px solid var(--line); padding-left: 1.3rem; }
.player-details dl > div { display: grid; grid-template-columns: 6.2rem 1fr; gap: 0.6rem; align-items: baseline; }
.player-details dt { color: var(--muted); font-size: 0.78rem; text-transform: uppercase; }
.player-details dd { margin: 0; font-weight: 700; }
@media (max-width: 640px) { .player-details { flex-basis: 100%; margin-left: 0; } }
.quick-totals dl { display: flex; flex-wrap: wrap; gap: 0.5rem 1.2rem; margin: 0.15rem 0 0.4rem; }
.quick-totals dt { color: var(--muted); font-size: 0.7rem; font-weight: 700; text-transform: uppercase; }
.quick-totals dd { font-weight: 700; font-size: 1.05rem; margin: 0; }
.quick-label { margin: 0.5rem 0 0; color: var(--muted); font-size: 0.72rem; font-weight: 700; text-transform: uppercase; }
/* Player pop-up header: same layout on phones and desktop */
.player-head { display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 0.15rem 1rem; align-items: center; margin-top: 0.4rem; }
.player-head .player-number { grid-row: 1 / 3; }
.player-name-block { display: contents; }
.player-name-block h3 { grid-column: 2; align-self: end; margin: 0; font-size: 1.3rem; line-height: 1.15; }
.player-name-block #player-sub { grid-column: 2; align-self: start; margin: 0; }
.player-number.has-photo { width: 64px; height: 64px; }
.quick-totals { grid-column: 1 / -1; margin-top: 0.7rem; padding: 0.6rem 0.8rem; background: var(--card); border: 1px solid var(--line); border-radius: 12px; }
.quick-totals .quick-label { margin: 0 0 0.2rem; }
.quick-totals dl { justify-content: space-between; gap: 0.4rem 0.6rem; margin: 0; }
.quick-totals dd { font-size: 1.15rem; }
.player-details { grid-column: 1 / -1; margin: 0.6rem 0 0; }
.player-details dl { border-left: none; padding-left: 0; gap: 0.35rem; border-top: 1px solid var(--line); padding-top: 0.7rem; }
.player-details dl > div { grid-template-columns: 6rem 1fr; }
#player-split.subtabs { flex-wrap: nowrap; overflow: visible; gap: 0; margin: 0.2rem 0 0.9rem; padding: 3px; background: var(--chip); border: none; border-radius: 999px; }
#player-split .subtab { flex: 1 1 0; min-height: 38px; padding: 0.4rem 0.6rem; text-align: center; border: none; border-radius: 999px; }
#player-split .subtab.active { background: var(--card); color: var(--text); box-shadow: 0 1px 3px rgba(0,0,0,0.2); }
@media (max-width: 640px) {
  .log-table th, .log-table td { padding: 0.4rem 0.5rem; font-size: 0.8rem; }
}
.player-number {
  position: relative; flex: none; overflow: hidden;
  display: flex; align-items: center; justify-content: center; width: 56px; height: 56px;
  border-radius: 50%; background: var(--thead); color: #fff; font-size: 1.2rem; font-weight: 800;
}
.player-number.has-photo { width: 76px; height: 76px; overflow: visible; }
.player-number img.player-photo {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 50%; background: var(--card);
  border: 2px solid var(--line);
}
.jersey-badge {
  position: absolute; right: -4px; bottom: -4px; min-width: 26px; height: 26px; padding: 0 5px; border-radius: 13px;
  background: var(--thead); color: #fff; font-size: 0.75rem; font-weight: 800; display: flex; align-items: center; justify-content: center;
  border: 2px solid var(--card);
}
.player-number:not(:has(img.player-photo)) .jersey-badge { display: none; }
.bio-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 0.8rem; margin-bottom: 0.4rem; }
.bio-grid dt { color: var(--muted); font-size: 0.7rem; font-weight: 700; text-transform: uppercase; }
.bio-grid dd { font-weight: 700; }

.gh-teams { display: grid; gap: 0.3rem; margin-bottom: 0.3rem; max-width: 460px; }
.gh-team { display: flex; justify-content: space-between; align-items: center; font-size: 1.3rem; }
.gh-team.winner { font-weight: 800; }
.gh-score { font-size: 1.7rem; font-weight: 800; }
.linescore { margin: 0.8rem 0 0; max-width: 460px; }
.linescore th, .linescore td { text-align: center; padding: 0.3rem 0.6rem; font-size: 0.8rem; }
.linescore th:first-child, .linescore td:first-child { text-align: left; }

/* ---------- 10. SKELETON PLACEHOLDERS ---------- */
.skeleton {
  position: relative; overflow: hidden; background: var(--card);
  border-radius: 8px; box-shadow: var(--shadow);
}
.skel-line { height: 14px; border-radius: 6px; background: var(--card2); margin: 0.7rem 1rem; }
.skeleton::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(128, 128, 128, 0.18), transparent);
  transform: translateX(-100%); animation: shimmer 1.3s infinite;
}
@keyframes shimmer { to { transform: translateX(100%); } }
@keyframes sheet-up { from { transform: translateY(40px); opacity: 0; } to { transform: none; opacity: 1; } }

@media (prefers-reduced-motion: reduce) {
  .skeleton::after { animation: none; }
  .modal-box { animation: none !important; }
}

@media (pointer: coarse) {
  html { overscroll-behavior-y: contain; }
  .hint-mouse { display: none; }
  .hint-touch { display: inline; }
}

/* ---------- ADDED: favorites, live updates ---------- */
.status-actions { display: flex; align-items: center; gap: 1rem; }
.auto-toggle { display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; cursor: pointer; min-height: 28px; }
.auto-toggle input { width: 18px; height: 18px; }
.team-card-wrap { position: relative; }
.team-card-wrap .team-card { width: 100%; padding-right: 3rem; }
.fav-toggle {
  position: absolute; top: 4px; right: 4px; width: 44px; height: 44px; background: none; border: none;
  font-size: 1.4rem; color: var(--muted); border-radius: 50%;
}
.fav-toggle.on { color: #f5a623; }
.team-head { flex-wrap: wrap; }
.team-head .nav-btn { margin-left: auto; }
.site-footer a { color: var(--muted); }
:focus-visible { outline: 3px solid #2f7df6; outline-offset: 2px; }

/* ---------- ADDED: home page ---------- */
.home-view { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; padding: 1rem 2rem 2rem; align-items: start; }
.home-panel { min-width: 0; }
.home-head { display: flex; align-items: baseline; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.3rem; }
.home-head h2 { font-size: 1.05rem; text-transform: uppercase; letter-spacing: 0.04em; }
.home-sub { color: var(--muted); font-size: 0.8rem; margin-bottom: 0.7rem; min-height: 1.2em; }
.home-conf { margin-bottom: 1.2rem; }
.home-conf h3 { font-size: 0.8rem; margin-bottom: 0.3rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.06em; }
.home-table { width: 100%; border-collapse: collapse; background: var(--card); box-shadow: var(--shadow); }
.home-table th { padding: 0.4rem 0.6rem; font-size: 0.7rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; text-align: left; border-bottom: 1px solid var(--line); }
.home-table th.num, .home-table td.num { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
.home-table td { padding: 0.7rem 0.6rem; border-bottom: 1px solid var(--line); font-size: 0.9rem; }
.home-table tr.clickable { cursor: pointer; }
.home-table tr.clickable:hover { background: var(--hover); }
.home-table .rank { color: var(--muted); display: inline-block; width: 1.4rem; }
@media (max-width: 760px) { .home-view { grid-template-columns: 1fr; padding: 0.8rem 1rem 1.5rem; gap: 1.2rem; } }

/* ---------- 11. PHONES ---------- */
@media (max-width: 700px) {
  body { padding-bottom: calc(var(--bottom-h) + env(safe-area-inset-bottom)); }

  /* Header: logo + theme button on top, sport switch below */
  .site-header { display: grid; grid-template-columns: 1fr auto; align-items: center; padding: 0.7rem 1rem 0.5rem; gap: 0.5rem; }
  .brand { font-size: 1.25rem; }
  .view-tabs { display: none; }
  .header-right { display: contents; }
  .theme-btn { order: 2; width: 44px; height: 44px; }
  .sport-tabs { order: 3; grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); }
  .tab { text-align: center; padding: 0.7rem 0.5rem; min-height: 44px; }
  .bottom-nav { display: flex; }

  /* Sticky filters and week buttons */
  .controls {
    position: sticky; top: 0; z-index: 15; background: var(--bg); flex-direction: column;
    align-items: stretch; gap: 0.5rem; padding: 0.6rem 1rem; border-bottom: 1px solid var(--line);
  }
  .conf-filters { overflow-x: auto; flex-wrap: nowrap; scrollbar-width: none; }
  .conf-filters::-webkit-scrollbar { display: none; }
  .chip { flex: 0 0 auto; min-height: 44px; padding: 0.5rem 1.1rem; font-size: 0.85rem; }
  .week-nav { display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 0.4rem; width: 100%; }
  .week-label { min-width: 0; align-self: center; font-size: 0.9rem; }
  .nav-btn { min-height: 44px; font-size: 0.85rem; }
  #this-week { grid-column: 1 / -1; min-height: 36px; }

  /* Games */
  .layout { grid-template-columns: 1fr; padding: 0.8rem 1rem 1.5rem; gap: 1rem; }
  .layout > aside { order: -1; }
  .layout > aside h2 { display: none; }
  .summary { display: grid; grid-template-columns: repeat(5, 1fr); text-align: center; padding: 0.5rem 0.3rem; }
  .summary-row { flex-direction: column-reverse; align-items: center; border: none; padding: 0.2rem; }
  .summary-row span { font-size: 0.62rem; color: var(--muted); }
  .cards { grid-template-columns: 1fr; }
  .day-title { position: sticky; top: var(--controls-h, 0px); z-index: 5; background: var(--bg); padding-top: 0.5rem; }
  .game { padding: 0.9rem; }

  /* Teams and standings */
  .teams-view { padding: 0.8rem 1rem 1.5rem; }
  .standings-view { padding: 0.8rem 1rem 1.5rem; }
  .standings-table th, .standings-table td { padding: 0.55rem 0.5rem; font-size: 0.85rem; }
  .teams-grid { grid-template-columns: repeat(2, 1fr); gap: 0.6rem; }
  .team-card { padding: 0.8rem; font-size: 0.95rem; min-height: 64px; }
  .team-head h2 { font-size: 1.15rem; }
  .subtabs { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
  .subtabs::-webkit-scrollbar { display: none; }
  .subtab { flex: 0 0 auto; white-space: nowrap; min-height: 44px; padding: 0.6rem 1rem; }
  .roster-tools { flex-direction: column; align-items: stretch; gap: 0.4rem; }
  .search-box { width: 100%; min-width: 0; min-height: 44px; font-size: 16px; }
  .hide-sm { display: none; }
  th, td { padding: 0.55rem 0.5rem; }
  .player-link { padding: 0.35rem 0; }
  .nav-btn, .link-btn { min-height: 44px; }
  .site-footer { padding: 1rem 1rem 1.5rem; }

  /* Pop-ups become full-screen sheets */
  .modal { padding: 0; align-items: flex-end; }
  .modal-box, .modal-box.wide {
    max-width: none; width: 100%; height: 100%; max-height: 100%; border-radius: 0;
    padding: 3.5rem 1rem 2rem; animation: sheet-up 0.22s ease-out;
  }
  .modal-close {
    position: fixed; top: calc(env(safe-area-inset-top) + 6px); right: 10px;
    width: 44px; height: 44px; border-radius: 50%; background: var(--card2);
    font-size: 1.6rem; z-index: 2;
  }
  .gh-team { font-size: 1.1rem; }
  .gh-score { font-size: 1.5rem; }
  .box-table th, .box-table td, .log-table th, .log-table td, .stats-table th, .stats-table td {
    font-size: 0.8rem; padding: 0.4rem 0.5rem;
  }
}
</style>
</head>

<body>

<div id="ptr" class="ptr" aria-hidden="true">Pull to refresh</div>

<!-- ==================== HEADER ==================== -->
<header class="site-header">
  <h1 class="brand">HBCU <span>Surge</span></h1>

  <nav class="view-tabs" aria-label="Choose a page">
    <button class="view-btn active" data-view="home">Home</button>
    <button class="view-btn" data-view="scores">Scores</button>
    <button class="view-btn" data-view="teams">Teams</button>
    <button class="view-btn" data-view="standings">Standings</button>
    <a class="nav-link" href="/fan-talk">Fan Talk</a>
    <a class="nav-link" href="/recruiting">Recruiting</a>
  </nav>

  <div class="header-right">
    <nav class="sport-tabs" aria-label="Choose a sport">
      <button class="tab active" data-sport="football">Football</button>
      <button class="tab" data-sport="basketball">MBB</button>
      <button class="tab" data-sport="wbb">WBB</button>
    </nav>
    <button id="theme-btn" class="theme-btn" aria-label="Change theme" title="Change theme">&#9680;</button>
  </div>
</header>

<!-- ==================== HOME PAGE ==================== -->
<section id="home-view" class="home-view" aria-label="Home">
  <div class="home-panel">
    <div class="home-head"><h2>Games</h2><button class="link-btn" data-goto="scores">All scores &rarr;</button></div>
    <p class="home-sub" id="home-games-sub"></p>
    <div id="home-games"></div>
  </div>
  <div class="home-panel">
    <div class="home-head"><h2>Standings</h2><button class="link-btn" data-goto="standings">Full standings &rarr;</button></div>
    <p class="home-sub" id="home-standings-sub"></p>
    <div id="home-standings"></div>
  </div>
</section>

<!-- ==================== SCORES PAGE ==================== -->
<section id="scores-controls" class="controls" hidden>
  <div class="conf-filters" aria-label="Choose a conference">
    <button class="chip active" data-conf="ALL">All</button>
    <button class="chip" data-conf="SWAC">SWAC</button>
    <button class="chip" data-conf="MEAC">MEAC</button>
    <button class="chip" data-conf="MINE" id="chip-mine">&#9733; Mine</button>
  </div>

  <div class="week-nav" aria-label="Choose a week">
    <button id="prev-week" class="nav-btn">&larr; Prev</button>
    <div id="week-label" class="week-label"></div>
    <button id="next-week" class="nav-btn">Next &rarr;</button>
    <button id="this-week" class="nav-btn nav-btn-alt">This week</button>
  </div>
</section>

<main id="scores-layout" class="layout" hidden>
  <section>
    <div class="status-bar">
      <span id="status-text"></span>
      <span class="status-actions">
        <label class="auto-toggle" id="live-wrap" hidden><input type="checkbox" id="live-toggle" checked> Live updates</label>
        <button id="refresh" class="link-btn">Refresh</button>
      </span>
    </div>
    <p class="hint">
      <span class="hint-mouse">Click any game to see its box score and player stats.</span>
      <span class="hint-touch">Tap any game for its box score. Swipe left or right to change weeks, or pull down to refresh.</span>
    </p>
    <div id="schedule"></div>
  </section>

  <aside>
    <h2>Week at a glance</h2>
    <div id="summary" class="summary"></div>
  </aside>
</main>

<!-- ==================== TEAMS PAGE ==================== -->
<section id="teams-view" class="teams-view" hidden>

  <div id="teams-list-panel">
    <p id="teams-status" class="status-line"></p>
    <div id="teams-sections"></div>
  </div>

  <div id="team-panel" hidden>
    <button id="team-back" class="nav-btn">&larr; All teams</button>

    <div class="team-head">
      <img id="team-logo" class="team-logo big" alt="" hidden draggable="false">
      <h2 id="team-title"></h2>
      <span id="team-conf-tag" class="team-conf-tag"></span>
      <button id="team-follow" class="nav-btn nav-btn-alt" aria-pressed="false">&#9734; Follow</button>
    </div>

    <div id="detail-tabs" class="subtabs" aria-label="Choose what to view">
      <button class="subtab active" data-ttab="schedule">Schedule</button>
      <button class="subtab" data-ttab="roster">Roster</button>
      <button class="subtab" data-ttab="coaches">Coaches</button>
    </div>

    <div id="schedule-pane">
      <label class="season-picker">Season <select id="season-select" aria-label="Choose a season"></select></label>
      <p id="team-schedule-status" class="status-line"></p>
      <p class="hint">Tap a game for its box score.</p>
      <div class="table-wrap">
        <table class="schedule-table">
          <thead><tr><th>Date</th><th>Opponent</th><th>Result / Time</th></tr></thead>
          <tbody id="team-schedule-body"></tbody>
        </table>
      </div>
    </div>

    <div id="coaches-pane" hidden>
      <p id="coaches-status" class="status-line"></p>
      <div class="table-wrap">
        <table class="roster-table">
          <thead><tr><th>Name</th><th>Role</th></tr></thead>
          <tbody id="coaches-body"></tbody>
        </table>
      </div>
    </div>

    <div id="roster-pane" hidden>
      <div class="roster-tools">
        <input id="roster-search" class="search-box" type="search"
               placeholder="Search players" aria-label="Search players">
        <span id="roster-status" class="status-line"></span>
      </div>
      <div class="table-wrap">
        <table class="roster-table">
          <thead>
            <tr>
              <th>#</th><th>Name</th><th>Pos</th><th>Class</th>
              <th class="hide-sm">Ht</th><th class="hide-sm">Wt</th><th class="hide-sm">Hometown</th>
            </tr>
          </thead>
          <tbody id="roster-body"></tbody>
        </table>
      </div>
    </div>
  </div>

</section>

<!-- ==================== STANDINGS PAGE ==================== -->
<section id="standings-view" class="standings-view" hidden>
  <div class="status-bar">
    <span id="standings-status"></span>
    <button id="standings-refresh" class="link-btn">Refresh</button>
  </div>
  <p class="hint">
    <span class="hint-mouse">Click a team to open its schedule and roster.</span>
    <span class="hint-touch">Tap a team to open its schedule and roster.</span>
  </p>
  <div id="standings-sections"></div>
  <p id="standings-note" class="note"></p>
</section>

<!-- ==================== GAME POP-UP (box score) ==================== -->
<div id="game-modal" class="modal" hidden>
  <div class="modal-box wide" role="dialog" aria-modal="true" aria-label="Game details">
    <button id="game-close" class="modal-close" aria-label="Close">&times;</button>
    <div id="game-head"></div>
    <div id="game-tabs" class="subtabs"></div>
    <div id="game-body"></div>
  </div>
</div>

<!-- ==================== PLAYER POP-UP ==================== -->
<div id="player-modal" class="modal modal-top" hidden>
  <div class="modal-box wide" role="dialog" aria-modal="true" aria-label="Player details">
    <button id="modal-close" class="modal-close" aria-label="Close">&times;</button>
    <div id="player-head"></div>
    <div id="player-tabs" class="subtabs" aria-label="Choose what to view">
      <button class="subtab active" data-ptab="games">Game by game</button>
      <button class="subtab" data-ptab="season">Season totals</button>
    </div>
    <div id="player-split" class="subtabs" aria-label="Passing or rushing" hidden>
      <button class="subtab active" data-psplit="pass">Passing</button>
      <button class="subtab" data-psplit="rush">Rushing</button>
    </div>
    <div id="player-games"></div>
    <div id="player-season" hidden></div>
  </div>
</div>

<footer class="site-footer">
  <p>Scores, schedules, rosters and stats are for information only and may be delayed or incomplete.
     This site is independent and is not affiliated with any conference or school.</p>
  <p><a href="rules.html">Community rules</a> &middot; <a href="privacy.html">Privacy</a></p>
</footer>

<!-- ==================== BOTTOM NAV (phones) ==================== -->
<nav class="bottom-nav" aria-label="Main">
  <button class="view-btn active" data-view="home">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>
    <span>Home</span>
  </button>
  <button class="view-btn" data-view="scores">
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/></svg>
    <span>Scores</span>
  </button>
  <button class="view-btn" data-view="teams">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>
    <span>Teams</span>
  </button>
  <button class="view-btn" data-view="standings">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>
    <span>Standings</span>
  </button>
  <a class="nav-link" href="/fan-talk">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>
    <span>Fan Talk</span>
  </a>
  <a class="nav-link" href="/recruiting">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>
    <span>Recruit</span>
  </a>
</nav>


<script>
/* =====================================================================
   HBCU Surge - all JavaScript
   Sections:
     1 Settings          2 Helpers (dates, theme, saved data)
     3 Scores data       4 Teams data        5 Game + player data
     6 Scores page       7 Teams page        8 Standings page
     9 Game pop-up      10 Player pop-up    11 Buttons + touch
    12 Start
   ===================================================================== */

/* ---------- 1. SETTINGS (edit these) ---------- */

// Your online data helper (a free Cloudflare Worker). If you named your
// Worker something other than "hbcu-surge-data", change this address.
// Leave it "" when you are only using the site on your own computer.
var PROXY_URL = "https://hbcu-surge-data.elliotross04.workers.dev";

// Which route the data takes:
//   1. http://localhost:3000 (node server.js)  -> your helper server
//   2. PROXY_URL filled in                      -> your online data helper
// On when you run node server.js locally (port 3000) or host it on a real server.
// Off when opened as a file or on a static host like GitHub Pages (those use PROXY_URL).
var USE_SERVER = location.port === "3000" ||
  (/^https?:$/.test(location.protocol) && !/(github\.io|pages\.dev)$/.test(location.hostname));
var SITE_BASE = "/api/site/";
var ATHLETE_BASE = "/api/athlete/";

if (!USE_SERVER && PROXY_URL) {
  var proxyRoot = PROXY_URL.replace(/\/+$/, "");
  SITE_BASE = proxyRoot + "/site/";
  ATHLETE_BASE = proxyRoot + "/athlete/";
}

var CONFIG = {
  // Data routes (handled by your helper). They can change without notice.
  apiBase: SITE_BASE,
  athleteApi: ATHLETE_BASE,
  basketballLeague: "basketball/mens-college-basketball",
  wbbLeague: "basketball/womens-college-basketball",
  footballLeague: "football/college-football",
  basketballGroup: "50",   // all Division I
  footballGroup: "81",     // FCS
// SWAC divisions (football). CHECK swac.org: schools can move between divisions.
  swacDivisions: {
    East: ["Alabama A&M", "Alabama State", "Bethune-Cookman", "Florida A&M", "Jackson State", "Mississippi Valley State"],
    West: ["Alcorn State", "Arkansas-Pine Bluff", "Grambling State", "Prairie View A&M", "Southern", "Texas Southern"]
  },

  // Sports that use the East/West split on the Standings page.
  // Add "basketball" to this list to split basketball too.
  divisionSports: ["football"],

  // Optional real conference ID numbers (leave "" to use the team lists)
  swacId: "",
  meacId: "",

  // CHECK swac.org and meacsports.com: memberships change over time.
  swacTeams: [
    "Alabama A&M", "Alabama State", "Alcorn State", "Arkansas-Pine Bluff",
    "Bethune-Cookman", "Florida A&M", "Grambling", "Grambling State",
    "Jackson State", "Mississippi Valley State", "Prairie View A&M",
    "Southern", "Texas Southern"
  ],
  meacTeams: [
    "Coppin State", "Delaware State", "Howard", "Maryland Eastern Shore", "UMES",
    "Morgan State", "Norfolk State", "North Carolina Central", "NC Central",
    "South Carolina State", "SC State"
  ],

  // Built-in team list. Any team that live data doesn't return is added
  // from here. "noFootball" hides a school on the football tab.
  // CHECK this against swac.org and meacsports.com too.
  fallbackTeams: [
    { name: "Alabama A&M", conf: "SWAC" },
    { name: "Alabama State", conf: "SWAC" },
    { name: "Alcorn State", conf: "SWAC" },
    { name: "Arkansas-Pine Bluff", conf: "SWAC" },
    { name: "Bethune-Cookman", conf: "SWAC" },
    { name: "Florida A&M", conf: "SWAC" },
    { name: "Grambling State", conf: "SWAC", espn: "2755", aliases: ["Grambling"] },
    { name: "Jackson State", conf: "SWAC" },
    { name: "Mississippi Valley State", conf: "SWAC" },
    { name: "Prairie View A&M", conf: "SWAC", espn: "2504" },
    { name: "Southern", conf: "SWAC", espn: "2582" },
    { name: "Texas Southern", conf: "SWAC", espn: "2640" },
    { name: "Coppin State", conf: "MEAC", noFootball: true },
    { name: "Delaware State", conf: "MEAC" },
    { name: "Howard", conf: "MEAC" },
    { name: "Maryland Eastern Shore", conf: "MEAC", aliases: ["UMES"], noFootball: true },
    { name: "Morgan State", conf: "MEAC" },
    { name: "Norfolk State", conf: "MEAC" },
    { name: "North Carolina Central", conf: "MEAC", aliases: ["NC Central"] },
    { name: "South Carolina State", conf: "MEAC", espn: "2569", aliases: ["SC State"] }
  ]
};


/* ---------- 2. HELPERS ---------- */
function $(id) { return document.getElementById(id); }

// Stops odd characters in names from breaking the page
function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function pad(n) { return String(n).padStart(2, "0"); }

function capitalize(text) {
  text = String(text || "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

// Date -> "2026-11-07"
function dayKey(date) {
  return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
}

// Date -> "20261107"
function apiDate(date) {
  return date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate());
}

function addDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

// Weeks run Monday to Sunday
function startOfWeek(date) {
  var d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  var day = d.getDay();
  d.setDate(d.getDate() + (day === 0 ? -6 : 1 - day));
  return d;
}

function weekDays(weekStart) {
  var days = [];
  for (var i = 0; i < 7; i++) days.push(addDays(weekStart, i));
  return days;
}

// Is this whole week already over?
function weekIsPast(weekStart) {
  return addDays(weekStart, 6) < startOfDay(new Date());
}

function weekRangeLabel(weekStart) {
  var end = addDays(weekStart, 6);
  var opts = { month: "short", day: "numeric" };
  return weekStart.toLocaleDateString([], opts) + " \u2013 " +
         end.toLocaleDateString([], opts) + ", " + end.getFullYear();
}

function dayHeading(key) {
  var p = key.split("-");
  var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  return d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
}

function leagueOf(sport) {
  if (sport === "football") return CONFIG.footballLeague;
  if (sport === "wbb") return CONFIG.wbbLeague;
  return CONFIG.basketballLeague;
}

function groupOf(sport) {
  return sport === "football" ? CONFIG.footballGroup : CONFIG.basketballGroup;
}

// "Arkansas-Pine Bluff" -> "arkansas pine bluff"
function normalize(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9&]/g, " ").replace(/\s+/g, " ").trim();
}

var SWAC_NAMES = CONFIG.swacTeams.map(normalize);
var MEAC_NAMES = CONFIG.meacTeams.map(normalize);

// Returns "SWAC", "MEAC", or null
function detectConf(team) {
  if (!team) return null;
  if (CONFIG.swacId && String(team.conferenceId) === CONFIG.swacId) return "SWAC";
  if (CONFIG.meacId && String(team.conferenceId) === CONFIG.meacId) return "MEAC";
  var names = [team.location, team.shortDisplayName, team.displayName].map(normalize);
  for (var i = 0; i < names.length; i++) {
    if (SWAC_NAMES.indexOf(names[i]) !== -1) return "SWAC";
    if (MEAC_NAMES.indexOf(names[i]) !== -1) return "MEAC";
  }
  return null;
}

// Downloads data. Error messages are short and don't include the web address.
async function fetchJson(url) {
  var response;
  try {
    response = await fetch(url);
  } catch (error) {
    console.warn("Request failed:", url, error);
    throw new Error("the browser could not reach the data source; it may be blocked");
  }
  if (!response.ok) {
    console.warn("Bad response:", url, response.status);
    throw new Error("server answered with code " + response.status);
  }
  return response.json();
}

// Turns a score (number, text or object) into text
function scoreText(score) {
  if (score === undefined || score === null) return "";
  if (typeof score === "object") {
    if (score.displayValue !== undefined) return String(score.displayValue);
    if (score.value !== undefined) return String(score.value);
    return "";
  }
  return String(score);
}

// Label for a quarter/half column: 1, 2, 3, 4, OT, 2OT...
function periodLabel(sport, i) {
  var regular = (sport === "football" || sport === "wbb") ? 4 : 2;   // women's college games use 4 quarters
  if (i < regular) return String(i + 1);
  var ot = i - regular + 1;
  return ot === 1 ? "OT" : ot + "OT";
}

function shortDate(iso) {
  var d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

// ----- Light / dark theme -----
var THEME_KEY = "hs-theme";
var THEME_ICONS = { auto: "\u25D0", light: "\u2600", dark: "\u263E" };
var THEME_LABELS = { auto: "Theme: automatic", light: "Theme: light", dark: "Theme: dark" };

function getThemeMode() {
  try { return localStorage.getItem(THEME_KEY) || "auto"; } catch (e) { return "auto"; }
}

function applyTheme(mode) {
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var resolved = mode === "auto" ? (prefersDark ? "dark" : "light") : mode;
  document.documentElement.setAttribute("data-theme", resolved);

  var button = $("theme-btn");
  if (button) {
    button.textContent = THEME_ICONS[mode];
    button.setAttribute("aria-label", THEME_LABELS[mode]);
    button.title = THEME_LABELS[mode];
  }
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", resolved === "dark" ? "#000000" : "#121212");
}

function cycleTheme() {
  var order = ["auto", "light", "dark"];
  var next = order[(order.indexOf(getThemeMode()) + 1) % order.length];
  try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  applyTheme(next);
}

// ----- Saved data (remembered on this device so repeat visits are fast) -----
var STORE_PREFIX = "hs1:";

function readStored(key, maxAgeMs) {
  try {
    var raw = localStorage.getItem(STORE_PREFIX + key);
    if (!raw) return null;
    var item = JSON.parse(raw);
    if (!item || Date.now() - item.time > maxAgeMs) return null;
    return item;
  } catch (e) {
    return null;
  }
}

function clearStored() {
  try {
    Object.keys(localStorage).forEach(function (k) {
      if (k.indexOf(STORE_PREFIX) === 0) localStorage.removeItem(k);
    });
  } catch (e) {}
}

function writeStored(key, value) {
  try {
    localStorage.setItem(STORE_PREFIX + key, JSON.stringify({ time: Date.now(), value: value }));
  } catch (e) {
    clearStored();   // storage is full: start fresh
  }
}

// ----- Loading placeholders -----
function skeletonCards(count) {
  var card = '<div class="skeleton" style="height:112px"><div class="skel-line" style="width:35%"></div>' +
    '<div class="skel-line" style="width:80%"></div><div class="skel-line" style="width:70%"></div></div>';
  var html = "";
  for (var i = 0; i < count; i++) html += card;
  return '<div class="cards" aria-busy="true">' + html + "</div>";
}

function skeletonTeams() {
  var html = "";
  for (var i = 0; i < 8; i++) html += '<div class="skeleton" style="height:70px"></div>';
  return '<div class="teams-grid" aria-busy="true">' + html + "</div>";
}

function skeletonStandings() {
  var lines = "";
  for (var i = 0; i < 7; i++) lines += '<div class="skel-line"></div>';
  var block = '<div class="skeleton" style="margin-bottom:1.5rem"><div class="skel-line" style="width:30%;height:20px"></div>' + lines + "</div>";
  return '<div aria-busy="true">' + block + block + "</div>";
}

function skelRows(cols, count) {
  var row = '<tr><td colspan="' + cols + '"><div class="skel-line" style="margin:0.3rem 0"></div></td></tr>';
  var html = "";
  for (var i = 0; i < count; i++) html += row;
  return html;
}


/* ---------- 3. SCORES DATA ---------- */
var weekCache = {};

// Converts one raw game. Returns null if no SWAC/MEAC team is involved.
function convertEvent(event, sport, key) {
  var comp = event.competitions && event.competitions[0];
  if (!comp || !comp.competitors) return null;

  var home = comp.competitors.find(function (c) { return c.homeAway === "home"; });
  var away = comp.competitors.find(function (c) { return c.homeAway === "away"; });
  if (!home || !away) return null;

  var homeConf = detectConf(home.team);
  var awayConf = detectConf(away.team);
  if (!homeConf && !awayConf) return null;

  var type = event.status.type;
  var status = "scheduled";
  if (type.state === "post") status = "final";
  if (type.state === "in") status = "live";

  var start = new Date(event.date);
  var statusText = start.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  var typeName = (type.name || "") + " " + (type.shortDetail || "");
  if (status !== "scheduled" || /postponed|canceled|cancelled|delayed/i.test(typeName)) {
    statusText = type.shortDetail || statusText;
  }

  function side(c, conf) {
    return {
      name: c.team.location || c.team.displayName,
      conf: conf,
      record: (c.records && c.records[0] && c.records[0].summary) || "",
      score: status === "scheduled" ? null : Number(scoreText(c.score))
    };
  }

  return {
    id: String(event.id),
    dayKey: key,
    startMs: start.getTime(),
    status: status,
    statusText: statusText,
    isConference: Boolean(homeConf) && homeConf === awayConf,
    home: side(home, homeConf),
    away: side(away, awayConf)
  };
}

// Loads all 7 days of a week (one request per day), with saving on this device
async function loadWeek(sport, weekStart, force) {
  var cacheKey = sport + "|" + dayKey(weekStart);
  var maxAge = weekIsPast(weekStart) ? 43200000 : 90000;   // finished: 12 hours, current: 90 seconds

  if (!force) {
    var memory = weekCache[cacheKey];
    if (memory && Date.now() - memory.loadedAt.getTime() < maxAge) return memory;

    var saved = readStored("week|" + cacheKey, maxAge);
    if (saved && saved.value && saved.value.games) {
      var restored = { games: saved.value.games, source: "live", loadedAt: new Date(saved.time) };
      weekCache[cacheKey] = restored;
      return restored;
    }
  }

  var days = weekDays(weekStart);
  var results = await Promise.allSettled(days.map(function (day) {
    var url = CONFIG.apiBase + leagueOf(sport) + "/scoreboard?groups=" + groupOf(sport) +
              "&limit=500&dates=" + apiDate(day);
    return fetchJson(url);
  }));

  var games = [];
  var seen = {};
  var okCount = 0;

  results.forEach(function (result, index) {
    if (result.status !== "fulfilled") {
      console.warn("A day failed to load:", result.reason);
      return;
    }
    okCount++;
    var key = dayKey(days[index]);
    (result.value.events || []).forEach(function (event) {
      if (seen[event.id]) return;
      seen[event.id] = true;
      var game = convertEvent(event, sport, key);
      if (game) games.push(game);
    });
  });

  var data = { games: games, source: okCount > 0 ? "live" : "error", loadedAt: new Date() };

  // Only remember the week if every day loaded
  if (okCount === days.length) {
    weekCache[cacheKey] = data;
    writeStored("week|" + cacheKey, { games: games });
  }
  return data;
}


/* ---------- 4. TEAMS DATA ---------- */
var teamsCache = {};
var rawScheduleCache = {};
var rosterCache = {};
var statsCache = {};

// Turns an image address from the data into one served by this site.
// Only works when the page is served by server.js (it does the fetching).
function imgSrc(href) {
  if (!USE_SERVER || typeof href !== "string") return "";
  try {
    var u = new URL(href);
    if (!/espncdn\.com$/i.test(u.hostname)) return "";
    return "/api/img" + u.pathname + u.search;
  } catch (error) { return ""; }
}

// keep=1 asks the server to save a copy of a roster photo; old=1 asks for the saved copy
// (the picture from a player's time in the conference) when there is one.
function flagImg(src, flag) {
  if (!src) return src;
  return src + (src.indexOf("?") === -1 ? "?" : "&") + flag + "=1";
}

function logoOf(team) {
  var list = (team && team.logos) || [];
  var pick = list.filter(function (l) { return l && l.href && (l.rel || []).indexOf("default") !== -1; })[0] || list[0];
  return imgSrc((pick && pick.href) || (team && team.logo));
}

function initialsOf(name) {
  var parts = String(name || "").replace(/[^A-Za-z' .-]/g, "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

// A picture that quietly disappears if it can't load
document.addEventListener("error", function (event) {
  var el = event.target;
  if (el && el.tagName === "IMG" && el.hasAttribute("data-hide")) {
    var holder = el.closest(".player-number");
    if (holder) holder.classList.remove("has-photo");
    if (el.id) el.hidden = true; else el.remove();
  }
}, true);

function pickConferenceTeams(rawTeams) {
  var seen = {};
  var teams = [];
  rawTeams.forEach(function (team) {
    if (!team) return;
    var conf = detectConf(team);
    if (!conf || seen[team.id]) return;
    seen[team.id] = true;
    teams.push({
      id: String(team.id),
      name: team.location || team.displayName,
      fullName: team.displayName,
      conf: conf,
      color: team.color || "",
      logo: logoOf(team) || (team.id ? imgSrc("https://a.espncdn.com/i/teamlogos/ncaa/500/" + team.id + ".png") : "")
    });
  });
  return teams;
}

// Way 1 and 2: ask for a list of teams.
async function tryTeamList(label, url, notes) {
  try {
    var json = await fetchJson(url);
    var raw = json.sports[0].leagues[0].teams.map(function (item) { return item.team; });
    var matched = pickConferenceTeams(raw);
    notes.push(label + ": received " + raw.length + " teams, " + matched.length + " matched SWAC/MEAC.");
    return matched;
  } catch (error) {
    notes.push(label + ": failed (" + error.message + ").");
    return [];
  }
}

// Way 3: collect teams from game scoreboards instead of a team list
async function discoverFromGames(sport, notes) {
  var base = CONFIG.apiBase + leagueOf(sport) + "/scoreboard?groups=" + groupOf(sport) + "&limit=500";
  var urls = [];

  // Football: one request per week of the season
  if (sport === "football") {
    for (var w = 0; w <= 15; w++) {
      urls.push(base + "&week=" + w + "&seasontype=2");
    }
  }

  // Plus the days around today
  var today = new Date();
  var from = sport === "football" ? -10 : -3;
  for (var i = from; i <= 10; i++) {
    urls.push(base + "&dates=" + apiDate(addDays(today, i)));
  }

  var results = await Promise.allSettled(urls.map(fetchJson));
  var raw = [];
  var worked = 0;

  results.forEach(function (result) {
    if (result.status !== "fulfilled") return;
    worked++;
    (result.value.events || []).forEach(function (event) {
      var comp = event.competitions && event.competitions[0];
      if (!comp || !comp.competitors) return;
      comp.competitors.forEach(function (c) { raw.push(c.team); });
    });
  });

  var matched = pickConferenceTeams(raw);
  notes.push("Teams from game scoreboards: " + worked + " of " + urls.length +
             " requests worked, " + matched.length + " matched SWAC/MEAC.");
  return matched;
}

// Tries three ways, in order, and stops at the first one that finds teams
async function loadTeams(sport, notes) {
  if (teamsCache[sport]) return teamsCache[sport];

  var saved = readStored("teams2|" + sport, 86400000);
  if (saved && saved.value && saved.value.length > 0) {
    teamsCache[sport] = saved.value;
    return saved.value;
  }

  var base = CONFIG.apiBase + leagueOf(sport) + "/teams";

  var teams = await tryTeamList("Team list (filtered)", base + "?groups=" + groupOf(sport) + "&limit=500", notes);

  if (teams.length === 0) {
    teams = await tryTeamList("Team list (all teams)", base + "?limit=1000", notes);
  }

  if (teams.length === 0) {
    teams = await discoverFromGames(sport, notes);
  }

  teams.sort(function (a, b) { return a.name.localeCompare(b.name); });
  if (teams.length > 0) {
    teamsCache[sport] = teams;
    writeStored("teams2|" + sport, teams);
  }
  return teams;
}

// The built-in list, used for any team live data doesn't return
function fallbackTeamList(sport) {
  return CONFIG.fallbackTeams
    .filter(function (t) { return !(sport === "football" && t.noFootball); })
    .map(function (t) {
      return {
        id: "",
        name: t.name,
        fullName: t.name,
        conf: t.conf,
        color: "",
        logo: t.espn ? imgSrc("https://a.espncdn.com/i/teamlogos/ncaa/500/" + t.espn + ".png") : "",
        aliases: [t.name].concat(t.aliases || []),
        fallback: true
      };
    })
    .sort(function (a, b) { return a.name.localeCompare(b.name); });
}

// Does a live team match a built-in team?
function sameTeam(liveTeam, builtIn) {
  var names = [liveTeam.name, liveTeam.fullName].map(normalize);
  return builtIn.aliases.some(function (alias) {
    var a = normalize(alias);
    return names.some(function (n) { return n === a || n.indexOf(a + " ") === 0; });
  });
}

// A team's raw schedule data. Remembered for 2 minutes and shared, so the
// Teams page, the Standings page and the team lookup never repeat a request.
async function fetchScheduleJson(sport, teamId, force, season, postseason) {
  var key = sport + "|" + teamId + (season ? "|" + season : "") + (postseason ? "|post" : "");
  var hit = rawScheduleCache[key];
  if (!force && hit && Date.now() - hit.time < 120000) return hit.promise;

  var promise = fetchJson(CONFIG.apiBase + leagueOf(sport) + "/teams/" + teamId + "/schedule" +
    (season || postseason ? "?" + [season ? "season=" + encodeURIComponent(season) : "", postseason ? "seasontype=3" : ""].filter(Boolean).join("&") : ""));
  rawScheduleCache[key] = { time: Date.now(), promise: promise };
  promise.catch(function () {
    if (rawScheduleCache[key] && rawScheduleCache[key].promise === promise) delete rawScheduleCache[key];
  });
  return promise;
}

// Teams found by reading schedules (remembered so each is only looked up once)
var crawledIds = {};

// Finds a team's ID by looking for it in the schedules of teams we already know
async function findTeamInSchedules(team, knownTeams) {
  var wanted = team.aliases.map(normalize);
  var found = null;

  // Check teams from the same conference first, since they play each other most
  var pool = knownTeams.slice().sort(function (a, b) {
    return (b.conf === team.conf ? 1 : 0) - (a.conf === team.conf ? 1 : 0);
  }).slice(0, 16);

  var results = await Promise.allSettled(pool.map(function (t) {
    return fetchScheduleJson(state.sport, t.id, false);
  }));

  results.forEach(function (result) {
    if (found || result.status !== "fulfilled") return;

    (result.value.events || []).forEach(function (event) {
      var comp = event.competitions && event.competitions[0];
      if (found || !comp || !comp.competitors) return;

      comp.competitors.forEach(function (c) {
        var tm = c.team;
        if (found || !tm || !tm.id) return;

        // Exact name match only, so "Southern" doesn't match "Southern Utah"
        var names = [tm.location, tm.shortDisplayName].map(normalize);
        var match = names.some(function (n) { return wanted.indexOf(n) !== -1; });

        if (match) {
          found = {
            id: String(tm.id),
            name: tm.location || tm.displayName || team.name,
            fullName: tm.displayName || team.name,
            conf: team.conf,
            color: tm.color || ""
          };
        }
      });
    });
  });

  return found;
}

// A built-in team has no ID yet. Look it up from live data when needed.
async function resolveTeam(team) {
  if (team.id) return team;
  if (team.resolved) return team.resolved;

  var key = state.sport + "|" + normalize(team.name);
  if (crawledIds[key]) {
    team.resolved = crawledIds[key];
    return team.resolved;
  }

  // First try the live team list
  var notes = [];
  var list = await loadTeams(state.sport, notes);
  var found = list.find(function (t) { return sameTeam(t, team); });

  // Then try reading the schedules of known teams
  if (!found && list.length > 0) {
    found = await findTeamInSchedules(team, list);
    if (found) crawledIds[key] = found;
  }

  if (!found) throw new Error("this team could not be found in the live data");
  team.resolved = found;
  return found;
}

function teamKey(team) {
  return team.id || "fb:" + normalize(team.name);
}

// One schedule game, from the viewpoint of the chosen team
function toScheduleGame(event, teamId) {
  var comp = event.competitions && event.competitions[0];
  if (!comp || !comp.competitors) return null;

  var me = comp.competitors.find(function (c) { return String(c.team.id) === String(teamId); });
  var opp = comp.competitors.find(function (c) { return String(c.team.id) !== String(teamId); });
  if (!me || !opp) return null;

  var statusObj = comp.status || event.status || {};
  var type = statusObj.type || {};
  var gameState = type.state || (type.completed ? "post" : "pre");

  var status = "scheduled";
  if (gameState === "post") status = "final";
  if (gameState === "in") status = "live";

  var myScore = scoreText(me.score);
  var oppScore = scoreText(opp.score);

  var result = "";
  if (status === "final") {
    if (me.winner === true) result = "W";
    else if (me.winner === false) result = "L";
    else if (myScore !== "" && oppScore !== "") result = Number(myScore) > Number(oppScore) ? "W" : "L";
  }

  var pf = myScore === "" ? 0 : Number(myScore);
  var pa = oppScore === "" ? 0 : Number(oppScore);

  return {
    id: String(event.id),
    startMs: new Date(comp.date || event.date).getTime(),
    timeValid: comp.timeValid !== false,
    opponent: opp.team.location || opp.team.displayName || opp.team.shortDisplayName || "TBD",
    oppConf: detectConf(opp.team),
    homeAway: me.homeAway,
    neutral: Boolean(comp.neutralSite),
    status: status,
    statusText: type.shortDetail || "",
    result: result,
    pf: isNaN(pf) ? 0 : pf,
    pa: isNaN(pa) ? 0 : pa,
    scoreLine: (myScore !== "" && oppScore !== "") ? myScore + "-" + oppScore : ""
  };
}

async function loadSchedule(sport, teamId, force, season) {
  var json = await fetchScheduleJson(sport, teamId, force, season);
  // The feed lists postseason games (bowls, playoffs, tournaments) separately, so ask for them too
  var post = null;
  try { post = await fetchScheduleJson(sport, teamId, force, season, true); } catch (e) { post = null; }
  var seen = {};
  var events = (json.events || []).concat((post && post.events) || []).filter(function (event) {
    var id = String(event && event.id);
    if (seen[id]) return false;
    seen[id] = true;
    return true;
  });
  var games = events
    .map(function (event) { return toScheduleGame(event, teamId); })
    .filter(Boolean)
    .sort(function (a, b) { return a.startMs - b.startMs; });
  var info = json.requestedSeason || json.season || {};
  games.seasonYear = Number(info.year) || 0;
  return games;
}

// The season the feed treats as "current" when no year is asked for
function guessCurrentSeason(sport) {
  var now = new Date(), y = now.getFullYear(), m = now.getMonth();
  if (sport === "football") return m >= 6 ? y : y - 1;
  return m >= 6 ? y + 1 : y;
}

function seasonLabel(sport, year) {
  if (sport === "football") return String(year);
  return (year - 1) + "-" + String(year).slice(-2);
}

function renderSeasonPicker(games) {
  var picker = $("season-select");
  if (!picker) return;
  if (!tv.currentSeason) tv.currentSeason = (games && games.seasonYear) || guessCurrentSeason(state.sport);
  var chosen = tv.season || tv.currentSeason;
  var html = "";
  for (var y = tv.currentSeason; y >= tv.currentSeason - 12; y--) {
    html += '<option value="' + y + '"' + (y === chosen ? " selected" : "") + ">" + esc(seasonLabel(state.sport, y)) + "</option>";
  }
  picker.innerHTML = html;
}

function toPlayer(a) {
  var birth = a.birthPlace || {};
  return {
    id: String(a.id || ""),
    name: a.fullName || a.displayName || "Unknown",
    jersey: a.jersey || "",
    position: (a.position && a.position.abbreviation) || "",
    positionName: (a.position && a.position.displayName) || "",
    height: a.displayHeight || "",
    weight: a.displayWeight || "",
    year: (a.experience && a.experience.displayValue) || "",
    yearNum: (a.experience && a.experience.years) || "",
    hometown: [birth.city, birth.state].filter(Boolean).join(", "),
    photo: flagImg(imgSrc(a.headshot && a.headshot.href), "keep")
  };
}

// Coaching staffs typed in by hand (coaches.json). Used instead of the feed when a team has one.
var staffFile = null;
async function staffFor(sport, team) {
  if (!USE_SERVER) return null;
  if (!staffFile) {
    try {
      var response = await fetch("/api/staff");
      staffFile = response.ok ? await response.json() : {};
    } catch (error) { staffFile = {}; }
  }
  var group = staffFile[sport];
  if (!group || typeof group !== "object") return null;
  var wanted = [team.name, team.fullName].concat(team.aliases || []).filter(Boolean).map(normalize);
  var keys = Object.keys(group);
  for (var i = 0; i < keys.length; i++) {
    var list = group[keys[i]];
    if (Array.isArray(list) && list.length > 0 && wanted.indexOf(normalize(keys[i])) !== -1) {
      return list.filter(function (c) { return c && c.name; }).map(function (c) {
        return { name: String(c.name), role: String(c.title || c.role || "Coach"), photo: "" };
      });
    }
  }
  return null;
}

// A team's coaches, read from the same team data as the roster
var coachCache = {};
async function loadCoaches(sport, teamId) {
  var key = sport + "|" + teamId;
  if (coachCache[key]) return coachCache[key];

  var saved = readStored("coaches|" + key, 43200000);
  if (saved && saved.value) { coachCache[key] = saved.value; return saved.value; }

  var json = await fetchJson(CONFIG.apiBase + leagueOf(sport) + "/teams/" + teamId + "/roster");
  var raw = [].concat(json.coach || [], json.coaches || []);
  var seen = {};
  var coaches = raw.map(function (c, index) {
    var name = c.fullName || c.displayName || [c.firstName, c.lastName].filter(Boolean).join(" ");
    return {
      name: name,
      role: (c.position && (c.position.displayName || c.position)) || c.title || (index === 0 ? "Head Coach" : "Coach"),
      photo: imgSrc(c.headshot && c.headshot.href)
    };
  }).filter(function (c) {
    if (!c.name || seen[c.name]) return false;
    seen[c.name] = true;
    return true;
  });

  coachCache[key] = coaches;
  writeStored("coaches|" + key, coaches);
  return coaches;
}

async function loadRoster(sport, teamId) {
  var key = sport + "|" + teamId;
  if (rosterCache[key]) return rosterCache[key];

  var saved = readStored("roster2|" + key, 43200000);
  if (saved && saved.value && saved.value.length > 0) {
    rosterCache[key] = saved.value;
    return saved.value;
  }

  var json = await fetchJson(CONFIG.apiBase + leagueOf(sport) + "/teams/" + teamId + "/roster");

  // Football rosters come grouped (offense, defense...). Flatten them.
  var list = [];
  (json.athletes || []).forEach(function (item) {
    if (item.items) list = list.concat(item.items);
    else list.push(item);
  });

  var players = list.map(toPlayer).filter(function (p) { return p.id; });

  players.sort(function (a, b) {
    var na = parseInt(a.jersey, 10);
    var nb = parseInt(b.jersey, 10);
    var aHas = !isNaN(na);
    var bHas = !isNaN(nb);
    if (aHas && bHas && na !== nb) return na - nb;
    if (aHas !== bHas) return aHas ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  rosterCache[key] = players;
  if (players.length > 0) writeStored("roster2|" + key, players);
  return players;
}


/* ---------- 5. GAME + PLAYER DATA ---------- */
var summaryCache = {};
var gamelogCache = {};

var MONTHS = ["january", "february", "march", "april", "may", "june", "july",
              "august", "september", "october", "november", "december"];

// ----- Game details (box score) -----
function parseSummary(json) {
  var comp = json.header && json.header.competitions && json.header.competitions[0];
  var teams = [];

  if (comp && comp.competitors) {
    teams = comp.competitors.map(function (c) {
      var team = c.team || {};
      return {
        id: String(team.id || c.id || ""),
        name: team.displayName || team.location || "Team",
        homeAway: c.homeAway,
        score: scoreText(c.score),
        winner: c.winner === true,
        lines: (c.linescores || []).map(function (l) {
          return scoreText(l.displayValue !== undefined ? l.displayValue : l.value);
        })
      };
    });
    // Away team first, home team second
    teams.sort(function (a, b) {
      return (a.homeAway === "home" ? 1 : 0) - (b.homeAway === "home" ? 1 : 0);
    });
  }

  var statusType = (comp && comp.status && comp.status.type) || {};

  var box = [];
  ((json.boxscore && json.boxscore.players) || []).forEach(function (entry) {
    var team = entry.team || {};
    var groups = (entry.statistics || []).map(function (g) {
      return {
        title: g.text || capitalize(g.name || ""),
        labels: g.labels || [],
        totals: g.totals || [],
        players: (g.athletes || []).map(function (a) {
          var ath = a.athlete || {};
          return {
            id: String(ath.id || ""),
            name: ath.displayName || ath.shortName || "Player",
            jersey: ath.jersey || "",
            position: (ath.position && ath.position.abbreviation) || "",
            photo: imgSrc(ath.headshot && ath.headshot.href),
            stats: a.stats || [],
            dnp: a.didNotPlay === true,
            reason: a.reason || ""
          };
        })
      };
    });
    box.push({ teamId: String(team.id || ""), teamName: team.displayName || "Team", groups: groups });
  });

  var teamStats = ((json.boxscore && json.boxscore.teams) || []).map(function (t) {
    var team = t.team || {};
    return {
      teamId: String(team.id || ""),
      teamName: team.displayName || "Team",
      stats: (t.statistics || []).map(function (s) {
        return {
          label: s.label || s.name || "",
          value: s.displayValue !== undefined ? String(s.displayValue) : ""
        };
      })
    };
  });

  return {
    teams: teams,
    state: statusType.state || "",
    statusText: statusType.shortDetail || "",
    date: (comp && comp.date) || "",
    venue: (json.gameInfo && json.gameInfo.venue && json.gameInfo.venue.fullName) || "",
    box: box,
    teamStats: teamStats
  };
}

async function loadGameSummary(sport, gameId) {
  var key = sport + "|" + gameId;
  var hit = summaryCache[key];
  if (hit && Date.now() - hit.time < 30000) return hit.data;

  var json = await fetchJson(CONFIG.apiBase + leagueOf(sport) + "/summary?event=" + encodeURIComponent(gameId));
  var data = parseSummary(json);
  summaryCache[key] = { time: Date.now(), data: data };
  return data;
}

// ----- Player game log (current season) -----
function parseGamelog(json) {
  var topLabels = json.labels || [];
  var events = json.events || {};
  var season = (json.requestedSeason && json.requestedSeason.displayName) || "";
  var sections = [];

  (json.seasonTypes || []).forEach(function (st) {
    var groups = {};
    var order = [];

    (st.categories || []).forEach(function (cat) {
      var name = cat.displayName || "";
      var isMonth = MONTHS.indexOf(name.toLowerCase()) !== -1;
      var title = (isMonth || !name) ? "" : name;

      var group = groups[title];
      if (!group) {
        group = groups[title] = { title: title, labels: cat.labels || topLabels, rows: [], totals: null };
        order.push(title);
      }

      (cat.events || []).forEach(function (e) {
        var info = events[e.eventId] || {};
        var opp = info.opponent || {};
        group.rows.push({
          date: info.gameDate || "",
          atVs: info.atVs || "",
          opp: opp.displayName || opp.abbreviation || "",
          result: info.gameResult || "",
          score: info.score || "",
          stats: (e.stats || []).map(String)
        });
      });

      if (!isMonth && cat.totals && cat.totals.length) group.totals = cat.totals.map(String);
    });

    var list = order.map(function (t) { return groups[t]; }).filter(function (g) { return g.rows.length > 0; });
    list.forEach(function (g) {
      g.rows.sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
    });

    if (list.length > 0) sections.push({ title: st.displayName || "Season", groups: list });
  });

  return { season: season, sections: sections };
}

async function loadGamelog(sport, playerId) {
  var key = sport + "|" + playerId;
  if (gamelogCache[key]) return gamelogCache[key];

  var json = await fetchJson(CONFIG.athleteApi + leagueOf(sport) + "/athletes/" + playerId + "/gamelog");
  var data = parseGamelog(json);
  gamelogCache[key] = data;
  return data;
}

// ----- Player profile summary -----
// Returns { title, labels, rows } or null if no stats exist
async function loadPlayerStats(sport, playerId) {
  var key = sport + "|" + playerId;
  if (key in statsCache) return statsCache[key];

  var json = await fetchJson(CONFIG.athleteApi + leagueOf(sport) + "/athletes/" + playerId + "/overview");
  var stats = json.statistics;

  var result = null;
  if (stats && stats.labels && stats.splits && stats.splits.length > 0) {
    result = {
      title: stats.displayName || "Statistics",
      labels: stats.labels,
      rows: stats.splits.map(function (split) {
        return { name: split.displayName || "", values: split.stats || [] };
      })
    };
  }

  statsCache[key] = result;
  return result;
}

// ----- Season-by-season history, with the school for each season -----
var historyCache = {};

function prettySlug(slug) {
  return String(slug || "").split("-").filter(Boolean).map(function (w) {
    return w.charAt(0).toUpperCase() + w.slice(1);
  }).join(" ");
}

// Finds the school's name from a team id (using any team list already loaded) or its address slug
function schoolFor(teamId, slug) {
  var id = String(teamId || "");
  if (id) {
    var sports = Object.keys(teamsCache);
    for (var i = 0; i < sports.length; i++) {
      var found = (teamsCache[sports[i]] || []).filter(function (t) { return String(t.id) === id; })[0];
      if (found) return found.fullName || found.name;
    }
  }
  return prettySlug(slug);
}

function parseHistory(json) {
  var categories = [];
  var schools = {};

  ((json && json.categories) || []).forEach(function (cat) {
    var rows = [];
    (cat.statistics || []).forEach(function (entry) {
      var year = entry.season && (entry.season.year || entry.season.displayName);
      if (!year) return;
      var school = schoolFor(entry.teamId, entry.teamSlug);
      rows.push({ year: String(year), school: school, values: (entry.stats || []).map(String) });
      if (school) {
        var yr = parseInt(year, 10) || 0;
        var rec = schools[school] || (schools[school] = { name: school, first: yr, last: yr });
        rec.first = Math.min(rec.first, yr);
        rec.last = Math.max(rec.last, yr);
      }
    });
    if (rows.length === 0) return;
    rows.sort(function (a, b) { return a.year.localeCompare(b.year); });
    categories.push({
      title: cat.displayName || cat.name || "Stats",
      labels: cat.labels || cat.displayNames || [],
      rows: rows,
      totals: (cat.totals || []).map(String)
    });
  });

  var list = Object.keys(schools).map(function (k) { return schools[k]; })
    .sort(function (a, b) { return a.first - b.first; });
  return { categories: categories, schools: list };
}

async function loadSeasonHistory(sport, playerId) {
  var key = sport + "|" + playerId;
  if (key in historyCache) return historyCache[key];
  var json = await fetchJson(CONFIG.athleteApi + leagueOf(sport) + "/athletes/" + playerId + "/stats");
  var data = parseHistory(json);
  historyCache[key] = data;
  return data;
}

// Best-guess picture address for a player when the data didn't include one
function headshotFor(sport, id) {
  if (!id) return "";
  var folder = sport === "football" ? "college-football" : sport === "wbb" ? "womens-college-basketball" : "mens-college-basketball";
  return imgSrc("https://a.espncdn.com/i/headshots/" + folder + "/players/full/" + id + ".png");
}

function yearSpan(rec) {
  return rec.first === rec.last || !rec.last ? String(rec.first || "") : rec.first + "\u2013" + String(rec.last).slice(-2);
}

// "Previous schools" line for the top of the player pop-up
function previousSchoolsLine(history, currentTeam) {
  if (!history || history.schools.length < 2) return "";
  var cur = normalize(currentTeam);
  var prev = history.schools.filter(function (r) {
    var n = normalize(r.name);
    return !(cur && (cur.indexOf(n) !== -1 || n.indexOf(cur) !== -1));
  });
  if (prev.length === 0) return "";
  return "Previous schools: " + prev.map(function (r) { return r.name + (r.first ? " (" + yearSpan(r) + ")" : ""); }).join(" \u00B7 ");
}

function renderSeasonHistory(history) {
  if (!history || history.categories.length === 0) return "";
  var html = "<h3>Career by season</h3>";
  if (history.schools.length > 0) {
    html += '<p class="muted">Schools: ' + history.schools.map(function (r) {
      return esc(r.name) + (r.first ? " (" + esc(yearSpan(r)) + ")" : "");
    }).join(" \u00B7 ") + "</p>";
  }
  history.categories.forEach(function (cat) {
    var labels = cat.labels;
    var head = labels.map(function (l) { return "<th>" + esc(l) + "</th>"; }).join("");
    var rows = cat.rows.map(function (r) {
      var cells = labels.map(function (_, i) { return "<td>" + esc(r.values[i] === undefined ? "" : r.values[i]) + "</td>"; }).join("");
      return "<tr><td>" + esc(r.year) + "</td><td>" + esc(r.school) + "</td>" + cells + "</tr>";
    }).join("");
    var careerTotals = cat.totals.length === labels.length
      ? cat.totals
      : calcTotals(labels, cat.rows.map(function (r) { return { stats: r.values }; }));
    var total = careerTotals.length === labels.length
      ? '<tr class="total-row"><th>Career</th><td></td>' + careerTotals.map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("") + "</tr>"
      : "";
    html += "<h4>" + esc(cat.title) + '</h4><div class="table-wrap"><table class="log-table"><thead><tr><th>Season</th><th>School</th>' +
      head + "</tr></thead><tbody>" + rows + total + "</tbody></table></div>";
  });
  return html;
}

// Adds up a column of game stats. Percentages and averages show a dash.
function calcTotals(labels, rows) {
  var count = labels.length;
  var out = [];

  for (var j = 0; j < count; j++) {
    var label = String(labels[j]).toUpperCase();
    var vals = rows
      .map(function (r) { return r.stats[j]; })
      .filter(function (v) { return v !== undefined && v !== null && v !== "" && v !== "--"; })
      .map(String);

    if (vals.length === 0 || /%|AVG|RTG|QBR|PCT|YPC|YPA|Y\/A|\/G/.test(label)) {
      out.push("\u2013");
      continue;
    }

    var allNumbers = vals.every(function (v) { return /^-?\d+(\.\d+)?$/.test(v); });
    if (allNumbers) {
      var nums = vals.map(Number);
      if (label === "LNG" || label === "LONG") {
        out.push(String(Math.max.apply(null, nums)));
      } else {
        var sum = nums.reduce(function (a, b) { return a + b; }, 0);
        out.push(String(Math.round(sum * 10) / 10));
      }
      continue;
    }

    var allPairs = vals.every(function (v) { return /^\d+[-\/]\d+$/.test(v); });
    if (allPairs) {
      var sep = vals[0].indexOf("/") !== -1 ? "/" : "-";
      var left = 0;
      var right = 0;
      vals.forEach(function (v) {
        var parts = v.split(/[-\/]/);
        left += Number(parts[0]);
        right += Number(parts[1]);
      });
      out.push(left + sep + right);
      continue;
    }

    out.push("\u2013");
  }

  return out;
}


/* ---------- 6. SCORES PAGE ---------- */
var state = {
  view: "home",             // "home", "scores", "teams" or "standings"
  sport: "football",
  conf: "ALL",
  weekStart: startOfWeek(new Date()),
  games: [],
  source: "",
  loadedAt: null,
  loading: false
};

var scoresLoaded = false;   // has the Scores page loaded yet?
var scoresSport = "";
var scoresRequest = 0;      // used to ignore outdated responses

// ----- Favorite teams (saved on this device; merged in from a Fan Talk account when you sign in) -----
var FAV_KEY = "hs-favs";
var favorites = { names: [], aliases: [] };

function aliasesFor(name) {
  var n = normalize(name);
  var entry = CONFIG.fallbackTeams.find(function (t) { return normalize(t.name) === n; });
  var list = entry ? [entry.name].concat(entry.aliases || []) : [name];
  return list.map(normalize);
}

// "Southern" or "Grambling" -> the name used in the built-in list
function canonicalTeamName(name) {
  var n = normalize(name);
  var entry = CONFIG.fallbackTeams.find(function (t) {
    return [t.name].concat(t.aliases || []).some(function (a) { return normalize(a) === n; });
  });
  return entry ? entry.name : String(name || "");
}

function setFavoriteNames(names) {
  var seen = {};
  favorites.names = [];
  favorites.aliases = [];
  names.forEach(function (raw) {
    var c = canonicalTeamName(raw);
    if (!c || seen[c]) return;
    seen[c] = true;
    favorites.names.push(c);
    favorites.aliases = favorites.aliases.concat(aliasesFor(c));
  });
}

function readSavedFavorites() {
  try {
    var list = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
    return Array.isArray(list) ? list.filter(function (x) { return typeof x === "string"; }) : [];
  } catch (e) { return []; }
}

function saveFavorites() {
  try { localStorage.setItem(FAV_KEY, JSON.stringify(favorites.names)); } catch (e) {}
}

function isFavoriteName(name) {
  return favorites.aliases.indexOf(normalize(name)) !== -1;
}

function isFavGame(game) {
  return isFavoriteName(game.home.name) || isFavoriteName(game.away.name);
}

// Draws everything that shows a star
function refreshFavoriteViews() {
  renderScores();
  if (state.view === "teams" && !$("teams-list-panel").hidden && tv.teams.length > 0) renderTeams();
  if (state.view === "standings" && sv.data) renderStandings();
  if (state.view === "home") { drawHomeGames(); drawHomeStandings(); }
  updateFollowButton();
}

function toggleFavorite(name) {
  var c = canonicalTeamName(name);
  var list = favorites.names.slice();
  var i = list.indexOf(c);
  if (i >= 0) list.splice(i, 1); else list.push(c);
  setFavoriteNames(list);
  saveFavorites();
  refreshFavoriteViews();
  return i < 0;
}

function updateFollowButton() {
  var button = $("team-follow");
  if (!button || !tv.team) return;
  var on = isFavoriteName(tv.team.name);
  button.setAttribute("aria-pressed", on ? "true" : "false");
  button.innerHTML = on ? "&#9733; Following" : "&#9734; Follow";
}

// Favorites picked in a Fan Talk account are added to this device's list once
async function loadFavorites() {
  if (!USE_SERVER) return;           // accounts only exist on your helper server
  var merged = false;
  try { merged = localStorage.getItem("hs-favs-merged") === "1"; } catch (e) {}
  if (merged) return;
  try {
    var me = await fetchJson("/fan/me");
    if (!me.user) return;            // not signed in yet: try again next visit
    try { localStorage.setItem("hs-favs-merged", "1"); } catch (e) {}
    if (!me.user.favorites || me.user.favorites.length === 0) return;

    var teamList = await fetchJson("/fan/teams");
    var names = me.user.favorites.map(function (id) {
      var found = (teamList.teams || []).find(function (t) { return t.id === id; });
      return found ? found.name : "";
    }).filter(Boolean);

    setFavoriteNames(favorites.names.concat(names));
    saveFavorites();
    refreshFavoriteViews();
  } catch (error) {
    // No helper server: just skip
  }
}

// ----- Live updates (today's games only) -----
var live = { on: true };

function todaysGames() {
  var key = dayKey(new Date());
  return state.games.filter(function (g) { return g.dayKey === key; });
}

// Is it worth refreshing? Only on this week's page, while a game today isn't over
function liveAvailable() {
  if (state.view !== "scores" || state.loading) return false;
  if (dayKey(state.weekStart) !== dayKey(startOfWeek(new Date()))) return false;
  return todaysGames().some(function (g) { return g.status !== "final"; });
}

function updateLiveToggle() {
  var wrap = $("live-wrap");
  if (wrap) wrap.hidden = !liveAvailable();
}

async function refreshToday() {
  var sport = state.sport;
  var weekKey = dayKey(state.weekStart);
  var today = new Date();
  var url = CONFIG.apiBase + leagueOf(sport) + "/scoreboard?groups=" + groupOf(sport) +
            "&limit=500&dates=" + apiDate(today);
  var json;
  try { json = await fetchJson(url); } catch (error) { return; }
  if (sport !== state.sport || weekKey !== dayKey(state.weekStart) || state.loading) return;

  var key = dayKey(today);
  var changed = false;
  (json.events || []).forEach(function (event) {
    var fresh = convertEvent(event, sport, key);
    if (!fresh) return;
    for (var i = 0; i < state.games.length; i++) {
      if (state.games[i].id === fresh.id) {
        if (JSON.stringify(state.games[i]) !== JSON.stringify(fresh)) { state.games[i] = fresh; changed = true; }
        return;
      }
    }
  });
  state.loadedAt = new Date();
  state.source = "live";
  if (changed) renderScores();
  else $("status-text").textContent = "Live scores · updated " +
    state.loadedAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

async function loadScores(force) {
  scoresLoaded = true;
  scoresSport = state.sport;
  var request = ++scoresRequest;
  state.loading = true;
  renderScores();

  var result;
  try {
    result = await loadWeek(state.sport, state.weekStart, force);
  } catch (error) {
    console.error(error);
    result = { games: [], source: "error", loadedAt: new Date() };
  }

  if (request !== scoresRequest) return;

  state.games = result.games;
  state.source = result.source;
  state.loadedAt = result.loadedAt;
  state.loading = false;
  renderScores();
}

function changeWeek(days) {
  state.weekStart = addDays(state.weekStart, days);
  loadScores(false);
}

function visibleGames() {
  return state.games
    .filter(function (g) {
      if (state.conf === "ALL") return true;
      if (state.conf === "MINE") return isFavGame(g);
      return g.home.conf === state.conf || g.away.conf === state.conf;
    })
    .sort(function (a, b) { return a.startMs - b.startMs; });
}

function renderTeamRow(team, isWinner, showScore) {
  var confTag = team.conf ? '<span class="team-conf">' + team.conf + "</span>" : "";
  var record = team.record ? '<span class="team-record">' + esc(team.record) + "</span>" : "";
  var star = isFavoriteName(team.name) ? '<span class="fav-star" title="Your team">\u2605</span> ' : "";
  return '<div class="team-row ' + (isWinner ? "winner" : "") + '">' +
    '<div class="team-info"><span>' + star + esc(team.name) + "</span>" + confTag + record + "</div>" +
    '<span class="score">' + (showScore ? team.score : "&ndash;") + "</span></div>";
}

function renderCard(game) {
  var showScore = game.status !== "scheduled";
  var isFinal = game.status === "final";
  var awayWon = isFinal && game.away.score > game.home.score;
  var homeWon = isFinal && game.home.score > game.away.score;

  return '<article class="game clickable" data-game="' + esc(game.id) + '" tabindex="0" role="button">' +
    '<div class="game-meta">' +
    '<span class="badge ' + game.status + '">' + esc(game.statusText) + "</span>" +
    (game.isConference ? '<span class="tag">Conference game</span>' : "") +
    "</div>" +
    renderTeamRow(game.away, awayWon, showScore) +
    renderTeamRow(game.home, homeWon, showScore) +
    "</article>";
}

function renderScores() {
  // Week label
  $("week-label").textContent = weekRangeLabel(state.weekStart);

  // Status line
  var text = "";
  if (state.loading) text = "Loading games\u2026";
  else if (state.source === "live") {
    text = "Live scores \u00B7 updated " +
      state.loadedAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  } else if (state.source === "error") {
    text = "Could not load scores. Check your connection and press Refresh.";
  }
  $("status-text").textContent = text;

  // Day-by-day schedule
  var container = $("schedule");
  var games = state.loading ? [] : visibleGames();

  if (state.loading) {
    container.innerHTML = skeletonCards(4);
  } else if (games.length === 0) {
    container.innerHTML = '<p class="empty">' +
      (state.conf === "MINE"
        ? (favorites.names.length === 0
            ? "You haven\u2019t picked any favorite teams yet. Tap the \u2606 next to a team on the Teams page."
            : "None of your favorite teams play this week.")
        : "No games found for this week.") + "</p>";
  } else {
    var todayKey = dayKey(new Date());
    var html = "";

    weekDays(state.weekStart).forEach(function (day) {
      var key = dayKey(day);
      var dayGames = games
        .filter(function (g) { return g.dayKey === key; })
        .sort(function (a, b) {
          return (isFavGame(b) ? 1 : 0) - (isFavGame(a) ? 1 : 0) || a.startMs - b.startMs;
        });
      if (dayGames.length === 0) return;

      var isToday = key === todayKey;
      html += '<section class="day"><h3 class="day-title ' + (isToday ? "today" : "") + '">' +
        dayHeading(key) +
        (isToday ? '<span class="today-tag">TODAY</span>' : "") +
        '<span class="day-count">' + dayGames.length + (dayGames.length === 1 ? " game" : " games") + "</span></h3>" +
        '<div class="cards">' + dayGames.map(renderCard).join("") + "</div></section>";
    });

    container.innerHTML = html;
  }

  // Week at a glance
  function count(test) { return games.filter(test).length; }
  var rows = [
    ["Total games", games.length],
    ["Completed", count(function (g) { return g.status === "final"; })],
    ["In progress", count(function (g) { return g.status === "live"; })],
    ["Upcoming", count(function (g) { return g.status === "scheduled"; })],
    ["Conference games", count(function (g) { return g.isConference; })]
  ];
  $("summary").innerHTML = rows.map(function (r) {
    return '<div class="summary-row"><span>' + r[0] + "</span><strong>" + r[1] + "</strong></div>";
  }).join("");

  updateLiveToggle();
  updateStickyOffsets();
}

// Tells the page how tall the sticky filter bar is (so day headings sit below it)
function updateStickyOffsets() {
  var controls = $("scores-controls");
  var height = controls && !controls.hidden ? controls.offsetHeight : 0;
  document.documentElement.style.setProperty("--controls-h", height + "px");
}


/* ---------- 7. TEAMS PAGE ---------- */
var tv = {
  detailTab: "schedule",
  teams: [],
  notes: [],                // what happened while loading teams
  team: null,
  schedule: null,
  season: null,
  currentSeason: 0,
  roster: null,
  teamsRequest: 0,
  scheduleRequest: 0,
  rosterRequest: 0,
  coachRequest: 0
};

// Highlights one sub-tab button in a group
function setActiveIn(containerId, attribute, value) {
  document.querySelectorAll("#" + containerId + " .subtab").forEach(function (button) {
    button.classList.toggle("active", button.getAttribute(attribute) === value);
  });
}

async function openTeamList() {
  tv.team = null;
  saveNav();
  $("team-panel").hidden = true;
  $("teams-list-panel").hidden = false;
  $("teams-sections").innerHTML = skeletonTeams();
  $("teams-status").textContent = "Loading teams\u2026";

  var request = ++tv.teamsRequest;
  var notes = [];
  var teams = [];

  try {
    teams = await loadTeams(state.sport, notes);
  } catch (error) {
    console.error(error);
    notes.push("Unexpected problem: " + error.message);
  }

  if (request !== tv.teamsRequest) return;

  // Start with the teams found live, then add any built-in team that is missing
  var combined = teams.slice();

  fallbackTeamList(state.sport).forEach(function (builtIn) {
    var found = teams.some(function (t) { return sameTeam(t, builtIn); });
    if (!found) combined.push(builtIn);
  });

  combined.sort(function (a, b) { return a.name.localeCompare(b.name); });
  tv.teams = combined;
  tv.notes = notes;
  renderTeams();

  if (tv.restore) {
    var want = tv.restore;
    tv.restore = null;
    var match = combined.filter(function (t) { return teamKey(t) === want.key; })[0];
    if (match) {
      openTeam(match);
      if (want.tab && want.tab !== "schedule") showDetailTab(want.tab);
    }
  }
}

function renderTeamCard(team) {
  var color = /^[0-9a-f]{6}$/i.test(team.color) ? "#" + team.color : "var(--field)";
  var fav = isFavoriteName(team.name);
  return '<div class="team-card-wrap">' +
    '<button class="team-card" data-key="' + esc(teamKey(team)) + '" style="border-left-color: ' + color + '">' +
    '<span class="team-card-top">' +
    (team.logo ? '<img class="team-logo" src="' + esc(team.logo) + '" alt="" loading="lazy" draggable="false" data-hide>' : "") +
    '<span class="team-card-name">' + esc(team.name) + "</span></span>" +
    '<span class="team-card-conf">' + esc(team.conf) + "</span></button>" +
    '<button class="fav-toggle' + (fav ? " on" : "") + '" data-fav="' + esc(team.name) + '" data-key="' + esc(teamKey(team)) +
    '" aria-pressed="' + (fav ? "true" : "false") + '" aria-label="' + (fav ? "Remove " : "Add ") + esc(team.name) +
    (fav ? " from" : " to") + ' favorites">' + (fav ? "★" : "☆") + "</button></div>";
}

// Draws a SWAC section and a MEAC section, one after the other
function renderTeams() {
  var html = "";

  $("teams-status").textContent = tv.teams.length + " teams \u00B7 tap a team for its schedule and roster";

  ["SWAC", "MEAC"].forEach(function (conf) {
    var list = tv.teams.filter(function (t) { return t.conf === conf; });

    html += '<section class="conf-section">' +
      '<h2 class="conf-heading">' + conf +
      '<span class="conf-count">' + list.length + (list.length === 1 ? " team" : " teams") + "</span></h2>";

    if (list.length === 0) {
      html += '<p class="muted">No ' + conf + " teams were found for this sport.</p>";
    } else {
      html += '<div class="teams-grid">' + list.map(renderTeamCard).join("") + "</div>";
    }

    html += "</section>";
  });

  $("teams-sections").innerHTML = html;
}

function openTeam(team) {
  tv.team = team;
  tv.schedule = null;
  tv.season = null;
  tv.currentSeason = 0;
  tv.roster = null;

  $("teams-list-panel").hidden = true;
  $("team-panel").hidden = false;
  $("team-title").textContent = team.fullName;
  var bigLogo = $("team-logo");
  if (team.logo) { bigLogo.hidden = false; bigLogo.src = team.logo; } else { bigLogo.hidden = true; bigLogo.removeAttribute("src"); }
  $("team-conf-tag").textContent = team.conf;
  updateFollowButton();
  $("roster-search").value = "";
  $("team-schedule-body").innerHTML = "";
  $("roster-body").innerHTML = "";
  $("coaches-body").innerHTML = "";
  window.scrollTo(0, 0);

  showDetailTab("schedule");
  saveNav();
}

function showDetailTab(name) {
  tv.detailTab = name;
  saveNav();
  setActiveIn("detail-tabs", "data-ttab", name);
  $("schedule-pane").hidden = name !== "schedule";
  $("roster-pane").hidden = name !== "roster";
  $("coaches-pane").hidden = name !== "coaches";

  if (name === "schedule") loadScheduleTab();
  else if (name === "coaches") loadCoachesTab();
  else loadRosterTab();
}

async function loadScheduleTab() {
  if (tv.schedule) { renderSchedule(); return; }

  var team = tv.team;
  var request = ++tv.scheduleRequest;
  $("team-schedule-body").innerHTML = skelRows(3, 6);
  $("team-schedule-status").textContent = "Loading schedule\u2026";

  try {
    var ready = await resolveTeam(team);
    if (request !== tv.scheduleRequest || tv.team !== team) return;

    var games = await loadSchedule(state.sport, ready.id, false, tv.season);
    if (request !== tv.scheduleRequest || tv.team !== team) return;
    if (!tv.season && !tv.currentSeason) tv.currentSeason = games.seasonYear || guessCurrentSeason(state.sport);
    tv.schedule = games;
  } catch (error) {
    console.error(error);
    if (request !== tv.scheduleRequest || tv.team !== team) return;
    $("team-schedule-body").innerHTML = "";
    $("team-schedule-status").textContent = "Could not load this schedule (" + error.message + ").";
    return;
  }

  renderSchedule();
}

function renderSchedule() {
  var games = tv.schedule;
  renderSeasonPicker(games);

  if (!games || games.length === 0) {
    $("team-schedule-status").textContent = tv.season && tv.season !== tv.currentSeason
      ? "No schedule is available for the " + seasonLabel(state.sport, tv.season) + " season."
      : "No schedule is available for this team yet.";
    $("team-schedule-body").innerHTML = "";
    return;
  }

  var wins = games.filter(function (g) { return g.result === "W"; }).length;
  var losses = games.filter(function (g) { return g.result === "L"; }).length;
  $("team-schedule-status").textContent =
    games.length + " games \u00B7 Results so far: " + wins + "-" + losses;

  var nextGame = games.find(function (g) { return g.status !== "final"; });

  $("team-schedule-body").innerHTML = games.map(function (game) {
    var date = new Date(game.startMs);
    var dateText = date.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });

    var where = game.homeAway === "away" ? "@" : "vs";
    if (game.neutral) where += " (N)";

    var resultCell;
    if (game.status === "final") {
      var cls = game.result === "W" ? "win" : "loss";
      resultCell = '<span class="result ' + cls + '">' + esc(game.result || "-") + "</span> " + esc(game.scoreLine);
    } else if (game.status === "live") {
      resultCell = '<span class="result live">' + esc(game.statusText || "LIVE") + "</span> " + esc(game.scoreLine);
    } else if (game.timeValid) {
      resultCell = date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    } else {
      resultCell = "TBD";
    }

    return '<tr class="clickable ' + (game === nextGame ? "next-game" : "") + '" data-game="' + esc(game.id) + '">' +
      "<td>" + esc(dateText) + "</td>" +
      "<td>" + esc(where) + " " + esc(game.opponent) + "</td>" +
      "<td>" + resultCell + "</td></tr>";
  }).join("");
}

async function loadRosterTab() {
  if (tv.roster) { renderRoster(); return; }

  var team = tv.team;
  var request = ++tv.rosterRequest;
  $("roster-body").innerHTML = skelRows(7, 8);
  $("roster-status").textContent = "Loading roster\u2026";

  try {
    var ready = await resolveTeam(team);
    if (request !== tv.rosterRequest || tv.team !== team) return;

    var players = await loadRoster(state.sport, ready.id);
    if (request !== tv.rosterRequest || tv.team !== team) return;
    tv.roster = players;
  } catch (error) {
    console.error(error);
    if (request !== tv.rosterRequest || tv.team !== team) return;
    $("roster-body").innerHTML = "";
    $("roster-status").textContent = "Could not load this roster (" + error.message + ").";
    return;
  }

  renderRoster();
}

async function loadCoachesTab() {
  var team = tv.team;
  var request = ++tv.coachRequest;
  $("coaches-body").innerHTML = skelRows(2, 4);
  $("coaches-status").textContent = "Loading coaches\u2026";

  try {
    var ready = await resolveTeam(team);
    if (request !== tv.coachRequest || tv.team !== team) return;
    var coaches = await staffFor(state.sport, team);
    if (!coaches) coaches = await loadCoaches(state.sport, ready.id);
    if (request !== tv.coachRequest || tv.team !== team) return;

    if (coaches.length === 0) {
      $("coaches-body").innerHTML = "";
      $("coaches-status").textContent = "No coaches are listed for this team yet.";
      return;
    }
    $("coaches-status").textContent = coaches.length + (coaches.length === 1 ? " coach" : " coaches");
    $("coaches-body").innerHTML = coaches.map(function (c) {
      return '<tr><td><span class="player-cell"><span class="avatar">' + esc(initialsOf(c.name)) +
        (c.photo ? '<img src="' + esc(c.photo) + '" alt="" loading="lazy" draggable="false" data-hide>' : "") + "</span>" +
        "<span>" + esc(c.name) + "</span></span></td><td>" + esc(c.role) + "</td></tr>";
    }).join("");
  } catch (error) {
    console.error(error);
    if (request !== tv.coachRequest || tv.team !== team) return;
    $("coaches-body").innerHTML = "";
    $("coaches-status").textContent = "Could not load the coaches (" + error.message + ").";
  }
}

function renderRoster() {
  if (!tv.roster || tv.roster.length === 0) {
    $("roster-status").textContent = "No roster is available for this team yet.";
    $("roster-body").innerHTML = "";
    return;
  }

  var search = $("roster-search").value.trim().toLowerCase();
  var players = tv.roster.filter(function (p) { return p.name.toLowerCase().indexOf(search) !== -1; });

  $("roster-status").textContent = players.length + (players.length === 1 ? " player" : " players");

  $("roster-body").innerHTML = players.map(function (p) {
    return "<tr><td>" + esc(p.jersey) + "</td>" +
      '<td><span class="player-cell"><span class="avatar">' + esc(initialsOf(p.name)) +
      (p.photo ? '<img src="' + esc(p.photo) + '" alt="" loading="lazy" draggable="false" data-hide>' : "") + "</span>" +
      '<button class="player-link" data-id="' + esc(p.id) + '">' + esc(p.name) + "</button></span></td>" +
      "<td>" + esc(p.position) + "</td><td>" + esc(p.year) + "</td>" +
      '<td class="hide-sm">' + esc(p.height) + '</td><td class="hide-sm">' + esc(p.weight) + "</td>" +
      '<td class="hide-sm">' + esc(p.hometown) + "</td></tr>";
  }).join("");
}


/* ---------- 8. STANDINGS PAGE ---------- */
var sv = {
  data: null,        // the most recent standings shown
  cache: {},         // sport -> { time, data }
  request: 0         // used to ignore outdated responses
};

// Adds up one team's finished games
function buildRecord(games, conf) {
  var rec = { w: 0, l: 0, cw: 0, cl: 0, pf: 0, pa: 0, streak: "" };

  var finals = games
    .filter(function (g) { return g.status === "final" && (g.result === "W" || g.result === "L"); })
    .sort(function (a, b) { return a.startMs - b.startMs; });

  finals.forEach(function (g) {
    var won = g.result === "W";
    if (won) rec.w++; else rec.l++;
    if (g.oppConf && g.oppConf === conf) {
      if (won) rec.cw++; else rec.cl++;
    }
    rec.pf += g.pf;
    rec.pa += g.pa;
  });

  // Current streak: count back from the most recent game
  var last = null;
  var run = 0;
  for (var i = finals.length - 1; i >= 0; i--) {
    var r = finals[i].result;
    if (last === null) { last = r; run = 1; }
    else if (r === last) { run++; }
    else { break; }
  }
  rec.streak = last ? last + run : "";

  return rec;
}

function winPct(w, l) {
  return w + l > 0 ? w / (w + l) : 0;
}

// Best team first: conference record, then overall record
function standingsSort(a, b) {
  if (a.ok !== b.ok) return a.ok ? -1 : 1;
  if (!a.ok) return a.name.localeCompare(b.name);

  return (winPct(b.rec.cw, b.rec.cl) - winPct(a.rec.cw, a.rec.cl)) ||
         (b.rec.cw - a.rec.cw) ||
         (winPct(b.rec.w, b.rec.l) - winPct(a.rec.w, a.rec.l)) ||
         (b.rec.w - a.rec.w) ||
         a.name.localeCompare(b.name);
}

async function loadStandings(sport, force) {
  var cached = sv.cache[sport];
  if (!force && cached && Date.now() - cached.time < 120000) return cached.data;

  // Every SWAC/MEAC team: live ones first, then any built-in team that is missing
  var notes = [];
  var live = await loadTeams(sport, notes);
  var combined = live.slice();

  fallbackTeamList(sport).forEach(function (builtIn) {
    if (!live.some(function (t) { return sameTeam(t, builtIn); })) combined.push(builtIn);
  });

  // Read the schedules of the teams we already know (this also helps find the rest)
  await Promise.allSettled(live.map(function (t) { return fetchScheduleJson(sport, t.id, force); }));

  var rows = await Promise.all(combined.map(async function (orig) {
    var row = { name: orig.name, conf: orig.conf, team: orig, ok: false, rec: null };
    try {
      var ready = await resolveTeam(orig);
      var games = await loadSchedule(sport, ready.id, false);
      row.rec = buildRecord(games, orig.conf);
      row.ok = true;
    } catch (error) {
      console.warn("Standings: no data for " + orig.name, error);
    }
    return row;
  }));

  var data = {
    rows: rows,
    total: rows.length,
    okCount: rows.filter(function (r) { return r.ok; }).length,
    loadedAt: new Date()
  };

  if (data.okCount > 0) sv.cache[sport] = { time: Date.now(), data: data };
  return data;
}

async function openStandings(force) {
  var request = ++sv.request;
  var sport = state.sport;

  $("standings-status").textContent = "Calculating standings from every team's results\u2026";
  $("standings-note").textContent = "";
  $("standings-sections").innerHTML = skeletonStandings();

  var data = null;
  try {
    data = await loadStandings(sport, force);
  } catch (error) {
    console.error(error);
  }

  if (request !== sv.request || state.sport !== sport || state.view !== "standings") return;

  sv.data = data;
  renderStandings();
}

function renderStandingsRow(r, index) {
  var star = isFavoriteName(r.name) ? ' <span class="fav-star" title="Your team">\u2605</span>' : "";

  if (!r.ok) {
    return '<tr class="pending"><td><span class="rank">\u2013</span>' + esc(r.name) + "</td>" +
      '<td colspan="5">Data not available</td></tr>';
  }

  var rec = r.rec;
  var leader = index === 0 && rec.cw + rec.cl > 0;
  var streakClass = rec.streak.charAt(0) === "W" ? "streak-w" : (rec.streak.charAt(0) === "L" ? "streak-l" : "");

  return '<tr class="clickable' + (leader ? " leader" : "") + '" data-key="' + esc(teamKey(r.team)) + '">' +
    '<td><span class="rank">' + (index + 1) + "</span>" + esc(r.name) + star + "</td>" +
    "<td>" + rec.cw + "-" + rec.cl + "</td>" +
    "<td>" + rec.w + "-" + rec.l + "</td>" +
    '<td class="hide-sm">' + rec.pf + "</td>" +
    '<td class="hide-sm">' + rec.pa + "</td>" +
    '<td class="' + streakClass + '">' + esc(rec.streak || "\u2013") + "</td></tr>";
}

// Which SWAC division is this team in? Returns "East", "West", or null.
function divisionOf(name) {
  var n = normalize(name);
  var divs = CONFIG.swacDivisions;
  for (var division in divs) {
    for (var i = 0; i < divs[division].length; i++) {
      if (aliasesFor(divs[division][i]).indexOf(n) !== -1) return division;
    }
  }
  return null;
}

function standingsTableHtml(list) {
  return '<div class="table-wrap"><table class="standings-table"><thead><tr>' +
    '<th>Team</th><th>Conf</th><th>Overall</th><th class="hide-sm">PF</th><th class="hide-sm">PA</th><th>Strk</th>' +
    "</tr></thead><tbody>" +
    list.map(function (r, i) { return renderStandingsRow(r, i); }).join("") +
    "</tbody></table></div>";
}

function divisionBlock(title, list) {
  var body = list.length === 0
    ? '<p class="muted">No teams found.</p>'
    : standingsTableHtml(list);

  return '<div class="division"><h3 class="division-title">' + esc(title) +
    '<span class="conf-count"> ' + list.length + (list.length === 1 ? " team" : " teams") +
    "</span></h3>" + body + "</div>";
}

function renderStandings() {
  var d = sv.data;

  if (!d || d.okCount === 0) {
    $("standings-status").textContent = "";
    $("standings-note").textContent = "";
    $("standings-sections").innerHTML =
      '<p class="empty">Standings could not be calculated right now. Press Refresh to try again.</p>';
    return;
  }

  var useDivisions = CONFIG.divisionSports.indexOf(state.sport) !== -1;
  var html = "";

  ["SWAC", "MEAC"].forEach(function (conf) {
    var list = d.rows.filter(function (r) { return r.conf === conf; }).sort(standingsSort);

    html += '<section class="conf-section"><h2 class="conf-heading">' + conf +
      '<span class="conf-count">' + list.length + (list.length === 1 ? " team" : " teams") + "</span></h2>";

    if (list.length === 0) {
      html += '<p class="muted">No ' + conf + " teams were found for this sport.</p>";
    } else if (conf === "SWAC" && useDivisions) {
      var east = list.filter(function (r) { return divisionOf(r.name) === "East"; });
      var west = list.filter(function (r) { return divisionOf(r.name) === "West"; });
      var other = list.filter(function (r) {
        var dv = divisionOf(r.name);
        return dv !== "East" && dv !== "West";
      });

      html += '<div class="division-grid">' +
        divisionBlock("SWAC East", east) + divisionBlock("SWAC West", west) + "</div>";
      if (other.length > 0) html += divisionBlock("Other SWAC teams", other);
    } else {
      html += standingsTableHtml(list);
    }

    html += "</section>";
  });

  $("standings-sections").innerHTML = html;

  $("standings-status").textContent = d.okCount + " of " + d.total + " teams \u00B7 updated " +
    d.loadedAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  var note = "Standings are calculated from game results, so they are not official league standings. " +
    "Conference record counts games between teams in the same conference. " +
    "For official standings and tiebreakers, check swac.org and meacsports.com.";
  if (useDivisions) note += " SWAC teams are ranked within their division by conference record, then overall record.";
  if (state.sport === "basketball" || state.sport === "wbb") note += " Conference tournament games are included in the conference record.";
  $("standings-note").textContent = note;
}


/* ---------- HOME PAGE ---------- */
var hv = { request: 0, sport: "", games: null, gamesError: false, standings: undefined };
var SPORT_NAMES = { football: "Football", basketball: "Men\u2019s basketball", wbb: "Women\u2019s basketball" };

// A few games: your teams first, then live, then coming up, then recent finals
function pickHomeGames(all) {
  function group(g) { return g.status === "live" ? 0 : (g.status === "scheduled" ? 1 : 2); }
  return all.slice().sort(function (a, b) {
    var fa = isFavGame(a) ? 0 : 1, fb = isFavGame(b) ? 0 : 1;
    if (fa !== fb) return fa - fb;
    var ga = group(a), gb = group(b);
    if (ga !== gb) return ga - gb;
    return ga === 2 ? b.startMs - a.startMs : a.startMs - b.startMs;
  }).slice(0, 3);
}

function drawHomeGames() {
  var box = $("home-games");
  if (hv.games === null) {
    $("home-games-sub").textContent = SPORT_NAMES[hv.sport] || "";
    box.innerHTML = skeletonCards(3);
    return;
  }
  $("home-games-sub").textContent = (SPORT_NAMES[hv.sport] || "") + " \u00B7 " + weekRangeLabel(startOfWeek(new Date()));
  if (hv.gamesError) {
    box.innerHTML = '<p class="empty">Could not load games. Check your connection and try again.</p>';
    return;
  }
  var picked = pickHomeGames(hv.games);
  box.innerHTML = picked.length === 0
    ? '<p class="empty">No games found for this week.</p>'
    : '<div class="cards">' + picked.map(renderCard).join("") + "</div>";
}

function homeRowHtml(r, index) {
  var star = isFavoriteName(r.name) ? ' <span class="fav-star" title="Your team">\u2605</span>' : "";
  return '<tr class="clickable" data-key="' + esc(teamKey(r.team)) + '">' +
    '<td><span class="rank">' + (index + 1) + "</span>" + esc(r.name) + star + "</td>" +
    '<td class="num">' + r.rec.cw + "-" + r.rec.cl + "</td>" +
    '<td class="num">' + r.rec.w + "-" + r.rec.l + "</td></tr>";
}

function drawHomeStandings() {
  var box = $("home-standings");
  var d = hv.standings;
  if (d === undefined) {
    $("home-standings-sub").textContent = "";
    box.innerHTML = skeletonStandings();
    return;
  }
  if (!d || d.okCount === 0) {
    $("home-standings-sub").textContent = "";
    box.innerHTML = '<p class="empty">Standings could not be calculated right now.</p>';
    return;
  }
  $("home-standings-sub").textContent = "Top 5 by conference record";
  var html = "";
  ["SWAC", "MEAC"].forEach(function (conf) {
    var list = d.rows.filter(function (r) { return r.conf === conf && r.ok; }).sort(standingsSort).slice(0, 5);
    html += '<div class="home-conf"><h3>' + conf + "</h3>";
    if (list.length === 0) html += '<p class="muted">No ' + conf + " teams found.</p>";
    else html += '<table class="home-table"><thead><tr><th>Team</th><th class="num">Conf</th><th class="num">Overall</th></tr></thead><tbody>' +
      list.map(homeRowHtml).join("") + "</tbody></table>";
    html += "</div>";
  });
  box.innerHTML = html;
}

function renderHome() {
  var request = ++hv.request;
  var sport = state.sport;
  hv.sport = sport;
  hv.games = null;
  hv.gamesError = false;
  hv.standings = undefined;
  drawHomeGames();
  drawHomeStandings();

  loadWeek(sport, startOfWeek(new Date()), false).then(function (result) {
    if (request !== hv.request) return;
    hv.games = result.games || [];
    hv.gamesError = result.source === "error";
    drawHomeGames();
  }).catch(function () {
    if (request !== hv.request) return;
    hv.games = [];
    hv.gamesError = true;
    drawHomeGames();
  });

  loadStandings(sport, false).then(function (data) {
    if (request !== hv.request) return;
    hv.standings = data;
    drawHomeStandings();
  }).catch(function () {
    if (request !== hv.request) return;
    hv.standings = null;
    drawHomeStandings();
  });
}


/* ---------- 9. GAME POP-UP (box score) ---------- */
var gv = {
  data: null,
  ordered: [],       // box score teams, away first
  tabs: [],          // [{ key, label }]
  tab: "",
  players: {},       // id -> basic info, used when a name is clicked
  request: 0
};

// Stops the page behind a pop-up from scrolling
function syncModalLock() {
  document.body.classList.toggle("modal-open", !$("game-modal").hidden || !$("player-modal").hidden);
}

async function openGame(gameId) {
  var request = ++gv.request;
  gv.data = null;
  gv.players = {};

  $("game-head").innerHTML = '<p class="muted">Loading game\u2026</p>';
  $("game-tabs").innerHTML = "";
  $("game-body").innerHTML = "";
  $("game-modal").hidden = false;
  syncModalLock();

  var data;
  try {
    data = await loadGameSummary(state.sport, gameId);
  } catch (error) {
    console.error(error);
    if (request !== gv.request) return;
    $("game-head").innerHTML = '<p class="muted">Could not load this game (' + esc(error.message) + ").</p>";
    return;
  }

  if (request !== gv.request || $("game-modal").hidden) return;

  gv.data = data;
  renderGameHead();
  buildGameTabs();
  renderGameBody();
}

function renderGameHead() {
  var d = gv.data;

  if (d.teams.length === 0) {
    $("game-head").innerHTML = "<h3>Game details</h3>";
    return;
  }

  var teamsHtml = d.teams.map(function (t) {
    return '<div class="gh-team ' + (t.winner ? "winner" : "") + '"><span>' + esc(t.name) +
      '</span><span class="gh-score">' + esc(t.score) + "</span></div>";
  }).join("");

  var bits = [];
  if (d.statusText) bits.push(d.statusText);
  if (d.date) {
    var when = new Date(d.date);
    if (!isNaN(when.getTime())) {
      bits.push(when.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric", year: "numeric" }));
    }
  }
  if (d.venue) bits.push(d.venue);

  var lineHtml = "";
  var periods = Math.max.apply(null, d.teams.map(function (t) { return t.lines.length; }).concat([0]));
  if (periods > 0) {
    var head = "";
    for (var i = 0; i < periods; i++) head += "<th>" + periodLabel(state.sport, i) + "</th>";

    var rows = d.teams.map(function (t) {
      var cells = "";
      for (var j = 0; j < periods; j++) cells += "<td>" + esc(t.lines[j] !== undefined ? t.lines[j] : "") + "</td>";
      return "<tr><td>" + esc(t.name) + "</td>" + cells + "<td><strong>" + esc(t.score) + "</strong></td></tr>";
    }).join("");

    lineHtml = '<div class="table-wrap"><table class="linescore"><thead><tr><th></th>' + head +
      "<th>T</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
  }

  $("game-head").innerHTML =
    '<div class="gh-teams">' + teamsHtml + "</div>" +
    '<p class="muted">' + esc(bits.join(" \u00B7 ")) + "</p>" + lineHtml;
}

// Puts the box score teams in away-then-home order
function orderBox(data) {
  var ordered = [];
  data.teams.forEach(function (t) {
    var found = data.box.find(function (b) { return b.teamId === t.id; });
    if (found && ordered.indexOf(found) === -1) ordered.push(found);
  });
  data.box.forEach(function (b) {
    if (ordered.indexOf(b) === -1) ordered.push(b);
  });
  return ordered;
}

function buildGameTabs() {
  var d = gv.data;
  gv.ordered = orderBox(d);
  gv.tabs = gv.ordered.map(function (b, i) { return { key: "t" + i, label: b.teamName }; });
  if (d.teamStats.length > 0) gv.tabs.push({ key: "stats", label: "Team stats" });
  gv.tab = gv.tabs.length > 0 ? gv.tabs[0].key : "";

  $("game-tabs").innerHTML = gv.tabs.map(function (t) {
    return '<button class="subtab ' + (t.key === gv.tab ? "active" : "") + '" data-gtab="' + t.key + '">' + esc(t.label) + "</button>";
  }).join("");
}

function renderTeamBox(b) {
  var html = "";
  var showTitles = b.groups.length > 1;

  b.groups.forEach(function (group) {
    if (group.players.length === 0) return;

    var count = group.labels.length;
    var head = group.labels.map(function (l) { return "<th>" + esc(l) + "</th>"; }).join("");

    var rows = group.players.map(function (p) {
      if (p.id) {
        gv.players[p.id] = {
          id: p.id, name: p.name, jersey: p.jersey,
          positionName: p.position, teamName: b.teamName
        };
      }

      var nameCell = p.id
        ? '<button class="player-link" data-pid="' + esc(p.id) + '">' + esc(p.name) + "</button>"
        : esc(p.name);
      var pos = p.position ? '<span class="pos">' + esc(p.position) + "</span>" : "";

      var cells;
      if (p.stats.length > 0) {
        cells = p.stats.map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("");
      } else {
        cells = '<td colspan="' + Math.max(count, 1) + '" class="muted">' +
          (p.dnp ? "DNP" + (p.reason ? " \u2013 " + esc(p.reason) : "") : "\u2013") + "</td>";
      }

      return "<tr><td>" + nameCell + pos + "</td>" + cells + "</tr>";
    }).join("");

    var totals = "";
    if (group.totals.length > 0) {
      totals = '<tr class="total-row"><th>Team</th>' +
        group.totals.map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("") + "</tr>";
    }

    html += (showTitles && group.title ? "<h4>" + esc(group.title) + "</h4>" : "") +
      '<div class="table-wrap"><table class="box-table"><thead><tr><th>Player</th>' + head +
      "</tr></thead><tbody>" + rows + totals + "</tbody></table></div>";
  });

  return html || '<p class="muted">No player stats are available for this team.</p>';
}

function renderTeamStats() {
  var d = gv.data;
  if (d.teamStats.length === 0) return '<p class="muted">No team stats are available.</p>';

  // Put the teams in the same order as the scoreboard (away first)
  var list = d.teamStats.slice();
  list.sort(function (a, b) {
    function rank(t) {
      var idx = d.teams.findIndex(function (x) { return x.id === t.teamId; });
      return idx === -1 ? 99 : idx;
    }
    return rank(a) - rank(b);
  });

  var first = list[0];
  var second = list[1];

  var rows = first.stats.map(function (s) {
    var match = second ? second.stats.find(function (x) { return x.label === s.label; }) : null;
    return "<tr><td>" + esc(s.label) + "</td><td>" + esc(s.value) + "</td><td>" + esc(match ? match.value : "") + "</td></tr>";
  }).join("");

  return '<div class="table-wrap"><table class="box-table"><thead><tr><th>Stat</th><th>' +
    esc(first.teamName) + "</th><th>" + esc(second ? second.teamName : "") + "</th></tr></thead><tbody>" +
    rows + "</tbody></table></div>";
}

function renderGameBody() {
  var d = gv.data;
  var html;

  if (gv.tabs.length === 0) {
    html = d.state === "pre"
      ? '<p class="muted">This game has not started yet. Stats will appear once it begins.</p>'
      : '<p class="muted">A box score is not available for this game.</p>';
  } else if (gv.tab === "stats") {
    html = renderTeamStats();
  } else {
    var index = parseInt(gv.tab.slice(1), 10);
    html = renderTeamBox(gv.ordered[index]);
  }

  $("game-body").innerHTML = html;
}

function closeGame() {
  $("game-modal").hidden = true;
  syncModalLock();
}


/* ---------- 10. PLAYER POP-UP ---------- */
var pv = {
  info: null,
  tab: "games",
  split: "pass",
  log: null, overview: null, history: null,
  request: 0
};

function ordinal(n) {
  n = parseInt(n, 10);
  if (!n || n < 1) return "";
  var v = n % 100, suffix = (v >= 11 && v <= 13) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
  return n + suffix + " year";
}

// Class and year shown in the pop-up. Fills gaps (e.g. players opened from a box score) from the athlete profile.
var athleteBioCache = {};
async function loadAthleteBio(sport, id) {
  var key = sport + ":" + id;
  if (athleteBioCache[key]) return athleteBioCache[key];
  var json = await fetchJson(CONFIG.athleteApi + leagueOf(sport) + "/athletes/" + id);
  var a = (json && json.athlete) || json || {};
  var birth = a.birthPlace || {};
  var bio = {
    year: (a.experience && a.experience.displayValue) || "",
    yearNum: (a.experience && a.experience.years) || "",
    height: a.displayHeight || "",
    weight: a.displayWeight || "",
    positionName: (a.position && (a.position.displayName || a.position.abbreviation)) || "",
    hometown: [birth.city, birth.state].filter(Boolean).join(", "),
    // true only when the feed clearly says the player is no longer active
    former: a.active === false || /inactive|former|graduat|retire/i.test(String((a.status && (a.status.name || a.status.type)) || ""))
  };
  athleteBioCache[key] = bio;
  return bio;
}

function bioLinesHtml(info) {
  var htwt = [info.height, info.weight].filter(Boolean).join(", ");
  function row(label, value) {
    return value ? "<div><dt>" + esc(label) + "</dt><dd>" + esc(value) + "</dd></div>" : "";
  }
  var rows = row("Class", info.year) + row("Ht/Wt", htwt) + row("Birthplace", info.hometown);
  return rows ? "<dl>" + rows + "</dl>" : "";
}

function subLine(info) {
  return [info.teamName, info.positionName].filter(Boolean).join(" \u00B7 ");
}

function bioGridHtml(info) {
  return bioItem("Class", info.year) + bioItem("Height", info.height) + bioItem("Weight", info.weight) + bioItem("Hometown", info.hometown);
}

function bioItem(label, value) {
  if (!value) return "";
  return "<div><dt>" + esc(label) + "</dt><dd>" + esc(value) + "</dd></div>";
}

function renderStatsTable(stats) {
  if (!stats) return "";

  var head = stats.labels.map(function (l) { return "<th>" + esc(l) + "</th>"; }).join("");
  var rows = stats.rows.map(function (row) {
    var cells = row.values.map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("");
    return '<tr><th scope="row">' + esc(row.name) + "</th>" + cells + "</tr>";
  }).join("");

  return "<h4>" + esc(stats.title) + "</h4>" +
    '<div class="table-wrap"><table class="stats-table"><thead><tr><th></th>' + head +
    "</tr></thead><tbody>" + rows + "</tbody></table></div>";
}

// Column labels, or generic ones if the data doesn't line up
function columnLabels(labels, rows) {
  var widest = rows.reduce(function (m, r) { return Math.max(m, r.stats.length); }, 0);
  if (labels.length === widest) return labels;

  var generic = [];
  for (var i = 0; i < widest; i++) generic.push("Stat " + (i + 1));
  return generic;
}

// Game-by-game tab
function renderGameLog(log) {
  if (!log || log.sections.length === 0) {
    return '<p class="muted">No games have been recorded for this player this season yet.</p>';
  }

  var html = "";
  if (log.season) html += '<p class="muted">Season: ' + esc(log.season) + "</p>";

  log.sections.forEach(function (section) {
    section.groups.forEach(function (group) {
      var labels = columnLabels(group.labels, group.rows);
      var head = labels.map(function (l) { return "<th>" + esc(l) + "</th>"; }).join("");

      var rows = group.rows.map(function (r) {
        var cells = r.stats.map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("");
        var result = (r.result ? r.result + " " : "") + r.score;
        return "<tr><td>" + esc(shortDate(r.date)) + "</td>" +
          "<td>" + esc((r.atVs ? r.atVs + " " : "") + r.opp) + "</td>" +
          "<td>" + esc(result) + "</td>" + cells + "</tr>";
      }).join("");

      html += "<h4>" + esc(section.title + (group.title ? " \u00B7 " + group.title : "")) + "</h4>" +
        '<div class="table-wrap"><table class="log-table"><thead><tr><th>Date</th><th>Opponent</th><th>Result</th>' +
        head + "</tr></thead><tbody>" + rows + "</tbody></table></div>";
    });
  });

  return html;
}

// Season totals tab
function renderSeasonTotals(log, overview, history) {
  var html = renderSeasonHistory(history);

  if (log && log.sections.length > 0) {
    if (log.season) html += '<p class="muted">Season: ' + esc(log.season) + "</p>";
    var anyCalculated = false;

    log.sections.forEach(function (section) {
      section.groups.forEach(function (group) {
        var labels = columnLabels(group.labels, group.rows);
        var useSource = group.totals && group.totals.length === labels.length;
        var totals = useSource ? group.totals : calcTotals(labels, group.rows);
        if (!useSource) anyCalculated = true;

        var head = labels.map(function (l) { return "<th>" + esc(l) + "</th>"; }).join("");
        var cells = totals.map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("");
        var rowLabel = (useSource ? "Season totals" : "Totals") + " (" + group.rows.length +
          (group.rows.length === 1 ? " game)" : " games)");

        html += "<h4>" + esc(section.title + (group.title ? " \u00B7 " + group.title : "")) + "</h4>" +
          '<div class="table-wrap"><table class="log-table"><thead><tr><th>' + "</th>" + head +
          '</tr></thead><tbody><tr class="total-row"><th>' + esc(rowLabel) + "</th>" + cells +
          "</tr></tbody></table></div>";
      });
    });

    if (anyCalculated) {
      html += '<p class="note">Totals are added up from the games listed. Percentages and averages show a dash.</p>';
    }
  }

  if (overview) {
    html += renderStatsTable({ title: "Season summary", labels: overview.labels, rows: overview.rows });
  }

  return html || '<p class="muted">Season totals are not available for this player yet.</p>';
}

// Headline season totals under the name, chosen to match the player's position
var QUICK_STATS = [
  { test: /quarterback|^qb$/i, labels: ["CMP", "ATT", "YDS", "TD", "INT"] },
  { test: /running|fullback|^rb$|^fb$/i, labels: ["CAR", "YDS", "TD", "REC"] },
  { test: /receiver|tight end|^wr$|^te$/i, labels: ["REC", "YDS", "TD", "TGTS"] },
  { test: /kicker|punter|^pk$|^k$|^p$/i, labels: ["FGM", "FGA", "XPM", "LNG", "NO", "PUNTS", "AVG"] },
  { test: /linebacker|lineman|end|tackle|safety|back|^lb$|^dl$|^de$|^dt$|^db$|^cb$|^s$/i,
    labels: ["TOT", "SOLO", "TFL", "SACK", "SACKS", "INT", "PD"] },
  { test: /guard|center|forward|^g$|^f$|^c$/i, labels: ["PTS", "REB", "AST", "STL", "BLK"] }
];

function quickPicks(labels, totals, pref) {
  var picks = [];
  function good(i) { return totals[i] !== undefined && totals[i] !== "" && totals[i] !== "-" && totals[i] !== "\u2013"; }
  if (pref) {
    pref.forEach(function (want) {
      var i = labels.indexOf(want);
      if (i !== -1 && good(i)) picks.push([labels[i], totals[i]]);
    });
  } else {
    labels.forEach(function (l, i) {
      if (picks.length < 5 && good(i) && !/%/.test(l)) picks.push([l, totals[i]]);
    });
  }
  return picks;
}

// Does this player have any games listed for the current season?
function hasSeasonGames(log) {
  return !!(log && log.sections && log.sections.some(function (section) {
    return section.groups.some(function (group) { return group.rows && group.rows.length > 0; });
  }));
}

function logSeasonYear(log) {
  if (!log) return 0;
  var text = [log.season].concat((log.sections || []).map(function (sec) { return sec.title; })).join(" ");
  // Basketball seasons read like "2026-27": the season is named by its ending year
  var span = text.match(/(20\d\d)\s*[-\u2013\/]\s*(\d\d)\b/);
  if (span) return Math.floor(Number(span[1]) / 100) * 100 + Number(span[2]);
  var m = text.match(/(20\d\d)/);
  return m ? Number(m[1]) : 0;
}

function historyLatestYear(history) {
  var latest = 0;
  ((history && history.categories) || []).forEach(function (cat) {
    cat.rows.forEach(function (r) { latest = Math.max(latest, parseInt(r.year, 10) || 0); });
  });
  return latest;
}

// A player who isn't on a current roster is "former" when the feed says so,
// or when the latest season with games is before the current season.
function isFormerPlayer(info, log, history) {
  if (!info || info.current) return false;
  var now = guessCurrentSeason(state.sport);
  // Stats in the current season mean the player is still playing
  if (logSeasonYear(log) >= now || historyLatestYear(history) >= now) return false;
  if (info.former) return true;
  var year = logSeasonYear(log);
  return !!(year && year < now);
}

function quickTotals(log, positionName, history, former) {
  var pref = null;
  QUICK_STATS.some(function (q) { if (q.test.test(positionName || "")) { pref = q.labels; return true; } return false; });

  var best = null;
  var title = "";

  if (former && history && history.categories) {
    history.categories.forEach(function (cat) {
      var totals = cat.totals && cat.totals.length === cat.labels.length
        ? cat.totals
        : calcTotals(cat.labels, cat.rows.map(function (r) { return { stats: r.values }; }));
      var picks = quickPicks(cat.labels, totals, pref);
      if (picks.length > 0 && (!best || picks.length > best.length)) best = picks;
    });
    title = state.sport !== "football" ? "Career averages" : "Career totals";
  }

  if (!best && hasSeasonGames(log)) {
    log.sections.forEach(function (section) {
      section.groups.forEach(function (group) {
        var labels = columnLabels(group.labels, group.rows);
        var useSource = group.totals && group.totals.length === labels.length;
        var totals = useSource ? group.totals : calcTotals(labels, group.rows);
        var picks = quickPicks(labels, totals, pref);
        if (picks.length > 0 && (!best || picks.length > best.length)) best = picks;
      });
    });
    var yr = logSeasonYear(log);
    title = yr ? seasonLabel(state.sport, yr) + " season totals" : "Season totals";

    // Basketball: show per-game averages instead of running totals
    if (state.sport !== "football") {
      var avg = null;
      log.sections.forEach(function (section) {
        section.groups.forEach(function (group) {
          var labels = columnLabels(group.labels, group.rows);
          var games = group.rows.length;
          if (!games || labels.indexOf("PTS") === -1) return;
          var sums = calcTotals(labels, group.rows);
          var picks = [];
          (pref || ["PTS", "REB", "AST", "STL", "BLK"]).forEach(function (want) {
            var i = labels.indexOf(want);
            var n = Number(sums[i]);
            if (i !== -1 && isFinite(n) && sums[i] !== "\u2013") picks.push([want, (Math.round(n / games * 10) / 10).toFixed(1)]);
          });
          if (picks.length > 0 && (!avg || picks.length > avg.length)) avg = picks;
        });
      });
      if (avg) {
        best = avg;
        title = (yr ? seasonLabel(state.sport, yr) + " " : "") + "season averages";
      }
    }
  }

  if (!best) return "";
  return '<p class="quick-label">' + esc(title) + "</p><dl>" +
    best.map(function (p) { return "<div><dt>" + esc(p[0]) + "</dt><dd>" + esc(p[1]) + "</dd></div>"; }).join("") + "</dl>";
}

// Quarterbacks: the feed lists passing and rushing columns side by side. Split them at the "CAR" column.
function isQuarterback(info) {
  return /quarterback|^qb$/i.test((info && info.positionName) || "");
}

function canSplitLog(log) {
  if (!log || !log.sections) return false;
  return log.sections.some(function (section) {
    return section.groups.some(function (group) {
      var labels = columnLabels(group.labels, group.rows);
      var i = labels.indexOf("CAR");
      return i > 0 && i < labels.length;
    });
  });
}

function splitLog(log, part) {
  var copy = { season: log.season, sections: [] };
  log.sections.forEach(function (section) {
    var groups = [];
    section.groups.forEach(function (group) {
      var labels = columnLabels(group.labels, group.rows);
      var cut = labels.indexOf("CAR");
      if (cut <= 0) { if (part === "pass") groups.push(group); return; }
      var from = part === "pass" ? 0 : cut;
      var to = part === "pass" ? cut : labels.length;
      groups.push({
        title: group.title,
        labels: labels.slice(from, to),
        totals: group.totals && group.totals.length === labels.length ? group.totals.slice(from, to) : null,
        rows: group.rows.map(function (r) {
          var copyRow = {};
          Object.keys(r).forEach(function (k) { copyRow[k] = r[k]; });
          copyRow.stats = r.stats.slice(from, to);
          return copyRow;
        })
      });
    });
    if (groups.length) copy.sections.push({ title: section.title, groups: groups });
  });
  return copy;
}

function renderPlayerBody() {
  var log = pv.log;
  var split = pv.info && isQuarterback(pv.info) && canSplitLog(log);
  $("player-split").hidden = !split || pv.tab !== "games";
  if (split) setActiveIn("player-split", "data-psplit", pv.split);
  var shown = split ? splitLog(log, pv.split) : log;

  if (pv.logFailed) {
    $("player-games").innerHTML = '<p class="muted">Game-by-game stats could not be loaded (' + esc(pv.logFailed) + ").</p>";
  } else {
    $("player-games").innerHTML = renderGameLog(shown);
  }
  $("player-season").innerHTML = renderSeasonTotals(log, pv.overview, pv.history);
}

function setPlayerTab(name) {
  pv.tab = name;
  setActiveIn("player-tabs", "data-ptab", name);
  $("player-games").hidden = name !== "games";
  $("player-season").hidden = name !== "season";
  if (name !== "games") $("player-split").hidden = true;
  else if (pv.log && pv.info && isQuarterback(pv.info) && canSplitLog(pv.log)) $("player-split").hidden = false;
}

async function openPlayer(info) {
  if (!info || !info.id) return;
  pv.info = info;
  pv.split = "pass"; pv.log = null; pv.overview = null; pv.history = null;
  $("player-split").hidden = true;

  var sub = [info.teamName, info.positionName].filter(Boolean).join(" \u00B7 ");

  var photo = info.photo || headshotFor(state.sport, info.id);
  // Players not on a current roster (for example, transfers): prefer the picture saved from their conference days
  if (!info.current) photo = flagImg(String(photo || "").replace(/[?&]keep=1/, ""), "old");
  $("player-head").innerHTML =
    '<div class="player-head"><div class="player-number' + (photo ? " has-photo" : "") + '">' + esc(info.jersey || "-") +
    (photo ? '<img class="player-photo" src="' + esc(photo) + '" alt="" draggable="false" data-hide>' +
      '<span class="jersey-badge">' + esc(info.jersey || "-") + "</span>" : "") + "</div>" +
    '<div class="player-name-block"><h3>' + esc(info.name) + "</h3>" +
    '<p class="muted" id="player-sub">' + esc(subLine(info)) + '</p><div class="quick-totals" id="player-quick" hidden></div>' +
    '</div><div class="player-details" id="player-bio">' + bioLinesHtml(info) + '</div></div>';

  $("player-games").innerHTML = '<p class="muted">Loading games\u2026</p>';
  $("player-season").innerHTML = '<p class="muted">Loading season totals\u2026</p>';
  setPlayerTab("games");
  $("player-modal").hidden = false;
  syncModalLock();

  var request = ++pv.request;
  var sport = state.sport;

  var bioDone = Promise.resolve();
  if (!info.current || !info.year || !info.positionName) {
    bioDone = loadAthleteBio(sport, info.id).then(function (bio) {
      if (pv.info !== info || $("player-modal").hidden) return;
      if (!info.current && bio.former) info.former = true;
      ["year", "yearNum", "height", "weight", "hometown", "positionName"].forEach(function (k) { if (!info[k] && bio[k]) info[k] = bio[k]; });
      var grid = $("player-bio");
      if (grid) grid.innerHTML = bioLinesHtml(info);
      var subEl = $("player-sub");
      if (subEl) subEl.textContent = subLine(info);
    }).catch(function () {});
  }

  var results = await Promise.allSettled([
    loadGamelog(sport, info.id),
    loadPlayerStats(sport, info.id),
    loadSeasonHistory(sport, info.id)
  ]);

  await bioDone;

  // Skip if the pop-up was closed or another player was opened
  if (request !== pv.request || $("player-modal").hidden) return;

  var logResult = results[0];
  var overviewResult = results[1];
  var log = logResult.status === "fulfilled" ? logResult.value : null;
  var overview = overviewResult.status === "fulfilled" ? overviewResult.value : null;

  pv.logFailed = "";
  if (logResult.status !== "fulfilled") {
    console.warn("Game log failed:", logResult.reason);
    pv.logFailed = logResult.reason.message;
  }

  var history = results[2].status === "fulfilled" ? results[2].value : null;
  if (results[2].status !== "fulfilled") console.warn("Season history failed:", results[2].reason);

  pv.log = log; pv.overview = overview; pv.history = history;
  renderPlayerBody();
  // No games this season (graduated or no longer playing): open on the career stats
  var former = isFormerPlayer(info, log, history);
  if (former && history && history.categories.length > 0) setPlayerTab("season");

  var quickEl = $("player-quick");
  var quick = quickTotals(log, info.positionName, history, former);
  if (quickEl && quick) { quickEl.innerHTML = quick; quickEl.hidden = false; }

}

function closePlayer() {
  $("player-modal").hidden = true;
  syncModalLock();
}


/* ---------- 11. BUTTONS + TOUCH ---------- */
// Remember where the person was, so a refresh brings them back to the same page
var NAV_KEY = "hs-nav";

function saveNav() {
  try {
    var onTeam = state.view === "teams" && tv.team;
    sessionStorage.setItem(NAV_KEY, JSON.stringify({
      view: state.view, sport: state.sport, conf: state.conf,
      team: onTeam ? teamKey(tv.team) : "", tab: onTeam ? tv.detailTab : ""
    }));
  } catch (e) {}
}

function readNav() {
  try {
    var saved = JSON.parse(sessionStorage.getItem(NAV_KEY) || "null");
    if (saved && ["home", "scores", "teams", "standings"].indexOf(saved.view) !== -1) return saved;
  } catch (e) {}
  return null;
}

function restoreNav(saved) {
  if (["football", "basketball", "wbb"].indexOf(saved.sport) !== -1) state.sport = saved.sport;
  if (["ALL", "SWAC", "MEAC", "MINE"].indexOf(saved.conf) !== -1) state.conf = saved.conf;
  document.querySelectorAll(".tab").forEach(function (b) { b.classList.toggle("active", b.dataset.sport === state.sport); });
  document.querySelectorAll(".chip").forEach(function (b) { b.classList.toggle("active", b.dataset.conf === state.conf); });
  if (saved.view === "teams" && saved.team) tv.restore = { key: saved.team, tab: saved.tab || "schedule" };
}

function showView(name) {
  state.view = name;
  saveNav();

  document.querySelectorAll(".view-btn").forEach(function (b) {
    b.classList.toggle("active", b.dataset.view === name);
  });

  $("home-view").hidden = name !== "home";
  $("scores-controls").hidden = name !== "scores";
  $("scores-layout").hidden = name !== "scores";
  $("teams-view").hidden = name !== "teams";
  $("standings-view").hidden = name !== "standings";

  window.scrollTo(0, 0);
  updateStickyOffsets();

  if (name === "home") renderHome();
  if (name === "scores" && (!scoresLoaded || scoresSport !== state.sport)) loadScores(false);
  if (name === "teams") openTeamList();
  if (name === "standings") openStandings(false);
}

// Swipe left/right on the Scores page to change weeks
function setupSwipe() {
  var layout = $("scores-layout");
  var swipe = null;

  layout.addEventListener("touchstart", function (event) {
    swipe = event.touches.length === 1
      ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
      : null;
  }, { passive: true });

  layout.addEventListener("touchend", function (event) {
    if (!swipe || event.changedTouches.length === 0) return;
    var dx = event.changedTouches[0].clientX - swipe.x;
    var dy = event.changedTouches[0].clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) < 80 || Math.abs(dy) > Math.abs(dx) * 0.5) return;
    changeWeek(dx < 0 ? 7 : -7);
  }, { passive: true });
}

// Pull down at the top of the Scores page to refresh
function setupPullToRefresh() {
  if (!window.matchMedia || !window.matchMedia("(pointer: coarse)").matches) return;

  var bubble = $("ptr");
  var pull = { startY: 0, dy: 0, active: false };

  function reset() {
    bubble.style.opacity = "0";
    bubble.style.transform = "translate(-50%, -120%)";
  }

  document.addEventListener("touchstart", function (event) {
    pull.active = false;
    if (state.view !== "scores" || window.scrollY > 0 || event.touches.length !== 1) return;
    if (!$("game-modal").hidden || !$("player-modal").hidden) return;
    pull.startY = event.touches[0].clientY;
    pull.dy = 0;
    pull.active = true;
  }, { passive: true });

  document.addEventListener("touchmove", function (event) {
    if (!pull.active) return;
    pull.dy = event.touches[0].clientY - pull.startY;
    if (pull.dy <= 10 || window.scrollY > 0) { reset(); return; }
    var shown = Math.min(pull.dy, 140) * 0.5;
    bubble.textContent = pull.dy > 90 ? "Release to refresh" : "Pull to refresh";
    bubble.style.opacity = "1";
    bubble.style.transform = "translate(-50%, " + (shown - 10) + "px)";
  }, { passive: true });

  document.addEventListener("touchend", function () {
    if (!pull.active) return;
    pull.active = false;
    if (pull.dy > 90) {
      bubble.textContent = "Refreshing\u2026";
      loadScores(true).then(function () { setTimeout(reset, 300); }, reset);
    } else {
      reset();
    }
  });
}

function bindEvents() {
  // Scores / Teams / Standings (the header and the bottom bar)
  document.querySelectorAll(".view-btn").forEach(function (button) {
    button.addEventListener("click", function () { showView(button.dataset.view); });
  });

  // Theme button
  $("theme-btn").addEventListener("click", cycleTheme);

  // Football / Basketball
  document.querySelectorAll(".tab").forEach(function (button) {
    button.addEventListener("click", function () {
      state.sport = button.dataset.sport;
      document.querySelectorAll(".tab").forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");
      saveNav();

      if (state.view === "teams") openTeamList();
      else if (state.view === "standings") openStandings(false);
      else if (state.view === "home") renderHome();
      else loadScores(false);
    });
  });

  // Scores page: All / SWAC / MEAC / Mine filter
  document.querySelectorAll(".chip").forEach(function (button) {
    button.addEventListener("click", function () {
      state.conf = button.dataset.conf;
      document.querySelectorAll(".chip").forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");
      saveNav();
      renderScores();
    });
  });

  // Scores page: week buttons
  $("prev-week").addEventListener("click", function () { changeWeek(-7); });
  $("next-week").addEventListener("click", function () { changeWeek(7); });
  $("this-week").addEventListener("click", function () {
    state.weekStart = startOfWeek(new Date());
    loadScores(false);
  });
  $("refresh").addEventListener("click", function () { loadScores(true); });

  // Live updates on/off (remembered on this device)
  try { live.on = localStorage.getItem("hs-live") !== "0"; } catch (e) {}
  $("live-toggle").checked = live.on;
  $("live-toggle").addEventListener("change", function () {
    live.on = $("live-toggle").checked;
    try { localStorage.setItem("hs-live", live.on ? "1" : "0"); } catch (e) {}
    if (live.on && liveAvailable()) refreshToday();
  });

  // Scores page: tap a game card (or press Enter on it)
  $("schedule").addEventListener("click", function (event) {
    var card = event.target.closest(".game[data-game]");
    if (card) openGame(card.dataset.game);
  });
  $("schedule").addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    var card = event.target.closest(".game[data-game]");
    if (card) { event.preventDefault(); openGame(card.dataset.game); }
  });

  // Home page: tap a game, tap a team, or follow a "see all" link
  $("home-games").addEventListener("click", function (event) {
    var card = event.target.closest(".game[data-game]");
    if (card) openGame(card.dataset.game);
  });
  $("home-games").addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    var card = event.target.closest(".game[data-game]");
    if (card) { event.preventDefault(); openGame(card.dataset.game); }
  });
  $("home-standings").addEventListener("click", function (event) {
    var row = event.target.closest("tr[data-key]");
    if (!row || !hv.standings) return;
    var match = hv.standings.rows.find(function (r) { return teamKey(r.team) === row.dataset.key; });
    if (!match) return;
    showView("teams");
    openTeam(match.team);
  });
  document.querySelectorAll("[data-goto]").forEach(function (button) {
    button.addEventListener("click", function () { showView(button.dataset.goto); });
  });

  // Teams page: tap a team
  $("teams-sections").addEventListener("click", function (event) {
    var star = event.target.closest(".fav-toggle");
    if (star) {
      toggleFavorite(star.dataset.fav);
      var again = document.querySelector('.fav-toggle[data-key="' + star.dataset.key + '"]');
      if (again) again.focus();
      return;
    }
    var card = event.target.closest(".team-card");
    if (!card) return;
    var team = tv.teams.find(function (t) { return teamKey(t) === card.dataset.key; });
    if (team) openTeam(team);
  });

  // Standings page: refresh, and tap a team to open its page
  $("standings-refresh").addEventListener("click", function () { openStandings(true); });
  $("standings-sections").addEventListener("click", function (event) {
    var row = event.target.closest("tr[data-key]");
    if (!row || !sv.data) return;
    var match = sv.data.rows.find(function (r) { return teamKey(r.team) === row.dataset.key; });
    if (!match) return;
    showView("teams");
    openTeam(match.team);
  });

  // Back to the team list
  $("team-back").addEventListener("click", openTeamList);

  // Follow / unfollow the open team
  $("team-follow").addEventListener("click", function () {
    if (tv.team) toggleFavorite(tv.team.name);
  });

  // Schedule / Roster sections
  $("detail-tabs").addEventListener("click", function (event) {
    var button = event.target.closest(".subtab");
    if (button) showDetailTab(button.dataset.ttab);
  });

  // Team schedule: tap a game row
  $("team-schedule-body").addEventListener("click", function (event) {
    var row = event.target.closest("tr[data-game]");
    if (row) openGame(row.dataset.game);
  });

  // Roster search and player taps
  $("roster-search").addEventListener("input", renderRoster);
  $("roster-body").addEventListener("click", function (event) {
    var link = event.target.closest(".player-link");
    if (!link) return;
    var p = (tv.roster || []).find(function (x) { return x.id === link.dataset.id; });
    if (!p) return;
    openPlayer({
      id: p.id, name: p.name, jersey: p.jersey,
      positionName: p.positionName || p.position,
      teamName: tv.team ? tv.team.fullName : "",
      current: true, year: p.year, yearNum: p.yearNum, height: p.height, weight: p.weight, hometown: p.hometown, photo: p.photo
    });
  });

  // Game pop-up: tabs, player names, close
  $("game-tabs").addEventListener("click", function (event) {
    var button = event.target.closest(".subtab");
    if (!button) return;
    gv.tab = button.dataset.gtab;
    setActiveIn("game-tabs", "data-gtab", gv.tab);
    renderGameBody();
  });
  $("game-body").addEventListener("click", function (event) {
    var link = event.target.closest(".player-link");
    if (link) openPlayer(gv.players[link.dataset.pid]);
  });
  $("game-close").addEventListener("click", closeGame);
  $("game-modal").addEventListener("click", function (event) {
    if (event.target === $("game-modal")) closeGame();
  });

  // Player pop-up: tabs and close
  $("player-tabs").addEventListener("click", function (event) {
    var button = event.target.closest(".subtab");
    if (button) setPlayerTab(button.dataset.ptab);
  });
  $("player-split").addEventListener("click", function (event) {
    var button = event.target.closest(".subtab");
    if (button) { pv.split = button.dataset.psplit; renderPlayerBody(); }
  });
  $("season-select").addEventListener("change", function (event) {
    tv.season = Number(event.target.value) || null;
    if (tv.season === tv.currentSeason) tv.season = null;
    tv.schedule = null;
    loadScheduleTab();
  });
  $("modal-close").addEventListener("click", closePlayer);
  $("player-modal").addEventListener("click", function (event) {
    if (event.target === $("player-modal")) closePlayer();
  });

  // Escape closes the top-most pop-up
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (!$("player-modal").hidden) closePlayer();
    else if (!$("game-modal").hidden) closeGame();
  });

  // Keep the sticky offsets right when the phone turns or the window changes
  window.addEventListener("resize", updateStickyOffsets);

  // Follow the phone's own light/dark setting while the theme is on Auto
  if (window.matchMedia) {
    var query = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function () { if (getThemeMode() === "auto") applyTheme("auto"); };
    if (query.addEventListener) query.addEventListener("change", onChange);
    else if (query.addListener) query.addListener(onChange);
  }
}


/* ---------- 12. START ---------- */
applyTheme(getThemeMode());
bindEvents();
setupSwipe();
setupPullToRefresh();
updateStickyOffsets();
setFavoriteNames(readSavedFavorites());
loadFavorites();

// Refresh today's games every 45 seconds while the page is open and visible
setInterval(function () {
  if (live.on && !document.hidden && liveAvailable()) refreshToday();
}, 45000);
document.addEventListener("visibilitychange", function () {
  if (!document.hidden && live.on && liveAvailable()) refreshToday();
});

// Links like /#teams or /#standings open that page directly
if (location.hash === "#teams") showView("teams");
else if (location.hash === "#standings") showView("standings");
else if (location.hash === "#scores") showView("scores");
else {
  var savedNav = readNav();
  if (savedNav) { restoreNav(savedNav); showView(savedNav.view); }
  else showView("home");
}
</script>

<script>
// Turns off the right-click menu, except inside text boxes so people can still paste
document.addEventListener("contextmenu", function (event) {
  var tag = event.target && event.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;
  event.preventDefault();
});
</script>

</body>
</html>
