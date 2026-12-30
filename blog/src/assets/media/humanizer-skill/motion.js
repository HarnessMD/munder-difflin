/* Bright coded scenes for "Humanizer skill: cut the frills, keep the facts". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88", PALE = "#FFF3D2";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const S = { stroke: INK, "stroke-width": 2.5 };
  const head = (p, s) => txt(p, 48, 66, s, { "font-size": 22, "font-weight": 500, fill: MUTE });
  const box = (p, x, y, w, h, fill = "#fff", rx = 14, a = {}) => el("rect", Object.assign({ x, y, width: w, height: h, rx, fill }, S, a), p);
  const pill = (p, cx, y, w, s, fill = MINT, a = {}) => {
    const g = el("g", a, p);
    el("rect", Object.assign({ x: cx - w / 2, y, width: w, height: 48, rx: 24, fill }, S), g);
    txt(g, cx, y + 31, s, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    return g;
  };
  const tag = (p, cx, y, s, fill = YEL, a = {}) => {
    const w = 22 + s.length * 9.6, g = el("g", a, p);
    el("rect", { x: cx - w / 2, y, width: w, height: 30, rx: 15, fill, stroke: INK, "stroke-width": 2 }, g);
    txt(g, cx, y + 21, s, { "text-anchor": "middle", "font-size": 16, "font-weight": 700 });
    return g;
  };
  const tick = (p, cx, cy, r = 18) => {
    const g = el("g", {}, p);
    const c = el("circle", Object.assign({ cx, cy, r, fill: SOFT }, S), g);
    const k = r / 18, d = `M${cx - 9 * k} ${cy + 1 * k} L${cx - 2 * k} ${cy + 8 * k} L${cx + 10 * k} ${cy - 7 * k}`;
    const t = el("path", { d, stroke: INK, "stroke-width": 3.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": 40, "stroke-dashoffset": 40 }, g);
    return { g, set(v) { c.setAttribute("fill", v > 0 ? MINT : SOFT); t.setAttribute("stroke-dashoffset", 40 * (1 - oc(cl(v)))); } };
  };
  /* a small office building; lit(k) fades its windows between pale (0) and yellow (1) */
  const building = (p, x, base, w, h, label, roof = BLUE) => {
    const g = el("g", {}, p), y = base - h, wins = [];
    el("path", Object.assign({ d: `M${x - 10} ${y} L${x + w / 2} ${y - 46} L${x + w + 10} ${y} Z`, fill: roof, "stroke-linejoin": "round" }, S), g);
    box(g, x, y, w, h, "#fff", 6);
    const cols = 3, rows = Math.max(2, Math.round((h - 80) / 56)), gw = (w - 40 - (cols - 1) * 14) / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) wins.push(el("rect", { x: x + 20 + c * (gw + 14), y: y + 20 + r * 52, width: gw, height: 36, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2 }, g));
    el("rect", Object.assign({ x: x + w / 2 - 17, y: base - 46, width: 34, height: 46, rx: 4, fill: SOFT }, S), g);
    if (label) txt(g, x + w / 2, base + 34, label, { "text-anchor": "middle", "font-size": 20, "font-weight": 600 });
    el("path", Object.assign({ d: `M${x - 26} ${base} H${x + w + 26}`, "stroke-linecap": "round" }, S), g);
    return { g, x, y, w, h, base, lit(k) { wins.forEach((n) => n.setAttribute("fill", k > 0.5 ? YEL : SOFT)); g.setAttribute("opacity", 0.55 + 0.45 * cl(k)); } };
  };
  /* a folder with a tab */
  const folder = (p, x, y, w, h, fill, label, a = {}) => {
    const g = el("g", a, p);
    const body = el("path", Object.assign({ d: `M${x} ${y + 14} Q${x} ${y} ${x + 14} ${y} H${x + w * 0.38} L${x + w * 0.46} ${y + 20} H${x + w - 14} Q${x + w} ${y + 20} ${x + w} ${y + 34} V${y + h - 14} Q${x + w} ${y + h} ${x + w - 14} ${y + h} H${x + 14} Q${x} ${y + h} ${x} ${y + h - 14} Z`, fill, "stroke-linejoin": "round" }, S), g);
    const t = label ? txt(g, x + w / 2, y + h / 2 + 18, label, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 }) : null;
    return { g, body, t, fill(c) { body.setAttribute("fill", c); } };
  };
  /* a paper card with two lines */
  const card = (p, w = 92, h = 60) => {
    const g = el("g", {}, p);
    box(g, 0, 0, w, h, "#fff", 8);
    el("path", { d: `M12 20 H${w - 14}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
    el("path", { d: `M12 36 H${w - 34}`, stroke: MUTE, "stroke-width": 3, "stroke-linecap": "round" }, g);
    return { g, at(x, y, r = 0) { g.setAttribute("transform", `translate(${x} ${y}) rotate(${r} ${w / 2} ${h / 2})`); } };
  };
  /* a calendar leaf */
  const leaf = (p, x, y, s, w = 64, fill = "#fff") => {
    const g = el("g", {}, p);
    const r = box(g, x, y, w, w, fill, 10);
    el("path", { d: `M${x} ${y + 18} H${x + w}`, stroke: INK, "stroke-width": 2.5 }, g);
    el("rect", { x, y, width: w, height: 18, rx: 9, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
    const t = txt(g, x + w / 2, y + w - 14, s, { "text-anchor": "middle", "font-family": MONO, "font-size": w > 70 ? 22 : 20, "font-weight": 700 });
    return { g, r, t };
  };
  /* make a group a real control: mouse, touch, Enter and Space */
  const hit = (g, label, fn, ring) => {
    if (ring) el("rect", { class: "mg-ring", x: ring[0], y: ring[1], width: ring[2], height: ring[3], rx: 14, fill: "none", stroke: BLUE, "stroke-width": 4 }, g);
    g.classList.add("mg-hit"); g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", label);
    g.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* the whole scene as one control, laid over everything drawn so far */
  const cover = (svg, label, fn) => { const g = el("g", {}, svg); el("rect", { width: 800, height: 600, fill: "#fff", "fill-opacity": 0 }, g); hit(g, label, fn, [5, 5, 790, 590]); return g; };
  const titleCard = (svg, kicker, l1, l2, sub) => {
    el("rect", Object.assign({ x: 64, y: 52, width: 40 + kicker.length * 12, height: 42, rx: 21, fill: YEL }, S), svg);
    txt(svg, 84 + kicker.length * 6, 80, kicker, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    txt(svg, 64, 208, l1, { "font-family": MONO, "font-size": 46, "font-weight": 700 });
    if (l2) txt(svg, 64, 268, l2, { "font-family": MONO, "font-size": 46, "font-weight": 700 });
    el("path", { d: `M68 ${l2 ? 300 : 240} H250`, stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
    txt(svg, 64, l2 ? 362 : 302, sub, { "font-size": 26, "font-weight": 500, fill: MUTE });
  };
  const SC = {};

  /* ---- a conveyor with three stations and a parcel ---- */
  const conveyor = (svg, y, names) => {
    el("path", { d: `M70 ${y} H730`, stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    for (let x = 90; x <= 710; x += 62) el("circle", { cx: x, cy: y + 16, r: 8, fill: SOFT, stroke: INK, "stroke-width": 2 }, svg);
    const st = names.map((s, i) => {
      const x = 200 + i * 200, g = el("g", {}, svg);
      const r = box(g, x - 82, y - 190, 164, 70, "#fff", 16);
      txt(g, x, y - 146, s, { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      el("path", { d: `M${x} ${y - 120} V${y - 74}`, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 6" }, g);
      return { x, r };
    });
    const parcel = el("g", {}, svg);
    box(parcel, -32, -56, 64, 54, YEL, 8);
    el("path", { d: "M0 -56 V-2 M-32 -34 H32", stroke: INK, "stroke-width": 2.5 }, parcel);
    return (t, t0, t1) => {
      const x = lerp(60, 740, seg(t, t0, t1));
      parcel.setAttribute("transform", `translate(${x} ${y - 4})`);
      st.forEach((s) => s.r.setAttribute("fill", x > s.x ? MINT : "#fff"));
    };
  };
  /* ---- shared by the scenes below ---- */
  const at = (n, a) => { for (const k in a) n.setAttribute(k, a[k]); return n; };
  const see = (n, k) => n.setAttribute("opacity", cl(k));
  const move = (n, x, y, r = 0, s = 1) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const bk = (x) => { x = cl(x); return 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
  const ln = (p, d, a = {}) => el("path", Object.assign({ d, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, a), p);
  const restart = (svg, api) => cover(svg, "Restart the animation", () => api.seek(0));
  /* a label in a rounded box, sized to its own text; an = s, m or e */
  const chip = (p, x, cy, s, o = {}) => {
    const { fill = "#fff", size = 20, an = "m", mono = 0, h = size * 2, pad = size * 0.8, rx = h / 2 } = o;
    const g = el("g", {}, p), r = el("rect", { fill, stroke: INK, "stroke-width": 2 }, g);
    const t = txt(g, 0, 0, s, { "font-size": size, "font-weight": 700, "font-family": mono ? MONO : SANS });
    const w = t.getComputedTextLength() + pad * 2, x0 = an === "s" ? x : an === "e" ? x - w : x - w / 2;
    at(r, { x: x0, y: cy - h / 2, width: w, height: h, rx }); at(t, { x: x0 + pad, y: cy + size * 0.35 });
    return { g, r, t, w, x: x0 };
  };
  /* a round faced helper: two eyes and a mouth */
  const bot = (p, x, y, w, fill = LIL) => {
    const g = el("g", {}, p), u = w / 60;
    ln(g, `M${x} ${y - 30 * u} V${y - 42 * u}`); el("circle", { cx: x, cy: y - 45 * u, r: 4.5 * u, fill: YEL, stroke: INK, "stroke-width": 2 }, g);
    const f = box(g, x - 30 * u, y - 30 * u, w, 52 * u, fill, 16 * u);
    [-11, 11].forEach((d) => el("circle", { cx: x + d * u, cy: y - 6 * u, r: 4 * u, fill: INK }, g));
    ln(g, `M${x - 8 * u} ${y + 8 * u} Q${x} ${y + 14 * u} ${x + 8 * u} ${y + 8 * u}`);
    return { g, f };
  };
  /* a magnifying glass, lens centred on 0 0 */
  const glass = (p, r, fill = SKY) => {
    const g = el("g", {}, p), a = r * 0.72;
    ln(g, `M${a} ${a} L${a + r * 0.95} ${a + r * 0.95}`, { "stroke-width": r * 0.34 });
    el("circle", { r, fill, "fill-opacity": 0.45, stroke: INK, "stroke-width": 4 }, g);
    ln(g, `M${-r * 0.58} ${-r * 0.2} Q${-r * 0.48} ${-r * 0.56} ${-r * 0.12} ${-r * 0.64}`, { stroke: "#fff", "stroke-width": 4 });
    return g;
  };
  /* the kit's tick, drawn at its own size and then scaled, so its dash always hides the whole stroke */
  const tickAt = (p, x, y, r) => tick(el("g", { transform: `translate(${x} ${y}) scale(${r / 18})` }, p), 0, 0);
  /* the office cast, as the app draws them (src/renderer/src/scene/office/portraitArt.ts, MIT), front frame 18 by 32 */
  const CAST = {"pam":{"p":["#26222e","#784c2a","#925d33","#52341d","#ffddbd","#f7c9aa","#d49e7e","#a87052","#362830","#fcfaf8","#2e262a","#faf8f4","#eb958c","#9e5650","#ecaec0","#a07683","#f4f2ee","#363846","#252630","#2c2830"],"r":["..................","...aaaaaaaaaaaa...","..abcccccbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..",".abbbebbffbbgbbba.",".abbbhgfffghgbbba.",".abbbiifffiiibbba.",".abbbjkfffjlgbbba.",".abbbeffffffgbbba.",".abbbeffgfffgbbba.",".abbbmfggfffmbbba.",".abbbfnffffngbbba.",".abbbffnnnnfgbbba.",".abbbffffffffbbba.",".abbbffgggggfbbba.",".abbbaafffgaabbba.",".abbbopggggpobbba.","..abboooqqooobba..","..apooooqqoooppa..","..apooooqqoooppa..","..apooooqqoooppa..","..apooooqqoooppa..","..apooooqqoooppa..","...aarrsaarrsaa...","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....atttaattta...."]},"jim":{"p":["#26222e","#704929","#5c3c22","#ffddbd","#a87052","#f7c9aa","#d49e7e","#faf8f4","#2e262a","#9e5650","#acc4e0","#758598","#788296","#363846","#252630","#2c2830"],"r":["..................","....aaaaaaaaaa....","...abbbbbbbbbba...","..acccccccccccca..","..acccccccccccca..","..acccccccccccca..","..accdcbbbccccca..","..acceeffcccgcca..","..accdffffffgcca..","..affhifffihgffa..","..affdffffffgffa..","..agfdffgfffgfga..","...afffggfffgfa...","...affjffffjgfa...","...afffjjjjfgfa...","...affffffffffa...","....affgggggfa....","....aaafffgaaa....","...akklgggglkka...","..akkkklmmlkkkka..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","...aannoaannoaa...","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....apppaapppa...."]},"kevin":{"p":["#26222e","#f7c9aa","#ffddbb","#cba58b","#ffddbd","#271e14","#3a2c1e","#d49e7e","#a87052","#faf8f4","#2e262a","#9e5650","#6e8cb4","#4b5f7a","#363846","#252630","#2c2830"],"r":["..................","......aaaaaa......",".....abcccbba.....","....adccbbbbda....","...abbbbbbbbbda...","...aabeebbbbbaa...","..afgebbbbbbhgfa..","..afgiibbbiihgfa..","..afgebbbbbbhgfa..","..afgjkbbbkjhgfa..","..afgebbbbbbhgfa..","..abbebbhbbbhbba..","..abbbbhhbbbhbba..","..abbbbbbbbbhbba..","..abbbbllllbhbba..","..ahbbbbbbbbbbha..","...aabbhhhhbbaa...","...aaabhbbhbaaa...","..ammmhhhhhhmmma..",".ammmmmmnmmmmmmma.",".anmmmmmmmmmmmnna.",".anmmmmmnmmmmmnna.",".anmmmmmmmmmmmnna.",".anmmmmmmmmmmmnna.",".anmmmmmmmmmmmnna.","..aaaoopaaoopaaa..","....aoopaaoopa....","....aoopaaoopa....","....aoopaaoopa....","....aoopaaoopa....","....aoopaaoopa....","....aqqqaaqqqa...."]},"dwight":{"p":["#26222e","#4e3b22","#40301c","#2c2113","#f7c9aa","#ffddbd","#d49e7e","#a87052","#ecf0f6","#3c363e","#faf8f4","#2e262a","#9e5650","#b89b3e","#7d692a","#78522e","#363846","#252630","#2c2830"],"r":["..................","....aaaaaaaaaa....","...abbbbbbbbbba...","..acbbdeeeeeccca..","..acccdeeeeeccca..","..acccdeceeeccca..","..accfeeeeeegcca..","..accfheeehegcca..","..acijjjjijjjcca..","..ajjkljejlkjjea..","..aeejjeeejjgeea..","..agefeegeeegega..","...aeeeggeeegea...","...aeeeeeeeegea...","...aeeemmmmegea...","...aeeeeeeeeeea...","....aeegggggea....","....aaaeeegaaa....","...annoggggonna...","..annnnopponnnna..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","...aaqqraaqqraa...","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....asssaasssa...."]},"angela":{"p":["#26222e","#ba9a5a","#e3bc6e","#ffddbd","#f7c9aa","#d49e7e","#a87052","#362830","#fcfaf8","#2e262a","#faf8f4","#9e5650","#9692aa","#666374","#ebe9e2","#363846","#252630","#2c2830"],"r":[".......aaaa.......","......abbbba......","....aaabbbbaaa....","...acccccccccca...","..abbbbbbbbbbbba..","...abbbbbbbbbba...","...abdbbeebbfba...","...abdgeeegefba...","...abgheeehghba...","..aeeijeeeikfeea..","..aeedeeeeeefeea..","..afedeefeeefefa..","...aeeeffeeefea...","...aeeeeeeeefea...","...aeeleeeelfea...","...aeeelllleeea...","....aeefffffea....","....aaaeeefaaa....","...ammnffffnmma...","..ammmmmoommmmma..","..anmmmmoommmnna..","..anmmmmoommmnna..","..anmmmmoommmnna..","..anmmmmoommmnna..","..anmmmmoommmnna..","...aappqaappqaa...","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....arrraarrra...."]},"stanley":{"p":["#26222e","#3c3630","#292521","#785038","#8e6246","#5e3e2a","#402a1c","#ecf0f6","#3c363e","#faf8f4","#2e262a","#9e5650","#967856","#66523a","#784e34","#363846","#252630","#2c2830"],"r":["..................","..................","..................","...aaaaaaaaaaaa...","..abccccccccccba..","..abbbddddddbbba..","..abbeddddddfbba..","..abbggdddggfbba..","..abhiiiihiiibba..","..aiijkidikjiiba..","..addiidddiifdda..","..addeddfdddfdda..","..adddbffdbdfdda..","..adddbbbbbdfdda..","..addddlllldfdda..","..afddddddddddfa..","...aaddffffddaa...","...aaadfddfdaaa...","..ammmffffffmmma..",".ammmmmnoonmmmmma.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.","..aaappqaappqaaa..","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....arrraarrra...."]},"oscar":{"p":["#26222e","#221b16","#1c1612","#130f0c","#e8b688","#d6a274","#b07e56","#8a5c3c","#faf8f4","#2e262a","#9e5650","#7a3c4a","#532932","#363846","#252630","#2c2830"],"r":["..................","....aaaaaaaaaa....","...abbbbbbbbbba...","..acbbdcccccccca..","..acccdcccccccca..","..acccdcccccccca..","..acceffffffgcca..","..acchhfffhhgcca..","..acceffffffgcca..","..affijfffjigffa..","..affeffffffgffa..","..agfeffgfffgfga..","...afffggfffgfa...","...affkffffkgfa...","...afffkkkkfgfa...","...affffffffffa...","....affgggggfa....","....aaafffgaaa....","...allmggggmlla...","..alllllllllllla..","..amlllllllllmma..","..amlllllllllmma..","..amlllllllllmma..","..amlllllllllmma..","..amlllllllllmma..","...aannoaannoaa...","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....apppaapppa...."]},"phyllis":{"p":["#26222e","#efc686","#c4a26e","#ffddbd","#f7c9aa","#a87052","#d49e7e","#ecf0f6","#3c363e","#fcfaf8","#2e262a","#faf8f4","#9e5650","#caa0c0","#f6c3ea","#896d83","#363846","#252630","#2c2830"],"r":["..................",".....a.a.a.a......","....ababababaa....","...acccccccccca...","..acccccccccccca..","..acccccccccccca..","..accdcceecccca...","..accfgeeegfgca...","...ahiiiihiiiea...","..aiijkieijliiea..","..aeeiieeeiigeea..","..aeedeegeeegeea..","..aeeeeggeeegeea..","..aeeemeeeemgeea..","..aeeeemmmmegeea..","..ageeeeeeeeeega..","...aaeeggggeeaa...","...aaaegeegeaaa...","..annnggggggnnna..",".annnoooggooonnna.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.","..aaaqqraaqqraaa..","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....asssaasssa...."]},"ryan":{"p":["#26222e","#33271d","#2a2018","#ffddbd","#f7c9aa","#d49e7e","#a87052","#faf8f4","#2e262a","#9e5650","#3a3a44","#27272e","#eeeeec","#31313d","#282832","#1b1b1f","#2c2830"],"r":[".......a...a......",".....aabaaaba.....","....abbabbbaba....","...acccccccccca...","..acccccccccccca..","...acccccccccca...","...acdcceeccfca...","...acggeeeggfca...","...aedeeeeeefea...","..aeehieeeihfeea..","..aeedeeeeeefeea..","..afedeefeeefefa..","...aeeeffeeefea...","...aeeeeeeeefea...","...aeeejjjjefea...","...aeeeeeeeeeea...","....aeefffffea....","....aaaeeefaaa....","...akkkffffkkka...","..akkklmnomlkkka..","..alkkkloolkklla..","..alkkkkookkklla..","..alkkkkookkklla..","..alkkkkookkklla..","..alkkkkookkklla..","...aallpaallpaa...","....allpaallpa....","....allpaallpa....","....allpaallpa....","....allpaallpa....","....allpaallpa....","....aqqqaaqqqa...."]},"kelly":{"p":["#26222e","#181216","#1d161b","#100c0f","#e8b688","#d6a274","#b07e56","#8a5c3c","#362830","#fcfaf8","#2e262a","#faf8f4","#eb958c","#9e5650","#d45a9e","#ff6ec1","#903d6b","#363846","#252630","#2c2830"],"r":["..................","...aaaaaaaaaaaa...","..abcccccbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..","..abbebbffbbgbba..","..abbhgfffghgbba..","..abbiifffiiibba..","..abbjkfffjlgbba..","..abbeffffffgbba..","..abbeffgfffgbba..","..abbmfggfffmbba..","..abbfnffffngbba..","..abbffnnnnfgbba..","..abbffffffffbba..","..abbffgggggfbba..","..abbaafffgaabba..","..abbooggggoobba..","..abbpppggpppbba..","..abboooooooobba..","..abboooooooobba..","..aqoooooooooqqa..","..aqoooooooooqqa..","..aqoooooooooqqa..","...aarrsaarrsaa...","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....atttaattta...."]}};
  /* the Grok mark (as the app ships it) and the Meta mark (Simple Icons, CC0), rasterised at 28 px. Marks belong to their owners. */
  const MARKS = {"grok":["......................#",".......#########.....#.",".....############...##.","....############...##..","...#####..........###..","...###...........####..","..####..........#####..","..###..........######..",".###..........##..###..",".###.........##....###.",".###........##.....###.",".###.......#.......###.",".###......#........###.",".###...............##..","..###.............###..","..###.............###..","..####...........###...","..###...........####...","..##....#.....#####....",".##...############.....",".#....##########.......","#........#####........."],"meta":[".....######......######.....","....########....########....","...##########..####..####...","..####....#######......###..","..###......#####.......###..",".####.......####........###.",".###........####........###.",".###........#####........###","###........#######.......###","###.......###..###.......###","###.......###..####......###","###......###....####.....###","###.....####....####.....###","###.....###......####....###","####...####.......####...###",".#########........#########.",".########..........########.","..######............######.."]};
  /* ---- pixel office kit: art is painted on a small canvas and scaled up by whole pixels ---- */
  const PXK = 3, AW = 320, AH = 180, OUTL = "#26222E";
  const pxCanvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; return { c, g }; };
  const pxPaint = (g) => {
    const F = Math.floor;
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(F(x), F(y), F(w), F(h)); };
    const P = (x, y, c) => R(x, y, 1, 1, c);
    const box = (x, y, w, h, fill, line) => { R(x, y, w, h, line || OUTL); if (fill) R(x + 1, y + 1, w - 2, h - 2, fill); };
    const rbox = (x, y, w, h, fill, line) => { R(x + 1, y, w - 2, h, line || OUTL); R(x, y + 1, w, h - 2, line || OUTL); if (fill) R(x + 1, y + 1, w - 2, h - 2, fill); };
    const vgrad = (x, y, w, h, a, b, steps = 8) => { const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16)); for (let s = 0; s < steps; s++) { const k = s / (steps - 1); R(x, y + (h * s) / steps, w, Math.ceil(h / steps) + 1, `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`); } };
    const rows = (x, y, rs, col) => rs.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === "#") P(x + i, y + j, typeof col === "function" ? col(i, j, r.length, rs.length) : col); });
    const agent = (name, x, y, n) => { const s = CAST[name]; for (let j = 0; j < n; j++) { const r = s.r[j]; for (let i = 0; i < r.length; i++) if (r[i] !== ".") { const k = r.charCodeAt(i), ix = k >= 97 ? k - 97 : k - 65 + 26; P(x + i, y + j, s.p[ix]); } } };
    return { R, P, box, rbox, vgrad, rows, agent, F };
  };

  /* the vendor marks, as faithful small pixel versions */
  const pxMark = (K, kind, cx, cy) => {
    const { R, P, rows, F } = K;
    if (kind === "claude") {
      /* the Claude spark: uneven rays round a small core, in Anthropic's own coral */
      const C = "#D97757", rays = [[-90, 13], [-57, 11], [-25, 13], [8, 11], [40, 13], [72, 12], [104, 13], [136, 11], [168, 13], [200, 12], [232, 12]];
      rays.forEach(([a, L]) => { const r = (a * Math.PI) / 180; for (let s = 0; s <= L; s += 0.5) { const x = cx + Math.cos(r) * s, y = cy + Math.sin(r) * s, w = s < L - 1.5 ? 2 : 1; R(F(x - w / 2 + 0.5), F(y - w / 2 + 0.5), w, w, C); } });
      for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (x * x + y * y <= 5) P(cx + x, cy + y, C);
      return;
    }
    if (kind === "grok") {
      const m = MARKS.grok, w = m[0].length, h = m.length, x0 = F(cx - w / 2), y0 = F(cy - h / 2);
      /* one pixel strokes in the slash are doubled so the mark holds at this size */
      const on = (i, j) => m[j] && m[j][i] === "#";
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (on(i, j)) { P(x0 + i, y0 + j, "#FFFFFF"); if (!on(i - 1, j) && !on(i + 1, j)) P(x0 + i - 1, y0 + j, "#FFFFFF"); }
      return;
    }
    if (kind === "meta") {
      /* the Meta infinity in Meta's two blues, darker at the left as in the mark's gradient */
      const m = MARKS.meta, w = m[0].length, h = m.length;
      rows(F(cx - w / 2), F(cy - h / 2), m, (i) => (i < w * 0.42 ? "#0064E0" : "#0082FB"));
    }
  };

  /* a hosted app as a screen on a stand, its mark on the screen */
  const APPS = {
    claude: { name: "Claude Duet", screen: "#F0EEE6", frame: "#3A3843" },
    grok: { name: "Grok Bot", screen: "#17161C", frame: "#3A3843" },
    meta: { name: "Meta Muse", screen: "#FFFFFF", frame: "#3A3843" },
  };
  const pxDevice = (K, kind, cx, top, foot) => {
    const { R, box, rbox } = K, a = APPS[kind], w = 50, h = 40, x = cx - w / 2;
    R(cx - 2, top + h, 4, foot - top - h - 2, "#4B4F5E"); R(cx - 1, top + h, 1, foot - top - h - 2, "#646979");
    rbox(cx - 9, foot - 3, 18, 3, "#4B4F5E");
    rbox(x, top, w, h, a.frame); R(x + 3, top + 3, w - 6, h - 6, a.screen);
    R(cx - 1, top + h - 2, 2, 1, "#FFC94F");
    pxMark(K, kind, cx, top + h / 2 - 0.5);
    return { cx, top, w, h };
  };

  /* the cable from an app into the office, with data running along it toward the office */
  const pxCable = (K, pts, t, seed) => {
    const { R, P, F } = K, seg = [];
    let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; R(Math.min(x0, x1) - 1, Math.min(y0, y1) - 1, Math.abs(x1 - x0) + 2, Math.abs(y1 - y0) + 2, OUTL); }
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; if (y0 === y1) R(Math.min(x0, x1), y0 - 1, Math.abs(x1 - x0), 1, "#4A4855"); else R(x0 - 1, Math.min(y0, y1), 1, Math.abs(y1 - y0), "#4A4855"); }
    const at = (s) => { for (let i = 0; i < seg.length; i++) { if (s <= seg[i]) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], k = seg[i] ? s / seg[i] : 0; return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]; } s -= seg[i]; } return pts[pts.length - 1]; };
    for (let n = 0; n < 3; n++) { const s = ((t * 22 + seed * 9 + (n * L) / 3) % L + L) % L, [x, y] = at(s); R(F(x) - 1, F(y) - 1, 2, 2, "#FFC94F"); P(F(x) - 1, F(y) - 1, "#FFE9A0"); }
  };

  /* the office: one building, three agents at their desks upstairs */
  const pxOffice = (K, t, cast) => {
    const { R, P, box, rbox, vgrad, agent } = K, ox = 108, ow = 104, top = 34, base = 148;
    R(ox, top, ow, base - top, "#EBCB9C");
    for (let y = top + 4; y < base; y += 5) { R(ox, y, ow, 1, "#DDB886"); for (let x = ox + ((y / 5) % 2 ? 4 : 0); x < ox + ow; x += 9) R(x, y - 4, 1, 4, "#DDB886"); }
    R(ox, top, 1, base - top, OUTL); R(ox + ow - 1, top, 1, base - top, OUTL); R(ox + 1, top, 3, base - top, "#F6DCAE");
    R(ox - 3, top - 8, ow + 6, 9, "#7A5638"); R(ox - 3, top - 8, ow + 6, 1, OUTL); R(ox - 3, top - 7, ow + 6, 2, "#A37853"); R(ox - 3, top, ow + 6, 1, "#5E4430"); R(ox - 3, top - 8, 1, 9, OUTL); R(ox + ow + 2, top - 8, 1, 9, OUTL);
    for (let x = ox; x < ox + ow; x += 8) R(x + 2, top - 3, 4, 2, "#5E4430");
    /* roof sign posts; the sign's words are crisp text laid on top */
    R(ox + 26, top - 18, 2, 10, "#5E4430"); R(ox + ow - 28, top - 18, 2, 10, "#5E4430");
    /* upstairs: three windows, an agent at each desk */
    cast.forEach((name, i) => {
      const wx = ox + 8 + i * 32, wy = top + 10, ww = 26, wh = 38;
      box(wx - 1, wy - 1, ww + 2, wh + 2, "#7A5638"); vgrad(wx + 1, wy + 1, ww - 2, wh - 2, "#FFF1D2", "#F6D49E", 6);
      R(wx + 1, wy + 1, ww - 2, 7, "#E9D3B0"); for (let y = wy + 1; y < wy + 8; y += 2) R(wx + 1, y, ww - 2, 1, "#D9BE96");
      const bob = Math.sin(t * 9 + i * 2) > 0.6 ? 1 : 0;
      agent(name, wx + 4, wy + 9 + bob, 22 - bob);
      if (i !== 1) { const bx = wx + 15, by = wy + 1, k = Math.floor(t * 3 + i) % 3; rbox(bx, by, 12, 8, "#FFFFFF"); P(bx + 2, by + 8, OUTL); P(bx + 3, by + 8, "#FFFFFF"); P(bx + 3, by + 9, OUTL);
        if (i === 0) [0, 1, 2].forEach((d) => R(bx + 3 + d * 3, by + 3, 2, 2, d === k ? "#26222E" : "#B8BEC6")); else { P(bx + 3, by + 4, "#3F8F5E"); P(bx + 4, by + 5, "#3F8F5E"); P(bx + 5, by + 4, "#3F8F5E"); P(bx + 6, by + 3, "#3F8F5E"); P(bx + 7, by + 2, "#3F8F5E"); P(bx + 5, by + 5, "#3F8F5E"); } }
      /* desk and the back of a laptop */
      R(wx + 1, wy + 30, ww - 2, 2, "#DDB98D"); R(wx + 1, wy + 32, ww - 2, wh - 33, "#A37853");
      box(wx + 7, wy + 24, 12, 7, "#8E949E"); R(wx + 8, wy + 25, 10, 1, "#B8BEC6"); P(wx + 13, wy + 27, "#FFC94F");
      R(wx - 3, wy + wh + 1, ww + 6, 2, "#F6DCAE"); R(wx - 3, wy + wh + 3, ww + 6, 1, "#B9976F");
    });
    R(ox + 1, top + 54, ow - 2, 5, "#D9B486"); R(ox + 1, top + 54, ow - 2, 1, "#F6DCAE"); R(ox + 1, top + 58, ow - 2, 1, "#B9976F");
    /* ground floor: two windows and the door */
    [[ox + 8, 0], [ox + ow - 38, 1]].forEach(([wx, k]) => {
      box(wx - 1, top + 67, 32, 32, "#7A5638"); R(wx + 1, top + 69, 28, 28, "#F4E4C6"); R(wx + 1, top + 69, 28, 7, "#EAD2A8"); R(wx + 1, top + 88, 28, 9, "#CDA173");
      R(wx + 15, top + 69, 2, 28, "#7A5638");
      if (k) { box(wx + 4, top + 78, 7, 10, "#9FD3F2"); box(wx + 4, top + 87, 7, 10, "#E9EEF2"); R(wx + 20, top + 80, 7, 2, "#A37853"); R(wx + 21, top + 76, 2, 4, "#4F9FD9"); R(wx + 24, top + 77, 2, 3, "#FFC94F"); }
      else { R(wx + 4, top + 80, 8, 2, "#A37853"); R(wx + 5, top + 76, 2, 4, "#3F8F5E"); R(wx + 8, top + 77, 2, 3, "#4F9FD9"); box(wx + 20, top + 84, 7, 6, "#83603F"); R(wx + 21, top + 79, 5, 5, "#5E9A2E"); P(wx + 19, top + 80, "#5E9A2E"); P(wx + 26, top + 78, "#5E9A2E"); }
      R(wx - 3, top + 99, 36, 2, "#F6DCAE"); R(wx - 3, top + 101, 36, 1, "#B9976F");
    });
    const dx = ox + ow / 2 - 9; box(dx, top + 70, 18, base - top - 70, "#7A5638"); R(dx + 2, top + 72, 14, base - top - 72, "#A37853"); vgrad(dx + 4, top + 75, 10, 20, "#FFE9C2", "#F2C68A", 4); R(dx + 13, top + 100, 2, 3, "#FFC94F");
    R(ox, base - 4, ow, 4, "#C9A57A"); R(ox, base - 4, ow, 1, "#F6DCAE");
    return { ox, ow, top, base };
  };

  /* a socket on the office wall where a cable plugs in */
  const pxSocket = (K, x, y) => { K.rbox(x - 3, y - 3, 7, 7, "#E9EEF2"); K.R(x - 1, y - 1, 1, 2, OUTL); K.R(x + 1, y - 1, 1, 2, OUTL); };

  /* the street the office stands on */
  const pxStreet = (K, t) => {
    const { R, P, vgrad, rbox } = K;
    vgrad(0, 0, AW, 150, "#BFDDF2", "#EEF3EE", 10);
    /* a pale town far off */
    [[0, 112, 26, 38], [24, 100, 20, 50], [44, 118, 30, 32], [230, 104, 24, 46], [252, 116, 30, 34], [282, 96, 22, 54], [302, 112, 18, 38]].forEach(([x, y, w, h]) => { R(x, y, w, h, "#DCE2EE"); for (let j = y + 4; j < y + h - 4; j += 7) for (let i = x + 3; i < x + w - 3; i += 6) R(i, j, 2, 3, "#EEF1F7"); });
    /* two slow clouds */
    [[40, 22, 0], [250, 14, 1]].forEach(([x, y, k]) => { const dx = ((t * 3 + k * 40) % 30) - 15, cx = x + dx; [[8, 6, 6], [18, 4, 8], [29, 6, 6], [36, 8, 4]].forEach(([dx, dy, r]) => pxDisc(K, cx + dx, y + dy, r, "#FFFFFF")); R(cx + 3, y + 10, 36, 4, "#FFFFFF"); R(cx + 4, y + 13, 34, 1, "#DCE8F2"); });
    /* sidewalk and road */
    R(0, 148, AW, 14, "#E6D3B3"); for (let x = 0; x < AW; x += 20) { R(x, 148, 1, 14, "#CDB896"); R(x + 1, 149, 1, 12, "#F2E4CA"); } R(0, 148, AW, 1, "#F6EAD4");
    R(0, 162, AW, 2, "#B8A27E"); R(0, 164, AW, 16, "#6E6A7A"); for (let x = 6; x < AW; x += 28) R(x, 171, 12, 1, "#E8E2D6");
  };

  /* a small street tree and a lamp, for the edges */
  const pxDisc = (K, cx, cy, r, c) => { for (let dy = -r; dy <= r; dy++) { const hw = Math.floor(Math.sqrt((r + 0.5) * (r + 0.5) - dy * dy)); K.R(cx - hw, cy + dy, hw * 2 + 1, 1, c); } };
  const pxTree = (K, x, y) => { const { R } = K; R(x - 1, y - 24, 3, 24, "#83603F"); R(x, y - 24, 1, 24, "#A37853");
    [[0, -40, 13], [-9, -32, 9], [9, -31, 9]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, y + dy, r + 1, OUTL));
    [[0, -40, 13], [-9, -32, 9], [9, -31, 9]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, y + dy, r, "#5E9A2E"));
    [[-3, -44, 6], [-10, -34, 4], [6, -35, 4]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, y + dy, r, "#7DB548"));
    R(x - 6, y, 13, 1, "#CDB896"); };
  const pxLamp = (K, x, y) => { const { R, P } = K; R(x, y - 46, 2, 46, "#3A3448"); R(x - 3, y - 50, 8, 4, "#3A3448"); R(x - 2, y - 46, 6, 1, "#FFE9A8"); };

  /* a hero: paints the art, scales it by whole pixels, lays crisp words on top */
  const pxHero = (svg, o) => {
    const art = pxCanvas(AW, AH), big = pxCanvas(AW * PXK, AH * PXK), im = el("image", { x: 0, y: 0, width: AW * PXK, height: AH * PXK, preserveAspectRatio: "none" }, svg);
    let last = -1;
    const draw = (t) => {
      const K = pxPaint(art.g);
      pxStreet(K, t); pxTree(K, 11, 148); pxLamp(K, 306, 150);
      const O = pxOffice(K, t, o.cast), L = [];
      o.apps.forEach(([kind, where]) => {
        if (where === "left") { const d = pxDevice(K, kind, 54, 78, 150); L.push([kind, d]); pxSocket(K, O.ox - 1, 138); pxCable(K, [[54, 147], [54, 155], [O.ox - 6, 155], [O.ox - 6, 138], [O.ox - 3, 138]], t, 0); }
        if (where === "right") { const d = pxDevice(K, kind, 266, 78, 150); L.push([kind, d]); pxSocket(K, O.ox + O.ow, 138); pxCable(K, [[266, 147], [266, 155], [O.ox + O.ow + 5, 155], [O.ox + O.ow + 5, 138], [O.ox + O.ow + 3, 138]], t, 1); }
        if (where === "front") { pxSocket(K, 192, 143); pxCable(K, [[160, 157], [192, 157], [192, 146]], t, 2); const d = pxDevice(K, kind, 160, 106, 160); L.push([kind, d]); }
      });
      big.g.clearRect(0, 0, big.c.width, big.c.height); big.g.drawImage(art.c, 0, 0, big.c.width, big.c.height);
      im.setAttribute("href", big.c.toDataURL("image/png"));
      return L;
    };
    const devs = draw(o.t0 || 3);
    /* crisp words: the roof sign, each app's name, the title */
    const plate = (cx, cy, s, size, fill = "#FFFFFF", mono = 1) => { const c = chip(svg, cx, cy, s, { fill, size, mono, h: size * 1.9, rx: 6, pad: size * 0.6 }); c.r.setAttribute("stroke", OUTL); c.r.setAttribute("stroke-width", 3); return c; };
    plate(160 * PXK, 21 * PXK, "Munder Difflin", 22);
    devs.forEach(([kind, d]) => plate(d.cx * PXK, (d.top + d.h + 7) * PXK, APPS[kind].name, 19, "#FFFFFF", 0));
    plate(480, 506, o.title, 25, YEL);
    return (t) => { const f = Math.floor(t * 12); if (f !== last) { last = f; draw(t); } };
  };

  /* ---- pixel scenes: 200 by 150 art, 4 screen pixels to an art pixel, crisp words on top, 12 frames a second ---- */
  const PS = 4, SW = 200, SH = 150, GRN = "#3F8F5E", DUSK = "#6C8EF5";
  const pxStage = (svg, api, paint, words) => {
    const art = pxCanvas(SW, SH), big = pxCanvas(SW * PS, SH * PS);
    const im = el("image", { x: 0, y: 0, width: SW * PS, height: SH * PS, preserveAspectRatio: "none" }, svg);
    const top = el("g", {}, svg), upd = words ? words(top) : () => {};
    restart(svg, api);
    let last = -1;
    return (t) => {
      const f = Math.round(t * 12), q = f / 12;
      if (f !== last) { last = f; art.g.clearRect(0, 0, SW, SH); paint(pxPaint(art.g), q); big.g.clearRect(0, 0, big.c.width, big.c.height); big.g.drawImage(art.c, 0, 0, big.c.width, big.c.height); im.setAttribute("href", big.c.toDataURL("image/png")); }
      upd(q);
    };
  };
  /* a crisp word plate with an even dark border */
  const pl = (p, x, cy, s, o = {}) => { const size = o.size || 17, c = chip(p, x, cy, s, Object.assign({ size, h: size * 1.85, pad: size * 0.62, rx: 6 }, o)); c.r.setAttribute("stroke", OUTL); c.r.setAttribute("stroke-width", 2.5); return c; };
  /* a plate that moves: drawn round 0 0, placed with put() */
  const mpl = (p, s, o) => { const g = el("g", {}, p); const c = pl(g, 0, 0, s, o); return { g, c }; };
  const put = (g, x, y, sx = 1, sy = 1, r = 0) => g.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${sx} ${sy})`);
  const qb = (a, c, b, k) => [(1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * c[0] + k * k * b[0], (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * c[1] + k * k * b[1]];

  /* the room: warm wall, skirting, wooden floor */
  const pxRoom = (K, fy = 116, wall = ["#FBF4E6", "#F2E4CB"]) => {
    const { R, vgrad } = K;
    vgrad(0, 0, SW, fy, wall[0], wall[1], 8);
    for (let x = 7; x < SW; x += 14) R(x, 0, 1, fy - 5, "rgba(214,190,150,0.25)");
    R(0, fy - 5, SW, 5, "#E2CBA3"); R(0, fy - 5, SW, 1, "#FFF6E6"); R(0, fy, SW, 1, "#B9976F");
    R(0, fy + 1, SW, SH - fy - 1, "#D9B486");
    for (let y = fy + 7, k = 0; y < SH; y += 7, k++) R(0, y, SW, 1, "#C9A57A");
    for (let y = fy + 1, k = 0; y < SH; y += 7, k++) for (let x = (k % 2) * 17 + 5; x < SW; x += 34) R(x, y, 1, 6, "#C9A57A");
  };
  const pxDesk = (K, x, y, w, foot) => { const { R, box } = K; box(x, y, w, 4, "#DDB98D"); R(x + 1, y + 1, w - 2, 1, "#EED3AC"); box(x + 3, y + 3, 4, foot - y - 3, "#83603F"); box(x + w - 7, y + 3, 4, foot - y - 3, "#83603F"); box(x + w - 26, y + 3, 19, 12, "#A37853"); R(x + w - 18, y + 8, 4, 1, "#5E4430"); };
  const pxMon = (K, cx, top, w, h, scr, kind) => { const { R, rbox } = K, x = cx - w / 2; R(cx - 2, top + h, 4, 4, "#4B4F5E"); rbox(cx - 9, top + h + 3, 18, 3, "#4B4F5E"); rbox(x, top, w, h, "#3A3843"); R(x + 3, top + 3, w - 6, h - 6, scr); if (kind) pxMark(K, kind, cx, top + h / 2 - 0.5); return { x: x + 3, y: top + 3, w: w - 6, h: h - 6 }; };
  /* a desktop app window: grey title dots, the app's own screen colour, its mark */
  const pxWin = (K, kind, x, y, w, h, mark = 1) => { const { R, P, rbox } = K, a = APPS[kind]; rbox(x, y, w, h, "#FFFFFF"); R(x + 1, y + 1, w - 2, 7, "#E6E3EC"); R(x + 1, y + 8, w - 2, 1, OUTL); [0, 1, 2].forEach((i) => R(x + 4 + i * 4, y + 3, 2, 2, "#A9A4B4")); R(x + 1, y + 9, w - 2, h - 10, a.screen); if (mark) pxMark(K, kind, x + w / 2, y + 9 + (h - 10) / 2 - 0.5); return { x: x + 1, y: y + 9, w: w - 2, h: h - 10 }; };
  const pxPhone = (K, cx, top, w = 36, h = 58, scr = "#FFFFFF", kind = "meta") => { const { R, rbox } = K, x = cx - w / 2; rbox(x, top, w, h, "#2E2A38"); R(x + 2, top + 6, w - 4, h - 12, scr); R(cx - 4, top + 2, 8, 2, "#55516A"); R(cx - 4, top + h - 4, 8, 1, "#55516A"); if (kind) pxMark(K, kind, cx, top + 6 + (h - 12) / 2 - 0.5); return { x: x + 2, y: top + 6, w: w - 4, h: h - 12 }; };
  const pxTile = (K, kind, cx, cy, s = 38) => { K.rbox(cx - s / 2, cy - s / 2, s, s, APPS[kind].screen); K.R(cx - s / 2 + 1, cy + s / 2, s - 2, 1, "rgba(38,34,46,0.25)"); pxMark(K, kind, cx, cy - 0.5); };
  const pxBoard = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#A37853"); R(x + 1, y + 1, w - 2, 1, "#C29468"); box(x + 3, y + 3, w - 6, h - 6, "#FCFAF4"); box(x + 4, y + h - 1, w - 8, 3, "#83603F"); };
  const pxStand = (K, name, x, foot) => K.agent(name, x, foot - 32, 32);
  /* a straight run of pixels along a polyline, solid or dashed, drawn up to fraction k */
  const pxLine = (K, pts, col, k = 1, dash = 0, ph = 0) => {
    const { R, F } = K, seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    const at = (s) => { for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const u = seg[i] ? Math.min(1, s / seg[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } s -= seg[i]; } };
    const on = []; for (let s = 0; s <= L * cl(k); s += 1) if (!dash || ((((s + ph) % (dash * 2 + 3)) + dash * 2 + 3) % (dash * 2 + 3)) < dash) on.push(at(s).map(F));
    on.forEach(([x, y]) => R(x - 1, y - 1, 4, 4, OUTL)); on.forEach(([x, y]) => R(x, y, 2, 2, col));
    return at(L * cl(k));
  };
  const pxCloud = (K, cx, cy, lit) => { const D = [[0, 0, 12], [-14, 5, 8], [14, 5, 8], [-7, -6, 8], [8, -5, 7]]; D.forEach(([x, y, r]) => pxDisc(K, cx + x, cy + y, r + 1, OUTL)); D.forEach(([x, y, r]) => pxDisc(K, cx + x, cy + y, r, lit ? "#FFFFFF" : "#CBD3DE")); K.R(cx - 21, cy + 10, 43, 4, OUTL); K.R(cx - 20, cy + 9, 41, 4, lit ? "#FFFFFF" : "#CBD3DE"); if (lit) [[-24, -10], [26, -8], [0, -22], [-30, 6], [31, 10]].forEach(([x, y], i) => { K.R(cx + x, cy + y - 1, 1, 3, "#FFC94F"); K.R(cx + x - 1, cy + y, 3, 1, "#FFC94F"); }); };
  const pxTray = (K, x, y, w = 34) => { const { R, box } = K; box(x, y, w, 9, "#8E949E"); R(x + 1, y + 1, w - 2, 3, "#6E7480"); R(x + 1, y + 5, w - 2, 1, "#B8BEC6"); };
  const pxEnv = (K, x, y) => { const { box, P } = K; box(x, y, 16, 11, "#FFFFFF"); for (let i = 0; i < 7; i++) { P(x + 1 + i, y + 1 + Math.floor(i * 0.7), "#8E949E"); P(x + 14 - i, y + 1 + Math.floor(i * 0.7), "#8E949E"); } };
  const pxSwitch = (K, x, y, k) => { K.rbox(x, y, 22, 11, k > 0.5 ? GRN : "#B8BEC6"); K.rbox(x + 1 + Math.round(k * 11), y + 1, 9, 9, "#FFFFFF"); };
  const CUR = ["#", "##", "#.#", "#..#", "#...#", "#....#", "#.....#", "#......#", "#...####", "#.#.#", "##..#", "#...#", "....##"];
  const pxCursor = (K, x, y) => CUR.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== " " && !(r[i] === "." && (j === 12))) K.P(x + i, y + j, r[i] === "#" ? OUTL : "#FFFFFF"); });
  const TICK = ["..........##", ".........###", "........###.", "##.....###..", "###...###...", ".###.###....", "..#####.....", "...###......"];
  const pxTick = (K, x, y) => { TICK.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === "#") { K.R(x + i - 1, y + j - 1, 3, 3, OUTL); } }); K.rows(x, y, TICK, GRN); };
  const pxPlant = (K, x, foot) => { const { R, box } = K; box(x - 6, foot - 12, 13, 12, "#A37853"); R(x - 5, foot - 11, 11, 2, "#C29468"); [[0, -20, 6], [-5, -16, 4], [5, -16, 4]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, foot + dy, r + 1, OUTL)); [[0, -20, 6], [-5, -16, 4], [5, -16, 4]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, foot + dy, r, "#5E9A2E")); pxDisc(K, x - 2, foot - 23, 2, "#7DB548"); };
  /* a small office building: two lit windows upstairs with an agent in each, the door below */
  const pxShop = (K, cx, base, cast, lit) => {
    const { R, P, box, vgrad, agent } = K, w = 64, x = cx - w / 2, top = base - 62;
    R(x, top, w, base - top, "#EBCB9C"); for (let y = top + 4; y < base; y += 5) R(x, y, w, 1, "#DDB886");
    R(x, top, 1, base - top, OUTL); R(x + w - 1, top, 1, base - top, OUTL); R(x + 1, top, 2, base - top, "#F6DCAE");
    R(x - 3, top - 7, w + 6, 8, "#7A5638"); R(x - 3, top - 7, w + 6, 1, OUTL); R(x - 3, top - 6, w + 6, 2, "#A37853"); R(x - 3, top - 7, 1, 8, OUTL); R(x + w + 2, top - 7, 1, 8, OUTL); R(x - 3, top, w + 6, 1, "#5E4430");
    cast.forEach((n, i) => { const wx = x + 6 + i * 28, wy = top + 6; box(wx - 1, wy - 1, 26, 30, "#7A5638"); if (lit) vgrad(wx, wy, 24, 28, "#FFF1D2", "#FFD98A", 5); else R(wx, wy, 24, 28, "#D9CDB8"); agent(n, wx + 3, wy + 7, 21); R(wx, wy + 22, 24, 2, "#DDB98D"); R(wx, wy + 24, 24, 4, "#A37853"); });
    R(x + 1, top + 37, w - 2, 3, "#D9B486"); R(x + 1, top + 37, w - 2, 1, "#F6DCAE");
    const dx = cx - 8; box(dx, base - 20, 16, 20, "#7A5638"); vgrad(dx + 2, base - 18, 12, 18, lit ? "#FFE9C2" : "#C7B79C", lit ? "#F2C68A" : "#B5A487", 3); R(dx + 11, base - 9, 2, 2, "#FFC94F");
    [x + 5, x + w - 19].forEach((wx) => { box(wx, base - 18, 14, 12, "#7A5638"); R(wx + 1, base - 17, 12, 10, lit ? "#FFF1D2" : "#D9CDB8"); R(wx + 7, base - 17, 1, 10, "#7A5638"); });
    R(x - 4, base, w + 8, 2, "#B9976F");
    return { x, w, top, base };
  };

  /* ---- this set: a room of any size, a wall clock, and a 16 by 9 title card ---- */
  const pxRoomAt = (K, W, H, fy) => {
    const { R, vgrad } = K;
    vgrad(0, 0, W, fy, "#FBF4E6", "#F2E4CB", 8);
    for (let x = 7; x < W; x += 14) R(x, 0, 1, fy - 5, "rgba(214,190,150,0.25)");
    R(0, fy - 5, W, 5, "#E2CBA3"); R(0, fy - 5, W, 1, "#FFF6E6"); R(0, fy, W, 1, "#B9976F");
    R(0, fy + 1, W, H - fy - 1, "#D9B486");
    for (let y = fy + 7; y < H; y += 7) R(0, y, W, 1, "#C9A57A");
    for (let y = fy + 1, k = 0; y < H; y += 7, k++) for (let x = (k % 2) * 17 + 5; x < W; x += 34) R(x, y, 1, 6, "#C9A57A");
  };
  const pxClock = (K, cx, cy, r, step) => {
    pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#FFFFFF"); K.P(cx, cy - r + 1, OUTL); K.P(cx + r - 1, cy, OUTL); K.P(cx, cy + r - 1, OUTL); K.P(cx - r + 1, cy, OUTL);
    const a = (step % 8) * (Math.PI / 4) - Math.PI / 2;
    for (let s = 0; s <= r - 2; s += 0.5) K.P(Math.round(cx + Math.cos(a) * s), Math.round(cy + Math.sin(a) * s), OUTL);
    K.R(cx, cy - 3, 1, 3, OUTL);
  };
  /* art is 320 by 180, shown at 960 by 540. paint(K, t) draws it 12 times a second. title is one or two lines; words(g) may add crisp text. */
  const pxHero16 = (svg, title, paint, words, t0 = 2.5) => {
    const art = pxCanvas(AW, AH), big = pxCanvas(AW * PXK, AH * PXK), im = el("image", { x: 0, y: 0, width: AW * PXK, height: AH * PXK, preserveAspectRatio: "none" }, svg);
    const draw = (t) => { art.g.clearRect(0, 0, AW, AH); paint(pxPaint(art.g), t); big.g.clearRect(0, 0, big.c.width, big.c.height); big.g.drawImage(art.c, 0, 0, big.c.width, big.c.height); im.setAttribute("href", big.c.toDataURL("image/png")); };
    draw(t0); if (words) words(svg);
    const L = [].concat(title), n = L.length, g = el("g", {}, svg);
    const size = Math.min(n > 1 ? 44 : 48, Math.floor(860 / (Math.max(...L.map((s) => s.length)) * 0.6)));
    const lh = size * 1.22, h = n * lh + size * 0.62, y = 528 - h;
    const r = el("rect", { fill: YEL, stroke: OUTL, "stroke-width": 4, rx: 8 }, g);
    const T = L.map((s, i) => txt(g, 480, y + size * 0.31 + lh * i + size * 0.94, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, "font-family": MONO, fill: OUTL }));
    const w = Math.max(...T.map((e) => e.getComputedTextLength())) + size;
    at(r, { x: 480 - w / 2, y, width: w, height: h });
    let last = -1;
    return (t) => { const f = Math.floor(t * 12); if (f !== last) { last = f; draw(t); } };
  };

  /* page helpers */
  const seg1 = (K, a, b, c, w = 1) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))), o = Math.floor(w / 2); for (let i = 0; i <= n; i++) K.R(Math.round(a[0] + ((b[0] - a[0]) * i) / n) - o, Math.round(a[1] + ((b[1] - a[1]) * i) / n) - o, w, w, c); };
  const poly = (K, pts, fill, line = OUTL) => {
    const ys = pts.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const X = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], m = y + 0.5; if (p[1] > m !== q[1] > m) X.push(p[0] + ((m - p[1]) / (q[1] - p[1])) * (q[0] - p[0])); });
      X.sort((a, b) => a - b); for (let i = 0; i + 1 < X.length; i += 2) K.R(Math.round(X[i]), y, Math.round(X[i + 1]) - Math.round(X[i]) + 1, 1, fill);
    }
    if (line) pts.forEach((p, i) => seg1(K, p, pts[(i + 1) % pts.length], line));
  };
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  /* a cast member at twice the size, corners smoothed, so the pixels stay as small as the rest */
  const giant = (K, n, x, y, rows = 32) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < rows; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); });
    }
  };
  /* the eyes: d turns them left or right, up lifts the pupils */
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const fig = (K, n, x, y, d = 0, up = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2, up); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", GLS = "#EAF6FF";
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, MNL); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* a label of two lines in a box of a fixed size */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.2 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, nL and nR leave an arm out, step lifts one foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, nL = 0, nR = 0, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!nL && (!aL || hi(aL))) limb(-1, aL); if (!nR && (!aR || hi(aR))) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F6E5" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* a person whose head can move on its own: dx to shake it, dy to nod */
  const person = (K, n, x, y, o = {}) => { const { dx = 0, dy = 0, d = 0, up = 0, step = 0, sm = 0 } = o; x = Math.round(x); y = Math.round(y) - (step ? step - 1 : 0); const cut = y + 38; if (!dx && !dy) { fig(K, n, x, y, d, up); if (sm) smile(K, n, x, y); return [x, y]; } fig(clip(K, x - 4, cut - 1, x + 40, y + 70), n, x, y); const H = clip(K, x - 6, y - 6, x + 44, cut + dy); fig(H, n, x + dx, y + dy, d, up); if (sm) smile(H, n, x + dx, y + dy); return [x, y]; };
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  const rrect = (K, x, y, w, h, r, fill, line = OUTL) => { for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, line); } if (fill) { x += 1; y += 1; w -= 2; h -= 2; r -= 1; for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, fill); } } };
  /* a long arm of the agent with a bend: from its shoulder over an elbow to the hand */
  const arm2 = (K, a, e, b, C) => { [[OUTL, 5], [C.c, 3]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
  /* the same scatter of numbers every time */
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const clp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* a small folded strip of cut paper */
  const curl = (K, x, y, c = "#FFFFFF", f = 0) => { x = Math.round(x); y = Math.round(y); const k = f ? -1 : 1; poly(K, [[x + 3 * k, y], [x - 3 * k, y + 3], [x - 3 * k, y + 6], [x + 3 * k, y + 3]], c === "#FFFFFF" ? "#D9DCE4" : "#FFFFFF"); poly(K, [[x - 3 * k, y - 4], [x + 3 * k, y - 1], [x + 3 * k, y + 2], [x - 3 * k, y - 1]], c); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, ["Humanizer skill:", "cut the frills, keep the facts"], (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4; hall(K, AW, AH, 102, "#EAF4FF", "#FFFDF6", "#DCEAF8"); pane(K, 14, 12, 34, 42); R(10, 54, 42, 3, "#DDB98D"); pane(K, 274, 12, 34, 42); R(270, 54, 42, 3, "#DDB98D");
        const W = "#FFFFFF", LL = "#E6DEFF", BL = "#D6E8FF", PX = 112, PR = 172, PT = 27, PB = 118, sw = Math.round(Math.sin(w4) * 1.2);
        /* the writer, behind the podium */
        const wx = 178, wy = 60; ell(K, 212, 124, 20, 2, SHD); fig(K, "pam", wx, wy, -1); armW(K, "pam", [wx + 31, wy + 45], [wx + 36, wy + 57]);
        /* the podium of a tailor: round, with a step */
        ell(K, 140, 129, 64, 6, OUTL); ell(K, 140, 128, 63, 5, "#C29468"); R(77, 121, 127, 8, "#C29468"); R(76, 121, 1, 9, OUTL); R(204, 121, 1, 9, OUTL); ell(K, 140, 121, 64, 6, OUTL); ell(K, 140, 121, 63, 5, "#EBCFA3");
        /* three feathers, behind the top of the page */
        [[126, -9, LL, "#B69CFF"], [142, 0, PYL, "#E3B93E"], [158, 9, MNL, MND]].forEach(([x, d, c, q], i) => { const s = Math.sin(w4 + i) * 1.5, L = spline([[x, PT + 4], [x + d * 0.3 + s * 0.3, PT - 9], [x + d + s, PT - 20], [x + d * 1.8 + s * 1.6 + 2, PT - 25]]); L.forEach((p, k) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), k > L.length * 0.85 ? 2 : k < L.length * 0.2 ? 2 : 4, OUTL)); L.forEach((p, k) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), k > L.length * 0.85 ? 1 : k < L.length * 0.2 ? 1 : 3, c)); L.forEach((p) => P(Math.round(p[0]), Math.round(p[1]), q)); });
        /* the ruff behind the page */
        ell(K, 140, 45, 64, 8, OUTL); ell(K, 140, 45, 63, 7, "#D5CCF2");
        /* the train: two rows of frills along the floor, out of the picture */
        for (let x = 74, i = 0; x > -12; x -= 11, i++) { const y = 110 + Math.min(8, i * 2); pxDisc(K, x, y + 7, 9, OUTL); pxDisc(K, x, y + 7, 8, i % 2 ? W : LL); R(x - 1, y + 2, 1, 9, "#CFC6EE"); } for (let x = 80, i = 0; x > -14; x -= 12, i++) { const y = 121 + Math.min(4, i); pxDisc(K, x + sw, y + 3, 9, OUTL); pxDisc(K, x + sw, y + 3, 8, i % 2 ? BL : W); R(x + sw - 1, y - 2, 1, 9, "#CFC6EE"); }
        /* the gown: tiers of paper frills, each over the one below */
        const lx = (y) => 110 - 46 * Math.pow(cl((y - 50) / 66), 1.4), cut = (y) => Math.round(150 - 20 * cl((y - 50) / 66) + ((y >> 2) % 2 ? 2 : -1));
        for (let i = 5; i >= 0; i--) { const y0 = 48 + i * 11, y1 = y0 + 13, a = lx(y1), c = [W, LL, BL][i % 3]; for (let x = a, k = 0; x < 152; x += 10, k++) { pxDisc(K, Math.round(x + (i % 2) * 3), y1 - 2, 6, OUTL); } for (let y = y0; y < y1; y++) { const l = Math.round(lx(y) - 3); R(l, y, 154 - l, 1, c); R(l - 1, y, 1, 1, OUTL); } for (let x = a, k = 0; x < 152; x += 10, k++) { const q = Math.round(x + (i % 2) * 3); pxDisc(K, q, y1 - 2, 5, c); R(q, y0 + 3, 1, 10, "#C9C0E8"); } }
        /* the page: plain and neat where the gown is gone */
        for (let y = 50; y < PB; y++) { const c = cut(y); R(c, y, PR - c, 1, W); R(c, y, 1, 1, OUTL); if (cut(y - 1) !== c) R(Math.min(c, cut(y - 1)), y, 4, 1, OUTL); } box(PX, PT, PR - PX, 26, W); R(PR - 1, PT, 1, PB - PT, OUTL); R(PX + 1, 50, 1, 3, W); poly(K, [[PR - 10, PT], [PR - 1, PT + 9], [PR - 10, PT + 9]], "#D9DCE4"); R(PR - 9, PT - 1, 9, 1, "#FFFFFF"); R(134, PB, PR - 134, 1, OUTL);
        R(PX + 1, 48, 38, 6, W); [[31, 6, 34], [36, 6, 26]].forEach(([y, a, w]) => R(PX + a, y, w, 2, "#A7AEBB")); [62, 69, 76, 83, 104, 111].forEach((y, i) => { const a = cut(y) + 6; R(a, y, [PR - 8, PR - 14, PR - 8, PR - 18, PR - 10, PR - 20][i] - a, 2, "#A7AEBB"); });
        /* the ruff in front: a row of deep folds, its right end just cut */
        for (let x = 74, i = 0; x <= 202; x += 8, i++) { const y = 46 + Math.round(4 * Math.sqrt(Math.max(0, 1 - ((x - 140) / 70) ** 2))) + (i % 2); ell(K, x, y, 6, 8, OUTL); ell(K, x, y, 5, 7, W); ell(K, x, y + 1, 2, 5, "#CFC6F0"); R(x - 3, y - 4, 1, 5, "#F3EFFF"); }
        /* the writer holds one mint tag on the page */
        poly(K, [[149, 96], [153, 90], [166, 90], [166, 100], [153, 100]], MNT); R(154, 92, 11, 1, MNL); { const h = [170, 95], c = tint("pam", 6, 21), sk = tint("pam", 8, 10); seg1(K, [wx + 5, wy + 45], [173, 97], OUTL, 7); seg1(K, [wx + 5, wy + 45], [173, 97], c, 5); rbox(167, 92, 9, 8, sk); R(160, 93, 8, 4, OUTL); R(161, 94, 8, 2, sk); }
        /* the agent on a stool */
        const ax = 250, af = 91; ell(K, ax, 130, 20, 2, SHD); [[ax - 12, 0], [ax + 9, 0]].forEach(([x]) => box(x, af + 2, 4, 39, "#A37853")); box(ax - 9, af + 18, 19, 4, "#C29468"); box(ax - 15, af - 1, 31, 5, "#DDB98D"); R(ax - 14, af, 29, 1, "#F2DDBD");
        const op = 0.12 + 0.3 * Math.abs(Math.sin(w4 * 2)), pv = [211, 55], dir = Math.PI + 0.16, tip = (a, r) => [pv[0] + Math.cos(a) * r, pv[1] + Math.sin(a) * r], r1 = tip(dir + op + Math.PI, 18), r2 = tip(dir - op + Math.PI, 18);
        robo(K, ax, af, SK, { d: -3, happy: 0, aL: [r2[0] - 1, Math.min(r2[1], r1[1])], aR: undefined, nR: 1 });
        /* the tape measure round its neck */
        [[-8, 15], [5, 11]].forEach(([d, h]) => { box(ax + d, af - 20, 4, h, "#FFCA54"); for (let y = 3; y < h - 1; y += 3) R(ax + d + 1, af - 20 + y, 1, 1, OUTL); }); R(ax - 5, af - 20, 11, 2, "#FFCA54"); R(ax - 5, af - 18, 11, 1, OUTL);
        /* big scissors: two blades, two rings */
        [[op, r1], [-op, r2]].forEach(([o, r], i) => { const a = dir + o, n = a + Math.PI / 2, q = (d, s) => [pv[0] + Math.cos(a) * d + Math.cos(n) * s, pv[1] + Math.sin(a) * d + Math.sin(n) * s]; seg1(K, pv, r, OUTL, 5); seg1(K, pv, r, "#B69CFF", 3); poly(K, [q(-3, i ? 3 : -3), q(27, 0), q(-3, i ? -2 : 2)], i ? "#E3E7EE" : "#C6CCD8"); pxDisc(K, Math.round(r[0]), Math.round(r[1]), 5, OUTL); pxDisc(K, Math.round(r[0]), Math.round(r[1]), 4, "#B69CFF"); pxDisc(K, Math.round(r[0]), Math.round(r[1]), 2, SK.l); }); pxDisc(K, pv[0], pv[1], 2, OUTL); P(pv[0], pv[1], "#FFFFFF");
        { const b = [r1[0] + 1, r1[1] + 1]; const lo = r1[1] > r2[1] ? r1 : r2; seg1(K, [ax + 9, af - 15], [lo[0] + 3, lo[1] + 2], OUTL, 5); seg1(K, [ax + 9, af - 15], [lo[0] + 3, lo[1] + 2], SK.c, 3); [r1, r2].forEach((q) => { pxDisc(K, Math.round(q[0]), Math.round(q[1]), 3, OUTL); pxDisc(K, Math.round(q[0]), Math.round(q[1]), 2, SK.l); }); }
        /* curls of paper fall like snow */
        [[219, 0], [226, 0.36], [222, 0.68], [230, 0.86], [270, 0.2], [279, 0.62], [288, 0.9], [266, 0.75]].forEach(([x, k], i) => { const u = (t / 4 + k) % 1, y = 62 + u * 66; if (y < 126) curl(K, x + Math.sin(u * 12 + i) * 3, y, [W, LL, BL][i % 3], i % 2); }); [[214, 127], [224, 129], [184, 123], [276, 128], [290, 126], [194, 121]].forEach(([x, y], i) => curl(K, x, y, [LL, W, BL][i % 3], i % 2));
      });
    },
  };

  SC.garden = {
    dur: 10.4, still: 9.8,
    build(svg, api) {
      const L = ["names", "numbers", "dates", "quotes"];
      const D = [0.9, 1.6, 2.3, 3.0], Z0 = 4.1, Z1 = 7.2, HT = 8.1, HU = 8.5, X0 = 24, X1 = 176, Y0 = 50, Y1 = 137, FX = [46, 82, 118, 154], FC = ["#6C8EF5", "#FFCA54", "#BFF0D8", "#B69CFF"], FY = 86;
      /* the way of the shears: down and up the left side, along the top, down and up the right side, then back over the front, round each dome */
      const wv = [], bump = (x) => { let m = 0; FX.forEach((f) => { const d = Math.abs(x - f); if (d < 18) m = Math.max(m, d < 11 ? 1 : Math.cos(((d - 11) / 7) * Math.PI) / 2 + 0.5); }); return m; };
      for (let x = X1 - 6; x >= X0 + 4; x -= 3) wv.push([x, 92 - 26 * bump(x)]);
      const WAY = [[74, 46], [X0 - 4, 48], [X0 - 6, 58], [X0 - 6, 122], [X0 - 6, 58], [X0, 47], [X1, 47], [X1 + 6, 58], [X1 + 6, 122], [X1 + 6, 62]].concat(wv, [[X0 + 2, 48], [66, 46]]);
      const LEN = [0]; for (let i = 1; i < WAY.length; i++) LEN.push(LEN[i - 1] + Math.hypot(WAY[i][0] - WAY[i - 1][0], WAY[i][1] - WAY[i - 1][1])); const ALL = LEN[LEN.length - 1];
      const at2 = (s) => { let i = 1; while (i < LEN.length - 1 && LEN[i] < s) i++; const u = cl((s - LEN[i - 1]) / (LEN[i] - LEN[i - 1] || 1)); return [lerp(WAY[i - 1][0], WAY[i][0], u), lerp(WAY[i - 1][1], WAY[i][1], u)]; };
      const sAt = (t) => at2(cl((t - Z0) / (Z1 - Z0)) * ALL), tS = (i) => Z0 + ((Z1 - Z0) * i) / ALL;
      /* when the shears come past a place */
      const when = (x, y, k) => { let b = 1e9, w = Z1; const E = k === 0 ? 200 : k === 1 ? 430 : ALL; for (let s = 0; s <= E; s += 3) { const q = at2(s), d = Math.hypot(q[0] - x, q[1] + 3 - y); if (d < b - 0.5) { b = d; w = tS(s); } } return w; };
      const GR = [];
      for (let y = 58; y <= 132; y += 9) { GR.push([X0, y, 0]); GR.push([X1, y + 3, 1]); } for (let x = X0; x <= X1; x += 10) GR.push([x, Y0, 2]); [[62, 62], [100, 60], [136, 64], [28, 70], [64, 92], [100, 94], [136, 92], [172, 74], [64, 78], [136, 78], [100, 76]].forEach(([x, y]) => GR.push([x, y, 3]));
      const G = GR.map(([x, y, k], i) => ({ x, y, k, i, w: when(x, y, k), r: 4 + (i % 3), dir: k === 0 ? Math.PI + (rnd(i) - 0.5) : k === 1 ? rnd(i) - 0.5 : -Math.PI / 2 + (rnd(i) - 0.5) * 1.6 }));
      const TX = []; for (let i = 0; i < 330; i++) TX.push([X0 + 3 + Math.floor(rnd(i) * (X1 - X0 - 7)), Y0 + 3 + Math.floor(rnd(i + 900) * (Y1 - Y0 - 6)), i % 3]);
      const GA = "#8FD48A", GB = "#6DBD6E", GC = "#B5E7A6";
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 126, "#BFE6FB", "#F3FBFF", 7); pxDisc(K, 178, 16, 9, "#FFE9A0"); [[16, 20], [120, 12]].forEach(([x, y], i) => { const q = x + Math.round(t * 0.8); [[0, 0, 5], [8, -3, 7], [17, 0, 5]].forEach(([a, b, r]) => pxDisc(K, q + a, y + b, r, "#FFFFFF")); });
        /* the office wall round the courtyard */
        R(0, 60, SW, 66, "#F7EBD3"); R(0, 58, SW, 3, "#E9D6B4"); R(0, 57, SW, 1, "#D8C7A4"); for (let y = 68; y < 124; y += 9) R(0, y, SW, 1, "#EEDDBE"); [[2, 74], [181, 74]].forEach(([x, y]) => pane(K, x, y, 17, 24));
        R(0, 124, SW, 26, "#CDEFB9"); R(0, 124, SW, 1, "#A9D89B"); for (let i = 0; i < 34; i++) R(Math.floor(rnd(i + 60) * 198), 128 + Math.floor(rnd(i + 80) * 20), 2, 1, "#A9D89B"); ell(K, 100, 139, 88, 4, "#A9D89B");
        const zing = t > Z0 && t < Z1, S = t <= Z0 ? WAY[0] : t < Z1 ? sAt(t) : WAY[WAY.length - 1], sd = (S[0] < 100 && t < Z0 + 0.45) || t > Z1 - 0.5 ? -1 : 1, dn = Math.PI / 2 + (1 - cl((S[1] - 47) / 12)) * (sd < 0 ? Math.PI / 2 : -Math.PI / 2), away = t > Z0 - 0.7 && t < Z0 ? Math.sin(cl((t - Z0 + 0.7) / 0.65) * Math.PI) * 46 : t > Z1 && t < Z1 + 0.75 ? Math.sin(cl((t - Z1) / 0.7) * Math.PI) * 46 : 0, tool = t > Z0 - 0.38 && t < Z1 + 0.35;
        /* the agent stands on a ladder behind the hedge */
        const di = D.findIndex((d) => t > d - 0.4 && t < d + 0.34), stop = (i) => FX[i]; let cx = t < D[0] - 0.4 ? 46 : 0; if (!cx) { if (t < Z0 - 0.5) { cx = FX[0]; D.forEach((d, i) => { if (i) cx = lerp(cx, FX[i], mov(t, d - 0.4, d - 0.08)); }); } else cx = 0; if (!cx) cx = t < Z0 ? lerp(FX[3], 96, mov(t, Z0 - 0.5, Z0 - 0.3)) : t < Z1 + 0.35 ? clp(S[0] - Math.cos(dn) * 28, 24, 176) : 88; } cx = Math.round(cx);
        const foot = 60 + Math.round(away), hl = mov(t, HT, HU), C = SK, side = 0; robo(K, cx, foot, C, { d: zing ? (S[0] < 60 ? -2 : S[0] > 140 ? 2 : 0) : 0, up: zing || t < Z0 ? -1 : 0, happy: t > Z1 + 0.1, nL: 1, nR: 1 });
        /* the hedge, cut like a page with a turned corner */
        for (let y = Y0; y < Y1; y++) { const c = y < Y0 + 13 ? X1 - 13 + (y - Y0) : X1; R(X0, y, c - X0, 1, GA); R(X0, y, 1, 1, OUTL); R(c, y, 1, 1, OUTL); } R(X0, Y0, X1 - X0 - 12, 1, OUTL); poly(K, [[X1 - 13, Y0], [X1, Y0 + 13], [X1 - 13, Y0 + 13]], GC); TX.forEach(([x, y, k]) => { if (y < Y0 + 15 && x > X1 - 17) return; R(x, y, k ? 2 : 3, 1, k === 1 ? GC : GB); if (k === 2) P(x + 1, y + 1, GB); }); R(X0 + 1, Y1 - 2, X1 - X0 - 1, 2, GB);
        /* two rows of light leaves appear where the front is trimmed, like lines on a page */ { const xr = t > Z1 - 0.3 ? 0 : S[1] > 60 && S[0] < 172 && t > Z0 + 1.7 ? S[0] + 6 : 999; [[57, 34, 146], [65, 34, 122]].forEach(([y, a, b]) => { const q = Math.max(a, xr); if (q < b) { R(q, y, b - q, 4, GC); for (let x = a + 3; x < b - 3; x += 7) if (x > q) P(x, y + 1 + (x % 2), GA); } }); }
        /* what has grown out: bumps, loops and curls */
        const draw = (g, x, y, rot, wob) => { const a = g.dir + rot + wob, r = g.r, c = [x + Math.cos(a) * (r + 1), y + Math.sin(a) * (r + 1)], n = 15, big = g.i % 2; let last = null; const Q = []; for (let j = 0; j <= n; j++) { const u = j / n, b = a + Math.PI + u * (big ? 5.6 : 8.6), q = big ? r : r * (1 - u * 0.75); const p = [c[0] + Math.cos(b) * q, c[1] + Math.sin(b) * q]; Q.push(p); } Q.forEach((p) => { if (last) seg1(K, last, p, OUTL, 4); last = p; }); last = null; Q.forEach((p) => { if (last) seg1(K, last, p, g.i % 3 ? GB : GC, 2); last = p; }); };
        G.forEach((g) => { if (t < g.w) { if (g.k !== 3) { pxDisc(K, g.x, g.y, 4, OUTL); } } }); G.forEach((g) => { if (t < g.w && g.k !== 3) pxDisc(K, g.x, g.y, 3, GA); }); G.forEach((g) => { if (t < g.w) { if (g.k !== 3) R(clp(g.x - 3, X0 + 1, X1 - 7), clp(g.y - 3, Y0 + 1, Y1), 7, 7, GA); draw(g, g.x, g.y, 0, Math.sin(t * 2 + g.i) * 0.14); } });
        /* a glass dome over each */
        const dome = (x, b, part) => { x = Math.round(x); b = Math.round(b); const h = 27; for (let y = 0; y < h; y++) { const w = y < 11 ? Math.round(Math.sqrt(Math.max(0, 121 - (11 - y) * (11 - y)))) : 11; if (!part) { R(x - w, b - h + y, w * 2 + 1, 1, "rgba(244,251,255,0.66)"); continue; } R(x - w - 1, b - h + y, y < 4 ? 4 : 2, 1, OUTL); R(x + w + (y < 4 ? -2 : 0), b - h + y, y < 4 ? 4 : 2, 1, OUTL); } if (!part) return; R(x - 4, b - h - 1, 9, 1, OUTL); R(x - 8, b - h + 8, 2, 9, "#FFFFFF"); R(x - 7, b - h + 5, 2, 3, "#FFFFFF"); box(x - 13, b, 27, 4, "#DDB98D"); pxDisc(K, x, b - h - 3, 2, OUTL); pxDisc(K, x, b - h - 3, 1, "#FFCA54"); };
        FX.forEach((x, i) => { const k = mov(t, D[i] - 0.4, D[i]); if (k > 0) dome(x, lerp(74, 105, k), 0); });
        /* four small flowers */
        FX.forEach((x, i) => { R(x, FY + 3, 1, 15, "#3F8F5E"); R(x - 3, FY + 10, 3, 2, "#3F8F5E"); R(x + 1, FY + 7, 3, 2, "#3F8F5E"); [[0, -4], [4, -1], [2, 3], [-2, 3], [-4, -1]].forEach(([a, b]) => pxDisc(K, x + a, FY + b, 3, OUTL)); [[0, -4], [4, -1], [2, 3], [-2, 3], [-4, -1]].forEach(([a, b]) => pxDisc(K, x + a, FY + b, 2, FC[i])); pxDisc(K, x, FY, 1, i === 1 ? "#FFFFFF" : "#FFE9A0"); });
        FX.forEach((x, i) => { const k = mov(t, D[i] - 0.4, D[i]); if (k > 0) dome(x, lerp(74, 105, k), 1); });
        /* its arms come over the top of the hedge */
        const sh = foot - 14; if (!zing && t < Z0 && di >= 0) { const k = mov(t, D[di] - 0.4, D[di]) * (1 - mov(t, D[di] + 0.05, D[di] + 0.32)), hy = lerp(56, 74, k); arm2(K, [cx - 9, sh], [cx - 14, hy - 8], [FX[di] - 2, hy], C); arm2(K, [cx + 9, sh], [cx + 14, hy - 8], [FX[di] + 3, hy], C); }
        else if (tool) { const Q = away > 1 ? clip(K, 0, 0, SW, Y0) : K, px = away > 1 ? cx + Math.cos(dn) * 22 : S[0], py = S[1] + away, op = zing ? (Math.floor(t * 12) % 2 ? 0.5 - 0.22 * Math.abs(Math.cos(dn)) : 0.1) : 0.2; [[op, 1], [-op, -1]].forEach(([o], i) => { const b = dn + o, q = (r, n) => [px + Math.cos(b) * r - Math.sin(b) * n, py + Math.sin(b) * r + Math.cos(b) * n], h = q(-20, 0), sx = Math.abs(Math.cos(dn)) > 0.5 ? (i ? 9 : -9) : h[0] < px ? -9 : 9; seg1(Q, q(0, 0), h, OUTL, 5); seg1(Q, q(0, 0), h, "#C29468", 3); poly(Q, [q(-2, 3), q(20, 0), q(-2, -3)], i ? "#EEF1F6" : "#C6CCD8"); arm2(Q, [cx + sx, sh], [(cx + sx * 1.5 + h[0]) / 2, (sh + h[1]) / 2 + 3], [h[0], Math.max(h[1], foot - 15)], C); }); pxDisc(Q, Math.round(px), Math.round(py), 2, OUTL); }
        else if (away < 1) { arm2(K, [cx - 9, sh], [cx - 14, sh + 4], [cx - 12, sh + 9], C); if (hl <= 0) arm2(K, [cx + 9, sh], [cx + 14, sh + 4], [cx + 12, sh + 9], C); }
        /* the straw hat, lifted at the end */
        const hx = cx + Math.round(hl * 23), hy = foot - 39 - Math.round(hl * 4) + Math.round(hl >= 1 ? Math.sin((t - HU) * 3) * 1 : 0); if (hl > 0) { arm2(K, [cx + 9, sh], [cx + 21, sh - 6], [lerp(cx + 12, hx + 1, hl), lerp(sh + 9, hy + 4, hl)], C); } { const Q = away > 1 ? clip(K, 0, 0, SW, Y0) : K, R = Q.R, rbox = Q.rbox; ell(Q, hx, hy, 20, 3, OUTL); ell(Q, hx, hy, 19, 2, "#FFE08C"); rbox(hx - 10, hy - 10, 21, 10, "#FFE9A8"); R(hx - 9, hy - 4, 19, 3, MND); R(hx - 9, hy - 1, 19, 1, "#FFE08C"); [-6, -1, 4].forEach((a) => R(hx + a, hy - 8, 2, 1, "#E3B93E")); } if (hl > 0) pxDisc(K, hx + 1, hy + 2, 2, C.l);
        /* leaves fly, and the cut curls fall */
        if (t > Z0 && t < Z1 + 1) { for (let i = 0; i < 60; i++) { const t0 = Z0 + ((Z1 - Z0) * i) / 60, u = t - t0; if (u < 0 || u > 0.75) continue; const p = sAt(t0), x = p[0] + (rnd(i + 5) - 0.5) * 90 * u, y = p[1] + 10 - (30 + rnd(i + 7) * 40) * u + 150 * u * u; if (y > 104 && x > X0 && x < X1) continue; R(x - 1, y - 1, 4, 4, OUTL); R(x, y, 2, 2, i % 2 ? GB : GC); } }
        G.forEach((g) => { const u = t - g.w; if (u > 0 && u < 0.8 && g.i % 2 === 0) { const y = g.y + 150 * u * u - 20 * u, dx = g.k === 0 ? -14 : g.k === 1 ? 14 : (rnd(g.i) - 0.5) * 40; if (y < (g.k > 1 ? 98 : 144)) draw(g, g.x + dx * u, y, u * 5, 0); } });
        /* a tidy row of cuttings on the grass */
        if (t > Z0 + 0.9) [[8, 141], [17, 143], [192, 141], [183, 143], [60, 143], [102, 144], [142, 143]].forEach(([x, y], i) => { if (t > Z0 + 0.9 + i * 0.3) { pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, GB); } });
      }, (g) => {
        const N = L.map((s, i) => mpl(g, s, { size: 19, h: 34, pad: 10, fill: ["#DCE5FF", "#FFF0C0", "#DDF7EA", "#EBE3FF"][i] }).g);
        return (t) => N.forEach((n, i) => popPut(n, t, D[i] + 0.15, FX[i] * 4 + 2, 474));
      });
    },
  };

  /* a big yellow duck: x is its middle, y its foot */
  const duck = (K, x, y, happy = 0) => {
    x = Math.round(x); y = Math.round(y); const Y1 = "#FFCA54", Y2 = "#FFE08C", Y3 = "#E3B93E";
    [[OUTL, 1], [Y1, 0]].forEach(([c, g]) => { ell(K, x + 2, y - 8, 12 + g, 7 + g, c); poly(K, [[x + 10, y - 12], [x + 17 + g, y - 17 - g], [x + 14 + g, y - 6 + g]], c, c); pxDisc(K, x - 6, y - 18, 7 + g, c); });
    K.R(x - 10, y - 12, 9, 4, Y1); K.R(x - 9, y - 23, 5, 2, Y2); ell(K, x + 5, y - 9, 5, 3, Y3); K.R(x + 1, y - 11, 9, 2, Y2); K.R(x - 5, y - 3, 14, 1, Y3);
    K.R(x - 18, y - 18, 6, 5, OUTL); K.R(x - 17, y - 17, 5, 1, "#B98A2E"); K.R(x - 17, y - 15, 5, 1, "#B98A2E"); K.R(x - 17, y - 16, 5, 1, "#8A641C");
    if (happy) { K.R(x - 8, y - 19, 1, 1, OUTL); K.R(x - 7, y - 20, 2, 1, OUTL); K.R(x - 5, y - 19, 1, 1, OUTL); } else { K.R(x - 8, y - 21, 3, 4, OUTL); K.P(x - 8, y - 21, "#FFFFFF"); }
  };

  SC.suitcase = {
    dur: 13.4, still: 12.8,
    build(svg, api) {
      const L = { draft: "your draft", fact: "a new fact", check: "check it first" };
      const F1 = 0.6, F2 = 1.3, F3 = 1.9, G0 = 2.5, G1 = 2.95, G2 = 3.5, G3 = 4.2, G4 = 4.6, C0 = 4.85, C1 = 5.25, V0 = 5.3, V1 = 6.1, O0 = 6.4, O1 = 6.85, S1 = 7.2, S2 = 7.7, S3 = 8.2, T0 = 8.6, T1 = 8.95, T2 = 9.35, B0 = 10.2, B1 = 10.8, E0 = 11.05, E1 = 11.5, PT = 11.7;
      const FND = "angela", DT = 100, CX = 90, PX0 = 144, SHF = [78, 38];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 112, "#E6F2FF", "#FFFDF6", "#D9E7F6");
        /* the office door, open to a bright hall */
        box(170, 22, 32, 91, "#C29468"); R(174, 26, 28, 86, "#FFF3CC"); R(174, 26, 28, 12, "#FFE9A8"); R(174, 98, 28, 14, "#F3E2B4"); R(173, 26, 1, 86, OUTL); pxPlant(K, 190, 113);
        pane(K, 8, 14, 32, 34); R(4, 48, 40, 3, "#DDB98D");
        /* the shelf */
        const inCase = t > lerp(G3, G4, 0.55) && t < T1, held1 = t > G1 && t <= G4; box(52, SHF[1], 54, 4, "#DDB98D"); R(53, SHF[1] + 1, 52, 1, "#F2DDBD"); [58, 97].forEach((x) => box(x, SHF[1] + 4, 3, 5, "#C29468")); [[95, 9, "#7FD8AE"], [100, 11, "#8FC3F7"]].forEach(([x, h, c]) => box(x, SHF[1] - h, 5, h + 1, c));
        /* where the duck is */
        const home = [SHF[0], SHF[1]], show = [78, 68], put1 = [CX, 86], up2 = [120, 64]; let dk, dn = 0;
        if (t < G1) dk = home; else if (t < G4) { const a = mov(t, G1, G2), b = mov(t, G3, G4); dk = b > 0 ? [lerp(show[0], put1[0], b), lerp(show[1], put1[1], b) - Math.sin(b * Math.PI) * 10] : qb(home, [60, 56], show, a); } else if (t < T1) dk = put1; else if (t < B0) dk = [lerp(put1[0], up2[0], mov(t, T1, T2)), lerp(put1[1], up2[1], mov(t, T1, T2))]; else dk = qb(up2, [104, 34], home, mov(t, B0, B1));
        if (t > G2 && t < G3) dk = [dk[0], dk[1] - Math.abs(Math.sin((t - G2) * 9)) * 2];
        /* agent behind the desk, on a box */
        const af = 106, up = mov(t, G0, G1) * (1 - mov(t, G1, G2)), acx = 38, afy = af - Math.round(up * 6), hold = t > G0 && t < G4 + 0.15, C = SK;
        const fold = t > F1 - 0.2 && t < F3 + 0.5, fx = t < F2 - 0.15 ? 70 : t < F3 - 0.15 ? 90 : 109, wob = Math.sin(t * 14) * 2, clo = t > G4 + 0.15 && t < C1 + 0.5;
        const ad = t < G0 ? 2 : t < G2 ? 3 : t < G3 ? 0 : 2; robo(K, acx, afy, C, { d: ad, up: t > G0 && t < G2 ? 2 : t > B0 && t < B1 + 0.4 ? 1 : 0, happy: (t > G2 && t < V1) || t > E1 + 0.2, unsure: t > T2 && t < B1, nL: 1, nR: 1 }); const sL = [acx - 9, afy - 15], sR = [acx + 9, afy - 15];
        /* the person */
        const wk = t > V0 && t < V1, px = Math.round(lerp(204, PX0, mov(t, V0, V1)) - 8 * mov(t, B0, B0 + 0.3) * (1 - mov(t, B1, E0))), py = 48; if (t > V0) person(K, FND, px, py, { step: ft(t, wk), d: t > PT + 0.7 ? 0 : -1, up: t > T2 && t < B1 ? 1 : 0, sm: t < O0 || t > E1 });
        const pL = [px + 5, py + 45], pR = [px + 31, py + 45];
        /* the desk: closed at the front */
        rbox(14, DT, 172, 6, "#EBCFA3"); R(15, DT + 1, 170, 1, "#F8E6C8"); box(20, DT + 6, 160, 36, "#DDB98D"); R(21, DT + 7, 158, 2, "#C29468"); [58, 121].forEach((x) => R(x, DT + 9, 1, 32, "#C29468")); [[34, 0], [146, 0]].forEach(([x]) => { box(x, DT + 14, 14, 4, "#C29468"); }); ell(K, 100, 144, 84, 2, SHD);
        /* the suitcase */
        const op = t < C0 ? 1 : t < C1 ? 1 - mov(t, C0, C1) : t < O0 ? 0 : t < O1 ? mov(t, O0, O1) : t < E0 ? 1 : 1 - mov(t, E0, E1), bulge = inCase && op < 1 ? 3 : 0, x0 = CX - 34, x1 = CX + 34, yb = DT - 14, pat = t > PT ? Math.max(0, Math.sin((t - PT) * 9)) * (t < PT + 0.7 ? 1 : 0) : 0;
        const LIC = "#B69CFF", LID = "#9C80EC", LIN = "#F1ECFF";
        if (op > 0.5) { const h = Math.round(31 * (op - 0.5) * 2); if (h > 3) { box(x0 + 3, yb - 6 - h, 63, h + 1, LIC); if (h > 8) { box(x0 + 7, yb - 2 - h, 55, h - 4, LIN); if (h > 24) { R(x0 + 8, yb - 14, 53, 1, "#CFC6F0"); for (let i = 0; i < 9; i++) R(x0 + 10 + i * 6, yb - 13, 3, 1, "#CFC6F0"); } } } poly(K, [[x0 + 3, yb - 6], [x1 - 3, yb - 6], [x1, yb + 1], [x0, yb + 1]], "#CFC6F0"); }
        const dIn = mov(t, lerp(G3, G4, 0.55), G4); const inside = (f) => { if (op > 0.5) f(clip(K, x0 + 1, 30, x1, yb + 3)); };
        if (inCase && op > 0.5) inside((Q) => duck(Q, dk[0] + 2 * dIn, dk[1] - 3 * dIn, 0));
                /* shirt, book, shoe: first in a heap, then neat */
        const n1 = mov(t, F1, F1 + 0.5), n2 = mov(t, F2, F2 + 0.4), n3 = mov(t, F3, F3 + 0.4), pk = (a) => (t > a && t < a + 0.35 ? 1 : 0);
        inside((Q) => { const B = yb + 4; { const y = B - 13 + pk(S1); if (n1 > 0.5) { Q.rbox(x0 + 6, y, 21, 16, "#7FD8AE"); Q.R(x0 + 7, y + 6, 19, 1, "#5FC296"); poly(Q, [[x0 + 11, y], [x0 + 16, y + 6], [x0 + 21, y]], "#FFFFFF"); Q.R(x0 + 16, y + 8, 1, 1, OUTL); } else { poly(Q, [[x0 + 3, y + 14], [x0 + 5, y + 2], [x0 + 12, y - 6 + wob * 0.3], [x0 + 19, y - 1], [x0 + 27, y - 4], [x0 + 26, y + 14]], "#7FD8AE"); seg1(Q, [x0 + 9, y + 2], [x0 + 13, y + 8], "#5FC296"); seg1(Q, [x0 + 20, y + 2], [x0 + 17, y + 9], "#5FC296"); poly(Q, [[x0 + 13, y - 5], [x0 + 16, y + 1], [x0 + 20, y - 2]], "#FFFFFF"); } }
          { const y = B - 15 + pk(S2); if (n2 > 0.5) { Q.box(x0 + 29, y, 15, 18, BLU); Q.R(x0 + 31, y + 1, 1, 16, "#4C6FD8"); Q.R(x0 + 34, y + 4, 7, 3, "#D6E0FF"); } else poly(Q, [[x0 + 29, y + 1], [x0 + 41, y - 5], [x0 + 49, y + 12], [x0 + 34, y + 18]], BLU); }
          { const y = B - 9 + pk(S3); if (n3 > 0.5) { poly(Q, [[x0 + 47, y - 3], [x0 + 53, y - 3], [x0 + 55, y + 2], [x0 + 63, y + 4], [x0 + 63, y + 9], [x0 + 47, y + 9]], "#A37853"); Q.R(x0 + 47, y + 6, 17, 2, "#FFFFFF"); Q.R(x0 + 54, y + 2, 2, 1, "#FFFFFF"); Q.R(x0 + 57, y + 3, 2, 1, "#FFFFFF"); } else { poly(Q, [[x0 + 50, y + 8], [x0 + 49, y - 9], [x0 + 55, y - 10], [x0 + 58, y - 3], [x0 + 64, y + 4], [x0 + 62, y + 9]], "#A37853"); seg1(Q, [x0 + 50, y - 9], [x0 + 52, y + 7], "#FFFFFF", 2); } } });
        /* ticks after each thing is checked */
        if (op > 0.5 && t > S1) [[S1, x0 + 16], [S2, x0 + 36], [S3, x0 + 55]].forEach(([a, x]) => done(K, x, yb - 4, cl((t - a - 0.2) / 0.2), 4));
        /* the front of the case */
        rbox(x0 - 1, yb, 70, 15, LIC); R(x0, yb + 1, 68, 1, "#D3C4FF"); [x0 + 9, x1 - 14].forEach((x) => { R(x, yb + 1, 5, 13, LID); box(x, yb + 3, 5, 4, "#FFCA54"); }); rbox(CX - 7, yb + 6, 15, 5, LID); R(CX - 4, yb + 8, 9, 1, LIC);
        if (n1 < 0.5) { poly(K, [[x0 + 10, yb - 1], [x0 + 18, yb - 1], [x0 + 20, yb + 9], [x0 + 13, yb + 10]], "#7FD8AE"); R(x0 + 14, yb + 7, 6, 2, "#BFF0D8"); }
        if (op <= 0.5) { const h = Math.round(8 + (op * 2) * 10) + bulge - Math.round(pat * 2); rbox(x0 - 1, yb - h, 70, h + 1, LIC); R(x0, yb - h + 1, 68, 2, "#D3C4FF"); [x0 + 9, x1 - 14].forEach((x) => R(x, yb - h + 1, 5, h, LID)); R(x0, yb, 68, 1, OUTL); }
        /* the duck in a hand or on the shelf */
        if (!inCase) duck(K, dk[0], dk[1], t > B1 + 0.2);
        /* the arms of the agent */
        if (t < G0) { const h = fold ? [fx + wob, yb - 6 + Math.abs(wob)] : [58, DT - 4]; arm2(K, sL, [sL[0] + 4, sL[1] + 7], fold ? [h[0] - 9, h[1] + 3] : [acx - 11, DT - 3], C); arm2(K, sR, [(sR[0] + h[0]) / 2, sR[1] + 4], h, C); }
        else if (hold) { const a = mov(t, G0, G1), g = t > G4 ? 1 - mov(t, G4, G4 + 0.15) : 1; const l = [lerp(acx - 11, dk[0] - 11, a * g), lerp(DT - 3, dk[1] - 3, a * g)], r = [lerp(acx + 12, dk[0] + 13, a * g), lerp(DT - 3, dk[1] - 3, a * g)]; const q = mov(t, G0, G0 + 0.16), a2 = mov(t, G0 + 0.16, G1) * g, l2 = [lerp(lerp(acx - 11, acx + 17, q), dk[0] - 7, a2), lerp(lerp(DT - 3, DT - 5, q), dk[1] + 1, a2)]; arm2(K, sL, [lerp(sL[0] - 6, acx + 14, q), lerp((sL[1] + l[1]) / 2 + 2, sL[1] + 4, q)], l2, C); arm2(K, sR, [Math.max(sR[0] + 5, (sR[0] + r[0]) / 2 + 3), (sR[1] + r[1]) / 2 + 3], r, C); }
        else if (clo) { const y = yb - 6 - 28 * op, k = mov(t, G4 + 0.15, C0); arm2(K, sL, [sL[0] - 4, sL[1] + 6], [acx - 11, DT - 3], C); arm2(K, sR, [sR[0] + 6, sR[1] + 1], [lerp(sR[0] + 6, x0 + 8, k), lerp(DT - 3, y, k)], C); }
        else { arm2(K, sL, [sL[0] - 4, sL[1] + 6], [acx - 11, DT - 3], C); arm2(K, sR, [sR[0] + 4, sR[1] + 6], [acx + 12, DT - 3], C); }
        /* the arms of the person */
        if (t > V0) { const rest = [px + 2, DT - 1], rR = [px + 34, DT - 1]; let h = rest, up2h = 0;
          if (wk) h = [px + 1 + Math.round(Math.sin(t * 9) * 2), py + 58]; else if (t < O0) h = [lerp(px + 1, x1 - 6, mov(t, V1, O0)), lerp(py + 58, yb - 8, mov(t, V1, O0))]; else if (t < O1) h = [x1 - 6, yb - 8 - 28 * op]; else if (t < T1) { const w = [[O1, x1 - 6, yb - 36], [S1, x0 + 22, yb - 12], [S2, x0 + 42, yb - 14], [S3, x0 + 62, yb - 11], [T0, x0 + 62, yb - 11], [T1, dk[0] + 13, dk[1] - 9]]; let i = 0; while (i < w.length - 2 && t > w[i + 1][0]) i++; const k = mov(t, Math.max(w[i][0], w[i + 1][0] - 0.3), w[i + 1][0]); h = [lerp(w[i][1], w[i + 1][1], k), lerp(w[i][2], w[i + 1][2], k)]; } else if (t < B1 + 0.05) h = [dk[0] + 13, dk[1] - 6]; else if (t < E1) { const k = mov(t, B1 + 0.05, E0); h = k < 1 ? [lerp(home[0] + 13, x1 - 6, k), lerp(home[1] - 6, yb - 38, k)] : [x1 - 6, yb - 8 - 28 * op]; } else h = [lerp(x1 - 6, CX + 12, mov(t, E1, PT)), yb - 11 - (t < PT + 0.7 ? (1 - pat) * 6 : 0)];
          armW(K, FND, pR, wk ? [px + 35, py + 58] : rR); armW(K, FND, pL, h); if (t > S1 - 0.3 && t < T0) { const s = tint(FND, 8, 10); R(Math.round(h[0]) - 9, Math.round(h[1]) - 2, 6, 4, OUTL); R(Math.round(h[0]) - 8, Math.round(h[1]) - 1, 6, 2, s); } }
      }, (g) => {
        const A = mpl(g, L.draft, { size: 21, fill: "#FFFFFF" }).g, B = mpl(g, L.fact, { size: 21, fill: "#FFE08C" }).g, C = mpl(g, L.check, { size: 21, fill: "#BFF0D8" }).g;
        return (t) => { popPut(A, t, 0.35, CX * 4, 484); const m = mov(t, B0, B1); popPut(B, t, T2 + 0.05, lerp(604, 508, m), lerp(150, 108, m)); popPut(C, t, PT + 0.1, CX * 4, 230); };
      });
    },
  };

  SC.whistle = {
    dur: 12.4, still: 11.8,
    build(svg, api) {
      const L = { sample: "your sample", draft: "your draft" };
      const B0 = 1.5, EAR = 2.1, GO = 4.4, TW = [4.8, 5.6, 6.4], TE = 7.1, N0 = 7.5, TAP = 8.3, FND = "jim", GY = 53, BX = 96, BT = 52, NB = "#6C8EF5", NG = "#A7AEBB";
      /* a round note that bounces, and a square note that marches */
      const round = (K, x, y, k, tw, sq = 0, c = NB) => { if (k <= 0.15) return; x = Math.round(x); y = Math.round(y); const r = k > 0.8 ? 5 : k > 0.5 ? 3 : 2, h = 11; if (r === 5) { const T0 = [x + 4, y], e = [x + 4 + tw * 0.5, y - h]; seg1(K, T0, e, OUTL, 3); seg1(K, e, [e[0] + 6, e[1] + 4], OUTL, 4); seg1(K, [e[0] + 6, e[1] + 4], [e[0] + 6, e[1] + 7], OUTL, 3); seg1(K, [e[0] + 1, e[1] + 1], [e[0] + 5, e[1] + 4], c, 2); } ell(K, x, y, r + 1 + sq, r + 1 - sq, OUTL); ell(K, x, y, r + sq, r - sq, c); if (r > 2) K.R(x - 2 - sq, y - 3 + sq, 3, 2, "#D6E0FF"); };
      const square = (K, x, y, k) => { if (k <= 0.2) return; x = Math.round(x); y = Math.round(y); if (k < 0.8) { K.box(x - 3, y - 3, 7, 7, NG); return; } K.R(x + 2, y - 14, 3, 14, OUTL); K.R(x + 2, y - 15, 9, 4, OUTL); K.R(x + 4, y - 14, 6, 2, NG); K.box(x - 5, y - 5, 10, 10, NG); K.R(x - 4, y - 4, 8, 1, "#D9DCE4"); };
      /* the way of the round notes: from the lips, or from the box, in hops along the top of the picture */
      const hop = (u, x0, y0, base, hgt, len, end) => { const x = lerp(x0, 188, u), d = u * (188 - x0), h = Math.abs(Math.sin((d / len) * Math.PI)), into = cl(d / 13); return [x, lerp(y0, lerp(base, end, io(cl((x - 122) / 46))), io(into)) - h * hgt * cl(d / 26), h]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 116, "#FFF6DE", "#FFFDF6", "#F6E8C6"); pxPlant(K, 187, 134);
        /* the desk the person sits on */
        rbox(-6, 96, 74, 6, "#EBCFA3"); R(0, 97, 67, 1, "#F8E6C8"); box(-4, 102, 66, 34, "#DDB98D"); R(0, 103, 61, 2, "#C29468"); box(46, 110, 10, 4, "#C29468"); ell(K, 30, 137, 36, 2, SHD);
        /* the person: whistles, taps a foot */
        const fx = 18, fy = 40, beat = t > TAP ? Math.max(0, Math.sin((t - TAP) * 7.4)) : 0, nod = Math.round((t > TAP ? beat : Math.abs(Math.sin(t * 3.2))) * 1.4); const up = clip(K, 0, 0, SW, 97); person(up, FND, fx, fy, { d: 1, dy: nod }); { const mx = fx + 18, my = fy + 27 + nod; up.R(fx + 10, my - 3, 17, 8, tint(FND, 8, 10)); pxDisc(up, mx, my + 1, 3, "#9E5650"); pxDisc(up, mx, my + 1, 1, "#5E3530"); [[-6, 0], [6, 0]].forEach(([a]) => up.R(mx + a - 1, my, 2, 2, "#F2B8A8")); }
        /* its legs hang over the front of the desk */
        const tr = tint(FND, 8, 27) || "#3C4456"; [[fx + 7, 0], [fx + 20, beat]].forEach(([x, b], i) => { const kick = Math.round(b * 4), k = i ? kick : 0; box(x, 94, 10, 10, "#5B6478"); poly(K, [[x, 102], [x + 9, 102], [x + 9 + k, 124 - (k >> 1)], [x + k, 124 - (k >> 1)]], "#5B6478"); R(x + 1, 100, 8, 5, "#5B6478"); rbox(x + k - 1, 123 - (k >> 1) - (k >> 1), 15, 6, "#3A3F4C"); });
        armW(K, FND, [fx + 5, fy + 45], [fx - 6, 93]); armW(K, FND, [fx + 31, fy + 45], [fx + 44, 93]);
        /* the cabinet with the music box */
        const jig = t > TE && t < N0 ? Math.round(Math.sin(t * 40)) : 0, play = t > B0 ? Math.abs(Math.sin(t * (t > N0 ? 7.4 : 5))) : 0; ell(K, BX + 2, 138, 26, 2, SHD); rbox(BX - 24, 76, 50, 5, "#EBCFA3"); box(BX - 21, 81, 44, 56, "#C29468"); box(BX - 18, 106, 38, 13, "#DDB98D"); box(BX - 18, 121, 38, 13, "#DDB98D"); [112, 127].forEach((y) => R(BX - 3, y, 9, 2, "#A37853"));
        const bx = BX - 19 + jig; /* the lid */ poly(K, [[bx + 1, BT + 1], [bx + 4, BT - 12], [bx + 37, BT - 12], [bx + 36, BT + 1]], "#5FC296"); poly(K, [[bx + 5, BT - 1], [bx + 7, BT - 9], [bx + 34, BT - 9], [bx + 33, BT - 1]], MNL); rbox(bx, BT, 38, 25, MNT); R(bx + 1, BT + 1, 36, 2, MNL); R(bx + 1, BT + 21, 36, 3, MND);
        /* the drum with pins */
        box(bx + 4, BT + 5, 17, 11, "#FFCA54"); for (let i = 0; i < 9; i++) { const q = (i * 5 + Math.floor(t > B0 ? t * 8 : 0)) % 15; R(bx + 5 + q, BT + 7 + (i % 3) * 3, 1, 1, "#8A641C"); }
        /* the crank */ { const a = t > B0 ? t * 5 : 0.6, p = [bx - 5 + Math.cos(a) * 1.5, BT + 12 + Math.sin(a) * 5]; box(bx - 4, BT + 11, 5, 3, "#A7AEBB"); seg1(K, [bx - 5, BT + 12], p, OUTL, 3); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, "#FFCA54"); }
        /* three tiny screws on its side */
        const SY = [BT + 5, BT + 12, BT + 19], SX = bx + 31; SY.forEach((y, i) => { const a = t < TW[i] ? 0 : Math.min(1, (t - TW[i]) / 0.5) * 3, on = t > TW[i] + 0.45; pxDisc(K, SX, y, 3, OUTL); pxDisc(K, SX, y, 2, on ? NB : "#D9DCE4"); const q = Math.floor(a * 2) % 2; q ? R(SX, y - 1, 1, 3, OUTL) : R(SX - 1, y, 3, 1, OUTL); });
        /* the notes of the box: a square, slow row, then round ones */
        const step = 0.46, adv = (a) => { const n = Math.floor(a / step), f = cl(((a / step) % 1) / 0.45); return (n + io(f)) * 9; };
        /* it marches along a line on the air: out of the box and off to the right */
        for (let i = 0; i < 12; i++) { const t0 = B0 + 0.2 + i * step * 2; if (t0 > TE - 0.2 || t < t0) continue; const x = BX + 22 + adv(t - t0), k = Math.min(cl((t - t0) / 0.2), cl((190 - x) / 5), 1 - cl((t - TE - ((x - 118) / 72) * 0.3) / 0.14)); square(K, x, GY, k); }
        const bounce = (t0, x0, y0, base, hgt, len, end, tw) => { const life = (188 - x0) / 34, u = (t - t0) / life; if (u < 0 || u > 1) return; const [x, y, h] = hop(u, x0, y0, base, hgt, len, end); round(K, x, y, Math.min(cl(u * 9), cl((1 - u) * 12)), Math.sin(t * 4 + tw) * 5, h < 0.22 && u > 0.12 ? 1 : 0); };
        for (let i = 0; i < 13; i++) bounce(0.3 + i, 62, 68, 27, 10, 22, 27, i);
        for (let i = 0; i < 6; i++) bounce(7.45 + i, 118, 58, 54, 11, 22, 54, i + 3);
        /* the agent beside it, on a low step */
        const C = SK, cx = 154, fo = 134; ell(K, cx, 139, 20, 2, SHD); box(cx - 16, fo, 33, 5, "#DDB98D"); const w = t > GO && t < TE, l = mov(t, EAR, EAR + 0.4) * (1 - mov(t, GO, GO + 0.3)), hp = t > N0 + 0.3; robo(K, cx, fo, C, { d: t < EAR ? -2 : l > 0.5 ? (Math.floor((t - EAR) / 0.8) % 2 ? -3 : -2) : -3, up: w ? 1 : t > EAR && l > 0 && Math.floor((t - EAR) / 0.8) % 2 ? 1 : 0, happy: hp, unsure: l > 0.5 && t > 2.9, nL: 1, nR: 1 });
        const sL = [cx - 9, fo - 15], sR = [cx + 9, fo - 15];
        /* right hand at the ear */
        { const e = [lerp(cx + 14, cx + 19, l), lerp(fo - 8, fo - 31, l)]; arm2(K, sR, [lerp(cx + 13, cx + 23, l), lerp(fo - 12, fo - 18, l)], e, C); if (l > 0.9) { [[0, 0], [1, 1]].forEach(() => {}); R(cx + 18, fo - 35, 3, 3, C.l); R(cx + 17, fo - 36, 5, 1, OUTL); R(cx + 21, fo - 35, 1, 3, OUTL); } }
        /* left hand turns the screws with a small screwdriver */
        let h = [cx - 14, fo - 8]; if (t > GO) { const w2 = [[GO, cx - 14, fo - 8]].concat(TW.map((a, i) => [a, SX + 16, SY[i] + 1]), [[TE - 0.1, SX + 16, SY[2] + 1], [TE + 0.35, cx - 14, fo - 8]]); let i = 0; while (i < w2.length - 2 && t > w2[i + 1][0]) i++; const k = mov(t, Math.max(w2[i][0], w2[i + 1][0] - 0.3), w2[i + 1][0]); h = [lerp(w2[i][1], w2[i + 1][1], k), lerp(w2[i][2], w2[i + 1][2], k)]; }
        const near = cl((fo - 8 - h[1]) / 20), tw = TW.some((a) => t > a && t < a + 0.5) ? Math.floor(t * 12) % 2 : 0; if (near > 0.4) { seg1(K, [h[0] - 3, h[1]], [h[0] - 13, h[1]], OUTL, 3); seg1(K, [h[0] - 3, h[1]], [h[0] - 12, h[1]], "#D9DCE4", 1); R(Math.round(h[0]) - 7, Math.round(h[1]) - 2 + tw, 5, 4, "#FFCA54"); R(Math.round(h[0]) - 7, Math.round(h[1]) - 3 + tw, 5, 1, OUTL); R(Math.round(h[0]) - 7, Math.round(h[1]) + 2 + tw, 5, 1, OUTL); }
        arm2(K, sL, [lerp(cx - 13, cx - 18, near), lerp(fo - 12, fo - 14, near)], h, C);
      }, (g) => {
        const A = mpl(g, L.sample, { size: 21, fill: "#DCE5FF" }).g, B = mpl(g, L.draft, { size: 21, fill: "#FFFFFF" }).g;
        return (t) => { popPut(A, t, 0.6, 132, 118); popPut(B, t, B0 + 0.3, (BX + 1) * 4, 376); };
      });
    },
  };

  /* ---- player ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let off = 0, raf = 0, seen = false, held = calm;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(held ? sc.still : (((now + off) % sc.dur) + sc.dur) % sc.dur, now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, hold: () => { held = true; tick(); }, poke: () => { held = false; tick(); }, redraw: () => frame() };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
