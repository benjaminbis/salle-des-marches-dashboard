/* Dashboard — rend tout à partir de window.TRADING_DATA (généré par le moteur).
   La page se ré-actualise toute seule toutes les 30 s (en ligne). */
(function () {
  function render(D) {
  document.querySelectorAll(".dyn-card").forEach((e) => e.remove());

  const fmtEUR = (v) => v.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " $";
  const fmtPct = (v, signe = true) =>
    (signe && v > 0 ? "+" : "") + v.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " %";
  const fmtDate = (iso) => new Date(iso).toLocaleString("fr-FR", {
    day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit",
  });
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const cls = (v) => (v >= 0 ? "up" : "down");

  const NOMS = { claude: "Claude Fable 5.2", gpt: "GPT-6.3 Astra" };

  // ---- Badges & sous-titre ----
  const badges = document.getElementById("badges");
  badges.innerHTML =
    (D.mode === "demo"
      ? '<span class="badge demo">MODE DÉMO — données simulées</span>'
      : '<span class="badge live">LIVE · paper trading</span>') +
    `<span class="badge">${esc(NOMS.claude)}</span>` +
    `<span class="badge">${esc(NOMS.gpt)}</span>` +
    `<span class="badge">Risque : ${esc(D.config.risk.label)}</span>` +
    `<span class="badge">${esc(D.config.style_info.label)}</span>`;
  const reunions = [[14, 10, "pré-ouverture"], [17, 30, "milieu de séance"],
                    [20, 15, "fin de séance"], [20, 45, "bilan du soir"]];
  let prochaine = "";
  const mtn = new Date();
  for (let add = 0; add < 8 && !prochaine; add++) {
    const base = new Date(Date.UTC(mtn.getUTCFullYear(), mtn.getUTCMonth(), mtn.getUTCDate() + add));
    if (base.getUTCDay() === 0 || base.getUTCDay() === 6) continue;
    for (const [h, m, label] of reunions) {
      const t = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate(), h, m));
      if (t > mtn) {
        const minutes = Math.round((t - mtn) / 60000);
        const attente = minutes < 60 ? `dans ${minutes} min` : `dans ${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}`;
        prochaine = ` · ⏳ prochaine réunion : ${t.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })} (${label}, ${attente})`;
        break;
      }
    }
  }
  const enSeance = (() => {
    const u = mtn.getUTCHours() * 60 + mtn.getUTCMinutes();
    const jour = mtn.getUTCDay();
    return jour >= 1 && jour <= 5 && u >= 870 && u <= 1260; // 14h30–21h00 UTC
  })();
  document.getElementById("subtitle").textContent =
    `Deux IA décident ensemble, en paper trading, avec ${D.config.capital_initial.toLocaleString("fr-FR")} $ virtuels · ` +
    `dernière mise à jour : ${fmtDate(D.genere_le)}` +
    (D.live
      ? ` · ⚡ prix en direct (${D.live.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })})`
      : (enSeance ? " · 🟢 séance en cours, données rafraîchies ~15 min" : " · ⚪ bourse fermée, l'usine dort")) +
    prochaine;

  // ---- Bandeau d'état (coupe-circuit, mode dégradé, erreurs) ----
  const banner = document.getElementById("banner");
  const dc = D.dernier_cycle || {};
  const alertes = [];
  if (dc.coupe_circuit) {
    alertes.push(`<b>⛔ Coupe-circuit actif</b> : ${fmtPct(dc.coupe_circuit.perte_jour_pct)} aujourd'hui ` +
      `(limite ${dc.coupe_circuit.limite_pct} %) — achats suspendus, ventes permises.`);
  }
  if (dc.mode_degrade) {
    alertes.push(`<b>⚠ Mode dégradé au dernier cycle</b> : ${esc(dc.mode_degrade)}.`);
  }
  if (dc.erreurs && dc.erreurs.length) {
    alertes.push(`<b>⚠ ${dc.erreurs.length} erreur(s) au dernier cycle</b> (le cycle a continué en sécurité) :` +
      `<ul>${dc.erreurs.slice(0, 5).map((e) => `<li>${esc(e)}</li>`).join("")}</ul>`);
  }
  if (alertes.length) {
    banner.className = "banner " + (dc.coupe_circuit ? "crit" : "warn");
    banner.innerHTML = alertes.join("<br>");
  }

  // ---- Tuiles ----
  const capital = D.config.capital_initial;
  const pl = D.equity - capital;
  const plPct = (pl / capital) * 100;
  const hist = D.equity_history || [];
  const benchLast = hist.length ? hist[hist.length - 1].benchmark : capital;
  const benchPct = ((benchLast - capital) / capital) * 100;
  const ecart = plPct - benchPct;

  document.getElementById("tiles").innerHTML = `
    <div class="card tile">
      <div class="label">Valeur du portefeuille</div>
      <div class="value">${fmtEUR(D.equity)}</div>
      <div class="delta ${cls(pl)}">${pl >= 0 ? "+" : ""}${fmtEUR(pl).replace("$", "$")} depuis le départ</div>
    </div>
    <div class="card tile">
      <div class="label">Performance</div>
      <div class="value ${cls(plPct)}">${fmtPct(plPct)}</div>
      <div class="delta">S&amp;P 500 sur la période : ${fmtPct(benchPct)}</div>
    </div>
    <div class="card tile">
      <div class="label">Écart vs S&amp;P 500</div>
      <div class="value ${cls(ecart)}">${fmtPct(ecart)}</div>
      <div class="delta">${ecart >= 0 ? "les IA battent l'indice" : "l'indice fait mieux"}</div>
    </div>
    <div class="card tile">
      <div class="label">Cash disponible</div>
      <div class="value">${fmtEUR(D.cash)}</div>
      <div class="delta">${((D.cash / D.equity) * 100).toFixed(0)} % du portefeuille</div>
    </div>`;

  // ---- Le match Claude vs GPT ----
  (function renderMatch() {
    const el = document.getElementById("match");
    const sc = D.score;
    if (!el) return;
    if (!sc || !sc.stats) { el.innerHTML = "<p class='empty'>Les scores apparaîtront après les premiers cycles.</p>"; return; }
    const côtés = [["claude", "var(--series-2)"], ["gpt", "var(--series-1)"]];
    const aDesTrades = côtés.some(([m]) => (sc.stats[m] || {}).trades_clos > 0);
    const colonne = ([m, couleur]) => {
      const s = sc.stats[m] || {};
      const taux = s.taux_reussite_pct;
      return `<div class="card" style="border-top:3px solid ${couleur}">
        <div class="agent-head"><span class="dot ${m}"></span>${esc(NOMS[m])}</div>
        <div class="value" style="font-size:30px;font-weight:700">${taux == null ? "—" : taux.toLocaleString("fr-FR") + " %"}</div>
        <div class="delta" style="color:var(--text-secondary)">de trades gagnants (${s.trades_gagnes || 0}/${s.trades_clos || 0} clôturés)</div>
        <ul class="risk-list" style="margin-top:8px">
          <li><span class="k">P&amp;L attribué</span><span class="v ${cls(s.pl_usd_attribue || 0)}">${(s.pl_usd_attribue >= 0 ? "+" : "") + (s.pl_usd_attribue || 0).toLocaleString("fr-FR")} $</span></li>
          <li><span class="k">Propositions adoptées</span><span class="v">${s.propositions_adoptees || 0}</span></li>
          <li><span class="k">Vetos posés (risk manager)</span><span class="v">${s.vetos_poses || 0}</span></li>
          <li><span class="k">Cycles présidés</span><span class="v">${s.cycles_presides || 0}</span></li>
        </ul>
      </div>`;
    };
    let html = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${côtés.map(colonne).join("")}</div>`;
    if (!aDesTrades) {
      html += `<p class="empty" style="margin-top:8px">Les pourcentages de réussite apparaîtront dès les premiers trades clôturés.
        Un trade défendu par les deux IA compte pour les deux.</p>`;
    }
    const derniers = sc.derniers_trades || [];
    if (derniers.length) {
      html += `<h2 style="margin-top:14px">Derniers trades clôturés</h2><table>
        <thead><tr><th class="sym">Action</th><th>Défendu par</th><th class="num-col">Entrée</th>
        <th class="num-col">Sortie</th><th class="num-col">Résultat</th><th>Motif de sortie</th></tr></thead>
        <tbody>${[...derniers].reverse().map((t) =>
          `<tr><td class="sym">${esc(t.symbol)}</td>
           <td>${(t.backers || []).map((b) => esc(NOMS[b] || b)).join(" + ") || "—"}</td>
           <td class="num-col">${t.prix_entree}</td><td class="num-col">${t.prix_sortie}</td>
           <td class="num-col ${cls(t.pl_pct)}">${fmtPct(t.pl_pct)} (${t.pl_usd >= 0 ? "+" : ""}${t.pl_usd} $)</td>
           <td>${esc(t.raison_sortie)}</td></tr>`).join("")}</tbody></table>`;
    }
    const strat = sc.par_strategie || {};
    if (Object.keys(strat).length) {
      html += `<h2 style="margin-top:14px">Performance par stratégie</h2><table>
        <thead><tr><th>Stratégie</th><th class="num-col">Trades</th><th class="num-col">Réussite</th><th class="num-col">Gain moyen</th></tr></thead>
        <tbody>${Object.entries(strat).map(([k, v]) =>
          `<tr><td>${esc(k.replace(/_/g, " "))}</td><td class="num-col">${v.trades}</td>
           <td class="num-col">${v.taux_reussite_pct} %</td>
           <td class="num-col ${cls(v.pl_pct_moyen)}">${fmtPct(v.pl_pct_moyen)}</td></tr>`).join("")}</tbody></table>`;
    }
    const conf = sc.par_confiance || {};
    if (Object.keys(conf).length) {
      html += `<h2 style="margin-top:14px">Calibration : confiance annoncée vs réalité</h2><table>
        <thead><tr><th>Confiance annoncée</th><th class="num-col">Trades</th><th class="num-col">Réussite réelle</th></tr></thead>
        <tbody>${Object.entries(conf).sort((a, b) => Number(a[0]) - Number(b[0])).map(([k, v]) =>
          `<tr><td>${esc(k)}/10</td><td class="num-col">${v.trades}</td>
           <td class="num-col">${v.taux_reussite_pct} %</td></tr>`).join("")}</tbody></table>`;
    }
    // L'expérience : le comité (débat + contre-pouvoirs) vaut-il mieux que chaque IA seule ?
    if (D.fantomes) {
      const cap = D.config.capital_initial;
      const tuile = (nom, eq, note, accent) => {
        const pct = (eq / cap - 1) * 100;
        return `<div class="card" style="border-top:3px solid ${accent}">
          <div class="delta" style="color:var(--text-secondary)">${esc(nom)}</div>
          <div class="value" style="font-size:24px;font-weight:700">${fmtEUR(eq)}</div>
          <div class="delta ${cls(pct)}">${fmtPct(pct)}${note ? ` · ${esc(note)}` : ""}</div>
        </div>`;
      };
      const bench = (D.equity_history || []).length
        ? D.equity_history[D.equity_history.length - 1].benchmark : cap;
      html += `<h2 style="margin-top:14px">🧪 L'expérience : le comité vaut-il mieux que chaque IA seule ?</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px">
          ${tuile("Comité (portefeuille réel)", D.equity, "", "var(--good-text)")}
          ${tuile("Claude seul (simulation)", D.fantomes.claude.equity,
                  D.fantomes.claude.n_positions + " position(s)", "var(--series-2)")}
          ${tuile("GPT seul (simulation)", D.fantomes.gpt.equity,
                  D.fantomes.gpt.n_positions + " position(s)", "var(--series-1)")}
          ${tuile("Marché (SPY)", bench, "", "var(--text-secondary)")}
        </div>
        <p class="empty" style="margin-top:6px">Les simulations « seul » rejouent les analyses indépendantes
        de chaque IA avant le débat, avec les mêmes garde-fous et les mêmes prix — zéro coût API.</p>`;
    }
    el.innerHTML = html;
  })();

  // ---- Mandat de risque ----
  const r = D.config.risk;
  document.getElementById("risk-name").textContent = "· profil " + r.label.toLowerCase();
  document.getElementById("risk-list").innerHTML = `
    <li><span class="k">Max par action (liste de base)</span><span class="v">${r.max_position_pct} %</span></li>
    ${r.max_position_scanner_pct ? `<li><span class="k">Max par candidat du scanner</span><span class="v">${r.max_position_scanner_pct} %</span></li>` : ""}
    <li><span class="k">Positions simultanées max</span><span class="v">${r.max_positions}</span></li>
    <li><span class="k">Perte max par jour</span><span class="v">${r.max_perte_jour_pct} %</span></li>
    <li><span class="k">Stop-loss par position</span><span class="v">${r.stop_loss_pct} %</span></li>
    <li><span class="k">Cash minimum</span><span class="v">${r.cash_minimum_pct} %</span></li>
    <li><span class="k">Durée max d'une position</span><span class="v">${
      D.config.style === "day" ? "la journée" : D.config.style_info.max_jours_position + " jours"
    }</span></li>`;
  document.getElementById("style-note").textContent =
    D.config.style_info.description + " Ces limites sont appliquées par le code, en plus du risk manager IA.";

  // ---- Graphique portefeuille vs S&P 500 ----
  drawChart(hist);

  // ---- Positions ----
  const posEl = document.getElementById("positions");
  if (!D.positions || !D.positions.length) {
    posEl.innerHTML = "<p class='empty'>Aucune position ouverte — tout est en cash.</p>";
  } else {
    const maxJ = D.config.style_info.max_jours_position;
    posEl.innerHTML = `<table>
      <thead><tr><th class="sym">Action</th><th class="num-col">Quantité</th><th class="num-col">Entrée</th>
      <th class="num-col">Actuel</th><th class="num-col">Valeur</th><th class="num-col">P&amp;L</th>
      <th class="num-col">Poids</th><th class="num-col">Ouverte depuis</th></tr></thead>
      <tbody>${D.positions.map((p) => {
        const jours = p.ouverte_le ? Math.max(0, Math.floor((Date.now() - new Date(p.ouverte_le)) / 86400000)) : 0;
        const poids = ((p.valeur / D.equity) * 100).toFixed(1);
        const ech = p.echeance_jours || maxJ || 0;
        const prol = p.prolongations ? ` (+${p.prolongations} prol.)` : "";
        return `<tr><td class="sym">${esc(p.symbol)}</td>
          <td class="num-col">${p.qty.toLocaleString("fr-FR")}</td>
          <td class="num-col">${p.prix_entree.toFixed(2)}</td>
          <td class="num-col">${p.prix_actuel.toFixed(2)}</td>
          <td class="num-col">${fmtEUR(p.valeur)}</td>
          <td class="num-col ${cls(p.pl_pct)}">${fmtPct(p.pl_pct)}</td>
          <td class="num-col">${poids} %</td>
          <td class="num-col">${jours} j${ech ? " / " + ech + " j" : ""}${prol}</td></tr>`;
      }).join("")}</tbody></table>`;
    const g = D.graphes_positions || {};
    const graphes = D.positions
      .filter((p) => g[p.symbol] && (g[p.symbol].points || []).length > 1)
      .map((p) => miniChart(p, g[p.symbol])).join("");
    if (graphes) {
      posEl.innerHTML += `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-top:14px">${graphes}</div>`;
    }
  }

  // ---- Dernier cycle ----
  renderCycle(D.dernier_cycle);

  // ---- Historique ----
  const h = document.getElementById("history");
  if (!D.cycles || !D.cycles.length) {
    h.innerHTML = "<p class='empty'>Aucun cycle encore enregistré.</p>";
  } else {
    h.innerHTML = `<table>
      <thead><tr><th>Date</th><th>Président du comité</th><th class="num-col">Ordres exécutés</th>
      <th class="num-col">Rejetés</th><th class="num-col">Erreurs</th><th class="num-col">Portefeuille</th></tr></thead>
      <tbody>${[...D.cycles].reverse().map((c) =>
        `<tr><td>${fmtDate(c.t)}</td><td>${esc(NOMS[c.president] || c.president)}</td>
         <td class="num-col">${c.n_executes}</td><td class="num-col">${c.n_rejetes}</td>
         <td class="num-col ${c.n_erreurs ? "down" : ""}">${c.n_erreurs || 0}</td>
         <td class="num-col">${fmtEUR(c.equity)}</td></tr>`).join("")}</tbody></table>`;
  }

  // ---- Leçons retenues (mémoire du desk) ----
  if (D.lecons && D.lecons.length) {
    const card = document.createElement("div");
    card.className = "card section dyn-card";
    card.innerHTML = `<h2>Leçons retenues <span class="hint">· tirées des pertes passées, resservies aux analystes à chaque cycle</span></h2>
      <div class="props">${[...D.lecons].reverse().map((l) =>
        `<div class="prop"><span class="dot ${l.de}" style="margin-top:4px"></span><span>${esc(l.lecon)} <span class="muted">(${esc(NOMS[l.de] || l.de)}, ${fmtDate(l.t)})</span></span></div>`).join("")}</div>`;
    h.closest(".card").after(card);
  }

  // ---- Playbook : les règles permanentes du desk ----
  if (D.playbook && D.playbook.length) {
    const card = document.createElement("div");
    card.className = "card section dyn-card";
    card.innerHTML = `<h2>📖 Playbook du desk <span class="hint">· ${D.playbook.length}/10 règles, relues avant chaque décision · évolue au bilan du soir</span></h2>
      <div class="props">${D.playbook.map((r, i) =>
        `<div class="prop"><span class="tag hold">${i + 1}</span><span>${esc(r)}</span></div>`).join("")}</div>`;
    h.closest(".card").after(card);
  }

  // ---- Bilan du soir ----
  if (D.dernier_bilan) {
    const b = D.dernier_bilan;
    const card = document.createElement("div");
    card.className = "card section dyn-card";
    card.innerHTML = `<h2>🌙 Dernier bilan du soir <span class="hint">· ${fmtDate(b.t)} · arbitré par ${esc(NOMS[b.arbitre] || b.arbitre)}</span></h2>
      <div class="agents">${(b.avis || []).map((a) =>
        `<div class="agent-card"><div class="agent-head"><span class="dot ${a.par}"></span>${esc(NOMS[a.par] || a.par)}</div>
         <p>${esc(a.analyse)}</p>
         ${(a.regles_a_ajouter || []).map((r) => `<p class="muted">➕ propose : ${esc(r)}</p>`).join("")}
         ${(a.regles_a_retirer || []).map((r) => `<p class="muted">➖ retirer : ${esc(r)}</p>`).join("")}</div>`).join("")}</div>
      ${(b.occasions && b.occasions.length) ? `
      <h3 style="margin:14px 0 6px">👁 Occasions vues mais non prises — le verdict</h3>
      <table><thead><tr><th>Action</th><th>Vu à</th><th>Clôture</th><th>Depuis</th><th>Pourquoi pas prise</th></tr></thead>
      <tbody>${b.occasions.map((o) =>
        `<tr><td><strong>${esc(o.symbol)}</strong></td><td>${fmtEUR(o.prix_quand_vu)}</td><td>${fmtEUR(o.prix_en_cloture)}</td>
         <td class="${cls(o.variation_depuis_pct)}">${fmtPct(o.variation_depuis_pct)}</td>
         <td class="muted">${esc(o.statut)}</td></tr>`).join("")}</tbody></table>` : ""}`;
    h.closest(".card").after(card);
  }

  // ---- Journal des incidents ----
  if (D.incidents && D.incidents.length) {
    const card = document.createElement("div");
    card.className = "card section dyn-card";
    card.innerHTML = `<h2>Journal des incidents <span class="hint">· ${D.incidents.length} récent(s), le système a continué en sécurité</span></h2>
      <table><thead><tr><th>Date</th><th>Cycle</th><th>Détail</th></tr></thead>
      <tbody>${[...D.incidents].reverse().map((i) =>
        `<tr><td>${fmtDate(i.t)}</td><td>${esc(i.cycle)}</td><td>${esc(i.detail)}</td></tr>`).join("")}</tbody></table>`;
    h.closest(".card").after(card);
  }

  // ================= Fonctions =================

  function renderCycle(c) {
    const el = document.getElementById("cycle");
    if (!c) { el.innerHTML = "<p class='empty'>Aucun cycle encore enregistré.</p>"; return; }
    document.getElementById("cycle-meta").textContent =
      `· ${fmtDate(c.timestamp)} · présidé par ${NOMS[c.president] || c.president}` +
      (c.declencheur ? ` · 🔔 ${c.declencheur}` : "");
    const s = c.steps || {};
    const cards = [];

    if (s.fermetures_forcees && s.fermetures_forcees.length) {
      cards.push(card("neutral", "Garde-fous automatiques", "avant le débat",
        s.fermetures_forcees.map((f) => `Vente forcée de <b>${esc(f.symbol)}</b> — ${esc(f.raison)}`).join("<br>")));
    }
    if (s.recherche) {
      const news = (s.recherche.news || []).slice(0, 5).map((n) =>
        `<div class="prop"><span class="tag hold">${esc(n.symbol)}</span><span>${esc(n.titre)} <span class="muted">(${esc(n.source)})</span></span></div>`).join("");
      cards.push(card("neutral", "Agent Recherche", "prix & actualités",
        `<p>${esc(s.recherche.resume || "Données de marché collectées.")}</p><div class="props">${news}</div>`));
    }
    if (s.scanner && s.scanner.candidats && Object.keys(s.scanner.candidats).length) {
      const rows = Object.entries(s.scanner.candidats).map(([sym, c]) =>
        `<div class="prop"><span class="tag ${c.variation_jour_pct >= 0 ? "buy" : "sell"}">${fmtPct(c.variation_jour_pct)}</span>
         <span><b>${esc(sym)}</b> · ${c.prix ? c.prix.toFixed(2) + " $" : ""}${c.volume ? " · vol. " + (c.volume / 1e6).toFixed(1) + " M" : ""}</span></div>`).join("");
      cards.push(card("neutral", "Scanner de marché",
        "tout le marché US balayé · candidats du jour, filtrés (prix ≥ 5 $, liquidité)",
        `<div class="props">${rows}</div>`));
    }
    if (s.gestion_positions) {
      const g = s.gestion_positions;
      const rows = (g.revue || []).map((r) => {
        const t = r.avis === "vendre" ? ["sell", "VENDRE"]
          : r.avis === "prolonger" ? ["ext", "PROLONGER"] : ["hold", "GARDER"];
        return `<div class="prop"><span class="tag ${t[0]}">${t[1]}</span>
          <span><b>${esc(r.symbol)}</b> — ${esc(r.raison)}</span></div>`;
      }).join("") || "<p class='muted'>Aucune position à passer en revue.</p>";
      cards.push(card(g.par || "neutral", "Gestionnaire de positions",
        `tenu par ${NOMS[g.par] || "—"} · garder, vendre ou prolonger ?`,
        `<div class="props">${rows}</div>`));
    }
    if (s.analyse_claude) cards.push(analyseCard("claude", s.analyse_claude));
    if (s.analyse_gpt) cards.push(analyseCard("gpt", s.analyse_gpt));
    if (s.debat) {
      cards.push(...s.debat.map((d) =>
        card(d.de, NOMS[d.de] || d.de, "débat", `<p>${esc(d.texte)}</p>`)));
    }
    if (s.decision_commune) {
      const ordres = (s.decision_commune.ordres || []).map(propHTML).join("");
      cards.push(card("neutral", "Décision commune du comité", "",
        `<p>${esc(s.decision_commune.resume)}</p><div class="props">${ordres}</div>`));
    }
    if (s.risk_manager) {
      const rm = s.risk_manager;
      const rejets = (rm.rejetes || []).map((x) =>
        `<div class="prop"><span class="tag sell">VETO</span><span>${esc(x.ordre && x.ordre.symbol)} — ${esc(x.raison)}</span></div>`).join("");
      cards.push(card(rm.par || "neutral", "Risk Manager", `tenu par ${NOMS[rm.par] || "—"}`,
        `<p>${esc(rm.verdict)}</p><div class="props">${rejets}</div>` +
        `<p class="muted">${(rm.approuves || []).length} ordre(s) approuvé(s), ${(rm.rejetes || []).length} rejeté(s)</p>`));
    }
    if (s.prolongations && s.prolongations.length) {
      const rows = s.prolongations.map((p) =>
        `<div class="prop"><span class="tag ${p.accordee ? "ext" : "sell"}">${p.accordee ? "ACCORDÉE" : "REFUSÉE"}</span>
         <span><b>${esc(p.symbol)}</b>${p.accordee && p.nouvelle_echeance_jours
           ? ` · nouvelle échéance : ${p.nouvelle_echeance_jours} j de bourse` : ""}${p.raison ? " — " + esc(p.raison) : ""}</span></div>`).join("");
      cards.push(card("neutral", "Prolongations de durée",
        "demandées par le gestionnaire, tranchées par le risk manager",
        `<div class="props">${rows}</div>`));
    }
    if (s.verification) {
      const v = s.verification;
      const probs = (v.problemes || []).map((p) => `<li>${esc(p)}</li>`).join("");
      cards.push(card(v.par || "neutral", "Agent Vérificateur", `tenu par ${NOMS[v.par] || "—"}`,
        `<p><span class="${v.ok ? "verdict-ok" : "verdict-ko"}">${v.ok ? "✓ Chaîne de décision validée" : "✗ Problèmes détectés — exécution bloquée"}</span></p>` +
        (probs ? `<ul>${probs}</ul>` : "") + `<p class="muted">${esc(v.commentaire || "")}</p>`));
    }
    if (s.conseil_de_crise) {
      const cc = s.conseil_de_crise;
      const avis = (cc.avis || []).map((a) =>
        `<div class="prop" style="flex-direction:column;align-items:flex-start;gap:4px">
           <span><span class="dot ${a.par}" style="display:inline-block;margin-right:6px"></span><b>${esc(NOMS[a.par] || a.par)}</b> — ${esc(a.diagnostic)}</span>
           ${(a.lecons || []).map((l) => `<span>📌 <i>${esc(l)}</i></span>`).join("")}
         </div>`).join("");
      cards.push(card("neutral", "🚨 Conseil de crise", `déclencheur : ${esc(cc.declencheur)}`,
        `<div class="props">${avis}</div>
         <p class="muted">Les leçons sont mémorisées et resservies aux analystes des prochains cycles.</p>`));
    }
    if (s.execution) {
      const rows = s.execution.length
        ? s.execution.map((e) =>
            `<div class="prop"><span class="tag ${e.action === "vendre" ? "sell" : "buy"}">${e.action === "vendre" ? "VENTE" : "ACHAT"}</span>` +
            `<span><b>${esc(e.symbol)}</b>${e.notional ? " · " + fmtEUR(e.notional) : ""} — ${esc(e.statut)}</span></div>`).join("")
        : "<p class='muted'>Aucun ordre exécuté ce cycle (ne rien faire est aussi une décision).</p>";
      cards.push(card("neutral", "Exécution", "compte paper Alpaca", `<div class="props">${rows}</div>`));
    }
    el.innerHTML = cards.join("");
  }

  function card(dot, titre, sous, corps) {
    return `<div class="agent-card">
      <div class="agent-head"><span class="dot ${dot}"></span>${esc(titre)}
        ${sous ? `<span class="who">· ${esc(sous)}</span>` : ""}</div>${corps}</div>`;
  }

  function analyseCard(qui, a) {
    const props = (a.propositions || []).map(propHTML).join("") ||
      "<p class='muted'>Aucune proposition — préfère attendre.</p>";
    return card(qui, "Analyste " + (NOMS[qui] || qui), "analyse indépendante",
      `<p>${esc(a.these)}</p><div class="props">${props}</div>`);
  }

  function propHTML(p) {
    const t = p.action === "acheter" ? ["buy", "ACHAT"] : p.action === "vendre" ? ["sell", "VENTE"] : ["hold", "GARDER"];
    const detail = [
      p.poids_pct ? p.poids_pct + " % du portefeuille" : "",
      p.horizon_jours ? "horizon " + p.horizon_jours + " j" : "",
      p.confiance ? "confiance " + p.confiance + "/10" : "",
    ].filter(Boolean).join(" · ");
    return `<div class="prop"><span class="tag ${t[0]}">${t[1]}</span>
      <span><b>${esc(p.symbol)}</b>${detail ? " · " + detail : ""}${p.raison ? " — " + esc(p.raison) : ""}</span></div>`;
  }

  // ---- Graphique SVG : 2 séries, crosshair + tooltip ----
  function miniChart(p, g) {
    const pts = (g.points || []).map((x) => x.c);
    if (pts.length < 2) return "";
    const W = 260, H = 110, m = { t: 8, r: 8, b: 8, l: 8 };
    const vals = pts.concat([g.entree]).concat(g.stop ? [g.stop] : []);
    let lo = Math.min(...vals), hi = Math.max(...vals);
    const pad = (hi - lo) * 0.08 || 1; lo -= pad; hi += pad;
    const x = (i) => m.l + (i / (pts.length - 1)) * (W - m.l - m.r);
    const y = (v) => m.t + (H - m.t - m.b) - ((v - lo) / (hi - lo)) * (H - m.t - m.b);
    const path = pts.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
    const ligne = (v, couleur, label) => v == null ? "" :
      `<line x1="${m.l}" y1="${y(v)}" x2="${W - m.r}" y2="${y(v)}" stroke="${couleur}" stroke-width="1" stroke-dasharray="4 3"/>` +
      `<text x="${m.l + 2}" y="${y(v) - 3}" font-size="9" fill="${couleur}">${label} ${v.toFixed(2)}</text>`;
    return `<div style="border:1px solid var(--border);border-radius:10px;padding:10px">
      <div style="font-size:13px;font-weight:600;margin-bottom:4px">${esc(p.symbol)}
        <span class="${cls(g.pl_pct)}" style="font-weight:600">${fmtPct(g.pl_pct)}</span>
        <span class="hint" style="float:right">${pts[pts.length - 1].toFixed(2)} $</span></div>
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block">
        <path d="${path}" fill="none" stroke="var(--series-1)" stroke-width="2" stroke-linejoin="round"/>
        ${ligne(g.entree, "var(--text-secondary)", "achat")}
        ${ligne(g.stop, "var(--critical)", "stop")}
      </svg></div>`;
  }

  function drawChart(points) {
    const svg = document.getElementById("equity-chart");
    const tip = document.getElementById("tooltip");
    document.getElementById("legend").innerHTML =
      `<span><span class="swatch" style="background:var(--series-1)"></span>Portefeuille IA</span>` +
      `<span><span class="swatch" style="background:var(--series-2)"></span>S&amp;P 500 (même mise)</span>`;
    if (!points || points.length < 2) {
      svg.outerHTML = "<p class='empty'>La courbe apparaîtra après quelques cycles.</p>";
      return;
    }
    const W = 720, H = 300, m = { t: 14, r: 96, b: 30, l: 56 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const vals = points.flatMap((p) => [p.portefeuille, p.benchmark]);
    let lo = Math.min(...vals), hi = Math.max(...vals);
    const pad = (hi - lo) * 0.12 || 50; lo -= pad; hi += pad;
    const x = (i) => m.l + (i / (points.length - 1)) * iw;
    const y = (v) => m.t + ih - ((v - lo) / (hi - lo)) * ih;
    const path = (key) => points.map((p, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(p[key]).toFixed(1)).join(" ");

    // grille + axe Y (4 ticks)
    let g = "";
    for (let i = 0; i <= 3; i++) {
      const v = lo + ((hi - lo) * i) / 3, yy = y(v);
      g += `<line x1="${m.l}" y1="${yy}" x2="${W - m.r}" y2="${yy}" stroke="var(--grid)" stroke-width="1"/>` +
           `<text x="${m.l - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="var(--text-secondary)">${Math.round(v).toLocaleString("fr-FR")}</text>`;
    }
    // ticks X : premier point de chaque jour
    let lastDay = "";
    points.forEach((p, i) => {
      const d = new Date(p.t), day = d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" });
      if (day !== lastDay) {
        lastDay = day;
        g += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--text-secondary)">${day}</text>`;
      }
    });
    g += `<line x1="${m.l}" y1="${m.t + ih}" x2="${W - m.r}" y2="${m.t + ih}" stroke="var(--axis)" stroke-width="1"/>`;
    // séries
    g += `<path d="${path("benchmark")}" fill="none" stroke="var(--series-2)" stroke-width="2" stroke-linejoin="round"/>`;
    g += `<path d="${path("portefeuille")}" fill="none" stroke="var(--series-1)" stroke-width="2" stroke-linejoin="round"/>`;
    // étiquettes directes en bout de ligne (pastille couleur + texte en encre de texte)
    const last = points[points.length - 1];
    const endLabel = (key, label) => {
      const yy = y(last[key]);
      return `<circle cx="${W - m.r + 6}" cy="${yy}" r="4" fill="var(--series-${key === "portefeuille" ? 1 : 2})"/>` +
             `<text x="${W - m.r + 14}" y="${yy + 4}" font-size="11" fill="var(--text-primary)">${label}</text>`;
    };
    let y1 = y(last.portefeuille), y2 = y(last.benchmark);
    if (Math.abs(y1 - y2) < 14) { if (y1 < y2) { y1 -= 7; y2 += 7; } else { y1 += 7; y2 -= 7; } }
    g += `<circle cx="${W - m.r + 6}" cy="${y1}" r="4" fill="var(--series-1)"/><text x="${W - m.r + 14}" y="${y1 + 4}" font-size="11" fill="var(--text-primary)">Portefeuille</text>`;
    g += `<circle cx="${W - m.r + 6}" cy="${y2}" r="4" fill="var(--series-2)"/><text x="${W - m.r + 14}" y="${y2 + 4}" font-size="11" fill="var(--text-primary)">S&amp;P 500</text>`;
    // couche interactive
    g += `<g id="hover" style="display:none"><line id="hv" y1="${m.t}" y2="${m.t + ih}" stroke="var(--axis)" stroke-width="1" stroke-dasharray="3 3"/>` +
         `<circle id="c1" r="4.5" fill="var(--series-1)" stroke="var(--surface-1)" stroke-width="2"/>` +
         `<circle id="c2" r="4.5" fill="var(--series-2)" stroke="var(--surface-1)" stroke-width="2"/></g>` +
         `<rect id="hit" x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent"/>`;
    svg.innerHTML = g;

    const hover = svg.querySelector("#hover"), hv = svg.querySelector("#hv"),
      c1 = svg.querySelector("#c1"), c2 = svg.querySelector("#c2"), hit = svg.querySelector("#hit");
    hit.addEventListener("mousemove", (ev) => {
      const rect = svg.getBoundingClientRect();
      const px = ((ev.clientX - rect.left) / rect.width) * W;
      const i = Math.max(0, Math.min(points.length - 1, Math.round(((px - m.l) / iw) * (points.length - 1))));
      const p = points[i], xx = x(i);
      hover.style.display = "";
      hv.setAttribute("x1", xx); hv.setAttribute("x2", xx);
      c1.setAttribute("cx", xx); c1.setAttribute("cy", y(p.portefeuille));
      c2.setAttribute("cx", xx); c2.setAttribute("cy", y(p.benchmark));
      tip.style.display = "block";
      tip.innerHTML = `<div class="t-date">${fmtDate(p.t)}</div>
        <div class="row"><span class="swatch" style="background:var(--series-1);width:8px;height:8px;border-radius:2px;display:inline-block"></span>Portefeuille<span class="num">${fmtEUR(p.portefeuille)}</span></div>
        <div class="row"><span class="swatch" style="background:var(--series-2);width:8px;height:8px;border-radius:2px;display:inline-block"></span>S&amp;P 500<span class="num">${fmtEUR(p.benchmark)}</span></div>`;
      const box = svg.parentElement.getBoundingClientRect();
      let tx = ev.clientX - box.left + 14, ty = ev.clientY - box.top - 10;
      if (tx + tip.offsetWidth > box.width - 8) tx -= tip.offsetWidth + 26;
      tip.style.left = tx + "px"; tip.style.top = ty + "px";
    });
    hit.addEventListener("mouseleave", () => { hover.style.display = "none"; tip.style.display = "none"; });
  }
  }

  const initial = window.TRADING_DATA;
  if (!initial) {
    document.querySelector(".wrap").innerHTML =
      "<div class='card'><p class='empty'>Aucune donnée — la première réunion n'a pas encore eu lieu.</p></div>";
    return;
  }

  // ---- Couche « prix en direct » ----
  // quotes : derniers prix reçus de Finnhub (clé DÉDIÉE au dashboard : données de
  // marché publiques uniquement — aucune clé de trading n'est jamais exposée ici).
  let currentD = initial;
  let quotes = {};
  let quotesT = null;

  function applyLive(D) {
    if (!quotesT) return D;
    const d = JSON.parse(JSON.stringify(D));
    if (d.positions && d.positions.length) {
      let total = d.cash || 0;
      d.positions.forEach((p) => {
        const q = quotes[p.symbol];
        if (q) {
          p.prix_actuel = q;
          p.valeur = Math.round(p.qty * q * 100) / 100;
          p.pl_usd = Math.round((q - p.prix_entree) * p.qty * 100) / 100;
          p.pl_pct = Math.round((q / p.prix_entree - 1) * 10000) / 100;
        }
        total += p.valeur;
      });
      d.equity = Math.round(total * 100) / 100;
    }
    // Les fantômes vivent aussi : réévalués aux mêmes prix en direct.
    Object.values(d.fantomes || {}).forEach((f) => {
      if (!f.positions || !f.positions.length) return;
      let eq = f.cash || 0;
      f.positions.forEach((p) => { eq += p.qty * (quotes[p.symbol] || p.prix_entree); });
      f.equity = Math.round(eq * 100) / 100;
    });
    d.live = quotesT;
    return d;
  }

  render(currentD);

  if (location.protocol.indexOf("http") === 0) {
    // Auto-actualisation : les données complètes, TOUT DE SUITE au chargement
    // (le navigateur sert d'abord une copie en cache, parfois périmée), puis toutes les 30 s.
    const rafraichir = async () => {
      try {
        const r = await fetch("data.js?t=" + Date.now(), { cache: "no-store" });
        const txt = await r.text();
        currentD = JSON.parse(txt.slice(txt.indexOf("=") + 1).trim().replace(/;\s*$/, ""));
        render(applyLive(currentD));
      } catch (e) { /* hors ligne : on garde l'affichage actuel */ }
    };
    rafraichir();
    setInterval(rafraichir, 30000);

    // ⚡ Prix en direct toutes les 10 s sur les positions ouvertes (onglet visible).
    const token = window.FINNHUB_TOKEN;
    if (token) {
      const tick = async () => {
        if (document.visibilityState !== "visible") return;
        // Les titres du portefeuille réel + ceux des deux fantômes (dédupliqués).
        const syms = [];
        (currentD.positions || []).forEach((p) => syms.push(p.symbol));
        Object.values(currentD.fantomes || {}).forEach((f) =>
          (f.positions || []).forEach((p) => syms.push(p.symbol)));
        const uniques = [...new Set(syms)].slice(0, 10);
        if (!uniques.length) return;
        let recu = false;
        for (const sym of uniques) {
          try {
            const r = await fetch("https://finnhub.io/api/v1/quote?symbol="
              + encodeURIComponent(sym) + "&token=" + token);
            const q = await r.json();
            if (q && q.c) { quotes[sym] = q.c; recu = true; }
          } catch (e) { /* on garde le dernier prix connu */ }
        }
        if (recu) {
          quotesT = new Date();
          render(applyLive(currentD));
        }
      };
      tick();
      setInterval(tick, 10000);
    }
  }
})();
