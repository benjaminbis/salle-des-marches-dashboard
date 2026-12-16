/* Prix en direct (Finnhub, clé DÉDIÉE au dashboard : données publiques uniquement).
   1. WebSocket : chaque transaction est poussée dès qu'elle arrive.
   2. Complément : une demande de prix toutes les 5 s (la limite gratuite est de
      60/min, partagée entre tous les onglets ouverts). Cette API ne change qu'une
      fois par minute environ : inutile d'aller plus vite. Elle sert surtout au
      S&P 500 (SPY), absent du flux gratuit, et de secours si le WebSocket tombe. */
window.Flux = (function () {
  const prix = {};       // symbole -> { p, t (ms), veille }
  let prioritaires = [], autres = [], ws = null, attente = 2000, tour = 0, pause = 0;
  let abonnes = new Set(), surPrix = () => {};
  const token = window.FINNHUB_TOKEN;
  const suspects = {};
  // Une crypto (SOL/USD) s'appelle BINANCE:SOLUSDT chez Finnhub.
  const code = (s) => (s.includes("/") ? "BINANCE:" + s.split("/")[0] + "USDT" : s);
  const noms = {};       // code Finnhub -> notre symbole
  const introuvables = new Set();
  let refusee = false;   // Finnhub ne reconnaît plus la clé : pas de direct, on le dit

  function recevoir(s, p, t) {
    const a = prix[s];
    if (a && t < a.t) return;
    // Une transaction isolée à plus de 0,5 % du dernier prix est souvent un ordre
    // hors marché : on attend qu'une deuxième la confirme.
    if (a && Math.abs(p / a.p - 1) > 0.005) {
      const c = suspects[s];
      if (!c || Math.abs(p / c - 1) > 0.005) { suspects[s] = p; return; }
    }
    delete suspects[s];
    prix[s] = { ...a, p, t };
    surPrix(s);
  }

  function abonner() {
    if (!ws || ws.readyState !== 1) return;
    const voulus = new Set([...prioritaires, ...autres].slice(0, 45));
    voulus.forEach((s) => { noms[code(s)] = s; });
    voulus.forEach((s) => { if (!abonnes.has(s)) ws.send(JSON.stringify({ type: "subscribe", symbol: code(s) })); });
    abonnes.forEach((s) => { if (!voulus.has(s)) ws.send(JSON.stringify({ type: "unsubscribe", symbol: code(s) })); });
    abonnes = voulus;
  }

  function connecter() {
    ws = new WebSocket("wss://ws.finnhub.io?token=" + token);
    ws.onopen = () => { abonnes = new Set(); abonner(); };
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.type !== "trade") return;
      attente = 2000;
      (m.data || []).forEach((x) => recevoir(noms[x.s] || x.s, x.p, x.t));
    };
    ws.onclose = () => {
      setTimeout(connecter, attente);
      attente = Math.min(attente * 2, 60000);
    };
  }

  async function demander() {
    if (refusee || document.visibilityState !== "visible" || Date.now() < pause) return;
    // d'abord un prix pour chaque titre, puis un tour sur deux pour nos positions
    const tous = [...prioritaires, ...autres];
    if (!tous.length) return;
    const sans = tous.find((s) => (!prix[s] || !prix[s].veille) && !introuvables.has(s));
    tour++;
    const liste = tour % 2 || !autres.length ? prioritaires : autres;
    const s = sans || liste[Math.floor(tour / 2) % liste.length];
    try {
      const r = await fetch(`https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(code(s))}&token=${token}`);
      if (r.status === 429) { pause = Date.now() + 20000; return; }
      if (r.status === 401 || r.status === 403) { refusee = true; if (ws) { ws.onclose = null; ws.close(); } surPrix(null); return; }
      const q = await r.json();
      // Sans prix, on ne redemande pas ce symbole à chaque tour : les autres attendraient.
      if (!q || !q.c) { if (sans) { introuvables.add(s); autres = autres.filter((x) => x !== s); } return; }
      // l'heure de l'API est à la seconde : une transaction de la même seconde fait foi
      const a = prix[s], t = q.t * 1000;
      if (!a) { prix[s] = { p: q.c, t, veille: q.pc }; surPrix(s); return; }
      a.veille = q.pc;
      if (t > a.t) recevoir(s, q.c, t);
    } catch (e) { /* hors ligne : on garde le dernier prix connu */ }
  }

  return {
    get actif() { return !!token && !refusee; },
    get refusee() { return refusee; },
    prix,
    suivre(prio, reste) {
      prioritaires = [...new Set(prio)];
      autres = [...new Set(reste)].filter((s) => !prioritaires.includes(s));
      abonner();
    },
    demarrer(cb) {
      surPrix = cb;
      if (!token) return;
      connecter();
      const boucle = async () => {
        await demander();
        // au démarrage, on remplit vite les prix manquants
        const manque = [...prioritaires, ...autres].some((s) => (!prix[s] || !prix[s].veille) && !introuvables.has(s));
        if (refusee) return;
        setTimeout(boucle, manque && Date.now() >= pause ? 500 : 5000);
      };
      boucle();
    },
  };
})();
