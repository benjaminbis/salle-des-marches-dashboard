/* Composant de courbe, dessiné en vrais pixels (jamais étiré) et redessinable
   en continu : le survol reste en place pendant que les prix bougent. */
window.Courbe = (function () {
  const NS = { day: { day: "2-digit", month: "2-digit" }, hm: { hour: "2-digit", minute: "2-digit" },
               hms: { hour: "2-digit", minute: "2-digit", second: "2-digit" } };
  const nombre = (v, d) => v.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

  function graduations(lo, hi, n) {
    const brut = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(brut)));
    const pas = [1, 2, 5, 10].map((k) => k * p).find((s) => s >= brut);
    const out = [];
    for (let i = Math.ceil(lo / pas); i * pas <= hi; i++) out.push(i * pas);
    return { out, dec: Math.max(0, Math.min(2, -Math.floor(Math.log10(pas) + 1e-9))) };
  }

  // Ligne lissée qui passe par tous les points sans jamais dépasser les vrais prix.
  // Avec très peu de points, des droites : l'arrondi inventerait des bosses.
  function lisser(pts) {
    if (pts.length < 8) return pts.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`).join("");
    return pts.map(([a, b], i) => {
      if (!i) return `M${a.toFixed(1)} ${b.toFixed(1)}`;
      const [pa, pb] = pts[i - 1], mi = ((pa + a) / 2).toFixed(1);
      return `C${mi} ${pb.toFixed(1)} ${mi} ${b.toFixed(1)} ${a.toFixed(1)} ${b.toFixed(1)}`;
    }).join("");
  }
  const calme = matchMedia("(prefers-reduced-motion: reduce)");
  let numero = 0;

  class Courbe {
    constructor(el, hauteur) {
      this.el = el; this.h = hauteur; this.souris = null; this.id = "degrade-" + numero++;
      el.classList.add("courbe");
      el.innerHTML = `<svg width="100%" height="${hauteur}" role="img"></svg><div class="tooltip"></div>`;
      this.svg = el.querySelector("svg"); this.tip = el.querySelector(".tooltip");
      this.svg.addEventListener("pointermove", (e) => {
        this.souris = e.clientX - this.svg.getBoundingClientRect().left; this.dessiner();
      });
      this.svg.addEventListener("pointerleave", () => { this.souris = null; this.dessiner(); });
      new ResizeObserver(() => this.dessiner()).observe(el);
    }

    /* o = { titre, series: [{ nom, couleur, pts: [{t, v}] }], reperes: [{ nom, v }],
             direct: bool (axe du temps réel) sinon un pas par relevé,
             ecartMin: amplitude verticale minimale, vide: texte si pas de données } */
    maj(o) {
      if (!this.o || this.o.direct !== o.direct) this.aff = null; // changement de vue : pas d'animation
      this.o = o;
      if (o.direct && !calme.matches) this.animer(); else this.dessiner();
    }

    // Vue « Direct » : la courbe défile et glisse vers le nouveau prix (30 images/s).
    animer() {
      if (this.enCours) return;
      this.enCours = true;
      let avant = 0;
      const image = (t) => {
        if (!this.el.isConnected || !this.o.direct) { this.enCours = false; return; }
        if (t - avant > 32) { avant = t; this.dessiner(); }
        requestAnimationFrame(image);
      };
      requestAnimationFrame(image);
    }

    // Rapproche en douceur les valeurs affichées (prix, bas, haut) de leur cible.
    glisser(cible) {
      if (!this.aff || calme.matches) this.aff = cible;
      else this.aff = this.aff.map((v, i) => v + (cible[i] - v) * 0.18);
      return this.aff;
    }

    dessiner() {
      const o = this.o, W = this.el.clientWidth, H = this.h;
      if (!o || !W) return;
      this.svg.setAttribute("aria-label", o.titre);
      let base = o.series[0].pts;
      if (base.length < 2) {
        this.svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" class="axe">${o.vide}</text>`;
        this.tip.style.display = "none";
        return;
      }
      const m = { t: 14, r: 84, b: 26, l: 4 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
      let vals = o.series.flatMap((s) => s.pts.map((p) => p.v));
      if (!o.direct) vals = vals.concat((o.reperes || []).map((r) => r.v));
      let lo = vals.reduce((a, b) => Math.min(a, b)), hi = vals.reduce((a, b) => Math.max(a, b));
      const manque = (o.ecartMin || 0) - (hi - lo);
      if (manque > 0) { lo -= manque / 2; hi += manque / 2; }
      const marge = (hi - lo) * 0.1 || 1; lo -= marge; hi += marge;
      let series = o.series;
      if (o.direct) {
        const bout = base[base.length - 1];
        let v;
        [v, lo, hi] = this.glisser([bout.v, lo, hi]);
        const t = o.fige ? bout.t : Math.max(bout.t, Date.now());
        base = base.concat({ t, v });
        series = [{ ...o.series[0], pts: base }];
      }
      const t1 = base[base.length - 1].t, n = base.length - 1;
      const t0 = o.direct ? Math.min(base[0].t, t1 - 60000) : base[0].t;
      const x = (p, i) => m.l + (o.direct ? (p.t - t0) / (t1 - t0 || 1) : i / n) * iw;
      const y = (v) => m.t + ih - ((v - lo) / (hi - lo)) * ih;

      let g = "";
      const gr = graduations(lo, hi, 4);
      const fin = series.map((s) => y(s.pts[s.pts.length - 1].v));
      gr.out.forEach((v) => {
        g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--grid)"/>`;
        // la graduation s'efface quand l'étiquette du prix actuel passe dessus
        if (Math.abs(y(v) - fin[0]) > 18) g += `<text x="${W - m.r + 12}" y="${y(v) + 4}" class="axe">${nombre(v, gr.dec)}</text>`;
      });
      // axe du temps
      let dernierX = -99;
      const etiquette = (px, texte) => {
        if (px - dernierX < 74 || px > W - m.r - 20) return;
        dernierX = px;
        g += `<text x="${Math.max(px, m.l)}" y="${H - 6}" class="axe">${texte}</text>`;
      };
      if (o.direct) {
        for (let k = 0; k < 4; k++) {
          const t = t0 + ((t1 - t0) * k) / 4;
          etiquette(m.l + (iw * k) / 4, new Date(t).toLocaleTimeString("fr-FR", NS.hms));
        }
      } else {
        const unJour = new Date(t0).toDateString() === new Date(t1).toDateString();
        let jour = "";
        base.forEach((p, i) => {
          const d = new Date(p.t);
          if (unJour) etiquette(x(p, i), d.toLocaleTimeString("fr-FR", NS.hm));
          else if (d.toDateString() !== jour) { jour = d.toDateString(); etiquette(x(p, i), d.toLocaleDateString("fr-FR", NS.day)); }
        });
      }
      g += `<line x1="${m.l}" x2="${W - m.r}" y1="${m.t + ih}" y2="${m.t + ih}" stroke="var(--axis)"/>`;
      // repères (achat, vente automatique)
      (o.reperes || []).forEach((r) => {
        if (r.v < lo || r.v > hi) return;
        g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(r.v)}" y2="${y(r.v)}" stroke="var(--text-secondary)" stroke-width="1.5" stroke-dasharray="6 4"/>`;
      });
      // courbes : la première série est dessinée au-dessus des autres
      [...series].reverse().forEach((s) => {
        const d = lisser(s.pts.map((p, i) => [x(p, i), y(p.v)]));
        if (s === series[0]) {
          g += `<defs><linearGradient id="${this.id}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${s.couleur}" stop-opacity=".24"/><stop offset="1" stop-color="${s.couleur}" stop-opacity="0"/></linearGradient></defs>
            <path d="${d}L${W - m.r} ${m.t + ih}L${x(s.pts[0], 0)} ${m.t + ih}Z" fill="url(#${this.id})"/>`;
        }
        const der = s.pts[s.pts.length - 1];
        g += `<path d="${d}" fill="none" stroke="${s.couleur}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` +
             (s === series[0] && o.direct && !o.fige && !calme.matches ? `<circle cx="${W - m.r}" cy="${y(der.v)}"
               r="${5 + (Date.now() % 1600) / 130}" fill="${s.couleur}" opacity="${0.35 * (1 - (Date.now() % 1600) / 1600)}"/>` : "") +
             `<circle cx="${W - m.r}" cy="${y(der.v)}" r="4.5" fill="${s.couleur}" stroke="var(--surface-1)" stroke-width="2"/>`;
      });
      (o.reperes || []).forEach((r) => {
        if (r.v < lo || r.v > hi) return;
        g += `<text x="${m.l + 4}" y="${y(r.v) - 6}" class="repere">${r.nom} ${nombre(r.v, 2)} $</text>`;
      });
      const prix = nombre(base[n].v, 2), lp = prix.length * 7.4 + 12;
      g += `<rect x="${W - lp}" y="${fin[0] - 11}" width="${lp}" height="22" rx="6" fill="var(--text-primary)"/>` +
           `<text x="${W - lp / 2}" y="${fin[0] + 4.5}" text-anchor="middle" class="actuel">${prix}</text>`;

      // survol
      if (this.souris !== null) {
        const f = Math.max(0, Math.min(1, (this.souris - m.l) / iw));
        let i = Math.round(f * n);
        if (o.direct) {
          const t = t0 + f * (t1 - t0);
          i = base.findIndex((p) => p.t >= t); if (i < 0) i = n;
        }
        const px = x(base[i], i);
        g += `<line x1="${px}" x2="${px}" y1="${m.t}" y2="${m.t + ih}" stroke="var(--axis)"/>`;
        series.forEach((s) => {
          if (s.pts[i]) g += `<circle cx="${px}" cy="${y(s.pts[i].v)}" r="4.5" fill="${s.couleur}" stroke="var(--surface-1)" stroke-width="2"/>`;
        });
        const d = new Date(base[i].t);
        this.tip.innerHTML = `<div class="t-date">${o.direct ? d.toLocaleTimeString("fr-FR", NS.hms)
          : d.toLocaleString("fr-FR", { ...NS.day, ...NS.hm })}</div>` +
          series.filter((s) => s.pts[i]).map((s) =>
            `<div class="row"><span class="dot" style="background:${s.couleur}"></span>${s.nom}<span class="num">${nombre(s.pts[i].v, 2)} $</span></div>`).join("");
        this.tip.style.display = "block";
        const tw = this.tip.offsetWidth;
        this.tip.style.left = (px + 14 + tw > W ? Math.max(0, px - tw - 14) : px + 14) + "px";
        this.tip.style.top = m.t + "px";
      } else this.tip.style.display = "none";
      this.svg.innerHTML = g;
    }
  }
  return Courbe;
})();
