/* Bright coded scenes for "AI agents for founders: 7 articles". Vanilla JS, no library.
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
  const YLW = "#FFDF45", YLD = "#DDBF3A", YLL = "#FFF6BF", MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", GLS = "#EAF6FF";
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot, coat dresses it in white, sit puts it on the floor, strain screws up its eyes */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0, coat = 0, sit = 0, strain = 0, na = 0 } = o; cx = Math.round(cx); foot = Math.round(foot); const B = coat ? "#FFFFFF" : C.c;
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, B, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, coat ? C.c : C.l); };
    if (!sit) [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; if (!na) { if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR); }
    rbox(cx - 10, foot - 21, 21, 16, B); R(cx - 9, foot - 20, 19, 1, coat ? "#FFFFFF" : C.l);
    if (coat) { R(cx, foot - 19, 1, 14, "#C3CCDA"); [[-4, 3], [3, 4]].forEach(([a, h]) => R(cx + a - 1, foot - 20, 3, h, C.c)); R(cx + 3, foot - 13, 5, 4, "#C3CCDA"); R(cx + 4, foot - 12, 3, 2, "#EEF2F8"); }
    if (sit) [cx - 6, cx + 6].forEach((x) => { pxDisc(K, x, foot - 4, 5, OUTL); pxDisc(K, x, foot - 4, 4, C.c); pxDisc(K, x, foot - 4, 2, C.l); });
    R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, YLW);
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, YLW)); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x, i) => { if (strain) { const m = i ? -1 : 1, q = i ? x + 2 : x; [[0, 0], [1, 1], [2, 2], [1, 3], [0, 4]].forEach(([a, b]) => P(q + a * m, foot - 35 + b, OUTL)); } else if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (strain) { R(cx - 3 + d, foot - 28, 7, 4, OUTL); R(cx - 2 + d, foot - 27, 5, 2, "#FFFFFF"); P(cx + d, foot - 27, "#C3CCDA"); P(cx + d, foot - 26, "#C3CCDA"); } else if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const turn2 = (c, a) => (x, y) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)];
  const rr = (K, c, w, h, a, r, fill, line = OUTL) => { const q = turn2(c, a), P0 = []; [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([i, j, d]) => { for (let k = 0; k <= 4; k++) { const z = ((d + k * 22.5) * Math.PI) / 180; P0.push(q(i * (w / 2 - r) + Math.cos(z) * r, j * (h / 2 - r) + Math.sin(z) * r)); } }); poly(K, P0, fill, line); };
  const tube = (K, pts, w, c, l) => { [[OUTL, w + 2], [c, w]].forEach(([k, q]) => { for (let i = 0; i + 1 < pts.length; i++) { seg1(K, pts[i], pts[i + 1], k, q); } }); if (l) for (let i = 0; i + 1 < pts.length; i++) seg1(K, [pts[i][0] - 1, pts[i][1] - Math.floor(w / 4)], [pts[i + 1][0] - 1, pts[i + 1][1] - Math.floor(w / 4)], l, Math.max(1, Math.floor(w / 5))); };
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* round shapes that belong together, with one line round all of them: [x, y, rx, ry] */
  const lump = (K, E, c) => { E.forEach(([x, y, a, b]) => ell(K, Math.round(x), Math.round(y), a + 1, b + 1, OUTL)); E.forEach(([x, y, a, b]) => ell(K, Math.round(x), Math.round(y), a, b, c)); };
  const puff = (K, x, y, r, c = "#FFFFFF") => { if (r > 0) { pxDisc(K, Math.round(x), Math.round(y), Math.round(r) + 1, "#C9CFDC"); pxDisc(K, Math.round(x), Math.round(y), Math.round(r), c); } };
  const plus = (K, x, y, c = "#6C8EF5") => { x = Math.round(x); y = Math.round(y); K.R(x, y - 2, 1, 5, c); K.R(x - 2, y, 5, 1, c); K.P(x, y, "#FFFFFF"); };
  /* the same painter, moved to the side */
  const slide = (K, dx, dy = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x + dx, y + dy, w, h, this.fillStyle); } });
  /* the hand of an agent, on top of what it holds */
  const limb1 = (K, h) => { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); };
  /* the painter turned by quarter turns, or mirrored */
  const turnP = (K, cx, cy, q, m = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { let a = x - cx, b = y - cy, c = w, d = h; for (let i = 0; i < q; i++) { const n = [-(b + d), a, d, c]; a = n[0]; b = n[1]; c = n[2]; d = n[3]; } if (m) a = -(a + c); K.R(cx + a, cy + b, c, d, this.fillStyle); } });
  /* leans what it paints to the side, more the higher it is over f */
  const leanP = (K, f, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round(Math.max(0, f - y - j) * k), y + j, w, 1, this.fillStyle); } });
  /* tilts what it paints round cx */
  const tiltP = (K, cx, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let i = 0; i < w; i++) K.R(x + i, y + Math.round((x + i - cx) * k), 1, h, this.fillStyle); } });
  /* the grown up people of this page, in their own clothes */
  const wear = (key, from, m) => { const p = CAST[from].p.slice(); Object.keys(m).forEach((i) => (p[+i] = m[i])); CAST[key] = { r: CAST[from].r, p }; };
  wear("oscB", "oscar", { 11: "#8FC3F7", 12: "#6FA3DC" });
  wear("angM", "angela", { 12: "#7FD8AE", 13: "#5FC296", 14: "#FFFFFF" });
  wear("kelL", "kelly", { 14: "#CDB8FF", 15: "#E6DEFF", 16: "#A58BEF" });
  wear("jimM", "jim", { 10: "#BFF0D8", 11: "#5FC296", 12: "#7FD8AE" });
  wear("pamB", "pam", { 14: "#A9C6F0", 15: "#7FA6E0" });
  const MA = { c: "#7FD8AE", l: "#DDF7EA" };
  /* a very small agent: 15 wide, 28 high with its aerial */
  const mini = (K, cx, f, C, o = {}) => { cx = Math.round(cx); f = Math.round(f); const { R, P, rbox } = K, { d = 0, step = 0, aL, aR, happy = 0, phones = 0, legs = 1 } = o;
    const limb = (k, to) => { const a = [cx + k * 4, f - 8], b = to || [cx + k * 7, f - 5]; seg1(K, a, b, OUTL, 3); seg1(K, a, b, C.c, 1); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 1, C.l); };
    if (legs) [cx - 5, cx + 1].forEach((x, i) => rbox(x, f - 4 - (step === i + 1 ? 2 : 0), 5, 4, C.c)); const hi = (q) => q && q[1] < f - 16; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR); rbox(cx - 5, f - 11, 11, 8, C.c);
    R(cx, f - 25, 1, 3, OUTL); pxDisc(K, cx, f - 26, 2, OUTL); R(cx - 1, f - 27, 3, 3, YLW); rbox(cx - 8, f - 23, 17, 14, C.c); R(cx - 7, f - 22, 15, 1, C.l); rbox(cx - 6, f - 20, 13, 9, "#FFFFFF", "#FFFFFF");
    [cx - 3 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, f - 16, OUTL); P(x, f - 17, OUTL); P(x + 1, f - 16, OUTL); } else R(x - 1, f - 18, 2, 3, OUTL); }); R(cx - 1 + d, f - 13, 3, 1, OUTL); P(cx - 2 + d, f - 14, OUTL); P(cx + 2 + d, f - 14, OUTL);
    if (phones) { const H = [[cx - 9, f - 17], [cx - 8, f - 23], [cx - 3, f - 26], [cx + 3, f - 26], [cx + 8, f - 23], [cx + 9, f - 17]]; tube(K, H, 1, "#B69CFF"); [cx - 12, cx + 8].forEach((x) => rbox(x, f - 20, 5, 9, "#B69CFF")); }
    if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR); };
  /* small even waves in place of writing */
  const waves = (K, x, y, w, c = "#8E9BB3") => { for (let i = 0; i < w; i++) K.R(Math.round(x) + i, Math.round(y) + [0, 1, 2, 1][i % 4], 1, 1, c); };
  /* the right half as a mirror picture of the left half */
  const flip = (K, m) => turnP(K, m, 0, 0, 1);
  const CATC = { b: "#CBC6D8", s: "#9F98B4", w: "#FFFFFF", e: "#F2B8C6", n: "#E89BB0", l: OUTL };
  /* the fat office cat from the front, s is its size, d turns the face */
  const cat = (K, cx, f, s = 1, o = {}) => {
    const { d = 0, eyes = 1, tail = 0, C = CATC, stripes = 1, plain = 0 } = o, lumpL = (E, c) => { E.forEach(([x, y, a, b]) => ell(K, x, y, a + 1, b + 1, C.l)); E.forEach(([x, y, a, b]) => ell(K, x, y, a, b, c)); }, X = (v) => Math.round(cx + v * s), Y = (v) => Math.round(f + v * s), r = (v) => Math.max(1, Math.round(v * s)), E = (x, y, a, b, c) => ell(K, X(x), Y(y), r(a), r(b), c);
    const T = spline([[X(14), Y(-4)], [X(24), Y(-3)], [X(27), Y(-12)], [X(23 + tail), Y(-20)]]), tw = Math.max(2, r(5)); T.forEach((p) => K.R(Math.round(p[0] - tw / 2) - 1, Math.round(p[1] - tw / 2) - 1, tw + 2, tw + 2, C.l)); T.forEach((p, i) => K.R(Math.round(p[0] - tw / 2), Math.round(p[1] - tw / 2), tw, tw, stripes && Math.floor(i / Math.max(3, 6 * s)) % 3 === 2 ? C.s : C.b));
    const h = d * s * 2, ear = (k) => poly(K, [[X(k * 13) + h, Y(-37)], [X(k * 11) + h, Y(-50)], [X(k * 3) + h, Y(-44)]], C.b, C.l);
    lumpL([[X(0), Y(-13), r(19), r(13)], [X(0), Y(-24), r(14), r(10)]], C.b); if (!plain) E(0, -11, 11, 10, C.w); ear(-1); ear(1); lumpL([[X(0) + h, Y(-35), r(15), r(11)]], C.b); if (s > 0.8) [-1, 1].forEach((k) => poly(K, [[X(k * 11) + h, Y(-41)], [X(k * 10) + h, Y(-46)], [X(k * 6) + h, Y(-43)]], C.e, null));
    if (stripes) { [-5, 0, 5].forEach((x, i) => K.R(X(x) + h, Y(-46), r(2), r(i === 1 ? 6 : 4), C.s)); [-1, 1].forEach((k) => [-17, -12].forEach((y) => K.R(k > 0 ? X(13) : X(-18), Y(y), r(5), r(2), C.s))); }
    ell(K, X(0) + h + Math.round(d), Y(-30), r(7), r(4), C.w); K.R(X(-1) + h + Math.round(d), Y(-33), r(3), r(2), C.n); if (s > 0.8) { K.R(X(0) + h + d, Y(-31), 1, 2, C.l); [[-3, -29], [-2, -28], [-1, -28], [1, -28], [2, -28], [3, -29]].forEach(([a, b]) => K.P(X(a) + h + d, Y(b), C.l)); } else K.R(X(-2) + h, Y(-29), r(5), 1, C.l);
    [-8, 5].forEach((x) => { const a = X(x) + h + d, b = Y(-37); if (eyes === 1) { K.R(a, b, r(5), 1, C.l); K.R(a + r(1), b + 1, r(3), 2, C.l); } else if (eyes === 2) { K.R(a, b - 2, r(5), r(5), C.l); K.R(a + (d < 0 ? 0 : d > 0 ? r(3) : r(1)), b - 1, 2, 2, "#FFFFFF"); } else K.R(a, b + 1, r(5), 1, C.l); });
    [-8, 8].forEach((x) => { E(x, -3, 7, 4, C.l); ell(K, X(x), Y(-3), r(6), r(3), C.w); });
  };
  /* the same cat asleep, rolled up: 34 wide, 18 high */
  const catNap = (K, cx, f, o = {}) => { cx = Math.round(cx); f = Math.round(f); const C = CATC, br = o.br || 0; const T = spline([[cx + 13, f - 6], [cx + 17, f - 2], [cx + 6, f - 2], [cx - 2, f - 2]]);
    lump(K, [[cx + 3, f - 7 - br, 13, 7 + br]], C.b); [2, 7, 12].forEach((x) => K.R(cx + x, f - 14 - br * 2, 2, 5, C.s)); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 4) % 3 === 2 ? C.s : C.b));
    const hx = cx - 9, hy = f - 7; [-1, 1].forEach((k) => poly(K, [[hx + k * 7, hy - 2], [hx + k * 6, hy - 10], [hx + k, hy - 6]], C.b)); lump(K, [[hx, hy, 8, 6]], C.b); [-3, 0, 3].forEach((x) => K.R(hx + x, hy - 6, 1, 3, C.s)); ell(K, hx, hy + 3, 4, 2, C.w); K.R(hx - 1, hy + 1, 2, 1, C.n); [-5, 2].forEach((x) => { K.R(hx + x, hy, 3, 1, OUTL); K.P(hx + x - 1 + (x > 0 ? 4 : 0), hy - 1, OUTL); }); };
  /* a chat: a white speech bubble with grey waves. face gives it eyes, happy closes them, legs lets it stand on two feet */
  const bub = (K, cx, cy, w, h, o = {}) => {
    cx = Math.round(cx); cy = Math.round(cy); const { R, P } = K, { face = 0, d = 0, up = 0, lines = 2, tail = -1, happy = 0, step = 0, legs = 0, mouth = 0 } = o, x = cx - Math.floor(w / 2), y = cy - Math.floor(h / 2), tx = cx + tail * Math.round(w * 0.26), W = o.tint || "#FFFFFF";
    if (legs) [[-4, 1], [4, 2]].forEach(([a, k]) => { const f = y + h + legs - (step === k ? 2 : 0); R(cx + a, y + h - 1, 2, f - y - h, OUTL); K.rbox(cx + a - 2, f - 2, 7, 4, YLW); });
    if (tail) poly(K, [[tx - 3, y + h - 2], [tx + 3, y + h - 2], [tx + tail * 3, y + h + 4]], W);
    R(x + 2, y, w - 4, h, OUTL); R(x, y + 2, w, h - 4, OUTL); R(x + 1, y + 1, w - 2, h - 2, OUTL); R(x + 2, y + 1, w - 4, h - 2, W); R(x + 1, y + 2, w - 2, h - 4, W); if (tail) R(tx - 2, y + h - 1, 5, 1, W);
    if (face) { const e = cy - Math.max(1, Math.floor(h * 0.12)); [-4, 3].forEach((a) => { if (happy) { P(cx + a + d - 1, e, OUTL); P(cx + a + d, e - 1, OUTL); P(cx + a + d + 1, e - 1, OUTL); P(cx + a + d + 2, e, OUTL); } else { R(cx + a + d, e - 2 - up, 2, 3, OUTL); } }); if (mouth) { R(cx - 2 + d, e + 3, 4, 1, OUTL); P(cx - 3 + d, e + 2, OUTL); P(cx + 2 + d, e + 2, OUTL); } if (lines && h > 17) waves(K, x + 5, cy + Math.floor(h * 0.24), w - 11, "#A9AFBF"); }
    else for (let i = 0; i < lines; i++) waves(K, x + 4, y + 3 + i * 4, i === lines - 1 && lines > 1 ? Math.floor((w - 8) * 0.6) : w - 8, "#A9AFBF");
  };
  /* a cast member at four times the size: a friendly giant. The corners are smoothed twice */
  const quad = (K, n, x, y, rows = 32) => {
    let g = []; for (let j = 0; j < rows; j++) { g.push([]); for (let i = 0; i < 18; i++) { const c = CAST[n].r[j] && CAST[n].r[j][i]; g[j].push(!c || c === "." ? "" : tint(n, i, j)); } }
    for (let z = 0; z < 2; z++) { const o = [], at = (i, j) => (g[j] && g[j][i]) || ""; for (let j = 0; j < g.length; j++) { const u = [], v = []; for (let i = 0; i < g[j].length; i++) { const p = at(i, j), a = at(i, j - 1), b = at(i + 1, j), c = at(i - 1, j), d = at(i, j + 1); u.push(c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p); v.push(d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p); } o.push(u, v); } g = o; }
    g.forEach((r, j) => { for (let i = 0; i < r.length; ) { let k = i; while (k < r.length && r[k] === r[i]) k++; if (r[i]) K.R(x + i, y + j, k - i, 1, r[i]); i = k; } });
  };
  /* only the outline of a shape */
  const rim = (K, pts) => pts.forEach((p, i) => seg1(K, p, pts[(i + 1) % pts.length], OUTL));
  /* a sheet of paper with waves on it */
  const paper = (K, x, y, w, h, c = "#FFFFFF", l = "#A9AFBF") => { x = Math.round(x); y = Math.round(y); K.rbox(x, y, w, h, c); for (let q = y + 3; q < y + h - 3; q += 4) waves(K, x + 3, q, w - 6, l); };
  /* a question mark, 5 wide and 8 high */
  const askM = (K, x, y, c = "#4E6FD0", s = 1) => { x = Math.round(x); y = Math.round(y); [[1, 0, 3, 1], [0, 1, 2, 1], [3, 1, 2, 2], [2, 3, 2, 1], [2, 4, 1, 1], [2, 6, 1, 1]].forEach(([a, b, w, h]) => K.R(x + a * s, y + b * s, w * s, h * s, c)); };
  /* a painter that makes everything smaller or larger round one point */
  const zoomP = (K, cx, cy, kx, ky = kx) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.round(cx + (x - cx) * kx), b = Math.round(cy + (y - cy) * ky), c = Math.round(cx + (x + w - cx) * kx), d = Math.round(cy + (y + h - cy) * ky); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* one arm of an agent, drawn by hand: k is the side, h the hand */
  const rArm = (K, cx, f, k, h, C) => { const q = [Math.round(cx) + k * 9, Math.round(f) - 15]; seg1(K, q, h, OUTL, 5); seg1(K, q, h, C.c, 3); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, C.l); };
  const mugE = (K, x, f, c) => { x = Math.round(x); f = Math.round(f); K.rbox(x + 2, f - 7, 4, 5, "#FFFFFF"); K.rbox(x - 4, f - 9, 8, 9, c); K.R(x - 3, f - 8, 6, 1, "#FFFFFF"); K.R(x - 2, f - 5, 1, 3, "#FFFFFF"); };
  const bush = (K, x, f, c = "#CDB8FF", s = 1) => { [[-6, -19, 5, 4], [6, -21, 5, 4], [0, -26, 5, 5], [0, -17, 5, 4]].forEach(([a, b, p, q]) => { ell(K, Math.round(x + a * s), Math.round(f + b * s), p + 1, q + 1, OUTL); }); [[-6, -19, 5, 4], [6, -21, 5, 4], [0, -26, 5, 5], [0, -17, 5, 4]].forEach(([a, b, p, q]) => { ell(K, Math.round(x + a * s), Math.round(f + b * s), p, q, "#7FD8AE"); K.R(Math.round(x + a * s) - 2, Math.round(f + b * s) - 2, 3, 1, "#BFF0D8"); }); poly(K, [[x - 7, f - 11], [x + 7, f - 11], [x + 5, f], [x - 5, f]], c); };
  const DG = "#F0CF94", DL = "#FBE9C6", DE = "#A37853";
  const dogF = (K, x, f, k, ex, tl) => { x = Math.round(x); f = Math.round(f); const { rbox } = K; { const w = Math.sin(tl) * 3, p = spline([[x + 7, f - 3], [x + 13, f - 5], [x + 15 + w, f - 10]]); [[OUTL, 2], [DG, 1]].forEach(([c, r]) => p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), r, c))); }
    ell(K, x, f - 8, 10, 8, OUTL); K.R(x - 9, f - 7, 19, 7, OUTL); ell(K, x, f - 8, 9, 7, DG); K.R(x - 8, f - 7, 17, 6, DG); ell(K, x, f - 9, 4, 6, DL); [x - 7, x + 1].forEach((q) => rbox(q, f - 5, 7, 5, DL)); K.rbox(x - 6, f - 17, 13, 4, BLU);
    const T = tiltP(K, x, k), h = f - 25; [x - 13, x + 8].forEach((q) => T.rbox(q, h - 6, 6, 14, DE)); T.rbox(x - 9, h - 8, 19, 17, DG); T.R(x - 7, h - 7, 15, 1, DL); T.rbox(x - 5, h + 1, 11, 7, DL, DL); T.rbox(x - 2, h, 5, 4, OUTL); T.R(x, h + 4, 1, 2, OUTL); T.R(x - 2, h + 6, 5, 1, OUTL);
    [x - 6, x + 4].forEach((q) => { T.R(q, h - 4, 3, 4, "#FFFFFF"); T.R(q + ex, h - 4, 2, 3, OUTL); }); T.R(x - 6, h - 6, 3, 1, DE); T.R(x + 4, h - 7, 3, 1, DE); };
  /* a cast member at the size of the drawing, 18 wide and 32 high */
  const small = (K, n, x, y, o = {}) => { x = Math.round(x); y = Math.round(y); const c0 = CAST[n]; for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) { const c = c0.r[j] && c0.r[j][i]; if (c && c !== ".") K.P(x + i, y + j, tint(n, i, j)); } const sl = tint(n, 6, 21), sk = tint(n, 8, 10); [[-1, o.aL || [x + 1, y + 28], [x + 3, y + 22]], [1, o.aR || [x + 16, y + 28], [x + 15, y + 22]]].forEach(([k, h, q]) => { seg1(K, q, h, OUTL, 4); seg1(K, q, h, sl, 2); K.R(Math.round(h[0]) - 2, Math.round(h[1]) - 2, 4, 4, OUTL); K.R(Math.round(h[0]) - 1, Math.round(h[1]) - 1, 2, 2, sk); }); };
  /* people behind a table: the head can move on its own. dy lowers it, shut closes the eyes, sq screws them up */
  const headP = (K, n, x, y, o = {}) => { const { dx = 0, dy = 0, d = 0, up = 0, shut = 0, sq = 0, wide = 0 } = o, H = slide(K, Math.round(dx), Math.round(dy)), sk = tint(n, 8, 10); fig(clip(H, x - 4, y - 4, x + 42, y + 39), n, x, y, d, up); [5, 10].forEach((c, i) => { const a = x + c * 2; if (shut || (o.one && i)) { H.R(a, y + 17, 4, 4, sk); H.R(a, y + 19, 4, 1, OUTL); } else if (sq) { H.R(a, y + 17, 5, 4, sk); const m = i ? -1 : 1, z = i ? a + 3 : a; [[0, 0], [1, 1], [2, 1], [1, 2], [0, 3]].forEach(([u, v]) => H.P(z + u * m, y + 17 + v, OUTL)); } else if (wide) { H.R(a, y + 17, 4, 4, "#FAF8F4"); H.R(a + 1 + (d > 0 ? 1 : d < 0 ? -1 : 0), y + 18, 2, 2, OUTL); } }); if (o.smile) smile(H, n, x, y); if (o.ah) { H.R(x + 10, y + 25, 16, 7, sk); H.rbox(x + 13, y + 25, 10, 8, "#9E5650"); } };
  const bust = (K, n, x, y, o = {}) => { const k = o.lean || 0, B = k ? leanP(K, y + 64, k) : K; fig(clip(B, x - 4, y + 38, x + 42, 400), n, x, y); for (let j = Math.round(o.dy || 0); j < 0; j++) fig(clip(slide(B, 0, j), x - 4, y + 38, x + 42, y + 39), n, x, y); headP(K, n, x, y, k ? Object.assign({}, o, { dx: (o.dx || 0) + Math.round(26 * k) }) : o); };
  const bump = (t, a, h = 5, l = 0.5) => (t > a && t < a + 2 * l ? Math.abs(Math.sin((Math.PI * (t - a)) / l)) * h : 0);
  const pencil = (K, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, YLW, 3); const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / n, (b[1] - a[1]) / n]; seg1(K, a, [a[0] + u[0] * 2, a[1] + u[1] * 2], "#F7C6DD", 3); seg1(K, [b[0] - u[0], b[1] - u[1]], b, OUTL, 1); };
  const cup = (K, x, f) => { x = Math.round(x); f = Math.round(f); poly(K, [[x - 5, f - 12], [x + 5, f - 12], [x + 3, f], [x - 3, f]], "#FFFFFF"); K.R(x - 3, f - 7, 7, 3, "#A6E6C8"); K.R(x - 4, f - 11, 9, 1, "#E3E7EE"); };
  wear("stanG", "stanley", { 12: "#A6E6C8", 13: "#7FD8AE", 14: "#FFFFFF" });
  /* shared by the pictures of this page */
  const winS = (K, x, y, w, h) => { K.rbox(x, y, w, h, "#FFFFFF"); K.vgrad(x + 3, y + 3, w - 6, h - 6, "#BFE3FA", "#F4FBFF", 4); const D = clip(K, x + 3, y + 3, x + w - 3, y + h - 3); pxDisc(D, x + 14, y + 13, 7, YLL); pxDisc(D, x + 14, y + 13, 5, YLW); ell(D, x + w - 16, y + h, 20, 8, "#BFEBCB"); K.R(x + Math.floor(w / 2) - 1, y + 2, 2, h - 4, "#FFFFFF"); };
  const sunC = (K, x, y, r) => { pxDisc(K, x, y, r + 2, YLL); pxDisc(K, x, y, r, YLW); };
  const cloudS = (K, x, y) => { ell(K, x, y, 11, 3, "#FFFFFF"); ell(K, x + 4, y - 3, 6, 4, "#FFFFFF"); };
  /* a standing person with legs and shoes; f is the ground */
  const stand = (K, n, X, f, o = {}) => { const Y = f - 71; [X + 6, X + 20].forEach((x, i) => { const l = o.step === i + 1 ? 3 : 0; K.rbox(x, Y + 58, 11, 10 - l, o.pants || "#363846"); if (!o.bare) K.rbox(x - 1, Y + 66 - l, 13, 6, "#6C8EF5"); }); bust(K, n, X, Y, o); return Y; };
  /* a sitting person: X, top of the head Y, seat line s, ground f */
  const sitP = (K, n, X, Y, s, f, o = {}) => { bust(clip(K, 0, 0, 400, s + 4), n, X, Y, o); [X + 5, X + 20].forEach((x) => { K.rbox(x, s, 11, f - s - 5, o.pants || "#363846"); K.rbox(x - 1, f - 7, 14, 6, "#6C8EF5"); }); };
  const barsT = (K, x, y, w, n, c = "#A9AFBF", g = 3) => { for (let i = 0; i < n; i++) K.R(Math.round(x), Math.round(y) + i * g, i === n - 1 && n > 1 ? Math.round(w * 0.6) : w, 1, c); };

  const rest = (K, n, X, Y, k) => armW(K, n, [X + (k < 0 ? 5 : 31), Y + 46], [X + (k < 0 ? 1 : 35), Y + 57]);
  const frm = (K, x, y, w, h, c = OUTL) => { K.R(x + 1, y, w - 2, 1, c); K.R(x + 1, y + h - 1, w - 2, 1, c); K.R(x, y + 1, 1, h - 2, c); K.R(x + w - 1, y + 1, 1, h - 2, c); };
  wear("ryanW", "ryan", { 10: "#FFFFFF", 11: "#C9CFDC", 12: "#FFFFFF", 13: "#EEF2F8", 14: "#EEF2F8", 15: "#C9CFDC" });
  wear("jimL", "jim", { 10: "#DCCDFF", 11: "#A58BEF", 12: "#CDB8FF" });
  const rArm2 = (K, cx, f, k, e, h, C = SK) => { const q = [Math.round(cx) + k * 9, Math.round(f) - 15]; [[OUTL, 5], [C.c, 3]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, C.l); };
  const platF = (K, x, y, food = 1) => { x = Math.round(x); y = Math.round(y); if (food) { lump(K, [[x - 2, y - 4, 6, 4], [x + 3, y - 3, 4, 3]], "#FFE27A"); [[-5, -5], [0, -7], [3, -4]].forEach(([a, b]) => K.R(x + a, y + b, 3, 1, "#DDBF3A")); K.R(x - 1, y - 3, 2, 2, "#7FD8AE"); K.R(x + 4, y - 5, 2, 2, "#7FD8AE"); K.R(x - 5, y - 2, 2, 2, "#CDB8FF"); } ell(K, x, y + 1, 11, 2, OUTL); ell(K, x, y + 1, 10, 1, "#FFFFFF"); K.R(x - 9, y, 19, 1, "#EEF2F8"); };
  const forkF = (K, a, b) => { seg1(K, a, b, OUTL, 3); seg1(K, a, b, "#C9CFDC", 1); const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / n, (b[1] - a[1]) / n], v = [-u[1], u[0]]; [-2, 0, 2].forEach((k) => seg1(K, [b[0] + v[0] * k, b[1] + v[1] * k], [b[0] + v[0] * k + u[0] * 4, b[1] + v[1] * k + u[1] * 4], OUTL)); seg1(K, [b[0] - v[0] * 2, b[1] - v[1] * 2], [b[0] + v[0] * 2, b[1] + v[1] * 2], OUTL); };

  /* light bulbs of every shape; y is the middle of the glass */
  const bulbK = (K, x, y, k, c, gl = 1) => { const { R, rbox } = K, base = (h, w = 3) => { rbox(x - w + 1, y + h, w * 2 - 1, 5, "#A9B4C8"); R(x - w + 2, y + h + 2, w * 2 - 3, 1, "#DDE4EE"); }, shine = (a, b) => R(x + a, y + b, 2, 2, "#FFFFFF"); if (gl) { const g = [9, 5, 9, 9, 9, 8, 8, 9][k]; pxDisc(K, x, y, g, YLL); }
    if (k === 0) { base(4); lump(K, [[x, y, 6, 6]], c); shine(-3, -3); }
    if (k === 1) { base(2, 2); lump(K, [[x, y, 2, 2]], c); }
    if (k === 2) { base(6); lump(K, [[x, y - 2, 3, 7]], c); shine(-2, -6); }
    if (k === 3) { base(5); const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 4 : 9; p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } poly(K, p, c); shine(-1, -3); }
    if (k === 4) { base(5); rbox(x - 6, y - 6, 12, 12, c); shine(-4, -4); }
    if (k === 5) { base(5); lump(K, [[x, y + 2, 5, 4], [x, y - 3, 3, 4]], c); shine(-2, -4); }
    if (k === 6) { base(4); poly(K, [[x, y - 9], [x + 5, y], [x + 4, y + 5], [x - 4, y + 5], [x - 5, y]], c); shine(-1, -3); }
    if (k === 7) { base(5); [-4, 0, 4].forEach((b) => rbox(x - 6, y + b - 2, 12, 5, c)); [-4, 0, 4].forEach((b) => R(x - 4, y + b - 1, 3, 1, "#FFFFFF")); } };
  const potato = (K, x, y) => { x = Math.round(x); y = Math.round(y); lump(K, [[x - 3, y + 1, 7, 5], [x + 4, y - 2, 6, 5], [x, y - 1, 6, 5]], "#FFDF7A"); [[-6, 1], [1, -3], [6, 0], [-1, 3]].forEach(([a, b]) => K.R(x + a, y + b, 2, 1, "#C9A24B")); K.R(x - 5, y - 2, 4, 1, "#FFF6BF"); K.R(x + 3, y - 5, 4, 1, "#FFF6BF"); };

  const spinB = (K, cx, cy, a, draw) => { const m = new Map(), cs = Math.cos(a), sn = Math.sin(a); let x0 = 1e4, y0 = 1e4, x1 = -1e4, y1 = -1e4; draw(pxPaint({ fillStyle: "", fillRect(x, y, w, h) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) m.set((y + j + 500) * 4000 + x + i + 500, this.fillStyle); [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([p, q]) => { const u = cx + (p - cx) * cs - (q - cy) * sn, v = cy + (p - cx) * sn + (q - cy) * cs; x0 = Math.min(x0, u); y0 = Math.min(y0, v); x1 = Math.max(x1, u); y1 = Math.max(y1, v); }); } })); for (let y = Math.floor(y0) - 1; y <= y1 + 1; y++) for (let x = Math.floor(x0) - 1; x <= x1 + 1; x++) { const u = x - cx, v = y - cy, q = m.get((Math.round(cy - u * sn + v * cs) + 500) * 4000 + Math.round(cx + u * cs + v * sn) + 500); if (q) K.R(x, y, 1, 1, q); } };
  const lawn = (K, W, H, h, sx = 40) => { K.vgrad(0, 0, W, h, "#C6E9FF", "#F6FCFF", 6); sunC(K, sx, 18, 9); [[W * 0.2, 60, 12], [W * 0.62, 80, 15], [W * 0.95, 50, 11]].forEach(([x, a, b]) => ell(K, Math.round(x), h + 3, a, b, "#D5F2DF")); K.R(0, h, W, H - h, "#C6EED2"); K.R(0, h, W, 1, "#A9DDBB"); for (let i = 0; i < W * (H - h) / 420; i++) { const x = (i * 67 + 13) % W, y = h + 6 + ((i * 37) % Math.max(1, H - h - 8)); K.R(x, y, 1, 2, "#A3DAB6"); K.R(x + 2, y - 1, 1, 3, "#A3DAB6"); } };
  /* the office cat, walking. x is the middle of its body, k the way it goes, s the step */
  const catW = (K, x, f, k = 1, o = {}) => { x = Math.round(x); f = Math.round(f); const { s = 0, wide = 0, up = 0, d = 0, paw = 0 } = o, C = CATC, T = spline([[x - k * 10, f - 12], [x - k * 17, f - 14], [x - k * 18, f - 22], [x - k * 14, f - 26]]); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 5) % 3 === 2 ? C.s : C.b));
    [[-9, 0], [-4, 1], [4, 1], [9, 0]].forEach(([a, q], i) => { const l = s && Math.floor(s) % 2 === q ? 2 : paw && i === 3 ? paw : 0; K.rbox(x + k * a - 2, f - 7 - l, 5, 7, i % 3 ? C.s : C.b); K.R(x + k * a - 1, f - 3 - l, 3, 2, C.w); });
    lump(K, [[x, f - 11, 12, 5]], C.b); [-6, -1, 4].forEach((a) => K.R(x + a, f - 16, 2, 5, C.s)); const hx = x + k * 12, hy = f - 18 - up; [-1, 1].forEach((q) => poly(K, [[hx + q * 8, hy - 3], [hx + q * 7, hy - 12], [hx + q * 2, hy - 7]], C.b)); lump(K, [[hx, hy, 9, 7]], C.b); [-3, 0, 3].forEach((a) => K.R(hx + a, hy - 7, 1, 3, C.s)); ell(K, hx + d, hy + 4, 4, 2, C.w); K.R(hx - 1 + d, hy + 2, 2, 1, C.n); [-5, 3].forEach((a) => { if (wide) { K.R(hx + a + d - 1, hy - 3, 4, 4, "#FFFFFF"); K.R(hx + a + d, hy - 2, 2, 3, OUTL); } else { K.R(hx + a + d - 1, hy - 1, 4, 1, OUTL); K.R(hx + a + d, hy, 2, 2, OUTL); } }); };
  /* an agent of any size, with lines as thin as everywhere: s 1 is 27 wide and 47 high */
  const botS = (K, cx, f, s, C = SK, o = {}) => { cx = Math.round(cx); f = Math.round(f); const { R, P, rbox } = K, r = (v) => Math.round(v * s), { d = 0, up = 0, step = 0, happy = 0, wide = 0, unsure = 0, strain = 0, tongue = 0, sit = 0, shut = 0, aL, aR, eL, eR, na = 0, dy = 0, hx = 0 } = o, w1 = Math.max(1, r(3)), D = r(d);
    const limb = (k, e, h) => { const q = [cx + k * r(9), f - r(15)]; h = h || [cx + k * r(13), f - r(8)]; e = e || [(q[0] + h[0]) / 2, (q[1] + h[1]) / 2]; [[OUTL, w1 + 2], [C.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(2, r(3)), OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(1, r(3) - 1), C.l); };
    if (!sit) [-8, 2].forEach((a, i) => rbox(cx + r(a), f - r(7) - (step === i + 1 ? Math.max(1, r(2)) : 0), r(7), r(7), C.c)); else [-6, 6].forEach((a) => { const x = cx + r(a), q = Math.max(3, r(5)); pxDisc(K, x, f - q + 1, q, OUTL); pxDisc(K, x, f - q + 1, q - 1, C.c); pxDisc(K, x, f - q + 1, Math.max(1, q - 3), C.l); });
    const hi = (q) => q && q[1] < f - r(27); if (!na) { if (!aL || hi(aL)) limb(-1, eL, aL); if (!aR || hi(aR)) limb(1, eR, aR); }
    const b = f - r(21), c0 = cx, hw = r(13), H = f - r(41) + Math.round(dy), hh = r(22); rbox(cx - r(10), b, r(10) * 2 + 1, r(16), C.c); R(cx - r(10) + 1, b + 1, r(10) * 2 - 1, 1, C.l);
    cx += Math.round(hx); R(cx - (s > 1.4 ? 1 : 0), H - r(5), s > 1.4 ? 2 : 1, r(5) + 1, OUTL); pxDisc(K, cx, H - r(5) - 1, Math.max(2, r(2)), OUTL); pxDisc(K, cx, H - r(5) - 1, Math.max(1, r(2) - (s > 1.4 ? 1 : 0)), YLW); [-1, 1].forEach((k) => rbox(k < 0 ? cx - hw - r(2) : cx + hw, H + r(7), r(3), r(8), YLW));
    rbox(cx - hw, H, hw * 2 + 1, hh, C.c); R(cx - hw + 1, H + 1, hw * 2 - 1, 1, C.l); rbox(cx - hw + Math.max(2, r(2)), H + r(3), hw * 2 + 1 - 2 * Math.max(2, r(2)), hh - r(6), "#FFFFFF", "#FFFFFF");
    const ew = Math.max(2, r(3)), eh = Math.max(3, r(4)), ey = H + r(7) - up; [-5, 5].forEach((a) => { const x = cx + r(a) + D - Math.floor(ew / 2); if (shut) { R(x, ey + eh - 1, ew + 1, 1, OUTL); } else if (happy) { P(x - 1, ey + 2, OUTL); R(x, ey + 1, ew, 1, OUTL); P(x + ew, ey + 2, OUTL); if (s > 1.3) { R(x, ey, ew, 1, OUTL); P(x - 1, ey + 1, OUTL); P(x + ew, ey + 1, OUTL); } } else if (strain) { const m = a < 0 ? 1 : -1, z = a < 0 ? x : x + ew - 1; for (let i = 0; i < eh; i++) P(z + m * (i < eh / 2 ? i : eh - 1 - i), ey + i, OUTL); } else { if (wide) rbox(x - 1, ey - 1, ew + 2, eh + 2, "#FFFFFF"); R(x, ey, ew, eh, OUTL); R(x, ey, Math.max(1, r(1)), Math.max(1, r(1)), "#FFFFFF"); } });
    const my = H + r(15), mw = Math.max(1, r(2)); if (unsure) { R(cx - mw + D, my + 1, mw, 1, OUTL); R(cx + D, my, mw + 1, 1, OUTL); } else if (wide || o.oh) { rbox(cx - 1 + D, my - 1, Math.max(3, r(3)), Math.max(3, r(4)), "#9E5650"); } else { R(cx - mw + D, my, mw * 2 + 1, 1, OUTL); P(cx - mw - 1 + D, my - 1, OUTL); P(cx + mw + 1 + D, my - 1, OUTL); } if (tongue) { R(cx + D + 1, my + 1, 2, 2, "#F2A9BC"); } cx = c0;
    if (!na) { if (aL && !hi(aL)) limb(-1, eL, aL); if (aR && !hi(aR)) limb(1, eR, aR); } };
  /* one hand of such an agent, on top of what it holds */
  const paw1 = (K, h, s, C = SK) => { const q = Math.max(2, Math.round(3 * s)); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q - 1, C.l); };
  /* one arm of such an agent, drawn by hand */
  const armB = (K, cx, f, s, k, e, h, C = SK) => { const r = (v) => Math.round(v * s), w1 = Math.max(1, r(3)), q = [Math.round(cx) + k * r(9), Math.round(f) - r(15)]; [[OUTL, w1 + 2], [C.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); paw1(K, h, s, C); };
  /* a label that pops up, hidden while it is still a dot; off lets it go again */
  const popQ = (g, t, a, x, y, off = 1e9) => { const k = t < off ? pop(t, a) : 1 - cl((t - off) / 0.25); see(g, k > 0.25 ? 1 : 0); put(g, x * 4, y * 4, k || 0.01, k || 0.01); };
  wear("phyM", "phyllis", { 13: "#A9C6F0", 14: "#DCEEFF", 15: "#7FA6E0" });
  /* the apron of the shop owner, over the clothes */
  const apron = (K, x, y, c = "#FFFFFF") => { x = Math.round(x); y = Math.round(y); seg1(K, [x + 12, y + 41], [x + 12, y + 47], OUTL, 3); seg1(K, [x + 24, y + 41], [x + 24, y + 47], OUTL, 3); seg1(K, [x + 12, y + 41], [x + 12, y + 47], c, 1); seg1(K, [x + 24, y + 41], [x + 24, y + 47], c, 1); K.rbox(x + 8, y + 46, 21, 20, c); K.R(x + 9, y + 47, 19, 1, "#FFFFFF"); K.rbox(x + 12, y + 55, 13, 6, "#7FD8AE"); };
  /* a little shop front on wheels: (x, f) is the lower left corner of the wall, w wide and h high, all in lines and flat colors */
  const stripes = (K, x, y, w, h, a, b, n) => { const s = w / n; for (let i = 0; i < n; i++) K.rbox(Math.round(x + i * s), y, Math.round(x + (i + 1) * s) - Math.round(x + i * s) + 1, h, i % 2 ? b : a); for (let i = 0; i < n; i++) ell(K, Math.round(x + (i + 0.5) * s), y + h - 1, Math.round(s / 2) - 1, 2, i % 2 ? b : a); };
  const ring = (K, cx, cy, r, w, c) => { for (let y = -r; y <= r; y++) { const a = Math.round(Math.sqrt(Math.max(0, (r + 0.4) ** 2 - y * y))), q = r - w, b = Math.abs(y) > q ? -1 : Math.round(Math.sqrt(Math.max(0, (q + 0.4) ** 2 - y * y))); if (b < 0) K.R(cx - a, cy + y, a * 2 + 1, 1, c); else { K.R(cx - a, cy + y, a - b, 1, c); K.R(cx + b + 1, cy + y, a - b, 1, c); } } };
  /* a path of key times: [time, a, b, ..], eased between them */
  const kfE = (t, q) => { if (t <= q[0][0]) return q[0].slice(1); for (let i = 0; i + 1 < q.length; i++) if (t < q[i + 1][0]) { const u = io(run1(t, q[i][0], q[i + 1][0])); return q[i].slice(1).map((v, j) => lerp(v, q[i + 1][j + 1], u)); } return q[q.length - 1].slice(1); };
  const goesK = (t, q) => { for (let i = 0; i + 1 < q.length; i++) if (t >= q[i][0] && t < q[i + 1][0]) return Math.abs(q[i][1] - q[i + 1][1]) + Math.abs(q[i][2] - q[i + 1][2]) > 3 ? 1 : 0; return 0; };
  /* a teapot; f is where it stands */
  const teapot = (K, x, f) => { x = Math.round(x); f = Math.round(f); ring(K, x + 8, f - 6, 4, 1, OUTL); seg1(K, [x - 5, f - 4], [x - 12, f - 10], OUTL, 4); seg1(K, [x - 5, f - 4], [x - 12, f - 10], "#7FD8AE", 2); lump(K, [[x, f - 6, 7, 5]], "#7FD8AE"); K.R(x - 4, f - 10, 6, 1, "#D3F6E5"); K.R(x - 5, f - 5, 11, 2, "#FFFFFF"); K.rbox(x - 4, f - 13, 9, 3, "#5FC296"); K.rbox(x - 1, f - 15, 3, 3, YLW); };
  /* the same person from behind: hair where the face is */
  const backOf = (key, from) => { CAST[key] = { r: CAST[from].r.map((q, j) => (j < 18 ? q.replace(/[^.abcd]/g, "b") : q)), p: CAST[from].p }; };
  backOf("kelLb", "kelL");
  /* a thin limb with a glove or a shoe at its end */
  const hose = (K, a, e, h, glove = 1) => { seg1(K, a, e, OUTL, 2); seg1(K, e, h, OUTL, 2); if (glove) { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, "#FFFFFF"); } };
  /* a lunch box; (x, y) is the hand that carries it */
  const lunch = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); K.R(x - 3, y, 7, 1, OUTL); K.R(x - 3, y, 1, 4, OUTL); K.R(x + 3, y, 1, 4, OUTL); K.rbox(x - 7, y + 3, 15, 10, c); K.R(x - 6, y + 4, 13, 1, "#FFFFFF"); K.R(x - 6, y + 7, 13, 1, OUTL); K.rbox(x - 1, y + 6, 3, 3, YLW); };
  /* two eyes and a mouth */
  const faceE = (K, x, y, o = {}) => { const { d = 0, happy = 0, g = 4 } = o; x = Math.round(x); y = Math.round(y); [-g, g - 1].forEach((a) => { if (happy) { K.P(x + a - 1 + d, y + 1, OUTL); K.R(x + a + d, y, 2, 1, OUTL); K.P(x + a + 2 + d, y + 1, OUTL); } else { K.R(x + a - 1 + d, y - 1, 4, 4, "#FFFFFF"); K.R(x + a + d + (d > 0 ? 1 : 0), y - 1, 2, 4, OUTL); } }); K.R(x - 1 + d, y + 5, 4, 1, OUTL); K.P(x - 2 + d, y + 4, OUTL); K.P(x + 3 + d, y + 4, OUTL); };
  const PK = { c: "#F7C6DD", l: "#FFEAF3" };
  /* digits, 3 wide and 5 high */
  const DGT = { 1: "010110010010111", 2: "111001111100111", 3: "111001111001111", 4: "101101111001001", 6: "111100111101111", 7: "111001010010010", 8: "111101111101111", 9: "111101111001111" };
  const digit = (K, n, x, y, c = OUTL) => { const q = DGT[n]; for (let i = 0; i < 15; i++) if (q[i] === "1") K.P(Math.round(x) + (i % 3), Math.round(y) + Math.floor(i / 3), c); };
  /* a pencil behind the ear of a person whose head is at (x, y) */
  const earPen = (K, x, y) => pencil(K, [x + 38, y + 9], [x + 31, y + 22]);
  /* a chair seen from the front; f is the floor */
  const chairF = (K, x, f, c = "#8FC3F7", l = "#DCEEFF") => { x = Math.round(x); f = Math.round(f); [-8, 6].forEach((a) => K.rbox(x + a, f - 10, 3, 10, "#D6B98A")); K.rbox(x - 9, f - 27, 19, 14, c); K.R(x - 8, f - 26, 17, 1, l); K.rbox(x - 11, f - 13, 23, 4, l); };
  /* a potato with a face, a badge with a squiggle and two tiny hands */
  const potF = (K, x, f, i = 0, o = {}) => { x = Math.round(x); f = Math.round(f); const { hand = 0, shut = 0, wide = 0, happy = 0 } = o, c = ["#E9CF9B", "#E2C48C", "#EFD8AA"][i % 3], w = 9, h = 11, y = f - h; const hd = (a, b) => { K.R(a - 1, b - 1, 4, 4, OUTL); K.R(a, b, 2, 2, c); }; if (hand > 0) { const hy = Math.round(lerp(y + 2, y - h - 2, hand)); seg1(K, [x + w - 2, y], [x + w + 2, hy + 1], OUTL, 3); seg1(K, [x + w - 2, y], [x + w + 2, hy + 1], c, 1); hd(x + w + 1, hy - 1); } else hd(x + w - 1, y + 2); hd(x - w - 1, y + 2); lump(K, [[x, y + 1, w, h - 1], [x + (i % 2 ? 1 : -1), y - 4, w - 2, h - 4]], c); K.R(x - w + 2, y + 1, 2, 1, "#C9A56C"); K.R(x + w - 4, y - 7, 2, 1, "#C9A56C"); K.R(x - 3, y - h + 1, 4, 1, "#FFF3D6");
    const e = y - 7; [-4, 3].forEach((a) => { if (shut) K.R(x + a - 1, e + 1, 3, 1, OUTL); else if (happy) { K.P(x + a - 1, e + 1, OUTL); K.R(x + a, e, 1, 1, OUTL); K.P(x + a + 1, e + 1, OUTL); } else { if (wide) K.R(x + a - 1, e - 1, 4, 4, "#FFFFFF"); K.R(x + a, e, 2, 2, OUTL); } }); if (shut) K.R(x - 1, e + 4, 2, 1, OUTL); else { K.R(x - 1, e + 5, 3, 1, OUTL); K.P(x - 2, e + 4, OUTL); K.P(x + 2, e + 4, OUTL); }
    /* the badge: a blue top and one squiggle */
    K.rbox(x - 5, y + 3, 11, 7, "#FFFFFF"); K.R(x - 4, y + 4, 9, 1, "#8FC3F7"); [0, 1, 1, 0, 0, 1, 1].forEach((q, k) => K.P(x - 3 + k, y + 6 + q, "#4E6FD0")); };
  /* work overalls over the clothes of a person */
  const overP = (K, X, Y, c = "#6C8EF5", l = "#A9BDFA") => { [[X + 9, X + 12], [X + 25, X + 22]].forEach(([a, b]) => { seg1(K, [a, Y + 41], [b, Y + 49], OUTL, 5); seg1(K, [a, Y + 41], [b, Y + 49], c, 3); }); K.rbox(X + 9, Y + 48, 19, 14, c); K.R(X + 10, Y + 49, 17, 1, l); K.rbox(X + 14, Y + 52, 9, 5, l); K.rbox(X + 6, Y + 60, 25, 7, c); [X + 11, X + 23].forEach((x) => K.R(x, Y + 50, 2, 2, YLW)); };
  /* a table from the front: the middle of the top is (x, y), a is its tilt, L are its four legs (front left, front right, back left, back right) */
  const tableR = (K, x, y, a, L, o = {}) => { const w = o.w || 46, th = o.th || 6, q = turn2([x, y], a), P = [[-w + 6, 0], [w - 6, 0], [-w + 17, 1], [w - 17, 1]]; [2, 3, 0, 1].forEach((i) => { const p = q(P[i][0], 2), e = q(P[i][0], 2 + L[i]), b = i > 1; if (L[i] <= 0) return; seg1(K, p, e, OUTL, b ? 5 : 7); seg1(K, p, e, b ? "#D6B98A" : "#EBCFA3", b ? 3 : 5); if (o.mark && i === 1) { const m = q(P[i][0], 2 + L[i] - 5); seg1(K, [m[0] - 3, m[1]], [m[0] + 3, m[1]], "#8E74DE", 1); } }); poly(K, [q(-w, -th / 2), q(w, -th / 2), q(w, th / 2), q(-w, th / 2)], "#F6E3BC"); seg1(K, q(-w + 2, -th / 2 + 1), q(w - 2, -th / 2 + 1), "#FFFFFF", 1); return q; };
  /* a carpet mug; f is where it stands */
  const mugP = (K, x, f, a = 0) => { const q = turn2([x, f], a), c = "#CDB8FF"; const p = q(8, -5); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 4, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, "#FFFFFF"); poly(K, [q(-6, -11), q(6, -11), q(6, 0), q(-6, 0)], c); seg1(K, q(-4, -10), q(4, -10), "#F1EBFF", 1); };
  /* a small toy saw with a blunt blade: h is the hand, t the tip */
  const sawT = (K, h, t) => { const n = Math.hypot(t[0] - h[0], t[1] - h[1]) || 1, u = [(t[0] - h[0]) / n, (t[1] - h[1]) / n], v = [-u[1], u[0]], at = (d, q) => [h[0] + u[0] * d + v[0] * q, h[1] + u[1] * d + v[1] * q]; poly(K, [at(4, -4), at(n, -2), at(n, 1), at(4, 4)], "#E9ECF3"); for (let d = 6; d < n - 1; d += 3) { const p = at(d, 3); K.R(Math.round(p[0]), Math.round(p[1]), 1, 1, OUTL); } rr(K, at(1, 0), 9, 10, Math.atan2(u[1], u[0]), 2, YLW); };
  /* a pencil held in a hand, thick enough for a title picture */
  const penBig = (K, a, b) => { seg1(K, a, b, OUTL, 6); seg1(K, a, b, YLW, 4); const u = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / u, dy = (b[1] - a[1]) / u; seg1(K, a, [a[0] + dx * 4, a[1] + dy * 4], "#F7C6DD", 4); seg1(K, [b[0] + dx, b[1] + dy], [b[0] + dx * 4, b[1] + dy * 4], OUTL, 3); };
  /* a small framed drawing of a teapot; turned upside down when up is 1 */
  const tpot = (K, x, y, w, h, c = "#7FD8AE", ang = 0) => { const D = (E) => { E.rbox(x - w / 2, y - h / 2, w + 1, h + 1, "#EBCFA3"); E.R(x - w / 2 + 2, y - h / 2 + 2, w - 3, h - 3, "#FFFFFF"); const s = Math.max(0.6, w / 26), r = (v) => Math.max(1, Math.round(v * s)); const f = Math.round(y + 5 * s); ring(E, x + r(6), f - r(4), r(3), 1, OUTL); seg1(E, [x - r(4), f - r(3)], [x - r(9), f - r(8)], OUTL, s > 0.9 ? 3 : 2); ell(E, x, f - r(4), r(5) + 1, r(4) + 1, OUTL); ell(E, x, f - r(4), r(5), r(4), c); E.R(x - r(3), f - r(9), r(3) * 2 + 1, r(2), OUTL); E.R(x, f - r(11), 1, r(2), OUTL); }; if (ang) spinB(K, x, y, ang, D); else D(K); };
  /* a stepladder from the front, f its foot, h its height */
  const ladder = (K, x, f, h) => { x = Math.round(x); [[-1], [1]].forEach(([k]) => { seg1(K, [x + k * 11, f], [x + k * 7, f - h], OUTL, 4); seg1(K, [x + k * 11, f], [x + k * 7, f - h], "#A9CFF5", 2); }); for (let y = 8; y < h - 3; y += 9) { const w = Math.round(lerp(10, 7, y / h)); K.rbox(x - w, f - y, w * 2 + 1, 3, "#DCEEFF"); } K.rbox(x - 9, f - h - 1, 19, 4, "#DCEEFF"); };
  /* an armchair, seen from the front; s is its seat */
  const armch = (K, x, s, f, c = "#CDB8FF", l = "#E6DEFF") => { K.rbox(x - 23, s - 36, 47, 52, c); K.R(x - 22, s - 35, 45, 1, l); [x - 20, x + 14].forEach((a) => K.rbox(a, f - 6, 6, 6, "#D9B98A")); }, armchF = (K, x, s, f, c = "#CDB8FF", l = "#E6DEFF") => { K.rbox(x - 18, s, 37, f - s - 5, l); [x - 27, x + 17].forEach((a) => { K.rbox(a, s - 8, 11, f - s + 3, c); K.R(a + 1, s - 7, 9, 1, l); }); };
  /* a small friendly head for a frame: k 0 grandmother, 1 uncle with a hat, 2 potato with a bow, 3 dog; b gives it a body with legs */
  const folk = (K, x, f, k, o = {}) => { x = Math.round(x); f = Math.round(f); const { b = 0, st = 0, puff: pf = 0, d = 0, shut = 0 } = o, H = b ? 13 : 0, y = f - H, eye = (a, c) => { if (shut) K.R(a, c + 1, 2, 1, OUTL); else K.R(a + d, c, 2, 2, OUTL); };
    if (b) { [[-5, 1], [2, 2]].forEach(([a, i]) => K.rbox(x + a, f - 4 - (st === i ? 2 : 0), 4, 4, OUTL)); }
    if (k === 0) { if (b) poly(K, [[x - 6, y - 2], [x + 6, y - 2], [x + 9, f - 3], [x - 9, f - 3]], "#CDB8FF"); lump(K, [[x, y - 9, 9, 8], [x, y - 18, 4, 3]], "#E4E7EF"); ell(K, x, y - 7, 6, 6, "#F2CFAE"); eye(x - 4, y - 9); eye(x + 2, y - 9); K.R(x - 2, y - 4, 4, 1, "#B5605A"); K.R(x - 6, y - 6, 2, 1, "#F2B8C6"); K.R(x + 5, y - 6, 2, 1, "#F2B8C6"); if (!b) poly(K, [[x - 8, y], [x + 8, y], [x + 11, y + 7], [x - 11, y + 7]], "#CDB8FF"); }
    else if (k === 1) { if (b) poly(K, [[x - 7, y - 2], [x + 7, y - 2], [x + 7, f - 3], [x - 7, f - 3]], "#8FC3F7"); lump(K, [[x, y - 8, 7, 7]], "#C99872"); eye(x - 4, y - 10); eye(x + 2, y - 10); K.R(x - 4, y - 6, 8, 2, "#5B4636"); K.R(x - 2, y - 3, 4, 1, "#B5605A"); K.rbox(x - 10, y - 15, 21, 3, "#5F72A8"); K.rbox(x - 6, y - 22, 13, 8, "#5F72A8"); K.R(x - 5, y - 17, 11, 2, YLW); if (!b) poly(K, [[x - 9, y], [x + 9, y], [x + 11, y + 7], [x - 11, y + 7]], "#8FC3F7"); }
    else if (k === 2) { const yy = b ? f - 3 : y + 3; lump(K, [[x, yy - 9, 8, 9]], "#E2C48C"); K.R(x - 5, yy - 13, 2, 1, "#C9A56C"); K.R(x + 3, yy - 4, 2, 1, "#C9A56C"); eye(x - 4, yy - 10); eye(x + 2, yy - 10); K.R(x - 1, yy - 6, 3, 1, "#B5605A"); poly(K, [[x, yy - 18], [x - 6, yy - 22], [x - 6, yy - 15]], "#F7C6DD"); poly(K, [[x, yy - 18], [x + 6, yy - 22], [x + 6, yy - 15]], "#F7C6DD"); }
    else { const yy = b ? f - 3 : y + 3; lump(K, [[x, yy - 9, 8, 7]], "#F1E3CB"); K.rbox(x - 11, yy - 15, 5, 10, "#B08F6C"); K.rbox(x + 7, yy - 15, 5, 10, "#B08F6C"); eye(x - 4, yy - 12); eye(x + 3, yy - 12); K.R(x - 1, yy - 8, 3, 2, OUTL); K.R(x - 2, yy - 5, 5, 1, "#B5605A"); if (!b) poly(K, [[x - 7, yy - 3], [x + 7, yy - 3], [x + 9, yy + 4], [x - 9, yy + 4]], "#F1E3CB"); }
    if (pf) puff(K, x + 12, y - 8, 3); };
  /* a sunflower in a pot: x, f its foot, hd = [dx, dy] of the head, dz dizzy, sl asleep, k the side it looks to */
  const sunfl = (K, x, f, hd, o = {}) => { const { dz = 0, sl = 0, k = 0, t = 0 } = o, p = [x + hd[0], f - 62 + hd[1]], S2 = spline([[x, f - 16], [x + hd[0] * 0.05, f - 34], [x + hd[0] * 0.45, f - 50 + hd[1] * 0.3], p]); S2.forEach((q) => K.R(Math.round(q[0]) - 2, Math.round(q[1]) - 2, 5, 5, OUTL)); S2.forEach((q) => K.R(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, "#5FC296")); [[-1, 28], [1, 36]].forEach(([m, h]) => poly(K, [[x + m, f - h], [x + m * 14, f - h - 7], [x + m * 16, f - h - 1], [x + m * 8, f - h + 4]], "#7FD8AE")); poly(K, [[x - 11, f - 16], [x + 11, f - 16], [x + 8, f], [x - 8, f]], "#CDB8FF"); K.rbox(x - 13, f - 19, 27, 6, "#E6DEFF"); const cx = Math.round(p[0]), cy = Math.round(p[1]); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; pxDisc(K, Math.round(cx + Math.cos(a) * 12), Math.round(cy + Math.sin(a) * 11), 5, OUTL); } for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; pxDisc(K, Math.round(cx + Math.cos(a) * 12), Math.round(cy + Math.sin(a) * 11), 4, i % 2 ? "#FFDF45" : "#FFE98A"); } pxDisc(K, cx, cy, 11, OUTL); pxDisc(K, cx, cy, 10, "#A9835A"); const e = k * 3; [-4, 4].forEach((a) => { const u = cx + a + e; if (sl) K.R(u - 2, cy - 1, 5, 1, OUTL); else if (dz) { const w = t * 9 + a; pxDisc(K, u, cy - 2, 3, "#FFFFFF"); K.R(Math.round(u + Math.cos(w) * 1.6), Math.round(cy - 2 + Math.sin(w) * 1.6), 2, 2, OUTL); } else { pxDisc(K, u, cy - 2, 2, "#FFFFFF"); K.R(u + (k > 0 ? 0 : k < 0 ? -2 : -1), cy - 3, 2, 3, OUTL); } }); K.R(cx + e - 2, cy + 4, 5, 1, OUTL); if (!dz) { K.P(cx + e - 3, cy + 3, OUTL); K.P(cx + e + 3, cy + 3, OUTL); } };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "AI agents for founders: 7 articles", (K, t) => {
        const { R, rbox } = K, TP = Math.PI * 2, st = Math.floor(t * 2) % 2, bob = st ? 1 : 0, n = "pamB", G = 145;
        /* a sunny street */
        K.vgrad(0, 0, 320, 112, "#C6E9FF", "#F6FCFF", 6); pxDisc(K, 24, 20, 13, YLL); pxDisc(K, 24, 20, 10, YLW); cloudS(K, 172, 16);
        [[-6, 58, "#E6DEFF"], [58, 66, "#FFF3CC"], [156, 70, "#DDF7EA"]].forEach(([x, w, c], i) => { rbox(x, 44 + (i % 2) * 8, w, 80, c); for (let a = x + 9; a < x + w - 12; a += 19) [58, 80].forEach((y) => { rbox(a, y, 11, 14, "#BFE3FA"); R(a + 5, y + 1, 1, 12, "#FFFFFF"); }); });
        /* the small shop */
        rbox(228, 34, 96, 92, "#FFF8E2"); rbox(236, 66, 44, 40, "#BFE3FA"); R(238, 68, 40, 2, "#FFFFFF"); [[246, "#F6B8D2"], [258, YLW], [270, "#CDB8FF"]].forEach(([x, c]) => { R(x, 90, 1, 9, "#5FC296"); pxDisc(K, x, 88, 4, OUTL); pxDisc(K, x, 88, 3, c); rbox(x - 4, 98, 9, 8, "#FFFFFF"); }); rbox(288, 64, 28, 62, "#7FD8AE"); rbox(292, 69, 20, 26, "#EAF6FF"); R(309, 100, 3, 3, YLW);
        for (let i = 0; i < 12; i++) { const x = 226 + i * 8.5; poly(K, [[x, 42], [x + 8.5, 42], [x + 8.5, 60], [x, 60]], i % 2 ? "#FFFFFF" : "#7FD8AE", null); ell(K, Math.round(x + 4), 60, 4, 3, i % 2 ? "#FFFFFF" : "#7FD8AE"); } R(226, 41, 98, 1, OUTL);
        /* pavement, curb and road */
        R(0, 124, 320, 56, "#F1EADB"); R(0, 124, 320, 1, "#D8C7A4"); for (let x = 14; x < 250; x += 34) seg1(K, [x, 125], [x - 12, 180], "#E0D4BC"); poly(K, [[250, 130], [320, 130], [320, 180], [236, 180]], "#D3DCE8", null); seg1(K, [250, 130], [236, 180], OUTL, 1); seg1(K, [246, 130], [232, 180], "#FFFFFF", 5); seg1(K, [250, 130], [320, 130], OUTL, 1);
        /* the founder, twice as large as in the scenes, and walking */
        const X = 76, Y = 1 + bob; ell(K, X + 36, G + 1, 40, 3, SHD);
        [X + 12, X + 40].forEach((x, i) => { const l = i === st ? 5 : 0; rbox(x, Y + 116, 21, 22 - l, "#363846"); rbox(x - 2, G - 10 - l, 26, 10, "#6C8EF5"); });
        /* the arm behind the parcel, then the body */
        quad(K, n, X, Y); { const sk = tint(n, 8, 10); R(X + 49, Y + 32, 3, 6, sk); [20, 40].forEach((a) => { R(X + a - 1, Y + 31, 11, 11, sk); R(X + a, Y + 35, 8, 6, "#FAF8F4"); R(X + a + 4, Y + 36, 4, 5, OUTL); R(X + a + 5, Y + 37, 1, 1, "#FFFFFF"); R(X + a, Y + 32, 8, 1, "#7A4E2B"); }); }
        /* the grin, and the keys between the teeth */
        { const sk = tint(n, 8, 10), m = "#9E5650"; R(X + 20, Y + 49, 32, 15, sk); R(X + 24, Y + 52, 24, 6, m); R(X + 22, Y + 50, 2, 4, m); R(X + 48, Y + 50, 2, 4, m); R(X + 25, Y + 52, 22, 5, "#FFFFFF"); [30, 36, 42].forEach((a) => R(X + a, Y + 52, 1, 5, "#E3E7EF")); const kx = X + 38, ky = Y + 62, s = Math.round(Math.sin(TP * t / 2) * 1); ring(K, kx, ky, 5, 2, OUTL); ring(K, kx, ky, 4, 1, YLW); [[-3, 0, "#FFE08C"], [4, 1, "#C9D3E2"]].forEach(([a, q, c]) => { const x = kx + a + s; rbox(x - 1, ky + 4, 4, 13 + q, c); R(x + 3, ky + 11 + q, 3, 2, OUTL); R(x + 3, ky + 14 + q, 2, 2, OUTL); }); }
        /* the price tag on the forehead */
        spinB(K, X + 31, Y + 25, -0.16, (D) => { D.rbox(X + 21, Y + 19, 19, 12, "#FFFFFF"); D.R(X + 24, Y + 23, 2, 2, OUTL); D.R(X + 28, Y + 23, 9, 1, "#A9AFBF"); D.R(X + 28, Y + 26, 6, 1, "#A9AFBF"); });
        /* the parcel, as big as the person */
        rbox(5, 34 + bob, 76, 104, "#E3C79A"); R(6, 35 + bob, 74, 2, "#F6E3BC"); R(37, 35 + bob, 12, 102, "#A6E6C8"); R(6, 80 + bob, 74, 9, "#A6E6C8"); R(37, 80 + bob, 12, 9, "#7FD8AE"); rbox(12, 44 + bob, 19, 13, "#FFFFFF"); [48, 51].forEach((y) => R(15, y + bob, 12, 1, "#A9AFBF"));
        /* the sleeve round it */
        { const c = tint(n, 6, 21), sk = tint(n, 8, 10); [[OUTL, 15], [c, 13]].forEach(([q, w]) => { seg1(K, [X + 9, Y + 92], [X - 2, Y + 112], q, w); seg1(K, [X - 2, Y + 112], [X - 22, Y + 114], q, w); }); rbox(X - 38, Y + 107, 14, 14, sk);
          /* the other hand with the watering can */
          [[OUTL, 15], [c, 13]].forEach(([q, w]) => { seg1(K, [X + 63, Y + 92], [X + 73, Y + 106], q, w); }); const wx = X + 76, wy = Y + 118; ring(K, wx + 1, wy, 9, 2, OUTL); rbox(wx - 9, wy + 4, 22, 17, "#8FC3F7"); R(wx - 8, wy + 5, 20, 1, "#DCEEFF"); seg1(K, [wx + 12, wy + 16], [wx + 22, wy + 3], OUTL, 5); seg1(K, [wx + 12, wy + 16], [wx + 22, wy + 3], "#8FC3F7", 3); poly(K, [[wx + 18, wy + 2], [wx + 26, wy + 6], [wx + 27, wy], [wx + 22, wy - 3]], "#DCEEFF"); rbox(wx - 6, wy - 12, 14, 12, sk); }
        /* seven small agents, one on the shoulders of the next, walking backwards */
        const C = [SK, MA, LI, YE, SK, MA, LI], s = 0.43, PH = 16, wx = (i) => 206 + Math.sin(TP * (t / 2) - i * 0.55) * i * 0.75, fy = (i) => G - i * PH - (i ? bob : 0);
        ell(K, 206, G + 1, 9, 1, SHD);
        const page = (x, y, w, h) => { x = Math.round(x); y = Math.round(y); rbox(x, y, w, h, "#FFFFFF"); for (let q = y + 4; q < y + h - 3; q += 4) R(x + 3, q, q > y + h - 8 ? Math.round((w - 6) * 0.6) : w - 6, 1, "#A9AFBF"); };
        for (let i = 0; i < 7; i++) { const x = wx(i), f = fy(i), q = C[i]; botS(K, x, f, s, q, { na: 1, d: i === 0 ? 3 : i > 4 ? -2 : i % 2 ? 1 : -1, step: i ? 0 : st + 1, happy: i === 3 ? 1 : 0 });
          if (i === 6) { page(x - 56, f - 20, 26, 32); armB(K, x, f, s, -1, [x - 14, f - 6], [x - 30, f - 5], q); armB(K, x, f, s, 1, [x + 8, f - 12], [x + 5, f - 7], q); }
          else if (i === 5) { page(x + 12, f - 20, 19, 24); armB(K, x, f, s, 1, [x + 9, f - 9], [x + 13, f - 9], q); armB(K, x, f, s, -1, [x - 8, f - 9], [x - 8, f - 16], q); }
          else [-1, 1].forEach((k) => armB(K, x, f, s, k, [x + k * 9, f - 9], i ? [x + k * 8, f - 15] : [x + k * 10, f - 4], q)); }
      });
    },
  };
  SC.mural = {
    dur: 20, still: 18.4,
    build(svg, api) {
      const F = 146, CX = 92, CY = 66, L1 = 0.7, P0 = 0.6, P1 = 4.5, BK = 4.7, TL = 5.5, TE = 6.8, PO = 7, RO = 8.2, RO1 = 10, IN = 10, IN1 = 10.9, L2 = 11, W0 = 11.2, W1 = 15, SM = 15.3, PH = 16.2, PH1 = 17, C4 = [SK, MA, YE, LI], PC = ["#6FB1F2", "#5FC296", "#EBCB3A", "#A58BEF"];
      /* the good whale: one round shape with one line */
      const whale = (K, cx, cy, open, t) => { const c = "#8FC3F7"; lump(K, [[cx, cy, 42, 24], [cx + 32, cy - 2, 17, 11], [cx + 46, cy - 12, 8, 8], [cx + 40, cy - 25, 9, 5], [cx + 57, cy - 23, 9, 5], [cx + 48, cy - 19, 4, 3]], c); for (let x = -37; x <= 21; x++) { const h = 9 * Math.sqrt(Math.max(0, 1 - ((x + 8) / 30) ** 2)), y0 = Math.round(cy + 13 - h), y1 = Math.round(Math.min(cy + 13 + h, cy + 24 * Math.sqrt(Math.max(0, 1 - (x / 42) ** 2)) - 1)); if (y1 > y0) K.R(cx + x, y0, 1, y1 - y0, "#E3F3FF"); } [-26, -14, -2, 10].forEach((x) => K.R(cx + x, cy + 10, 1, 9, "#A9CFF5")); if (open) { K.R(cx - 27, cy - 6, 4, 5, OUTL); K.R(cx - 26, cy - 5, 1, 1, "#FFFFFF"); } else K.R(cx - 28, cy - 4, 6, 1, OUTL); K.R(cx - 36, cy + 3, 2, 2, OUTL); K.R(cx - 34, cy + 5, 12, 2, OUTL); K.R(cx - 22, cy + 3, 2, 2, OUTL); [cx - 34, cx - 19].forEach((x) => K.R(x, cy, 4, 2, "#F7C6DD")); poly(K, [[cx + 2, cy + 8], [cx + 16, cy + 8], [cx + 8, cy + 18]], "#6FA3DC"); if (open) { const q = Math.floor(t * 4) % 2, sx = cx - 6, c2 = "#6FB1F2"; seg1(K, [sx, cy - 25], [sx, cy - 34], c2, 3); [-1, 1].forEach((k) => { seg1(K, [sx, cy - 34], [sx + k * 5, cy - 38], c2, 3); seg1(K, [sx + k * 5, cy - 38], [sx + k * 10, cy - 35], c2, 3); pxDisc(K, sx + k * 12, cy - 31 + q * 2, 1, c2); }); } };
      /* the whale of four painters */
      const parts = [
        (D) => { const E = clip(D, 0, 0, CX - 3, 150); ell(E, CX, CY, 43, 25, "#4E8FD8"); ell(E, CX, CY, 41, 23, "#FFFFFF"); const M = (x) => Math.round(23 * Math.sqrt(Math.max(0, 1 - ((x - CX) / 41) ** 2))); for (let x = CX - 38; x < CX - 3; x += 7) for (let i = 0; i < 4; i++) E.R(x + i, CY - M(x + i), 1, M(x + i) * 2, "#6FB1F2"); D.R(CX - 28, CY - 7, 4, 5, OUTL); D.R(CX - 27, CY - 6, 1, 1, "#FFFFFF"); D.R(CX - 34, CY + 6, 11, 2, OUTL); },
        (D) => { D.rbox(CX - 9, CY - 41, 13, 19, "#7FD8AE"); D.rbox(CX - 11, CY - 44, 17, 5, "#5FC296"); [[0, -49, 3], [5, -53, 4], [12, -55, 5]].forEach(([a, b, r]) => { pxDisc(D, CX - 3 + a, CY + b + 1, r, "#A6E6C8"); }); },
        (D) => { const E = clip(D, CX - 2, 0, 200, 150); ell(E, CX, CY + 3, 38, 20, "#DDBF3A"); ell(E, CX, CY + 3, 36, 18, "#FFF6BF"); [[6, -6], [18, -8], [12, 4], [26, 2], [4, 14], [20, 13], [30, -4]].forEach(([a, b]) => pxDisc(E, CX + a, CY + 3 + b, 2, "#DDBF3A")); },
        (D) => { [[CX + 54, CY - 20, -1], [CX + 52, CY + 24, 1]].forEach(([x, y, k]) => lump(D, [[x, y, 4, 7], [x - 7, y + k * 9, 8, 4], [x + 8, y + k * 9, 8, 4]], "#CDB8FF")); }];
      const REG = [[48, 88, 44, 88], [80, 98, 24, 42], [92, 130, 50, 86], [132, 160, 34, 100]], AX = [34, 78, 122, 168];
      const brush = (K, h, p, c) => { seg1(K, h, p, OUTL, 4); seg1(K, h, p, "#EBCFA3", 2); K.rbox(Math.round(p[0]) - 4, Math.round(p[1]) - 5, 9, 8, c); };
      const pot = (K, x, f, c) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 6, f - 10, 13, 10, "#FFFFFF"); K.R(x - 5, f - 9, 11, 3, c); };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K; K.vgrad(0, 0, 200, 30, "#C6E9FF", "#EAF7FF", 3); pxDisc(K, 184, 9, 7, YLW); R(0, 114, 200, 36, "#C6EED2"); R(0, 114, 200, 1, "#A9DDBB"); [[12, 122], [58, 140], [104, 126], [150, 142], [190, 124]].forEach(([x, y]) => { R(x, y, 1, 3, "#A9DDBB"); R(x + 3, y + 1, 1, 2, "#A9DDBB"); });
        rbox(-3, 16, 206, 98, "#FFFFFF"); R(0, 17, 200, 2, "#EEF2F8"); R(0, 108, 200, 5, "#EEF2F8");
        /* the first picture, until the roller has gone over it */
        const rx = lerp(-12, 214, run1(t, RO, RO1)); if (t < RO1) { const base = t > RO ? clip(K, Math.max(0, Math.round(rx)), 0, 200, 114) : clip(K, 0, 0, 200, 114); parts.forEach((f, i) => { const u = run1(t, P0 + i * 0.12, P1 - (3 - i) * 0.1), g = REG[i]; if (u > 0) f(u < 1 ? clip(base, 0, 0, i === 3 ? 200 : Math.round(lerp(g[0], g[1] + 6, u)), i === 3 ? Math.round(lerp(g[2], g[3] + 4, u)) : 200) : base); }); }
        /* the second picture, by one brush */
        const u2 = run1(t, W0, W1), tip = [lerp(48, 160, u2), 62 + Math.sin(t * 8) * 20 * (u2 < 1 ? 1 : 0)]; if (t > W0) whale(u2 < 1 ? clip(K, 0, 0, Math.round(tip[0]), 114) : K, CX, CY, t > SM ? 1 : 0, t);
        /* the big white roller */
        if (t > RO && t < RO1) { const x = Math.round(rx); rbox(x - 6, 19, 13, 90, "#F7FAFF"); [24, 40, 56, 72, 88, 102].forEach((y) => R(x - 4, y, 9, 1, "#D5DEEC")); seg1(K, [x + 1, 109], [x - 12, 132], OUTL, 4); seg1(K, [x + 1, 109], [x - 12, 132], "#EBCFA3", 2); }
        /* the four in front of the wall */
        const s = 0.8, back = mov(t, BK, BK + 0.5), tl = mov(t, TL, TL + 0.25) * (1 - mov(t, TE, TE + 0.25));
        if (t < IN) AX.forEach((x0, i) => { const C = C4[i], aw = t > RO - 0.1 ? 1 : 0, pt = t < P1 + 0.1, x = x0 + (pt ? Math.sin(t * 3 + i) * 2 : 0), f = 139 + back * 7, u = run1(t, P0 + i * 0.12, P1 - (3 - i) * 0.1), g = REG[i]; ell(K, Math.round(x), f, 10, 1, SHD); const D = tl > 0.02 ? leanP(K, f - 8, tl * 0.32) : K; botS(D, x, f, s, C, { na: 1, up: 2, d: t > TL && t < TE ? 0 : pt ? 0 : i === 1 && t > PO ? 1 : 0, tongue: pt ? 1 : 0, happy: i === 1 && t > PO && t < RO ? 1 : 0 });
          pot(K, x0 + (i === 3 ? 18 : -19), f, PC[i]);
          if (pt && u > 0) { const p = i === 3 ? [lerp(g[0], g[1], 0.5 + Math.sin(t * 8) * 0.5), lerp(g[2], g[3], u)] : [lerp(g[0], g[1], u), lerp(g[2], g[3], 0.5 + Math.sin(t * 8 + i) * 0.5)], h = [lerp(x + (i < 2 ? 14 : -14), p[0], 0.35), lerp(f - 24, p[1], 0.35)]; brush(K, h, p, PC[i]); armB(K, x, f, s, i < 2 ? 1 : -1, [x + (i < 2 ? 13 : -13), f - 26], h, C); armB(K, x, f, s, i < 2 ? -1 : 1, [x + (i < 2 ? -11 : 11), f - 9], [x + (i < 2 ? -9 : 9), f - 5], C); }
          else if (i === 1 && t > PO && t < RO) { armB(K, x, f, s, 1, [x + 16, f - 20], [x + 14, f - 42], C); seg1(K, [x + 14, f - 45], [x + 14, f - 49], OUTL, 3); seg1(K, [x + 14, f - 45], [x + 14, f - 48], C.l, 1); armB(K, x, f, s, -1, [x - 12, f - 12], [x - 7, f - 9], C); }
          else [-1, 1].forEach((k) => armB(K, x, f, s, k, [x + k * 11, f - 9], [x + k * 9, f - 5], C)); void aw; });
        /* one paints, one holds the ladder, one the pot, one the photo */
        if (t > IN) { const LX = lerp(114, 178, u2), e = 1 - mov(t, IN, IN1), hop = u2 > 0 && u2 < 1 ? Math.floor(t * 6) % 2 : 0, hap = t > SM ? 1 : 0; const l0 = LX + e * 150; ladder(K, l0, F, 54); ell(K, Math.round(l0), F, 13, 1, SHD);
          { const f = F - 55, x = l0, s2 = 0.68; botS(K, x, f, s2, SK, { na: 1, d: hap ? 0 : -2, tongue: u2 > 0 && u2 < 1 ? 1 : 0, happy: hap }); const p = u2 >= 1 ? [x - 17, f - 33] : u2 > 0 ? tip : [x - 22, f - 22], h = u2 >= 1 ? [x - 12, f - 20] : [lerp(x - 10, p[0], 0.3), lerp(f - 16, p[1], 0.3)]; brush(K, h, p, PC[0]); armB(K, x, f, s2, -1, [x - 10, f - 14], h, SK); armB(K, x, f, s2, 1, [x + 10, f - 8], [x + 8, f - 4], SK); }
          { const x = LX - 18 + e * 150, f = F + 1 - hop, s2 = 0.74; botS(K, x, f, s2, MA, { na: 1, d: 1, up: 1, step: hop + (u2 > 0 && u2 < 1 ? 1 : 0), happy: hap }); armB(K, x, f, s2, 1, [x + 11, f - 14], [x + 12, f - 22], MA); armB(K, x, f, s2, -1, [x - 9, f - 8], [x - 7, f - 4], MA); }
          { const x = LX - 41 + e * 190, f = F + 1 - (1 - hop) * (u2 > 0 && u2 < 1 ? 1 : 0), s2 = 0.74; botS(K, x, f, s2, YE, { na: 1, d: 1, up: 1, step: u2 > 0 && u2 < 1 ? 2 - hop : 0, happy: hap }); pot(K, x + 1, f - 3, PC[0]); armB(K, x, f, s2, -1, [x - 11, f - 8], [x - 6, f - 6], YE); armB(K, x, f, s2, 1, [x + 12, f - 8], [x + 8, f - 6], YE); }
          { const x = 24 - e * 60, f = F + 1, s2 = 0.74, q = t > PH - 0.2, px = Math.round(x - 17), py = f - 73; botS(K, x, f, s2, LI, { na: 1, d: q ? 0 : 1, up: q ? 2 : 1, happy: t > PH1 + 0.3 ? 1 : 0 }); rbox(px, py, 38, 28, "#FFFFFF"); R(px + 2, py + 2, 34, 22, "#EAF6FF"); const a = px + 16, b = py + 15; lump(K, [[a, b, 10, 5], [a + 12, b - 4, 3, 3]], "#8FC3F7"); R(a - 6, b - 2, 2, 2, OUTL); R(a - 8, b + 2, 4, 1, OUTL);
            if (t > PH1) { rbox(a + 1, b - 11, 5, 7, "#7FD8AE"); const z = (t * 0.9) % 1; pxDisc(K, a + 4, Math.round(b - 13 - z * 4), 1, "#A9AFBF"); pxDisc(K, a + 6, Math.round(b - 15 - z * 3), 1, "#C9CFDC"); }
            armB(K, x, f, s2, 1, [x + 17, f - 20], [px + 34, py + 28], LI);
            if (q && t < PH1 + 0.4) { const w = Math.sin(t * 20) * 2, h = [px + 5, py + 25 + w]; pencil(K, [h[0], h[1] + 1], [a - 1 + w, b - 7]); armB(K, x, f, s2, -1, [x - 17, f - 20], h, LI); }
            else if (t > L2 + 0.6 && t < W1) { const m = Math.sin(t * 5) * 2, g2 = [x - 16 + m, f - 25]; armB(K, x, f, s2, -1, [x - 14, f - 15], g2, LI); seg1(K, [g2[0] - 3, g2[1]], [g2[0] - 7, g2[1]], OUTL, 3); seg1(K, [g2[0] - 2, g2[1]], [g2[0] - 6, g2[1]], LI.l, 1); }
            else armB(K, x, f, s2, -1, [x - 10, f - 8], [x - 7, f - 4], LI); }
        }
      }, (g) => { const A = mpl(g, "all at once", { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, "one brush", { size: 17, fill: "#FFFFFF" }).g; return (t) => { popQ(A, t, L1, 100, 9, RO); popQ(B, t, L2, lerp(114, 178, run1(t, W0, W1)), 52); }; });
    },
  };
  SC.tortoise = {
    dur: 23.4, still: 21.2,
    build(svg, api) {
      const GB = 106, A0 = 0.8, NX = [1.9, 2.8, 3.6, 4.3], SN = 4.4, SE = 9, L1 = 9, PN = 10.4, PN1 = 11.9, LK = 12, WK = 13.2, WK1 = 17, BT = 17.3, CK = 18, OP = 19, BO = 19.7, AX = [140, 162, 184, 206], AF = [116, 119, 122, 125], C4 = [SK, MA, LI, YE];
      /* the tortoise: k is the way it looks, up lifts the head */
      const tort = (K, x, f, k, o = {}) => { x = Math.round(x); f = Math.round(f); const { up = 0, s = 0, shut = 0, chew = 0 } = o, G1 = "#BFE39A"; ell(K, x, f, 16, 1, SHD); [[-9, 0], [7, 1]].forEach(([a, i]) => K.rbox(x + a - 3, f - 5 - (s && Math.floor(s) % 2 === i ? 1 : 0), 7, 5, G1)); K.rbox(x - k * 15 - 2, f - 6, 5, 3, G1); const hx = x + k * 19, hy = f - 12 - up; seg1(K, [x + k * 10, f - 7], [hx - k * 2, hy + 2], OUTL, 6); seg1(K, [x + k * 10, f - 7], [hx - k * 2, hy + 2], G1, 4); lump(K, [[hx, hy, 5, 4]], G1); if (shut) K.R(hx + k * 1 - 1, hy - 1, 3, 1, OUTL); else { K.R(hx + (k > 0 ? 1 : -3), hy - 2, 2, 2, OUTL); } K.R(hx + (k > 0 ? 1 : -4), hy + 2 + chew, 4, 1, OUTL);
        const P = []; for (let i = 0; i <= 12; i++) { const a = Math.PI + (i / 12) * Math.PI; P.push([x + Math.cos(a) * 14, f - 5 + Math.sin(a) * 14]); } poly(K, P, "#7FD8AE"); K.rbox(x - 15, f - 7, 31, 4, "#5FC296"); [[-6, -11], [0, -14], [6, -11]].forEach(([a, b]) => { K.R(x + a - 2, f + b, 4, 4, "#5FC296"); K.R(x + a - 1, f + b, 2, 1, "#A6E6C8"); }); };
      const slip = (K, x, y, a = 0, ck = 0) => spinB(K, x, y, a, (D) => { x = Math.round(x); y = Math.round(y); D.rbox(x - 5, y - 4, 11, 8, "#FFFFFF"); if (ck) { seg1(D, [x - 3, y], [x - 1, y + 2], "#2FA06E", 2); seg1(D, [x - 1, y + 2], [x + 4, y - 2], "#2FA06E", 2); } else { D.R(x - 3, y - 2, 7, 1, "#A9AFBF"); D.R(x - 3, y, 4, 1, "#A9AFBF"); } });
      return pxStage(svg, api, (K0, t) => {
        const cam = Math.round(lerp(82, 20, mov(t, PN, PN1))); K0.vgrad(0, 0, 200, 64, "#C6E9FF", "#F6FCFF", 6); sunC(K0, 176 - Math.round((82 - cam) * 0.2), 16, 9); cloudS(K0, 70 + Math.round((82 - cam) * 0.3), 18);
        const K = slide(K0, -cam), { R, rbox } = K; [[20, 40, 10], [96, 60, 13], [190, 70, 15], [262, 44, 10]].forEach(([x, a, b]) => ell(K, x, 68, a, b, "#D5F2DF")); R(0, 66, 300, 90, "#C6EED2"); R(0, 66, 300, 1, "#A9DDBB");
        /* the path through the gate */
        poly(K, [[99, 67], [111, 67], [123, 106], [150, 150], [62, 150], [87, 106]], "#F6EBD0", null); for (let i = 0; i < 34; i++) { const x = (i * 67 + 25) % 290, y = 72 + ((i * 41) % 74); if (Math.abs(x - 105) > 40) { R(x, y, 1, 3, "#A9DDBB"); if (i % 4 === 0) { pxDisc(K, x + 5, y, 2, "#FFFFFF"); R(x + 5, y, 1, 1, YLW); } } }
        /* a dandelion on the other side */
        const bitten = t > BT + 0.5; if (!bitten) { R(37, 78, 1, 12, "#5FC296"); pxDisc(K, 37, 76, 5, "#DDBF3A"); pxDisc(K, 37, 76, 4, YLW); R(35, 74, 2, 1, YLL); R(33, 88, 4, 1, "#5FC296"); } else R(37, 85, 1, 5, "#5FC296"); [[26, 84], [50, 78]].forEach(([x, y]) => { R(x, y, 1, 8, "#5FC296"); pxDisc(K, x, y - 1, 3, YLW); });
        /* the tortoise when it is behind the line of the gate */
        const T = kfE(t, [[WK, 104, 138], [WK + 1.4, 62, 130], [WK + 2.5, 52, 108], [WK1, 58, 90]]), walk = t > WK && t < WK1, tk = t < WK ? 1 : -1, look0 = t < LK ? 3 + (Math.sin(t * 1.3) > 0.7 ? 1 : 0) : t < LK + 0.5 ? 6 : 3, drawT = () => tort(K, T[0], T[1], t > LK + 0.5 && t < WK ? 1 : tk, { up: walk ? 0 : t > BT ? (t < BT + 0.5 ? 0 : 1) : t < WK ? look0 : 1, s: walk ? t * 5 : 0, shut: t > BT + 0.6 ? 1 : 0, chew: t > BT + 0.5 && Math.floor(t * 5) % 2 ? 1 : 0 }); if (T[1] < GB) { drawT(); if (bitten) { const x = T[0] - 25, y = T[1] - 11; pxDisc(K, Math.round(x), Math.round(y), 3, "#DDBF3A"); pxDisc(K, Math.round(x), Math.round(y), 2, YLW); } }
        /* the hill of paper grows behind the row */
        const hg = Math.pow(run1(t, SN, SE), 0.8); if (hg > 0.02) { const H = (x) => { const d = (x - 188) / 46; return Math.max(0, (1 - d * d)) * 66 * hg; }; for (let x = 142; x < 235; x++) { const h = Math.round(H(x)); if (h > 0) { R(x, GB + 4 - h, 1, h, "#FFFFFF"); R(x, GB + 4 - h, 1, Math.max(1, h - Math.min(Math.round(H(x - 1)), Math.round(H(x + 1)))), OUTL); } } for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) { const x = 148 + c * 10 + (r % 2) * 5, y = GB - 2 - r * 7; if (GB + 4 - H(x) < y - 6 && GB + 4 - H(x + 6) < y - 5) { const q = ((r * 7 + c * 3) % 5) * 0.2 - 0.4; spinB(K, x, y, q, (D) => { D.rbox(x - 5, y - 3, 11, 7, "#FFFFFF", "#C3CCDA"); D.R(x - 3, y - 1, 6, 1, "#C9CFDC"); }); } } }
        /* the gate, and nothing beside it */
        const op = mov(t, OP, OP + 0.5); [84, 122].forEach((x) => { rbox(x, GB - 48, 6, 50, "#FFFFFF"); pxDisc(K, x + 2, GB - 51, 4, OUTL); pxDisc(K, x + 2, GB - 51, 3, YLW); }); { const w = Math.round(32 * (1 - op * 0.8)), x = 90; if (w < 13) rbox(x, GB - 42, 6, 42, "#7FD8AE"); else for (let i = 0; i < 5; i++) { const q = x + Math.round((i * (w - 4)) / 4); rbox(q, GB - 40 - (i === 2 ? 4 : i % 2 ? 2 : 0), Math.max(2, Math.round(w / 7)), 40, "#7FD8AE"); } [GB - 31, GB - 11].forEach((y) => rbox(x, y, Math.max(8, w), 5, "#A6E6C8")); if (op < 0.1) rbox(116, GB - 24, 4, 5, YLW); }
        /* slips on their way: first one by one, then like snow */
        AX.forEach((x, i) => { const a = NX[i]; if (i < 3 && t > a && t < a + 0.35) { const u = (t - a) / 0.35; slip(K, lerp(x + 6, AX[i + 1] - 8, u), AF[i] - 30 - Math.sin(u * Math.PI) * 10, u * 2); } });
        /* slips fly like snow */
        if (t > SN && t < SE + 0.6) for (let i = 0; i < 34; i++) { const a = SN + ((i * 0.618) % 1) * (SE - SN - 0.4), u = (t - a) / 0.95; if (u < 0 || u > 1) continue; const x0 = AX[i % 4], x1 = 160 + ((i * 37) % 56), y1 = GB - 60 * hg * (1 - ((x1 - 188) / 46) ** 2); slip(K, lerp(x0, x1, u), lerp(AF[i % 4] - 14, y1, u) - Math.sin(u * Math.PI) * (34 + (i % 5) * 7), u * 7 + i); }
        /* the four agents; the first one has its hand on the latch */
        AX.forEach((x, i) => { const s = 0.78, C = C4[i], f = AF[i], busy = t > (i ? NX[i - 1] + 0.3 : A0) && t < SE + 0.4, last = i === 3 && t > CK, bow = i === 0 && t > BO ? mov(t, BO, BO + 0.4) * (1 - mov(t, BO + 1.1, BO + 1.5)) : 0, jump = last && t < CK + 0.9 ? Math.abs(Math.sin((t - CK) * 7)) * 4 : 0, y = f - jump; ell(K, x, f, 11, 1, SHD); const D = bow > 0.02 ? leanP(K, f - 9, -bow * 0.5) : K; botS(D, x, y, s, C, { na: 1, d: i === 0 && (t < A0 || t > OP - 0.3) ? -2 : last ? 0 : t > CK && i < 3 ? 2 : i % 2 ? -1 : 1, happy: last || (i === 0 && t > OP && t < BO + 1.6) ? 1 : 0, wide: i === 0 && t > BO + 1.8 ? 1 : 0, dy: bow * 3 });
          if (last) { armB(K, x, y, s, 1, [x + 12, y - 22], [x + 7, y - 41], C); slip(K, x + 5, y - 47, -0.1, 1); armB(K, x, y, s, -1, [x - 11, y - 9], [x - 8, y - 6], C); }
          else if (i === 0 && (t < A0 || t > OP - 0.3)) { armB(K, x, y, s, -1, [x - 14, y - 12], op > 0.1 && op < 0.95 ? [120 - op * 8, GB - 18] : op >= 0.95 ? [x - 9, y - 6] : [119, GB - 20], C); armB(K, x, y, s, 1, [x + 11, y - 9], bow > 0.1 ? [x + 2, y - 10] : [x + 9, y - 5], C); }
          else if (busy) { const q = Math.sin(t * 22 + i) * 1.5; slip(K, x, y - 11, 0); armB(K, x, y, s, -1, [x - 11, y - 8], [x - 6, y - 9], C); armB(K, x, y, s, 1, [x + 11, y - 9], [x + 6 + q, y - 13], C); seg1(K, [x + 5 + q, y - 15], [x + 2 + q, y - 10], "#4E6FD0", 2); }
          else [-1, 1].forEach((k) => armB(K, x, y, s, k, [x + k * 11, y - 9], [x + k * 9, y - 5], C)); });
        if (T[1] >= GB) drawT();
        /* the counter runs, too fast to read, and then stops */
        if (t > SN + 0.6 && t < L1) { rbox(161, 32, 50, 13, "#FFFFFF"); for (let i = 0; i < 5; i++) { rbox(164 + i * 9, 34, 8, 9, "#EAF6FF", "#C3CCDA"); const q = Math.floor(t * 24 + i * 3) % 7; R(166 + i * 9, 35 + q, 4, 1, "#4E6FD0"); R(166 + i * 9, 35 + ((q + 4) % 7), 4, 1, "#4E6FD0"); } }
      }, (g) => { const A = mpl(g, "61,435 times in one day", { size: 17, fill: "#FFFFFF" }).g; return (t) => popQ(A, t, L1, 184 - lerp(82, 20, mov(t, PN, PN1)), 38); });
    },
  };
  SC.lemontree = {
    dur: 23, still: 21.6,
    build(svg, api) {
      const n = "pamB", F = 147, T = 116, TX = 92, L1 = 0.7, W1 = 1.8, U1 = 3, D1 = 4.4, M1 = 5.8, SC1 = 6.4, FZ = 7.7, PD = 8.1, B1 = 8.3, B2 = 9.1, L2 = 8.8, E0 = 9.2, E1 = 10.4, NO = 11.4, NO1 = 12.6, X0 = 12.8, X1 = 13.8, M2 = 13, M3 = 14.6, G0 = 13.4, G1 = 15, B3 = 15.2, B4 = 16, E2 = 16, E3 = 17, YS = 17.3, YS1 = 18.2, S0 = 18.4, SN = 19, H1 = 19.7, CP = 20.1;
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, AX = Math.round(lerp(44, 54, mov(t, W1 - 0.1, W1 + 0.5))); hall(K, 200, 150, 118, "#F7FCFF", "#FFFDF4", "#E6F3FC"); winS(K, 142, 8, 50, 42);
        /* the light in the window changes */
        const gold = mov(t, G0, G1); if (gold > 0) { const D = clip(K, 145, 11, 189, 47); D.vgrad(145, 11, 44, 36, "#BFE3FA", "#F4FBFF", 4); const h = Math.round(36 * gold); D.vgrad(145, 47 - h, 44, h, "#FFE79A", "#FFF8DC", 4); const sx = Math.round(lerp(156, 178, gold)), sy = Math.round(21 + gold * 10); pxDisc(D, sx, sy, 7, YLL); pxDisc(D, sx, sy, 5, YLW); ell(D, 176, 50, 20, 8, "#CDEBB0"); R(166, 9, 2, 40, "#FFFFFF"); }
        rbox(8, 34, 38, 4, "#EBCFA3"); mugE(K, 17, 34, "#8FC3F7"); mugE(K, 34, 34, "#CDB8FF");
        /* the table, the little bell */
        rbox(4, T, 118, 6, "#F6E3BC"); R(5, T + 1, 116, 1, "#FFFFFF"); [10, 108].forEach((x) => rbox(x, T + 5, 7, F - T - 5, "#EBCFA3"));
        const rg = (t > B1 && t < B2) || (t > B3 && t < B4), ba = rg ? Math.sin(t * 24) * 0.35 : 0, by = rg ? T - 9 : T - 1; spinB(K, 21, by - 6, ba, (D) => { poly(D, [[16, by - 1], [17, by - 8], [19, by - 11], [23, by - 11], [25, by - 8], [26, by - 1]], YLW); D.rbox(14, by - 2, 15, 3, "#FFE79A"); D.R(18, by - 8, 1, 5, YLL); D.rbox(20, by - 15, 3, 5, "#EBCFA3"); }); if (rg) [[-11, -10], [13, -11], [-9, -16], [11, -17]].forEach(([a, b], i) => { if (Math.floor(t * 10 + i) % 2) R(21 + a, by + b, 3, 1, "#6C8EF5"); });
        /* the lemon tree; it turns with its pot */
        const tu = run1(t, W1 + 0.2, U1 - 0.2), sq = tu > 0 && tu < 1 ? Math.max(0.25, Math.abs(Math.cos(tu * Math.PI))) : 1, X = (v) => TX + Math.round(v * sq); poly(K, [[X(-13), T - 17], [X(13), T - 17], [X(10), T - 1], [X(-10), T - 1]], "#CDB8FF"); rbox(X(-15), T - 20, X(15) - X(-15), 5, "#E6DEFF"); rbox(TX - 2, T - 46, 5, 27, "#C9A673");
        const sway = t > U1 && t < D1 ? Math.sin(t * 12) * 0.8 : 0, sx = Math.round(sway); lump(K, [[X(-13) + sx, 56, 11, 10], [X(12) + sx, 54, 12, 11], [TX + sx, 42, 14, 12], [TX + sx, 64, 15, 9]], "#8FDDB4"); [[-16, 52], [-6, 40], [8, 37], [16, 50], [2, 52], [-9, 62], [10, 63], [-2, 32]].forEach(([a, b]) => { R(X(a) + sx - 2, b, 5, 2, "#5FC296"); R(X(a) + sx - 1, b - 1, 3, 1, "#D3F6E5"); });
        const big = mov(t, G0, G1), held = t > SN, lr = Math.round(5 + big * 2), lem = (x, y, r) => { x = Math.round(x); y = Math.round(y); [-1, 1].forEach((k) => { R(x - 1, y + k * (r + 2) - 1, 3, 3, OUTL); }); lump(K, [[x, y, r, r + 1]], YLW); R(x, y + r + 2, 1, 1, YLW); R(x - Math.round(r / 2), y - 2, 2, 3, YLL); R(x + 2, y + r - 2, 2, 1, YLD); }, LE = [TX - 6, 82 + Math.round(big * 1)]; if (!held) { R(LE[0], 72, 1, LE[1] - lr - 74, "#5FC296"); R(LE[0] - 1, 71, 3, 4, "#5FC296"); lem(LE[0] + sx, LE[1], lr); } else R(LE[0], 71, 1, 4, "#5FC296");
        /* water, sun and dust */
        if (t > 0.3 && t < W1) for (let i = 0; i < 4; i++) { const u = (t * 2.4 + i * 0.25) % 1; R(79 + i % 2 * 2, Math.round(lerp(88, T - 21, u)), 1, 3, "#8FC3F7"); }
        /* the founder in slippers */
        const inn = mov(t, E0, E1) * (1 - mov(t, X0, X1)) + mov(t, E2, E3), wk = (t > E0 && t < E1) || (t > X0 && t < X1) || (t > E2 && t < E3), PX = Math.round(lerp(206, 112, inn)), pf = F - (wk ? Math.floor(t * 7) % 2 : 0), cls = t > E1 && t < X0 ? mov(t, E1, E1 + 0.3) * (1 - mov(t, NO1, X0)) : 0, sh = t > NO && t < NO1 ? Math.round(Math.sin((t - NO) * 14) * 2) : 0, nd = t > YS && t < YS1 ? Math.round(Math.max(0, Math.sin((t - YS) * 14)) * 3) : 0; if (inn > 0) { ell(K, PX + 18, F, 19, 2, SHD); const Y = stand(K, n, PX, pf, { bare: 1, step: wk ? ft(t, 1) : 0, d: t > X0 && t < X1 ? 1 : -1, dx: -cls * 7 + sh, dy: cls * 2 + nd, up: cls > 0.5 ? 1 : 0, wide: cls > 0.5 && t < NO ? 1 : 0, smile: t > YS || (t > NO1 && t < X1) ? 1 : 0 });
          [PX + 4, PX + 19].forEach((x, i) => { const l = wk && ft(t, 1) === i + 1 ? 3 : 0; rbox(x, pf - 6 - l, 14, 6, "#CDB8FF"); pxDisc(K, x + 3, pf - 6 - l, 3, OUTL); pxDisc(K, x + 3, pf - 6 - l, 2, "#FFFFFF"); });
          if (t < X1 + 0.1) { const mx = Math.round(PX + 14 - cls * 7 + sh), my = Math.round(Y + 28 + cls * 2); rbox(mx - 11, my - 1, 13, 4, "#8FC3F7"); rbox(mx - 3, my - 3, 6, 4, "#FFFFFF"); [[5, 0, 2], [8, 2, 2], [2, 3, 2]].forEach(([a, b, r]) => pxDisc(K, mx + a, my + b, r, "#FFFFFF")); }
          if (t > SN + 0.1) { const hy = lerp(LE[1] + 2, 88, mov(t, SN, H1)), u = mov(t, SN, SN + 0.4); arm2(K, n, [PX + 30, Y + 47], [lerp(PX + 34, PX + 2, u), Y + 54], [lerp(PX + 32, 103, u), lerp(Y + 62, hy + 5, u)]); arm2(K, n, [PX + 6, Y + 46], [PX - 2, Y + 46], [lerp(PX + 1, 103, u), lerp(Y + 57, hy - 4, u)]); } else [-1, 1].forEach((k) => rest(K, n, PX, Y, k)); }
        /* the small agent with its apron */
        const s = 0.95, f = T, fz = t > SC1 + 0.7 && t < PD, no = t > NO1 - 0.1 && t < NO1 + 0.7 ? Math.round(Math.max(0, Math.sin((t - NO1) * 14)) * 2) : 0; botS(K, AX, f, s, SK, { na: 1, d: t < W1 ? 1 : rg ? -2 : t > E1 - 0.5 && t < M2 || t > E3 - 0.4 && t < S0 ? 3 : t > SC1 && t < PD ? 2 : t > CP ? 1 : 2, up: t > U1 && t < D1 ? 2 : t > SC1 && t < PD ? 1 : 0, wide: fz ? 1 : 0, happy: (t > L1 && t < W1) || t > H1 ? 1 : 0, dy: no }); rbox(AX - 9, f - 20, 19, 15, "#FFFFFF"); R(AX - 8, f - 19, 17, 1, "#EAF6FF"); [-1, 1].forEach((k) => seg1(K, [AX + k * 6, f - 22], [AX + k * 6, f - 20], "#FFFFFF", 2));
        const idle = (k) => armB(K, AX, f, s, k, [AX + k * 14, f - 10], [AX + k * 12, f - 5]);
        const scis = (x, y, a) => { x = Math.round(x); y = Math.round(y); [[1], [-1]].forEach(([k]) => { const e = [x + 11, y - k * a]; seg1(K, [x, y], e, OUTL, 4); seg1(K, [x, y], e, "#DDE4EE", 2); }); [-1, 1].forEach((k) => { ring(K, x - 5, y + k * 4, 4, 2, OUTL); ring(K, x - 5, y + k * 4, 3, 1, "#6C8EF5"); }); };
        if (t < W1) { const cx = 70, cy = 90; idle(-1); rbox(cx - 9, cy - 6, 13, 11, "#A6E6C8"); seg1(K, [cx + 3, cy + 1], [cx + 8, cy - 3], OUTL, 4); seg1(K, [cx + 3, cy + 1], [cx + 8, cy - 3], "#A6E6C8", 2); armB(K, AX, f, s, 1, [AX + 16, f - 12], [cx - 4, cy + 5]); }
        else if (t < U1) { const w = Math.sin(tu * Math.PI) * 4; armB(K, AX, f, s, 1, [AX + 15, f - 14], [TX - 14 + w, f - 12]); armB(K, AX, f, s, -1, [AX - 2, f - 6], [TX - 13 + w * 0.6, f - 5]); }
        else if (t < D1) { const h = [74 + Math.sin(t * 9) * 5, 74 + Math.cos(t * 6) * 5]; idle(-1); const p = [h[0] + 6, h[1] - 18]; seg1(K, h, p, OUTL, 4); seg1(K, h, p, "#EBCFA3", 2); lump(K, [[p[0], p[1] - 4, 4, 5], [p[0] + 3, p[1] - 9, 4, 4], [p[0] - 2, p[1] - 9, 4, 4]].map((q) => q.map(Math.round)), "#E6DEFF"); armB(K, AX, f, s, 1, [AX + 18, f - 20], h); if (Math.floor(t * 6) % 2) plus(K, 92, 34, "#FFFFFF"); }
        else if (t < M1 || (t > M2 + 0.6 && t < M3)) { const y = LE[1]; idle(-1); rbox(LE[0] - lr - 4, y - lr - 2, 3, lr * 2 + 5, YLW); for (let q = 0; q < lr * 2 + 2; q += 3) R(LE[0] - lr - 3, y - lr + q, 1, 1, OUTL); rbox(LE[0] - lr - 9, y + lr - 1, 8, 7, "#7FD8AE"); armB(K, AX, f, s, 1, [AX + 15, f - 12], [LE[0] - lr - 6, y + lr + 6]); }
        else if ((t > SC1 && t < PD) || (t > S0 && t < SN + 0.25)) { const u = t < PD ? mov(t, SC1, SC1 + 0.5) * (1 - mov(t, FZ, PD)) : 1, a = t > SN ? 0 : 5, h = [lerp(70, 74, u), lerp(f - 6, LE[1] - lr - 5, u)]; idle(-1); scis(h[0] + 6, h[1], a); armB(K, AX, f, s, 1, [AX + 17, f - 18], h); }
        else if (rg) { idle(1); armB(K, AX, f, s, -1, [AX - 17, f - 12], [24, by - 14]); }
        else if (t > SN) { const u = mov(t, SN + 0.25, H1), hy = lerp(LE[1] + 2, 88, mov(t, SN, H1)); armB(K, AX, f, s, 1, [AX + 16, f - 20], [lerp(AX + 24, 84, u), hy - 2]); armB(K, AX, f, s, -1, [AX + 3, f - 11], [lerp(AX + 12, 86, u), hy + 6]); }
        else [-1, 1].forEach(idle);
        if (t > M1 && t < SC1 || t > PD || t < SC1) { if (!(t > S0 && t < SN + 0.25) && !(t > SC1 && t < PD) && t < H1) { R(66, T - 3, 9, 2, "#A9B4C8"); R(74, T - 4, 4, 1, OUTL); R(74, T - 1, 4, 1, OUTL); } }
        /* the lemon in four hands, and two cups of tea with a slice in each */
        if (held) { const u = mov(t, SN, H1); lem(lerp(LE[0], 95, u), lerp(LE[1], 88, u), lr); if (t < SN + 0.4) [[-12, -14], [12, -14]].forEach(([a, b]) => plus(K, LE[0] + a, LE[1] + b, "#EBCB3A")); const hy = lerp(LE[1] + 2, 88, u), u3 = mov(t, SN + 0.25, H1), u4 = mov(t, SN, SN + 0.4); if (t > SN + 0.25) { paw1(K, [lerp(AX + 24, 84, u3), hy - 2], s); paw1(K, [lerp(AX + 12, 86, u3), hy + 6], s); } if (u4 > 0.98) [-4, 5].forEach((q) => hand(K, n, [103, hy + q])); }
        if (t > CP) [[37, 0], [71, 1]].forEach(([x, i]) => { const k = pop(t, CP + i * 0.25); if (k < 0.3) return; rbox(x - 6, T - 10, 13, 10, "#FFFFFF"); R(x - 5, T - 9, 11, 3, "#E9C98A"); pxDisc(K, x + 5, T - 12, 4, OUTL); pxDisc(K, x + 5, T - 12, 3, YLL); R(x + 5, T - 14, 1, 5, YLW); R(x + 3, T - 12, 5, 1, YLW); [-3, 1].forEach((q, j) => R(x + q, T - 21 + Math.round(Math.sin(t * 4 + j * 2)), 1, 4, "#BFD3F0")); });
      }, (g) => { const A = mpl(g, "alone", { size: 15, fill: "#FFFFFF" }).g, B = mpl(g, "needs a yes", { size: 17, fill: "#FFFFFF" }).g; return (t) => { popQ(A, t, L1, Math.round(lerp(44, 54, mov(t, W1 - 0.1, W1 + 0.5))) + 0.4, T - 12.5); popQ(B, t, L2, 19.5, 91); }; });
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
