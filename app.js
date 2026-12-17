/* Dashboard — tout vient de window.TRADING_DATA (écrit par le moteur) et de Flux
   (prix en direct). Deux vitesses :
   - afficher(D)  : la structure, seulement quand le moteur publie du nouveau ;
   - tictac()     : les chiffres et les courbes, en continu, sans reconstruire la page. */
(function () {
  const NOMS = { claude: "Claude Fable 5.2", gpt: "GPT-6.3 Astra" };
  // Le modèle change selon la réunion (Opus et Sol à midi) : on affiche celui qui y était vraiment.
  const MODELES = { "claude-fable-5-2": "Claude Fable 5.2", "claude-opus-5-5": "Claude Opus 5.5",
    "claude-sonnet-5-5": "Claude Sonnet 5.5", "gpt-6.3-astra": "GPT-6.3 Astra", "gpt-6.2-sol": "GPT-6.2 Sol",
    "gpt-6.1-terra": "GPT-6.1 Terra" };
  const nomsDe = (c) => {
    const m = (c && c.modeles) || {};
    return { claude: MODELES[m.claude] || m.claude || NOMS.claude, gpt: MODELES[m.gpt] || m.gpt || NOMS.gpt };
  };
  const BLEU = "var(--series-1)", GRIS = "var(--marche)";
  const DUREE_DIRECT = 5 * 60 * 1000; // la vue « Direct » montre les 5 dernières minutes
  const $ = (id) => document.getElementById(id);

  const nb = (v, d = 2) => v.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const fmtEUR = (v) => nb(v) + " $";
  const signe = (v) => (v > 0 ? "+" : "");
  const fmtPct = (v) => signe(v) + nb(v) + " %";
  const fmtDate = (iso) => new Date(iso).toLocaleString("fr-FR", {
    day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  const fmtHeure = (t) => new Date(t).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const cls = (v) => (v >= 0 ? "up" : "down");

  if (!window.TRADING_DATA) {
    document.querySelector(".wrap").innerHTML =
      "<div class='card'><p class='empty'>Aucune donnée : la première réunion n'a pas encore eu lieu.</p></div>";
    return;
  }

  let D = window.TRADING_DATA;
  const courbes = {};        // "total" ou symbole -> Courbe
  const vues = {};           // vue choisie par l'utilisateur : "direct" | "histo"
  let releves = {};          // "total" ou symbole -> [{t, v}] : un point par seconde

  // ================= Horaires de la bourse (heure de New York) =================
  const formatNY = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  function ouverte(t) {
    const p = Object.fromEntries(formatNY.formatToParts(t).map((x) => [x.type, x.value]));
    const min = +p.hour * 60 + +p.minute;
    return p.weekday !== "Sat" && p.weekday !== "Sun" && min >= 570 && min < 960;
  }
  function prochaineOuverture() {
    const quart = 900000;
    let t = Math.ceil(Date.now() / quart) * quart;
    for (let i = 0; i < 400 && !ouverte(t); i++) t += quart;
    const memeJour = new Date(t).toDateString() === new Date().toDateString();
    return (memeJour ? "" : new Date(t).toLocaleDateString("fr-FR", { weekday: "long" }) + " ") + "à " + fmtHeure(t);
  }
  function prochaineReunion() {
    const heures = ["09:05", "12:30", "15:15"]; // New York, comme engine/planning.py
    const pas = 300000;
    let t = Math.ceil(Date.now() / pas) * pas;
    for (let i = 0; i < 1500; i++, t += pas) {
      const p = Object.fromEntries(formatNY.formatToParts(t).map((x) => [x.type, x.value]));
      if (p.weekday[0] === "S" || !heures.includes(`${p.hour}:${p.minute}`)) continue;
      const memeJour = new Date(t).toDateString() === new Date().toDateString();
      return (memeJour ? "" : new Date(t).toLocaleDateString("fr-FR", { weekday: "long" }) + " ") + "vers " + fmtHeure(t);
    }
    return "—";
  }

  // ================= Calculs en direct =================
  const prixDe = (s, secours) => (Flux.prix[s] ? Flux.prix[s].p : secours);

  function calculer() {
    const cap = D.config.capital_initial;
    let total = D.cash || 0;
    const positions = (D.positions || []).map((p) => {
      const prix = prixDe(p.symbol, p.prix_actuel), valeur = p.qty * prix;
      total += valeur;
      return { ...p, prix, valeur, gain: (prix - p.prix_entree) * p.qty, pct: (prix / p.prix_entree - 1) * 100 };
    });
    const h = D.equity_history || [];
    const spy = Flux.prix.SPY;
    const marche = spy && D.benchmark_prix_initial
      ? (cap * spy.p) / D.benchmark_prix_initial
      : (h.length ? h[h.length - 1].benchmark : cap);
    const seul = (qui) => {
      const f = (D.fantomes || {})[qui];
      if (!f) return null;
      if (!(f.positions || []).some((p) => Flux.prix[p.symbol])) return f.equity;
      return f.positions.reduce((s, p) => s + p.qty * prixDe(p.symbol, p.prix_entree), f.cash || 0);
    };
    return { cap, total, positions, marche, claude: seul("claude"), gpt: seul("gpt") };
  }

  // Écrit un nombre et le fait clignoter en vert ou rouge quand il bouge.
  function chiffre(el, v, texte, clignote) {
    if (!el || el.textContent === texte) return;
    const avant = el._v;
    el.textContent = texte; el._v = v;
    if (clignote && avant !== undefined && v !== avant) {
      el.classList.remove("monte", "baisse");
      void el.offsetWidth; // relance l'animation
      el.classList.add(v > avant ? "monte" : "baisse");
    }
  }
  function ecrire(id, v, texte, couleur, clignote) {
    const el = $(id);
    if (!el) return;
    chiffre(el, v, texte, clignote);
    if (couleur) { el.classList.toggle("up", v >= 0); el.classList.toggle("down", v < 0); }
  }

  // ================= Mise à jour continue =================
  function tictac() {
    const c = calculer(), gain = c.total - c.cap, pct = (gain / c.cap) * 100;
    const pctM = (c.marche / c.cap - 1) * 100, ecart = c.total - c.marche;

    ecrire("total", c.total, fmtEUR(c.total), false, true);
    ecrire("gain", gain, `${signe(gain)}${fmtEUR(gain)} (${fmtPct(pct)})`, true);
    const n = c.positions.length;
    ecrire("r-marche", ecart, `${signe(ecart)}${fmtEUR(ecart)}`, true);
    $("r-marche-n").textContent = (Math.abs(ecart) < 1 ? "à égalité" : ecart > 0 ? "les IA font mieux" : "les IA font moins bien") +
      ` (marché : ${fmtPct(pctM)})`;
    ecrire("r-actions", n, n ? c.positions.map((p) => p.symbol).join(", ") : "Aucune");
    ecrire("r-actions-n", c.total - D.cash, fmtEUR(c.total - D.cash) + " placés");
    ecrire("r-cash", D.cash, fmtEUR(D.cash));
    ecrire("r-cash-n", D.cash, `${nb((D.cash / c.total) * 100, 0)} % du portefeuille`);

    c.positions.forEach((p) => {
      const s = p.symbol, f = Flux.prix[s];
      ecrire("prix-" + s, p.prix, fmtEUR(p.prix), false, true);
      ecrire("onglet-prix-" + s, p.prix, fmtEUR(p.prix), false, true);
      ecrire("onglet-pct-" + s, p.pct, fmtPct(p.pct), true);
      ecrire("gain-" + s, p.gain, `${signe(p.gain)}${fmtEUR(p.gain)} (${fmtPct(p.pct)})`, true);
      ecrire("valeur-" + s, p.valeur, `${fmtEUR(p.valeur)} (${nb((p.valeur / c.total) * 100, 0)} %)`);
      if (f && f.veille) { const j = (f.p / f.veille - 1) * 100; ecrire("jour-" + s, j, fmtPct(j), true); }
    });
    classement(c);
    dessiner(c);
    etat();
  }

  function classement(c) {
    const lignes = [
      ["Les deux IA ensemble", "le vrai portefeuille", c.total, BLEU],
      ["Claude tout seul", "simulation", c.claude, "var(--series-2)"],
      ["GPT tout seul", "simulation", c.gpt, "var(--series-3)"],
      ["Le marché", "10 000 $ placés sur le S&P 500".replace("10 000", nb(c.cap, 0)), c.marche, GRIS],
    ].filter((l) => l[2] != null).sort((a, b) => b[2] - a[2]);
    $("r-tete").textContent = lignes[0][0];
    $("r-tete-n").textContent = fmtPct((lignes[0][2] / c.cap - 1) * 100);
    $("classement").innerHTML = lignes.map(([nom, note, v, coul], i) => {
      const p = (v / c.cap - 1) * 100;
      return `<tr><td class="rang">${i + 1}</td>
        <td><span class="dot" style="background:${coul}"></span><b>${nom}</b> <span class="muted">${esc(note)}</span></td>
        <td class="num-col">${fmtEUR(v)}</td><td class="num-col ${cls(p)}">${fmtPct(p)}</td></tr>`;
    }).join("");
  }

  // sans direct (pas de clé, ou clé refusée), on montre toujours les relevés du robot
  const vueDe = (k) => (!Flux.actif ? "histo" : vues[k] || (ouverte(Date.now()) ? "direct" : "histo"));

  function dessiner(c) {
    const fige = Date.now() - dernierPrix() > 60000; // plus de prix : la courbe s'arrête
    // seule sur son graphique, une courbe est verte au-dessus du départ (ou de l'achat), rouge en dessous
    const couleur = (v, ref) => (v >= ref ? "var(--good)" : "var(--critical)");
    const un = (k, titre, coul, histo, valeur, reperes) => {
      const g = courbes[k];
      if (!g) return;
      const direct = vueDe(k) === "direct";
      document.querySelectorAll(`[data-courbe="${k}"] button`).forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.vue === vueDe(k))));
      if (k === "total") $("legend").hidden = direct;
      g.maj(direct
        ? { titre, direct, fige, reperes, ecartMin: valeur * (k === "total" ? 0.0002 : 0.0005),
            series: [{ nom: titre, couleur: coul, pts: releves[k] || [] }],
            vide: ouverte(Date.now()) ? "En attente des premiers prix…" : "Bourse fermée : rien ne bouge pour l'instant" }
        : { titre, reperes, series: histo, vide: "La courbe apparaîtra après quelques relevés" });
    };
    const now = Date.now(), h = D.equity_history || [];
    const serie = (cle, v) => h.map((p) => ({ t: +new Date(p.t), v: p[cle] })).concat(Flux.actif ? [{ t: now, v }] : []);
    un("total", "Portefeuille", couleur(c.total, c.cap), [
      { nom: "Les IA", couleur: BLEU, pts: serie("portefeuille", c.total) },
      { nom: "Le marché", couleur: GRIS, pts: serie("benchmark", c.marche) }], c.total);
    c.positions.forEach((p) => {
      const g = (D.graphes_positions || {})[p.symbol] || {};
      const pts = (g.points || []).map((x) => ({ t: +new Date(x.t), v: x.c }));
      const f = Flux.prix[p.symbol];
      if (f && pts.length && f.t > pts[pts.length - 1].t) pts.push({ t: f.t, v: f.p });
      const coul = couleur(p.prix, p.prix_entree);
      un(p.symbol, p.symbol, coul, [{ nom: p.symbol, couleur: coul, pts }], p.prix,
        [{ nom: "Acheté à", v: p.prix_entree }].concat(g.stop ? [{ nom: "Vente automatique à", v: g.stop }] : []));
    });
  }

  function dernierPrix() {
    return Math.max(0, ...(D.positions || []).map((p) => p.symbol).concat("SPY")
      .map((s) => (Flux.prix[s] ? Flux.prix[s].t : 0)));
  }

  function etat() {
    const el = $("etat"), age = Math.max(0, Math.round((Date.now() - dernierPrix()) / 1000));
    let classe = "", texte;
    if (!Flux.actif) texte = `Prix relevés par le robot à ${fmtHeure(D.genere_le)} (${Flux.refusee ? "direct coupé : clé de prix refusée" : "pas de direct ici"})`;
    else if (age < 60) { classe = "direct"; texte = `En direct · dernier prix il y a ${age} s`; }
    else if (ouverte(Date.now())) { classe = "attente"; texte = dernierPrix() ? `Dernier prix reçu à ${fmtHeure(dernierPrix())}` : "Connexion au direct…"; }
    else texte = `Bourse fermée · rouvre ${prochaineOuverture()}`;
    el.className = "etat " + classe;
    el.textContent = texte;
  }

  // Un point par seconde pour les courbes « Direct » (gardés si on recharge la page).
  function relever() {
    const now = Date.now();
    if (now - dernierPrix() < 60000) {
      const c = calculer();
      const ajouter = (k, v) => {
        const r = (releves[k] = releves[k] || []);
        r.push({ t: now, v });
        while (r.length && r[0].t < now - DUREE_DIRECT) r.shift();
      };
      if (c.positions.every((p) => Flux.prix[p.symbol])) ajouter("total", c.total);
      c.positions.forEach((p) => { if (Flux.prix[p.symbol]) ajouter(p.symbol, p.prix); });
    }
    tictac();
  }
  const CLE = "releves-v1";
  try {
    const s = JSON.parse(sessionStorage.getItem(CLE));
    if (s && Date.now() - s.t < 60000) releves = s.releves;
  } catch (e) { /* stockage indisponible : on repart de zéro */ }
  addEventListener("pagehide", () => {
    try { sessionStorage.setItem(CLE, JSON.stringify({ t: Date.now(), releves })); } catch (e) { /* idem */ }
  });

  // ================= Structure de la page =================
  const boutons = (k, histo) => `<div class="vues" data-courbe="${esc(k)}">
    <button type="button" data-vue="direct">Direct</button><button type="button" data-vue="histo">${histo}</button></div>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".vues button");
    if (b) { vues[b.parentElement.dataset.courbe] = b.dataset.vue; tictac(); }
    const a = e.target.closest("[data-action]");
    if (a) choisir(a.dataset.action);
  });

  function joursDeBourse(iso) {
    let n = 0;
    const fin = new Date(); fin.setHours(0, 0, 0, 0);
    const d = new Date(iso); d.setHours(0, 0, 0, 0);
    while (d < fin) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n++; }
    return n;
  }

  // Une seule action affichée à la fois, choisie dans la rangée de boutons.
  let choisie = null;
  function choisir(sym) {
    choisie = sym;
    document.querySelectorAll("#positions [data-action]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.action === sym)));
    document.querySelectorAll("#positions .position").forEach((a) => { a.hidden = a.dataset.position !== sym; });
  }

  function afficherPositions() {
    const el = $("positions");
    Object.keys(courbes).forEach((k) => { if (k !== "total") delete courbes[k]; });
    if (!(D.positions || []).length) {
      el.innerHTML = "<p class='empty'>Aucune action en ce moment : tout est en cash.</p>";
      return;
    }
    const trades = Object.fromEntries(((D.score || {}).trades_ouverts || []).map((t) => [t.symbol, t]));
    const onglets = D.positions.length < 2 ? "" : `<div class="onglets">${D.positions.map((p) => {
      const s = esc(p.symbol);
      return `<button type="button" data-action="${s}"><b>${s}</b><span id="onglet-prix-${s}"></span><span id="onglet-pct-${s}"></span></button>`;
    }).join("")}</div>`;
    el.innerHTML = onglets + D.positions.map((p) => {
      const s = esc(p.symbol), t = trades[p.symbol] || {};
      const stop = ((D.graphes_positions || {})[p.symbol] || {}).stop || t.stop_price;
      const cg = t.consigne_garde || {};
      const consigne = [cg.reveil_si, cg.prix_haut && `le cours monte à ${fmtEUR(cg.prix_haut)}`,
        cg.prix_bas && `le cours descend à ${fmtEUR(cg.prix_bas)}`].filter(Boolean).join(" ; ");
      const depuis = p.ouverte_le || t.t_entree, max = p.echeance_jours || D.config.style_info.max_jours_position;
      return `<article class="position" data-position="${s}">
        <div class="pos-tete">
          <div><h3>${s}</h3>${(D.societes || {})[p.symbol] ? `<p class="muted societe-pos">${esc(D.societes[p.symbol])}</p>` : ""}<div class="pos-prix" id="prix-${s}"></div>
            <div class="muted">Aujourd'hui : <span id="jour-${s}">—</span></div></div>
          <div class="pos-gain"><div class="muted">Gain ou perte depuis l'achat</div><div class="fort" id="gain-${s}"></div></div>
        </div>
        ${boutons(p.symbol, "2 jours")}
        <div id="courbe-${s}"></div>
        <dl class="faits">
          <div><dt>Acheté</dt><dd>${p.qty.toLocaleString("fr-FR")} action${p.qty > 1 ? "s" : ""} à ${fmtEUR(p.prix_entree)}</dd></div>
          <div><dt>Vaut maintenant (part du total)</dt><dd id="valeur-${s}"></dd></div>
          ${stop ? `<div><dt>Vendue automatiquement si elle tombe à</dt><dd>${fmtEUR(stop)}${t.filet_pct ? ` <span class="muted">(filet : ${t.filet_pct.toLocaleString("fr-FR")} % sous son plus haut, il monte avec le cours)</span>` : ""}</dd></div>` : ""}
          ${consigne ? `<div><dt>Le comité a demandé à être réveillé si</dt><dd>${esc(consigne)}</dd></div>` : ""}
          ${max ? `<div><dt>Durée</dt><dd>${depuis ? (joursDeBourse(depuis) ? `Depuis ${joursDeBourse(depuis)} j de bourse, ${max} max` : `Achetée aujourd'hui, ${max} j max`) : `${max} jours de bourse max`}</dd></div>` : ""}
        </dl></article>`;
    }).join("");
    D.positions.forEach((p) => { courbes[p.symbol] = new Courbe($("courbe-" + p.symbol), 240); });
    // on garde l'action choisie, sauf si elle vient d'être vendue
    choisir(D.positions.some((p) => p.symbol === choisie) ? choisie : D.positions[0].symbol);
  }

  // ================= Journal des décisions =================
  const etiquette = (action) => action === "vendre" ? '<span class="tag sell">VENTE</span>'
    : action === "acheter" ? '<span class="tag buy">ACHAT</span>' : '<span class="tag hold">GARDER</span>';

  // Une ligne par action discutée : avis de chaque IA, décision finale, raison.
  function lignesDe(c) {
    const s = c.steps || {}, lignes = {};
    const ligne = (sym) => (lignes[sym] = lignes[sym] || { symbol: sym, rang: 3 });
    ["claude", "gpt"].forEach((ia) => ((s["analyse_" + ia] || {}).propositions || []).forEach((p) => { ligne(p.symbol)[ia] = p; }));
    ((s.gestion_positions || {}).revue || []).forEach((r) => Object.assign(ligne(r.symbol), {
      rang: 2, raison: r.raison,
      tag: r.avis === "prolonger" ? '<span class="tag ext">PROLONGER ?</span>' : etiquette(r.avis) }));
    ((s.decision_commune || {}).ordres || []).forEach((o) => Object.assign(ligne(o.symbol), {
      rang: 1, raison: o.raison, tag: etiquette(o.action) }));
    if (s.verification && s.verification.ok === false) {
      Object.values(lignes).filter((l) => l.rang === 1).forEach((l) => {
        l.tag = '<span class="tag sell">BLOQUÉ</span>'; l.raison = "Le vérificateur a trouvé une incohérence : rien n'a été exécuté."; });
    }
    ((s.risk_manager || {}).rejetes || []).forEach((r) => {
      if (r.ordre && r.ordre.symbol) Object.assign(ligne(r.ordre.symbol), {
        rang: 1, raison: r.raison, tag: '<span class="tag sell">BLOQUÉ</span>' });
    });
    (s.fermetures_forcees || []).forEach((f) => Object.assign(ligne(f.symbol), {
      rang: 0, fait: "vendre", raison: f.raison, tag: etiquette("vendre"), detail: "automatique" }));
    (s.execution || []).filter(Boolean).forEach((e) => {
      const l = ligne(e.symbol), ok = /^(exécuté|en attente)/.test(e.statut || "");
      l.rang = 0; l.tag = etiquette(e.action);
      if (ok) l.fait = e.action;
      l.detail = (e.qty ? `${e.qty} action${e.qty > 1 ? "s" : ""}` : "") +
        (e.notional ? ` · ${fmtEUR(e.notional)}` : "") + (ok ? "" : " " + e.statut);
    });
    return Object.values(lignes).sort((a, b) => a.rang - b.rang);
  }

  const avisIA = (p) => !p ? '<span class="muted">rien</span>'
    : `${p.action === "vendre" ? "vendre" : p.action === "acheter" ? "acheter" : "garder"}` +
      (p.poids_pct ? `, ${nb(p.poids_pct, 0)} %` : "") +
      (p.confiance ? `<br><span class="muted">confiance ${esc(p.confiance)}/10</span>` : "");

  function afficherDecisions() {
    const cycles = (D.decisions && D.decisions.length ? D.decisions : [D.dernier_cycle]).filter(Boolean);
    const entrees = cycles.map((c) => {
      const lignes = lignesDe(c), dec = (c.steps || {}).decision_commune;
      const faits = lignes.filter((l) => l.fait).map((l) => `${etiquette(l.fait)} <b>${esc(l.symbol)}</b>`).join(" ");
      return { t: c.timestamp, reunion: true, faits,
        titre: faits || '<span class="tag hold">RIEN</span> Aucun ordre passé',
        note: (/comité lui-même/.test(c.declencheur || "") ? "🔔 réunion d'urgence : un cours de réveil fixé par le comité a été atteint, "
          : /urgence/.test(c.declencheur || "") ? "🔔 réunion d'urgence demandée par Sonnet, " : "réunion ") +
          `présidée par ${esc(nomsDe(c)[c.president] || c.president)}`,
        corps: `${dec ? `<p>${esc(dec.resume)}</p>` : ""}
          ${lignes.length ? `<div class="defile"><table class="decisions"><thead><tr><th>Action</th><th>Claude proposait</th><th>GPT proposait</th><th>Décision finale</th><th>Pourquoi</th></tr></thead>
          <tbody>${lignes.map((l) => `<tr><td><b>${esc(l.symbol)}</b>${(D.societes || {})[l.symbol] ? `<p class="societe">${esc(D.societes[l.symbol])}</p>` : ""}</td><td>${avisIA(l.claude)}</td><td>${avisIA(l.gpt)}</td>
            <td>${l.tag || '<span class="tag hold">ÉCARTÉE</span>'}${l.detail ? `<br><span class="muted">${esc(l.detail)}</span>` : ""}</td>
            <td class="pourquoi">${esc(l.raison || "Pas retenue par le comité.")}</td></tr>`).join("")}</tbody></table></div>` : ""}` };
    });
    // les positions fermées, avec leur résultat (y compris les ventes automatiques entre deux réunions)
    ((D.score || {}).derniers_trades || []).filter((t) => t.t_sortie).forEach((t) => entrees.push({
      t: t.t_sortie, faits: `${etiquette("vendre")} <b>${esc(t.symbol)}</b>`,
      titre: `${etiquette("vendre")} <b>${esc(t.symbol)}</b> <span class="${cls(t.pl_usd)}">${signe(t.pl_usd)}${fmtEUR(t.pl_usd)}</span>`,
      note: "position fermée",
      corps: `<p>Achetée à ${fmtEUR(t.prix_entree)}, vendue à ${fmtEUR(t.prix_sortie)} (${fmtPct(t.pl_pct)}). ${esc(t.raison_sortie)}</p>` }));
    entrees.sort((a, b) => new Date(b.t) - new Date(a.t));

    const derniere = entrees.find((e) => e.faits);
    $("r-decision").innerHTML = derniere ? derniere.faits : "Aucun ordre";
    $("r-decision-t").textContent = derniere ? fmtDate(derniere.t) : "";
    const ouverteParDefaut = entrees.find((e) => e.reunion);
    $("decision").innerHTML = entrees.map((e) =>
      `<details class="entree" ${e === ouverteParDefaut ? "open" : ""}><summary><span class="quand">${fmtDate(e.t)}</span>
        <span>${e.titre}</span> <span class="muted">${e.note}</span></summary>${e.corps}</details>`).join("")
      || "<p class='empty'>Aucune décision pour l'instant.</p>";
  }

  // ================= La garde : Haiku puis Sonnet =================
  const issueVeille = (v) => {
    if (v.placement) return "Sonnet a placé l'argent en attente";
    if (/^cours de réveil atteint/.test(v.note || "")) return "Un cours fixé par le comité a été atteint → Claude et GPT réveillés";
    if (v.haiku && !v.haiku.suspect) return "Haiku n'a réveillé personne";
    const debut = v.haiku ? "Haiku a réveillé Sonnet" : v.note === "ronde horaire" ? "Sonnet a fait sa ronde de l'heure" : "";
    if (!v.sonnet) return debut ? debut + ", qui n'a pas pu répondre" : "Pas de vérification";
    return debut + (v.sonnet.reveil ? " → Sonnet a réveillé Claude et GPT" : " → Sonnet a laissé dormir Claude et GPT");
  };

  let jourVeille = "";
  function afficherVeille() {
    // seulement les passages d'aujourd'hui : la liste repart de zéro chaque jour
    jourVeille = new Date().toDateString();
    const veille = (D.veille || []).filter((v) => new Date(v.t).toDateString() === jourVeille).reverse(), el = $("veille");
    if (!veille.length) {
      $("r-veille").textContent = "Pas encore de passage aujourd'hui";
      $("r-veille-n").textContent = "";
      el.innerHTML = "<p class='empty'>Pas encore de passage aujourd'hui. Les avis de Haiku et Sonnet apparaîtront pendant la séance.</p>";
      return;
    }
    const d = veille[0];
    $("r-veille").textContent = `${fmtDate(d.t)} · ${issueVeille(d)}`;
    $("r-veille-n").textContent = (d.placement && "Sonnet : " + d.placement.raison) || (d.sonnet && d.sonnet.raison && "Sonnet : " + d.sonnet.raison)
      || (d.haiku && d.haiku.raison && "Haiku : " + d.haiku.raison) || d.note || "";
    const achats = (v) => v.placement.achats.map((a) => `${a.qty} ${a.symbol} (${Math.round(a.notional)} $)`).join(", ");
    const haiku = (v) => v.placement ? `<span class="muted">Pas consulté</span>` : v.haiku
      ? `<span class="tag ${v.haiku.suspect ? "ext" : "hold"}">${v.haiku.suspect ? "RÉVEILLE SONNET" : "LAISSE DORMIR SONNET"}</span><p>${esc(v.haiku.raison)}</p>`
      : `<span class="muted">${v.note === "ronde horaire" ? "Pas consulté : une fois par heure, Sonnet vérifie tout directement" : "—"}</span>`;
    const sonnet = (v) => v.placement
      ? `<span class="tag ext">PLACE L'ARGENT</span><p>${esc(achats(v))}</p><p>${esc(v.placement.raison)}</p>` : v.sonnet
      ? `<span class="tag ${v.sonnet.reveil ? "ext" : "hold"}">${v.sonnet.reveil ? "RÉVEILLE CLAUDE ET GPT" : "LAISSE DORMIR"}</span><p>${esc(v.sonnet.raison || "Raison non enregistrée.")}</p>`
      : `<span class="muted">${v.haiku && !v.haiku.suspect ? "Pas réveillé" : esc(v.note || "—")}</span>`;
    const table = (l) => `<div class="defile"><table class="veille"><thead><tr><th>Passage</th><th>Haiku (premier regard)</th><th>Sonnet (vérifie)</th><th>Qui a réveillé qui</th></tr></thead>
      <tbody>${l.map((v) => `<tr><td>${fmtDate(v.t)}${v.rapprochee ? "<p class='muted'>surveillance rapprochée</p>" : ""}</td><td>${haiku(v)}</td><td>${sonnet(v)}</td><td><b>${issueVeille(v)}</b></td></tr>`).join("")}</tbody></table></div>`;
    el.innerHTML = table(veille.slice(0, 5)) + (veille.length > 5
      ? `<details class="detail"><summary>Voir les passages précédents (${veille.length - 5})</summary>${table(veille.slice(5))}</details>` : "");
  }

  function afficherScores() {
    const sc = D.score, el = $("match");
    if (!sc || !sc.stats) { el.innerHTML = "<p class='empty'>Les scores apparaîtront après les premières réunions.</p>"; return; }
    const côtés = [["claude", "var(--series-2)"], ["gpt", "var(--series-3)"]];
    const aDesTrades = côtés.some(([m]) => (sc.stats[m] || {}).trades_clos > 0);
    const colonne = ([m]) => {
      const s = sc.stats[m] || {};
      const taux = s.taux_reussite_pct;
      return `<div class="ia">
        <div class="agent-head"><span class="dot ${m}"></span>${esc(NOMS[m])}</div>
        <div class="value" style="font-size:30px;font-weight:700">${taux == null ? "—" : taux.toLocaleString("fr-FR") + " %"}</div>
        <div class="delta" style="color:var(--text-secondary)">de trades gagnants (${s.trades_gagnes || 0}/${s.trades_clos || 0} clôturés)</div>
        <ul class="risk-list" style="margin-top:8px">
          <li><span class="k">Gain ou perte attribué</span><span class="v ${cls(s.pl_usd_attribue || 0)}">${(s.pl_usd_attribue >= 0 ? "+" : "") + (s.pl_usd_attribue || 0).toLocaleString("fr-FR")} $</span></li>
          <li><span class="k">Propositions adoptées</span><span class="v">${s.propositions_adoptees || 0}</span></li>
          <li><span class="k">Ordres bloqués (veto)</span><span class="v">${s.vetos_poses || 0}</span></li>
          <li><span class="k">Réunions présidées</span><span class="v">${s.cycles_presides || 0}</span></li>
        </ul>
      </div>`;
    };
    let html = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px">${côtés.map(colonne).join("")}</div>`;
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
    el.innerHTML = html;
  }

  function afficher() {
  document.querySelectorAll(".dyn-card").forEach((e) => e.remove());
  $("mode").textContent = D.mode === "demo" ? "Mode démo : données simulées" : "Argent virtuel";
  $("depart").textContent = nb(D.config.capital_initial, 0) + " $";
  $("r-reunion").textContent = prochaineReunion();
  $("maj").textContent = `Dernier passage du robot : ${fmtDate(D.genere_le)}. ` +
    "Il revérifie les positions toutes les 15 minutes environ pendant la séance ; un achat ou une vente apparaît ici à son passage suivant. Le S&P 500 est mis à jour environ une fois par minute.";

  const banner = document.getElementById("banner");
  const dc = D.dernier_cycle || {};
  const alertes = [];
  if (dc.coupe_circuit) {
    alertes.push(`<b>⛔ Coupe-circuit actif</b> : ${fmtPct(dc.coupe_circuit.perte_jour_pct)} aujourd'hui ` +
      `(limite ${dc.coupe_circuit.limite_pct} %) — achats suspendus, ventes permises.`);
  }
  if (dc.mode_degrade) {
    alertes.push(`<b>⚠ Mode dégradé à la dernière réunion</b> : ${esc(dc.mode_degrade)}.`);
  }
  if (dc.erreurs && dc.erreurs.length) {
    alertes.push(`<b>⚠ ${dc.erreurs.length} erreur(s) à la dernière réunion</b> (la réunion a continué en sécurité) :` +
      `<ul>${dc.erreurs.slice(0, 5).map((e) => `<li>${esc(e)}</li>`).join("")}</ul>`);
  }
  banner.className = "banner"; banner.innerHTML = "";
  if (alertes.length) {
    banner.className = "banner " + (dc.coupe_circuit ? "crit" : "warn");
    banner.innerHTML = alertes.join("<br>");
  }


  afficherPositions();
  afficherDecisions();
  afficherVeille();
  afficherScores();
  renderCycle(D.dernier_cycle);

  // ---- Mandat de risque ----
  const r = D.config.risk;
  document.getElementById("risk-name").textContent = "· profil " + r.label.toLowerCase();
  document.getElementById("risk-list").innerHTML = `
    <li><span class="k">Max par action (grandes valeurs de la watchlist)</span><span class="v">${r.max_position_pct} %</span></li>
    ${r.max_position_scanner_pct ? `<li><span class="k">Max par autre action</span><span class="v">${r.max_position_scanner_pct} %</span></li>` : ""}
    <li><span class="k">Positions simultanées max</span><span class="v">${r.max_positions}</span></li>
    <li><span class="k">Perte max par jour</span><span class="v">${r.max_perte_jour_pct} %</span></li>
    <li><span class="k">Stop-loss par position</span><span class="v">${r.stop_loss_pct} %</span></li>
    <li><span class="k">Cash minimum</span><span class="v">${r.cash_minimum_pct} %</span></li>
    <li><span class="k">Durée max d'une position</span><span class="v">${
      D.config.style === "day" ? "la journée" : D.config.style_info.max_jours_position + " jours"
    }</span></li>`;
  document.getElementById("style-note").textContent =
    D.config.style_info.description + " Ces limites sont appliquées par le code, en plus du risk manager IA.";

  // ---- Historique ----
  const h = document.getElementById("history");
  if (!D.cycles || !D.cycles.length) {
    h.innerHTML = "<p class='empty'>Aucune réunion pour l'instant.</p>";
  } else {
    h.innerHTML = `<table>
      <thead><tr><th>Date</th><th>Présidée par</th><th class="num-col">Ordres exécutés</th>
      <th class="num-col">Rejetés</th><th class="num-col">Erreurs</th><th class="num-col">Portefeuille</th></tr></thead>
      <tbody>${[...D.cycles].reverse().map((c) =>
        `<tr><td>${fmtDate(c.t)}</td><td>${esc(NOMS[c.president] || c.president)}</td>
         <td class="num-col">${c.n_executes}</td><td class="num-col">${c.n_rejetes}</td>
         <td class="num-col ${c.n_erreurs ? "down" : ""}">${c.n_erreurs || 0}</td>
         <td class="num-col">${fmtEUR(c.equity)}</td></tr>`).join("")}</tbody></table>`;
  }

  // ---- Leçons retenues (mémoire du desk) ----
  if (D.lecons && D.lecons.length) {
    const card = document.createElement("details");
    card.className = "card section dyn-card";
    card.innerHTML = `<summary>Leçons retenues <span class="hint">· notes des 15 derniers jours, pas encore vérifiées</span></summary>
      <div class="props">${[...D.lecons].reverse().map((l) =>
        `<div class="prop"><span class="dot ${l.de}" style="margin-top:4px"></span><span>${esc(l.lecon)} <span class="muted">(${esc(NOMS[l.de] || l.de)}, ${fmtDate(l.t)})</span></span></div>`).join("")}</div>`;
    document.getElementById("extras").append(card);
  }

  // ---- Carnet crypto : les envolées du marché entier, observées sans rien acheter ----
  if (D.carnet_crypto) {
    const k = D.carnet_crypto;
    const ligne = (nom, b) => `<tr><td><b>${nom}</b></td><td>${b.cas}</td><td>${b.mesures}</td>${b.mesures
      ? `<td class="${cls(b.moyenne_j1_pct)}">${fmtPct(b.moyenne_j1_pct)}</td><td class="${cls(b.moyenne_j3_pct)}">${fmtPct(b.moyenne_j3_pct)}</td>
         <td>${b.moyenne_j7_pct == null ? "—" : `<span class="${cls(b.moyenne_j7_pct)}">${fmtPct(b.moyenne_j7_pct)}</span>`}</td>
         <td>${b.gagnants_j3_pct} %</td><td>${b.stop_touche_pct} %</td>
         <td class="${cls(b.resultat_moyen_3j_avec_stop_pct)}"><b>${fmtPct(b.resultat_moyen_3j_avec_stop_pct)}</b></td>`
      : `<td colspan="6" class="muted">premiers résultats 3 jours après la première envolée notée</td>`}</tr>`;
    const suite = (s, c) => (s && s[c] != null ? `<span class="${cls(s[c])}">${fmtPct(s[c])}</span>` : "…");
    const card = document.createElement("details");
    card.className = "card section dyn-card";
    card.innerHTML = `<summary>📓 Carnet crypto <span class="hint">· les cryptos du monde entier qui s'envolent, notées sans rien acheter (depuis le ${esc(k.depuis)})</span></summary>
      <p class="muted">Alpaca ne vend qu'une trentaine de cryptos. Ici, le robot note chaque crypto qui prend 20 % ou plus en 24 h parmi les 500 plus grosses, puis ce qu'elle fait ensuite. La dernière colonne répond à la question : acheter au moment où on la voit, stop à 12 %, revente 3 jours après, ça donne quoi en moyenne ? Frais non comptés (environ 1 %).</p>
      <div class="defile"><table class="decisions"><thead><tr><th></th><th>Envolées notées</th><th>Mesurées</th><th>1 jour après</th><th>3 jours après</th><th>7 jours après</th><th>Gagnantes à 3 j</th><th>Stop touché</th><th>Résultat d'un achat</th></tr></thead>
      <tbody>${ligne("Tout le marché", k.tout_le_marche)}${ligne("Pas chez Alpaca", k.hors_alpaca)}${ligne("Chez Alpaca", k.chez_alpaca)}</tbody></table></div>
      <div class="defile"><table class="decisions"><thead><tr><th>Jour</th><th>Crypto</th><th>Hausse en 24 h</th><th>1 j après</th><th>3 j après</th><th>7 j après</th></tr></thead>
      <tbody>${k.dernieres.map((l) => `<tr><td>${esc(l.jour)}</td><td><b>${esc(l.symbol)}</b> <span class="muted">${esc(l.nom)}${l.chez_alpaca ? " · chez Alpaca" : ""}</span></td>
        <td class="up">${fmtPct(l.variation_24h_pct)}</td><td>${suite(l.suite, "j1")}</td><td>${suite(l.suite, "j3")}</td><td>${suite(l.suite, "j7")}</td></tr>`).join("")}</tbody></table></div>`;
    document.getElementById("extras").append(card);
  }

  // ---- Règles : en test, actives, archivées ----
  if (D.regles && D.regles.length) {
    const etat = { "active": "buy", "en test": "ext", "archivée": "hold" };
    const card = document.createElement("details");
    card.className = "card section dyn-card";
    card.innerHTML = `<summary>📖 Règles du desk <span class="hint">· une règle est testée en secret, puis appliquée seulement si elle rapporte</span></summary>
      <div class="defile"><table class="decisions"><thead><tr><th>État</th><th>Règle</th><th>Mesure</th></tr></thead>
      <tbody>${D.regles.map((r) => {
        const m = r.mesure || {};
        return `<tr><td><span class="tag ${etat[r.statut] || "hold"}">${esc(r.statut.toUpperCase())}</span></td>
          <td><b>${esc(r.sens)}</b> : ${esc(r.texte)}<p class="muted">${esc(r.raison_statut)}, depuis le ${esc(r.statut_depuis)}</p></td>
          <td>${m.cas ? `${m.cas}/30 cas, ${m.jours}/15 jours<br><span class="${cls(m.effet_moyen_pct)}">${fmtPct(m.effet_moyen_pct)}</span> en moyenne` : `${r.cas_notes} cas noté(s), résultats attendus`}</td></tr>`;
      }).join("")}</tbody></table></div>`;
    document.getElementById("extras").append(card);
  }

  // ---- Est-ce que le robot apprend ? ----
  const temoin = (D.fantomes || {}).temoin, avecMemoire = (D.fantomes || {}).claude;
  if (temoin && avecMemoire) {
    const noms = { hausse_demain: "Hausse demain", hausse_7_seances: "Hausse dans 7 séances", plus5_avant_stop: "+5 % avant le stop" };
    const cal = Object.entries(D.calibration || {});
    const b = (x) => (x ? `${x.brier.toLocaleString("fr-FR")} <span class="muted">(${x.previsions})</span>` : "—");
    const card = document.createElement("details");
    card.className = "card section dyn-card";
    card.innerHTML = `<summary>🎓 Le robot apprend-il vraiment ? <span class="hint">· Claude avec mémoire contre Claude sans mémoire</span></summary>
      <p>Avec mémoire : <b>${fmtEUR(avecMemoire.equity)}</b> · sans mémoire : <b>${fmtEUR(temoin.equity)}</b>
        <span class="muted">(simulation, même point de départ le ${fmtDate(temoin.depuis)})</span></p>
      ${cal.length ? `<div class="defile"><table><thead><tr><th>Prévision</th><th class="num-col">Claude</th><th class="num-col">GPT</th><th class="num-col">Sans mémoire</th><th class="num-col">À battre</th></tr></thead>
        <tbody>${cal.map(([q, c]) => `<tr><td>${noms[q]}</td><td class="num-col">${b(c.claude)}</td><td class="num-col">${b(c.gpt)}</td><td class="num-col">${b(c.temoin)}</td>
          <td class="num-col">${c.brier_si_on_annoncait_toujours_cette_moyenne.toLocaleString("fr-FR")}</td></tr>`).join("")}</tbody></table></div>
        <p class="muted">Erreur de prévision : plus c'est bas, mieux c'est. Entre parenthèses, le nombre de prévisions notées.</p>`
      : "<p class='empty'>Les premières notes arriveront après une séance complète.</p>"}`;
    document.getElementById("extras").append(card);
  }

  // ---- Bilan du soir ----
  if (D.dernier_bilan) {
    const b = D.dernier_bilan;
    const card = document.createElement("details");
    card.className = "card section dyn-card";
    card.innerHTML = `<summary>🌙 Dernier bilan du soir <span class="hint">· ${fmtDate(b.t)} · arbitré par ${esc(NOMS[b.arbitre] || b.arbitre)}</span></summary>
      <div class="agents">${(b.avis || []).map((a) =>
        `<div class="agent-card"><div class="agent-head"><span class="dot ${a.par}"></span>${esc(NOMS[a.par] || a.par)}</div>
         <p>${esc(a.analyse)}</p>
         ${(a.lecons || []).map((l) => `<p class="muted">📌 retient : ${esc(l)}</p>`).join("")}
         ${(a.regles_a_ajouter || []).map((r) => `<p class="muted">➕ propose : ${esc(r)}</p>`).join("")}
         ${(a.regles_a_retirer || []).map((r) => `<p class="muted">➖ retirer : ${esc(r)}</p>`).join("")}</div>`).join("")}</div>
      ${(b.regles_mises_en_test || []).map((r) => `<p>🧪 mise en test : ${esc(r)}</p>`).join("")}
      ${(b.occasions && b.occasions.length) ? `
      <h3 style="margin:14px 0 6px">👁 Occasions vues mais non prises — le verdict</h3>
      <table><thead><tr><th>Action</th><th>Vu à</th><th>Clôture</th><th>Depuis</th><th>Pourquoi pas prise</th></tr></thead>
      <tbody>${b.occasions.map((o) =>
        `<tr><td><strong>${esc(o.symbol)}</strong></td><td>${fmtEUR(o.prix_quand_vu)}</td><td>${fmtEUR(o.prix_en_cloture)}</td>
         <td class="${cls(o.variation_depuis_pct)}">${fmtPct(o.variation_depuis_pct)}</td>
         <td class="muted">${esc(o.statut)}</td></tr>`).join("")}</tbody></table>` : ""}`;
    document.getElementById("extras").append(card);
  }

  // ---- Autopsies : pourquoi un titre a bougé sans le desk ----
  if (D.autopsies && D.autopsies.length) {
    const tag = { "occasion ratée": "sell", "bonne abstention": "buy", "bon achat": "buy", "mauvais achat": "sell" };
    const card = document.createElement("details");
    card.className = "card section dyn-card";
    card.innerHTML = `<summary>🔎 Pourquoi ça a bougé <span class="hint">· enquête du soir, relue avant chaque décision</span></summary>
      <div class="defile"><table class="decisions"><thead><tr><th>Action</th><th>Verdict</th><th>Résultat</th><th>Cause</th><th>À repérer la prochaine fois</th></tr></thead>
      <tbody>${[...D.autopsies].reverse().map((a) => {
        const s = a.simulation, lien = (a.preuves || []).find((p) => /^https?:/.test(p.url || ""));
        return `<tr><td><b>${esc(a.symbol)}</b><p class="muted">${esc(a.jour)}<br>${fmtPct(a.variation_jour_pct)} ce jour-là</p></td>
          <td><span class="tag ${tag[a.verdict] || "hold"}">${esc(a.verdict.toUpperCase())}</span></td>
          <td>${a.trade ? `Notre achat à ${fmtEUR(a.prix_vu)} : <span class="${cls(a.trade.resultat_reel_pct)}">${fmtPct(a.trade.resultat_reel_pct)}</span>`
            : `Si achat à ${fmtEUR(s.prix_achat_possible)}, vente à +5 % ou le soir : <span class="${cls(s.vente_a_objectif_pct["+5%"])}">${fmtPct(s.vente_a_objectif_pct["+5%"])}</span><br>au plus haut : ${fmtPct(s.plus_haut_ensuite_pct)}
              ${a.suite && a.suite.seances_suivies ? `<br>${a.suite.seances_suivies} séance(s) plus tard : ${fmtPct(Object.values(a.suite.clotures_pct).pop())}` : ""}`}</td>
          <td>${esc(a.cause)} <span class="muted">(${esc(a.certitude)})</span>${lien ? ` <a href="${esc(lien.url)}" target="_blank" rel="noopener">source</a>` : ""}</td>
          <td>${esc(a.signal_a_reperer)}<p class="muted">${esc(a.achat_et_vente)}</p>${a.erreur_de_raisonnement ? `<p class="muted">Notre raisonnement : ${esc(a.erreur_de_raisonnement)}</p>` : ""}</td></tr>`;
      }).join("")}</tbody></table></div>`;
    document.getElementById("extras").append(card);
  }

  // ---- L'ancienne liste contre la nouvelle ----
  if (D.selection && D.selection.reunions_notees) {
    const card = document.createElement("details");
    card.className = "card section dyn-card";
    const lignes = Object.entries(D.selection.horizons || {}).map(([n, h]) =>
      `<tr><td>${esc(n)} séance(s) après</td><td class="${cls(h.ancienne)}">${fmtPct(h.ancienne)}</td>
       <td class="${cls(h.nouvelle)}">${fmtPct(h.nouvelle)}</td><td>${h.nouvelle_gagne} sur ${h.reunions}</td></tr>`).join("");
    card.innerHTML = `<summary>⚖️ La nouvelle sélection choisit-elle mieux ? <span class="hint">· ${D.selection.reunions_notees} réunion(s) notée(s)</span></summary>
      ${lignes ? `<table><thead><tr><th>Écart moyen au S&P 500</th><th>Ancienne liste</th><th>Nouvelle liste</th><th>Nouvelle devant</th></tr></thead><tbody>${lignes}</tbody></table>
      <p class="muted">Moyenne de toutes les actions montrées, achetées ou non. Les réunions proches se ressemblent : attendre plusieurs semaines avant de conclure.</p>`
      : "<p class='muted'>Premiers résultats après la prochaine séance de Bourse.</p>"}`;
    document.getElementById("extras").append(card);
  }

  // ---- Journal des incidents ----
  if (D.incidents && D.incidents.length) {
    const card = document.createElement("details");
    card.className = "card section dyn-card";
    card.innerHTML = `<summary>Journal des incidents <span class="hint">· ${D.incidents.length} récent(s), le système a continué en sécurité</span></summary>
      <table><thead><tr><th>Date</th><th>Cycle</th><th>Détail</th></tr></thead>
      <tbody>${[...D.incidents].reverse().map((i) =>
        `<tr><td>${fmtDate(i.t)}</td><td>${esc(i.cycle)}</td><td>${esc(i.detail)}</td></tr>`).join("")}</tbody></table>`;
    document.getElementById("extras").append(card);
  }


    Flux.suivre((D.positions || []).map((p) => p.symbol).concat("SPY"),
      Object.values(D.fantomes || {}).flatMap((f) => (f.positions || []).map((p) => p.symbol)));
    tictac();
  }

  // ================= Détail d'une réunion =================
  function renderCycle(c) {
    const el = document.getElementById("cycle");
    if (!c) { el.innerHTML = "<p class='empty'>Aucune réunion pour l'instant.</p>"; return; }
    const noms = nomsDe(c);
    document.getElementById("cycle-meta").textContent =
      `· ${fmtDate(c.timestamp)} · présidé par ${noms[c.president] || c.president}` +
      (c.modeles ? ` · modèles : ${c.modeles.claude} + ${c.modeles.gpt}` : "") +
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
    if (s.selection && s.selection.fiches) {
      const snaps = (s.recherche || {}).snapshots || {};
      const rows = Object.entries(s.selection.fiches).map(([sym, f]) => {
        const v = (snaps[sym] || {}).variation_jour_pct;
        return `<div class="prop"><span class="tag ${v == null ? "hold" : v >= 0 ? "buy" : "sell"}">${v == null ? "—" : fmtPct(v)}</span>
          <span><b>${esc(sym)}</b> · ${esc(f.societe)}<br><span class="muted">${esc(f.news_importante || f.pourquoi_ici)} · volume ×${esc(f.volume_relatif)}${f.deja_beaucoup_monte ? " · a déjà beaucoup monté" : ""}</span></span></div>`;
      }).join("");
      cards.push(card("neutral", "Sélection du moment",
        `${s.selection.actions_examinees} actions examinées · ${s.selection.retenues} montrées aux IA`,
        `<div class="props">${rows}</div>`));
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
        `tenu par ${noms[g.par] || "—"} · garder, vendre ou prolonger ?`,
        `<div class="props">${rows}</div>`));
    }
    if (s.analyse_claude) cards.push(analyseCard("claude", s.analyse_claude, noms));
    if (s.analyse_gpt) cards.push(analyseCard("gpt", s.analyse_gpt, noms));
    if (s.debat) {
      cards.push(...s.debat.map((d) =>
        card(d.de, noms[d.de] || d.de, "débat", `<p>${esc(d.texte)}</p>`)));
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
      cards.push(card(rm.par || "neutral", "Risk Manager", `tenu par ${noms[rm.par] || "—"}`,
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
      cards.push(card(v.par || "neutral", "Agent Vérificateur", `tenu par ${noms[v.par] || "—"}`,
        `<p><span class="${v.ok ? "verdict-ok" : "verdict-ko"}">${v.ok ? "✓ Chaîne de décision validée" : "✗ Problèmes détectés — exécution bloquée"}</span></p>` +
        (probs ? `<ul>${probs}</ul>` : "") + `<p class="muted">${esc(v.commentaire || "")}</p>`));
    }
    if (s.conseil_de_crise) {
      const cc = s.conseil_de_crise;
      const avis = (cc.avis || []).map((a) =>
        `<div class="prop" style="flex-direction:column;align-items:flex-start;gap:4px">
           <span><span class="dot ${a.par}" style="display:inline-block;margin-right:6px"></span><b>${esc(noms[a.par] || a.par)}</b> — ${esc(a.diagnostic)}</span>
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

  function analyseCard(qui, a, noms) {
    const props = (a.propositions || []).map(propHTML).join("") ||
      "<p class='muted'>Aucune proposition — préfère attendre.</p>";
    return card(qui, "Analyste " + (noms[qui] || qui), "analyse indépendante",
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


  // ================= Démarrage =================
  $("vues-total").innerHTML = boutons("total", "Depuis le début");
  courbes.total = new Courbe($("courbe-total"), 280);
  afficher();

  let prevu = false;
  Flux.demarrer(() => { // regroupe les rafales : 5 affichages par seconde au plus
    if (prevu) return;
    prevu = true;
    setTimeout(() => { prevu = false; tictac(); }, 200);
  });
  setInterval(relever, 1000);
  setInterval(() => { if (new Date().toDateString() !== jourVeille) afficherVeille(); }, 30000); // minuit

  if (location.protocol.startsWith("http")) {
    const rafraichir = async () => {
      try {
        const r = await fetch("data.js?t=" + Date.now(), { cache: "no-store" });
        if (!r.ok) return;
        const txt = await r.text();
        const neuf = JSON.parse(txt.slice(txt.indexOf("=") + 1).trim().replace(/;\s*$/, ""));
        if (neuf.genere_le !== D.genere_le) { D = neuf; afficher(); }
      } catch (e) { /* hors ligne : on garde l'affichage actuel */ }
    };
    rafraichir();
    setInterval(rafraichir, 30000);
  }
})();
