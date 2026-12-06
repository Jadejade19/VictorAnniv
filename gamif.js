"use strict";
// ============================================================================
//  GAMIF.JS : garderie agrandie, décors « surprises » à gagner (les enfants
//  jouent avec, comme la piscine à balles) et croquettes rééquilibrées.
//  Fichier à part, chargé JUSTE AVANT app.js (après parc.js) :
//  - les nouveaux décors sont ajoutés tout de suite au catalogue du parc
//    (sinon app.js efface du parc les éléments qu'il ne connaît pas) ;
//  - le reste remplace quelques fonctions d'app.js une fois la page chargée,
//    sans toucher à app.js.
// ============================================================================
(function () {
  if (typeof PARC === "undefined") return;
  const OW = 1800, OH = 1150; // taille d'origine du parc (le décor d'origine reste en haut à gauche)
  // nouvelle taille du parc (2800 × 1600 au lieu de 1800 × 1150) : appliquée une fois app.js chargé
  const XMAX = () => PK.W - 60, YMAX = () => PK.H - 30;

  // ---------------------------------------------------------------- décors à gagner
  const C = (x, y, r, f, s = "", w = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`, E = (x, y, rx, ry, f, s = "", w = 2) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`, R = (x, y, w, h, r, f, s = "", k = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${k}"` : ""}/>`, P = (d, f, s = "", w = 2) => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""}/>`, N = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const sh = w => E(0, 2, w, w * .16, "#2f5a2a").replace("/>", ' opacity=".22"/>'), star = (x, y, r, f) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += (i ? "L" : "M") + (x + q * Math.cos(a)).toFixed(1) + "," + (y + q * Math.sin(a)).toFixed(1); } return P(d + "Z", f); };
  const fl = (x, y, r, c) => [0, 72, 144, 216, 288].map(a => C(x + r * Math.cos(a / 57.3), y + r * Math.sin(a / 57.3), r * .85, c)).join("") + C(x, y, r * .6, "#ffd84d");
  const RAINBOW = ["#ff6f8f", "#ffb45c", "#ffd15c", "#7fd68c", "#63b8f7", "#b48cf2"];
  const NEW = [];
  const add = (id, n, p, w, h, s, flat) => NEW.push({ id, c: "surprises", n, p, w, h, s, flat: !!flat });
  add("jets", "Jeux d'eau", 130, 190, 80, E(0, -18, 90, 26, "#bfe9fb", "#5fb5e0", 4) + E(0, -20, 70, 18, "#d9f4ff") + [[-52, -20], [-20, -28], [20, -28], [52, -20], [0, -12]].map(([x, y]) => E(x, y, 7, 3, "#3f86b0") + N(`M${x},${y} q-8,-26 -16,-6 M${x},${y} q0,-34 2,-40 M${x},${y} q8,-26 16,-6`, "#8fd5f5", 3)).join(""), 1);
  add("feuilles", "Tas de feuilles", 90, 160, 70, sh(70) + P("M-74,0 C-70,-34 -40,-52 0,-54 C40,-52 70,-34 74,0Z", "#e9963c", "#b5622c", 3) + [[-50, -12, "#e5643c"], [-26, -32, "#ffd15c"], [4, -40, "#c9472c"], [30, -26, "#f2a04c"], [52, -10, "#ffd15c"], [-8, -16, "#c9472c"], [22, -8, "#e5643c"]].map(([x, y, c], i) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="6" fill="${c}" transform="rotate(${i * 37} ${x} ${y})"/>`).join(""));
  add("neige", "Bonhomme de neige", 140, 140, 160, sh(60) + E(0, -6, 64, 16, "#f4f9ff", "#c9dcef", 3) + C(0, -46, 36, "#fff", "#c9dcef", 3) + C(0, -104, 25, "#fff", "#c9dcef", 3) + C(-8, -110, 3, "#2a2a3a") + C(8, -110, 3, "#2a2a3a") + P("M0,-102 l18,4 l-18,4Z", "#f5873c") + R(-22, -136, 44, 8, 3, "#4a4558") + R(-14, -158, 28, 24, 4, "#4a4558") + N("M-20,-82 Q0,-72 20,-82", "#e5485a", 8) + [-58, -34, 50].map(x => C(x, -10, 9, "#fff", "#c9dcef", 2)).join("") + N("M-34,-52 L-62,-74 M34,-52 L62,-70", "#8a5a30", 4));
  add("xylo", "Xylophone géant", 120, 200, 70, E(0, -6, 96, 16, "#2f5a2a").replace("/>", ' opacity=".18"/>') + R(-94, -40, 188, 10, 4, "#c98f52", "#8a5a30", 2) + R(-94, -16, 188, 10, 4, "#c98f52", "#8a5a30", 2) + RAINBOW.concat(["#ff8fb5"]).map((c, i) => R(-88 + i * 25, -50 + i * 2, 22, 48 - i * 4, 5, c, "#ffffffaa", 2)).join(""), 1);
  add("pinata", "Piñata", 160, 150, 180, sh(40) + N("M-40,0 V-160 H48", "#8a5a30", 9) + N("M40,-160 V-128", "#4a4558", 2) + `<g transform="translate(40 -104)">${star(0, 0, 28, "#ff6f9c")}${C(0, 0, 11, "#ffd15c")}${N("M-16,22 l-6,18 M0,26 v18 M16,22 l6,18", "#5fb5f0", 4)}</g>` + R(-62, -6, 30, 8, 3, "#5fa8f0") + C(-20, -6, 6, "#ffd15c") + C(-6, -4, 5, "#7fd68c"));
  add("papillons", "Jardin aux papillons", 110, 160, 100, sh(70) + P("M-70,0 C-76,-40 -40,-64 -10,-56 C0,-80 40,-80 52,-54 C78,-50 84,-14 70,0Z", "#7fc46c", "#4f9a5c", 3) + [[-46, -30], [-16, -50], [20, -60], [46, -36], [0, -22], [30, -14]].map(([x, y], i) => fl(x, y, 6, ["#ff9fc0", "#fff", "#c9a9f2", "#ffb45c"][i % 4])).join("") + `<g transform="translate(-30 -84)">${P("M0,0 C-14,-14 -20,4 0,4Z M0,0 C14,-14 20,4 0,4Z", "#b48cf2")}</g><g transform="translate(40 -92)">${P("M0,0 C-12,-12 -18,4 0,4Z M0,0 C12,-12 18,4 0,4Z", "#ffb45c")}</g>`);
  add("cerf", "Cerf-volant", 130, 130, 170, sh(46) + N("M0,0 V-60", "#8a5a30", 6) + N("M0,-60 Q-20,-100 -6,-120", "#4a4558", 1.5) + `<g transform="translate(-6 -140)">${P("M0,-30 L22,0 L0,34 L-22,0Z", "#ff6f8f", "#b5476f", 3)}${P("M0,-30 L22,0 L0,0Z", "#ffd15c")}${P("M0,0 L-22,0 L0,34Z", "#5fa8f0")}</g>` + N("M-6,-106 q10,10 0,20 q-10,10 0,20", "#7fd68c", 3) + E(0, -4, 28, 7, "#c98f52", "#8a5a30", 2));
  add("confettis", "Canon à confettis", 150, 130, 120, sh(50) + C(-24, -18, 18, "#6b7490", "#3f4660", 3) + C(24, -18, 18, "#6b7490", "#3f4660", 3) + `<g transform="rotate(-30 0 -40)">${R(-46, -58, 92, 36, 14, "#ff6f9c", "#b5476f", 4)}${R(36, -64, 18, 48, 6, "#ffd15c", "#b5862c", 3)}${N("M-30,-58 V-22 M-10,-58 V-22 M10,-58 V-22", "#fff", 4)}</g>` + [[-30, -94, "#7fd68c"], [10, -110, "#ffd15c"], [48, -100, "#63b8f7"]].map(([x, y, c]) => R(x, y, 10, 6, 2, c)).join(""));
  for (const x of NEW) if (!PARC.byId[x.id]) { PARC.list.push(x); PARC.byId[x.id] = x; }
  PARC.CATS = { surprises: "🎁 Surprises", ...PARC.CATS };
  const SURPRISES = NEW.map(x => x.id);
  document.addEventListener("DOMContentLoaded", () => { if (typeof PK === "undefined" || typeof goodAnswer !== "function") return;
  PK.W = 2800; PK.H = 1600;

  // ---------------------------------------------------------------- ce que font les enfants avec ces décors
  const noise = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const burst = (g, x0, y0, t, period, cnt, k, colors, draw) => { // une gerbe qui part de (x0, y0) toutes les « period » secondes
    const q = t % period; if (q > period * .9) return; const lap = Math.floor(t / period);
    for (let j = 0; j < cnt; j++) { const a = -Math.PI / 2 + (noise(j + lap * 31) - .5) * 2.2, v = (140 + noise(j * 7 + lap) * 140) * k, x = x0 + Math.cos(a) * v * q, y = y0 + Math.sin(a) * v * q + 260 * k * q * q; g.save(); g.globalAlpha = Math.max(0, 1 - q / (period * .9)); g.translate(x, y); g.rotate(q * 6 + j); g.fillStyle = colors[j % colors.length]; draw(g, j); g.restore(); }
  };
  const ITEM = typeof ITEM_ACTS === "object" ? ITEM_ACTS : null;
  if (ITEM) Object.assign(ITEM, {
    jets: (i, k) => ({ at: [i.x, i.y - 4], dur: 11, f: t => ({ x: i.x + Math.sin(t * 1.2) * 52 * k, y: i.y - 14 * k + Math.cos(t * .9) * 6 * k, z: i.y + 1, hop: Math.abs(Math.sin(t * 5)) * 16, r: Math.sin(t * 5) * .08 }),
      post: (g, s, H, t) => { g.fillStyle = "#8fd5f5"; g.strokeStyle = "#5fb5e0"; g.lineWidth = 1.5; [[-52, -20], [-20, -28], [20, -28], [52, -20], [0, -12]].forEach(([x, y], n) => { for (let m = 0; m < 4; m++) { const u = (t * 1.3 + n * .23 + m * .25) % 1, h = Math.sin(u * 3.14) * (70 + n * 8) * k; g.beginPath(); g.arc(i.x + x * k + (m - 1.5) * 6 * k * u, i.y + y * k - h, 3.5 * k, 0, 7); g.fill(); g.stroke(); } }); } }),
    feuilles: (i, k) => ({ at: [i.x, i.y + 18], dur: 10, f: t => ({ x: i.x + Math.sin(t * .8) * 30 * k, y: i.y - 4 * k, z: i.y + 1, cut: i.y - 26 * k, hop: Math.abs(Math.sin(t * 2.6)) * 40 * k, air: 1 }),
      post: (g, s, H, t) => burst(g, i.x, i.y - 30 * k, t, 1.2, 12, k, ["#e5643c", "#ffd15c", "#c9472c", "#f2a04c"], gg => { gg.beginPath(); gg.ellipse(0, 0, 11 * k, 6 * k, 0, 0, 7); gg.fill(); }) }),
    neige: (i, k) => ({ at: [i.x - 80 * k, i.y + 20], dur: 11, f: t => ({ x: i.x - 80 * k, y: i.y + 20, z: i.y + 20, hop: t % 2 < .4 ? Math.sin((t % 2) / .4 * 3.14) * 10 : 0, r: t % 2 < .4 ? -.12 : 0 }),
      post: (g, s, H, t) => { const q = (t % 2) / 2, tx = i.x + (noise(Math.floor(t / 2)) - .5) * 80 * k, ty = i.y - (40 + noise(Math.floor(t / 2) + 9) * 70) * k; if (q < .7) { const u = q / .7; g.fillStyle = "#fff"; g.strokeStyle = "#a9c4df"; g.lineWidth = 2; g.beginPath(); g.arc(mixN(s.x + 14, tx, u), mixN(s.y - H * .7, ty, u) - Math.sin(u * 3.14) * 50 * k, 7 * k, 0, 7); g.fill(); g.stroke(); } else { g.fillStyle = "#fff"; for (let n = 0; n < 6; n++) { const a = n * 1.05, d = (q - .7) / .3 * 22 * k; g.beginPath(); g.arc(tx + Math.cos(a) * d, ty + Math.sin(a) * d, 3 * k, 0, 7); g.fill(); } } } }),
    xylo: (i, k) => ({ at: [i.x - 76 * k, i.y + 4], dur: 10, f: t => { const q = t * 1.6, n = Math.floor(q), u = q - n, w = m => { const c = m % 12; return c < 7 ? c : 12 - c; }, a = w(n), b = w(n + 1); return { x: i.x + (-76 + mixN(a, b, u) * 25) * k, y: i.y - 8 * k, z: i.y + 1, hop: Math.sin(u * 3.14) * 18 * k }; },
      post: (g, s, H, t) => { g.font = `${20 * k}px sans-serif`; g.textAlign = "center"; for (let n = 0; n < 3; n++) { const u = (t * .6 + n / 3) % 1; g.globalAlpha = 1 - u; g.fillStyle = RAINBOW[(Math.floor(t * .6 + n / 3) * 2 + n) % 6]; g.fillText(n % 2 ? "♫" : "♪", s.x + (n - 1) * 26 * k, s.y - H - u * 60 * k); } g.globalAlpha = 1; } }),
    pinata: (i, k) => ({ at: [i.x + 10 * k, i.y + 22], dur: 12, f: t => ({ x: i.x + 10 * k, y: i.y + 22, z: i.y + 22, r: t % 2.5 < .4 ? -.2 : Math.sin(t * 2) * .03, hop: t % 2.5 > 1.6 && t % 2.5 < 2 ? 10 : 0 }),
      post: (g, s, H, t) => burst(g, i.x + 40 * k, i.y - 104 * k, t, 2.5, 10, k, ["#ff6f9c", "#ffd15c", "#7fd68c", "#63b8f7", "#b48cf2"], (gg, j) => { if (j % 2) { gg.beginPath(); gg.arc(0, 0, 5 * k, 0, 7); gg.fill(); } else gg.fillRect(-6 * k, -3 * k, 12 * k, 6 * k); }) }),
    papillons: (i, k) => ({ at: [i.x, i.y + 22], dur: 12, f: t => ({ x: i.x + Math.sin(t * .7) * 20 * k, y: i.y + 22, z: i.y + 22, r: Math.sin(t * 1.5) * .06, hop: Math.abs(Math.sin(t * 1.5)) * 4 }),
      post: (g, s, H, t) => { ["#b48cf2", "#ffb45c", "#ff6f9c", "#63b8f7"].forEach((c, n) => { const a = t * (1 + n * .2) + n * 1.57, x = s.x + Math.cos(a) * (30 + n * 8) * k, y = s.y - H * .8 + Math.sin(a * 1.3) * 22 * k, f = .3 + Math.abs(Math.sin(t * 14 + n)) * .7; g.fillStyle = c; g.save(); g.translate(x, y); g.scale(f, 1); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-10 * k, -11 * k, -15 * k, 3 * k, 0, 3 * k); g.moveTo(0, 0); g.bezierCurveTo(10 * k, -11 * k, 15 * k, 3 * k, 0, 3 * k); g.fill(); g.restore(); }); } }),
    cerf: (i, k) => ({ at: [i.x - 40 * k, i.y + 30], dur: 14, f: t => ({ x: i.x - 40 * k + Math.sin(t * .7) * 110 * k, y: i.y + 30, z: i.y + 30, hop: Math.abs(Math.sin(t * 6)) * 5, r: Math.cos(t * .7) * .08 }),
      post: (g, s, H, t) => { const kx = s.x + 70 * k + Math.sin(t * 1.1) * 26 * k, ky = s.y - H - 170 * k + Math.cos(t * 1.4) * 16 * k; g.strokeStyle = "#4a4558"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(s.x + 10, s.y - H * .6); g.quadraticCurveTo(s.x + 60 * k, ky + 80 * k, kx, ky + 30 * k); g.stroke(); g.save(); g.translate(kx, ky); g.rotate(Math.sin(t * 1.7) * .2); [["#ff6f8f", [0, -30, 22, 0, -22, 0]], ["#ffd15c", [0, -30, 22, 0, 0, 0]], ["#5fa8f0", [0, 0, -22, 0, 0, 34]], ["#ff6f8f", [0, 0, 22, 0, 0, 34]]].forEach(([c, p]) => { g.fillStyle = c; g.beginPath(); g.moveTo(p[0] * k, p[1] * k); g.lineTo(p[2] * k, p[3] * k); g.lineTo(p[4] * k, p[5] * k); g.closePath(); g.fill(); }); g.strokeStyle = "#7fd68c"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 34 * k); for (let n = 1; n <= 4; n++) g.lineTo(Math.sin(t * 5 + n) * 8 * k, (34 + n * 12) * k); g.stroke(); g.restore(); } }),
    confettis: (i, k) => ({ at: [i.x - 56 * k, i.y + 14], dur: 10, f: t => ({ x: i.x - 56 * k, y: i.y + 14, z: i.y + 14, hop: t % 3 < .5 ? Math.sin((t % 3) / .5 * 3.14) * 24 : 0 }),
      post: (g, s, H, t) => burst(g, i.x + 40 * k, i.y - 80 * k, t, 3, 22, k, RAINBOW, gg => gg.fillRect(-5 * k, -3 * k, 10 * k, 6 * k)) })
  });

  // ---------------------------------------------------------------- un parc plus grand
  const baseBg = parkBg;
  parkBg = function () {
    const inner = baseBg().replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/id="g([12])"/g, 'id="o$1"').replace(/url\(#g([12])\)/g, "url(#o$1)");
    const Q = (PARC.themes.find(x => x.id === PET.park.theme) || PARC.themes[0]).c, night = PET.park.theme === "nuit", W = PK.W, H = PK.H;
    let rs = 11; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
    const inNew = (x, y) => x > OW || y > OH;
    const tree = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="4" rx="46" ry="11" fill="#3f7a3c" opacity=".25"/><rect x="-9" y="-44" width="18" height="48" rx="7" fill="#9a6b45"/><path d="M0,-156 C44,-156 70,-120 56,-92 C78,-64 48,-34 0,-38 C-48,-34 -78,-64 -56,-92 C-70,-120 -44,-156 0,-156Z" fill="${c}"/><path d="M-26,-128 Q-8,-146 14,-140" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35"/></g>`;
    const flw = (x, y, c) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(6 * Math.cos(a / 57.3)).toFixed(1)}" cy="${(6 * Math.sin(a / 57.3)).toFixed(1)}" r="5" fill="${c}"/>`).join("")}<circle r="4" fill="#ffd84d"/></g>`;
    const pts = n => { const o = []; while (o.length < n) { const x = rnd() * W, y = 200 + rnd() * (H - 220); if (inNew(x, y)) o.push([x, y]); } return o; };
    const tufts = pts(120).map(([x, y]) => `<path d="M${x.toFixed(0)},${y.toFixed(0)} q-5,-12 -9,-13 M${x.toFixed(0)},${y.toFixed(0)} q0,-14 1,-16 M${x.toFixed(0)},${y.toFixed(0)} q5,-11 10,-12" stroke="${Q[2]}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>`).join("");
    const flows = pts(70).map(([x, y]) => flw(x, y, ["#ff9fc0", "#fff", "#c9a9f2", "#ffb45c", "#8fd0f5"][Math.floor(rnd() * 5)])).join("");
    const stars = night ? Array.from({ length: 40 }, () => `<circle cx="${(OW + rnd() * (W - OW)).toFixed(0)}" cy="${(rnd() * 165).toFixed(0)}" r="${(1 + rnd() * 2.4).toFixed(1)}" fill="#fff8d5"/>`).join("") : "";
    const fence = Array.from({ length: Math.ceil(W / 46) }, (_, n) => `<rect x="${n * 46}" y="${H - 58}" width="16" height="50" rx="6" fill="#fff6e8" stroke="#c9a57a" stroke-width="2"/>`).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="x1" x1="0" y1="0" x2="0" y2="190" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${Q[0]}"/><stop offset="1" stop-color="${Q[1]}"/></linearGradient><linearGradient id="x2" x1="0" y1="180" x2="0" y2="${OH}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${Q[3]}"/><stop offset="1" stop-color="${Q[4]}"/></linearGradient></defs>
    <rect width="${W}" height="190" fill="url(#x1)"/>${stars}<path d="M${OW - 10},170 Q2050,120 2300,160 T${W},150 V260 H${OW - 10}Z" fill="${Q[2]}"/><rect y="180" width="${W}" height="${H - 180}" fill="url(#x2)"/>
    ${[420, 640, 860, 1080, 1300].map(y => `<path d="M${OW},${y} Q2050,${y - 50} 2300,${y} T${W},${y} V${y + 110} Q2550,${y + 160} 2300,${y + 110} T${OW},${y + 110}Z" fill="${Q[5]}" opacity=".5"/>`).join("")}${[1300].map(y => `<path d="M0,${y} Q450,${y - 60} 900,${y} T${OW},${y} V${y + 110} Q1350,${y + 170} 900,${y + 110} T0,${y + 110}Z" fill="${Q[5]}" opacity=".5"/>`).join("")}
    ${[[2050, 70, 1.1], [2500, 50, .9]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-60,20 a24,24 0 0 1 22,-34 a32,32 0 0 1 58,-4 a24,24 0 0 1 34,38Z" fill="#fff" opacity=".95"/>`).join("")}
    <g>${inner}</g>
    <path d="M1800,612 C2050,590 2200,760 2420,800 C2600,830 2700,760 ${W + 20},740 L${W + 20},830 C2700,850 2600,920 2410,890 C2180,850 2040,690 1800,700Z" fill="${Q[6]}"/>
    <path d="M1240,940 C1300,1100 1200,1250 1400,1330 C1640,1420 1900,1300 2150,1340 C2400,1380 2550,1460 ${W + 20},1430 L${W + 20},1510 C2550,1540 2380,1460 2140,1430 C1890,1390 1640,1510 1380,1420 C1140,1330 1210,1120 1150,950Z" fill="${Q[6]}"/>
    <path d="M-20,1380 C200,1330 420,1400 640,1360 C840,1320 1000,1300 1180,1350 L1190,1430 C1000,1390 840,1410 650,1450 C420,1490 200,1420 -20,1470Z" fill="${Q[6]}"/>
    ${tufts}${flows}
    <g transform="translate(2300 1120)"><ellipse rx="180" ry="62" fill="#c98f52"/><ellipse rx="164" ry="52" fill="#a56f48"/>${[-120, -70, -20, 30, 80, 125].map((x, n) => n % 2 ? `<circle cx="${x}" cy="-6" r="14" fill="#8fd06a" stroke="#5fa05a" stroke-width="2"/>` : `<path d="M${x - 6},-8 L${x},12 L${x + 6},-8Z" fill="#f58a3c"/><path d="M${x},-8 V-26 M${x},-8 l-8,-14 M${x},-8 l8,-14" stroke="#5fa05a" stroke-width="3" fill="none"/>`).join("")}</g>
    <g transform="translate(900 1230)">${Array.from({ length: 22 }, (_, n) => `<g transform="translate(${(n % 11) * 26 - 130} ${Math.floor(n / 11) * 26})"><path d="M0,0 V-26" stroke="#5fa05a" stroke-width="3"/>${`<path d="M-8,-30 L-8,-42 L-3,-36 L0,-44 L3,-36 L8,-42 L8,-30 Q0,-22 -8,-30Z" fill="${["#ff6f8f", "#ffd15c", "#b48cf2", "#ff9f5c"][n % 4]}"/>`}</g>`).join("")}</g>
    ${fence}
    ${tree(1960, 330, 1.05, "#8fd07a")}${tree(2240, 300, .9, "#7fc46c")}${tree(2560, 320, 1.15, "#8fd07a")}${tree(2740, 560, 1.2, "#7fc46c")}${tree(2050, 1000, 1, "#8fd07a")}${tree(2700, 1250, 1.15, "#7fc46c")}${tree(400, 1300, 1.1, "#7fc46c")}${tree(1550, 1520, .95, "#8fd07a")}${tree(60, 1560, 1.1, "#8fd07a")}${tree(2580, 1560, .9, "#7fc46c")}</svg>`;
  };
  parkSync = function () { // comme dans app.js, mais le décor est dessiné à la nouvelle taille
    const L = PET.kids.filter(inPark), use = new Set(L.map(id => id + "|" + stgOf(id))); for (const id of [...PK.kids.keys()]) if (!L.includes(id)) PK.kids.delete(id); for (const k of [...PK.spr.keys()]) if (!use.has(k)) PK.spr.delete(k);
    if (PK.sel && !inPark(PK.sel)) PK.sel = null;
    L.forEach(id => { if (!PK.kids.has(id)) { const [x, y] = parkSpot(); PK.kids.set(id, { id, x, y, tx: x, ty: y, wait: Math.random() * 6, ph: Math.random() * 6, dir: 1 }); } const st = stgOf(id), key = id + "|" + st; if (!PK.spr.has(key)) { PK.spr.set(key, null); PK.queue.push([id, st, key]); } });
    if (PK.queue.length && !PK.busy) (async () => { PK.busy = true; while (PK.queue.length) { const [id, st, key] = PK.queue.shift(); if (!PK.spr.has(key)) continue; try { PK.spr.set(key, await kidSprite(id, st)); } catch { PK.spr.delete(key); } await new Promise(q => setTimeout(q, 0)); } PK.busy = false; parkDraw(); })();
    parkItems();
    if (!PK.bg) { PK.bg = "attente"; const th0 = PET.park.theme; svgImg(parkBg(), Math.round(PK.W * 1.1), Math.round(PK.H * 1.1)).then(c => { if (PET.park.theme === th0) { PK.bg = c; parkDraw(); } }).catch(() => { PK.bg = null; }); }
  };
  parkSpot = function () {
    let best = [PK.W / 2, PK.H / 2], bd = -1; for (let i = 0; i < 30; i++) { const x = 90 + Math.random() * (PK.W - 180), y = 345 + Math.random() * (PK.H - 400); if (inPond(x, y)) continue; let d = 1e9; for (const k of PK.kids.values()) d = Math.min(d, Math.hypot(k.x - x, (k.y - y) * 1.5)); if (d > bd) { bd = d; best = [x, y]; } } return best;
  };
  placeItem = function (k) {
    if (PET.park.items.length >= PARK_MAX) return toast(`Le parc est plein (${PARK_MAX} éléments) : range-en un d'abord.`); let x = Math.max(120, Math.min(PK.W - 120, PK.x || 900)), y = Math.max(360, Math.min(PK.H - 60, (PK.y || 575) + 60)); for (let n = 0; n < 12 && (inPond(x, y) || PET.park.items.some(i => Math.hypot(i.x - x, i.y - y) < 70)); n++) { x = 120 + Math.random() * (PK.W - 240); y = 360 + Math.random() * (PK.H - 420); }
    PET.park.items.push({ k, x: Math.round(x), y: Math.round(y) }); PK.isel = PET.park.items.length - 1; PK.edit = true; PK.sel = null; parkSave(); render(); const cv = parkCv(); if (cv) { PK.x = x; PK.y = y - 40; parkClamp(cv); parkDraw(); cv.scrollIntoView({ block: "center", behavior: "smooth" }); }
  };
  let parkT2 = 0;
  parkLoop = function (ts) {
    const cv = parkCv(); if (!cv) { PK.raf = 0; return; } PK.raf = requestAnimationFrame(parkLoop); if (document.hidden || ts - parkT2 < 33) return; const dt = Math.min(.1, (ts - parkT2) / 1000); parkT2 = ts; const bx = cv.getBoundingClientRect(); if (bx.bottom < 0 || bx.top > innerHeight) return;
    if (!CALM.matches) for (const k of PK.kids.values()) {
      const st = stgOf(k.id), v = [0, 20, 34, 52, 46, 48][st]; k.ph += dt; if (k.act && k.act.on) { actStep(k, dt); continue; } if (k.id === PK.sel || !v) { k.moving = false; continue; }
      const dx = k.tx - k.x, dy = k.ty - k.y, d = Math.hypot(dx, dy);
      if (d < 4) { k.moving = false; if (k.act) { k.act.on = true; k.act.t = 0; continue; } k.wait -= dt; if (k.wait <= 0 && st > 1 && Math.random() < .3 && actStart(k)) continue; if (k.wait <= 0) { k.wait = 1 + Math.random() * 6; const near = PET.park.items.length && Math.random() < .35 ? PET.park.items.filter(i => Math.hypot(i.x - k.x, i.y - k.y) < 520) : [], go = near.length ? pickOne(near) : null, a = Math.random() * 6.283, q = 50 + Math.random() * 190; if (go) { k.tx = Math.max(60, Math.min(XMAX(), go.x + (Math.random() - .5) * 150)); k.ty = Math.max(330, Math.min(YMAX(), go.y + 8 + Math.random() * 34)); k.wait = 5 + Math.random() * 7; } else { k.tx = Math.max(60, Math.min(XMAX(), k.x + Math.cos(a) * q)); k.ty = Math.max(330, Math.min(YMAX(), k.y + Math.sin(a) * q * .6)); } for (let i = 1; i <= 8; i++) if (inPond(k.x + (k.tx - k.x) * i / 8, k.y + (k.ty - k.y) * i / 8)) { k.tx = k.x; k.ty = k.y; break; } } }
      else { k.moving = true; k.dir = dx > 0 ? 1 : -1; k.x += dx / d * v * dt; k.y += dy / d * v * dt; }
    }
    parkDraw();
  };
  const baseStart = parkStart;
  parkStart = function () { // gestes d'app.js ; app.js bloque le glissement d'un élément à 1740 × 1130 : on retire cette limite
    baseStart(); const cv = parkCv(); if (!cv || cv._gx) return; cv._gx = 1; let last = null; const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.addEventListener("pointerdown", e => { last = pos(e); });
    const mv = cv.onpointermove; cv.onpointermove = e => { const i = PK.edit && PK.drag >= 0 ? PET.park.items[PK.drag] : null, x0 = i && i.x, y0 = i && i.y, q = pos(e); mv(e);
      if (i && last && (i.x !== x0 || i.y !== y0)) { i.x = Math.max(60, Math.min(XMAX(), x0 + (q[0] - last[0]) / PK.z)); i.y = Math.max(300, Math.min(PK.H - 20, y0 + (q[1] - last[1]) / PK.z)); parkDraw(); }
      last = q; };
  };

  // ---------------------------------------------------------------- croquettes : de quoi nourrir toute la garderie
  const FULL = () => ART.HFED[ART.HFED.length - 1]; // 40 croquettes pour qu'un enfant ait fini de grandir
  const growing = () => PET.kids.filter(id => ((PET.care[id] || {}).fedDays || 0) < FULL()).length;
  const SURPRISE_EVERY = 15, BONUS_EVERY = 8; // questions plus dures : surprises et bonus plus fréquents
  PET.gx = { drop: null, n20: 0, n40: 0, ...(PET.gx || {}) };
  const baseGood = goodAnswer;
  goodAnswer = function () {
    const out = baseGood(); try {
      const tg = DAILY.todayGood || 0, gx = PET.gx, msg = [];
      // 1) plus de plafond : après les 10 croquettes du jour, toujours 1 croquette toutes les 5 bonnes réponses
      if (tg > KIB_EVERY * KIB_DAY && tg % KIB_EVERY === 0) { DAILY.kibbles = (DAILY.kibbles || 0) + 1; out.kibble = true; }
      // 2) le panier des parents : 1 fois par jour (dès 3 bonnes réponses), 1 croquette par enfant qui grandit encore
      const n = growing(), tk = todayKey(); if (tg >= 3 && gx.drop !== tk) { gx.drop = tk; if (n) { DAILY.kibbles = (DAILY.kibbles || 0) + n; msg.push(`🧺 Les parents ont déposé ${plural(n, "croquette")} à la garderie (1 par enfant qui grandit)`); } }
      // 3) toutes les 20 bonnes réponses : 1 croquette pour 3 enfants qui grandissent encore
      if (++gx.n20 >= BONUS_EVERY) { gx.n20 = 0; const b = Math.ceil(n / 3); if (b) { DAILY.kibbles = (DAILY.kibbles || 0) + b; msg.push(`🍪 +${plural(b, "croquette")} pour la garderie (${BONUS_EVERY} bonnes réponses)`); } }
      // 4) toutes les 40 bonnes réponses : un décor surprise
      if (++gx.n40 >= SURPRISE_EVERY) { gx.n40 = 0; const notYet = SURPRISES.filter(id => !bagN(id) && !PET.park.items.some(i => i.k === id)), id = pickOne(notYet.length ? notYet : SURPRISES); PET.park.bag[id] = bagN(id) + 1; out.surprise = id; msg.push(`🎁 Décor gagné : <b>${esc(PARC.byId[id].n)}</b> ! Pose-le depuis Garderie › Aménager le parc › Surprises`); }
      save(K_DAILY, DAILY); save(K_PET, PET); if (msg.length) setTimeout(() => toast(msg.join("<br>"), "ok"), 400);
    } catch (e) { console.warn("gamif", e); } return out;
  };
  const baseFeed = feed;
  feed = function (id) { const r = arguments.length ? baseFeed(id) : baseFeed(); if (r && !r.ok && /^Plus de croquette : encore demain/.test(r.msg || "")) r.msg = "Plus de croquette : chaque bonne réponse en donne (1 par horloge de la question), sans limite par jour !"; return r; };

  // ---------------------------------------------------------------- une ligne d'info dans la garderie
  function gxInfo() { try {
      if (!/^#\/garderie/.test(location.hash)) return; const sec = document.querySelector("#app section.card"); if (!sec || sec.querySelector(".gxinfo")) return;
      const n = growing(), p = document.createElement("p"); p.className = "small gxinfo";
      p.innerHTML = `${KIB} ${plural(DAILY.kibbles || 0, "croquette")} · ${plural(n, "enfant grandit", "enfants grandissent")} encore · panier des parents ${PET.gx.drop === todayKey() ? "reçu aujourd'hui ✔" : "dès 3 bonnes réponses aujourd'hui"} · bonus garderie dans ${plural(BONUS_EVERY - PET.gx.n20, "bonne réponse", "bonnes réponses")} · 🎁 décor surprise dans ${plural(SURPRISE_EVERY - PET.gx.n40, "bonne réponse", "bonnes réponses")}`;
      const h = sec.querySelector(".xpbar") || sec.querySelector("h2"); if (h) h.after(p);
    } catch (e) { console.warn("gamif", e); } }
  const baseRender = render;
  render = function () { baseRender(); gxInfo(); };
  window.addEventListener("hashchange", gxInfo); // app.js appelle aussi son propre render au changement de page

  // le parc a peut-être déjà été dessiné à l'ancienne taille : on le redessine
  PK.bg = null; PK.z = 0; PK.x = PK.W / 2; PK.y = PK.H / 2; if (/^#\/garderie/.test(location.hash)) render(); else gxInfo();
  });
})();
