/* Bright coded scenes for "Claude Code memory". Vanilla JS, no library.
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
  /* a wavy line of writing, never a word */
  const wav = (K, x, y, w, c = "#8A641C") => { for (let i = 0; i < w; i++) K.R(x + i, y + [0, 0, 1, 1][i % 4], 1, 1, c); };
  /* round shapes that share one outline */
  const blob = (K, L, c, g = 1) => { L.forEach(([x, y, rx, ry]) => ell(K, x, y, rx + g, ry + g, OUTL)); L.forEach(([x, y, rx, ry]) => ell(K, x, y, rx, ry, c)); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Claude Code memory", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, E = "#A9D3F7", EL = "#CBE5FC", ED = "#86B6E6", EI = "#DCD3FB"; hall(K, AW, AH, 108, "#FFF6DE", "#FFFDF6", "#F6E8C6"); R(0, 0, AW, 4, "#FFFFFF"); R(0, 4, AW, 1, "#E9D6B4");
        pane(K, 16, 18, 44, 52); R(12, 70, 52, 3, "#DDB98D"); for (let i = 0; i < 26; i++) R(30 + i, 109 + i, 46, 1, "rgba(255,240,180,0.5)"); pxPlant(K, 24, 116);
        /* the elephant: its back is at the ceiling, its sides leave the picture */
        const br = Math.round(Math.sin(w4) * 1), ear = Math.round(Math.sin(w4 * 2) * 2); ell(K, 236, 147, 96, 4, SHD);
        blob(K, [[270, 70, 76, 67]], E, 2); ell(K, 282, 60, 50, 42, EL); ell(K, 278, 66, 56, 48, E); for (let i = 0; i < 5; i++) R(288 + i * 7, 10 + i * 3, 5, 1, EL);
        [[196, ED], [246, E]].forEach(([x, c]) => { R(x - 1, 104, 36, 46, OUTL); R(x + 1, 104, 32, 46, c); R(x + 1, 104, 5, 46, c === E ? EL : c); [4, 14, 24].forEach((d) => { R(x + d - 1, 141, 9, 9, OUTL); R(x + d, 142, 7, 8, "#FFFFFF"); }); }); R(230, 112, 16, 3, ED);
        blob(K, [[256 + ear, 58, 27, 38]], E, 2); ell(K, 258 + ear, 60, 19, 29, EI); blob(K, [[152 - ear, 58, 26, 37]], E, 2); ell(K, 150 - ear, 60, 18, 28, EI);
        blob(K, [[204, 50 + br, 40, 38], [204, 70 + br, 31, 26]], E, 2); ell(K, 204, 30 + br, 24, 12, EL); ell(K, 204, 33 + br, 26, 12, E); [[-5, -6], [0, -8], [5, -6]].forEach(([a, b]) => seg1(K, [204 + a * 0.5, 13 + br], [204 + a, 13 + br + b * 0.7], OUTL, 2));
        /* a kind face, looking down at the desk */
        const bl = t > 2.9 && t < 3.08; [[182, 0], [226, 1]].forEach(([x]) => { if (bl) { R(x - 5, 54 + br, 10, 2, OUTL); return; } ell(K, x, 53 + br, 5, 7, OUTL); R(x - 4, 53 + br, 3, 4, "#FFFFFF"); R(x + 1, 49 + br, 2, 2, "#FFFFFF"); R(x - 6, 41 + br, 11, 2, ED); }); [[173, 66], [234, 66]].forEach(([x, y]) => ell(K, x, y + br, 6, 3, EI)); 
        [[179, -1], [222, 1]].forEach(([x, k]) => poly(K, [[x - 4, 80 + br], [x + 4, 80 + br], [x + 2 + k * 2, 93 + br], [x - 1 + k * 3, 95 + br]], "#FFFFFF")); seg1(K, [228, 82 + br], [235, 78 + br], OUTL, 2); seg1(K, [235, 78 + br], [237, 74 + br], OUTL, 2);
        /* the trunk: down from the face, up again, and over the shoulder of the agent */
        const nd = Math.sin(w4 * 2) * 1.2, TR = spline([[204, 64 + br], [200, 92], [178, 107], [148, 100], [126, 82], [110, 82 + nd], [103, 94 + nd], [103, 104 + nd]]), n = TR.length, rad = (i) => Math.round(lerp(12, 4.6, Math.pow(i / n, 0.8)));
        TR.forEach((p, i) => { if (i > 10) pxDisc(K, Math.round(p[0]), Math.round(p[1]), rad(i) + 2, OUTL); }); TR.forEach((p, i) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), rad(i), E)); TR.forEach((p, i) => { if (i % 9 === 5 && i > 22 && i < n - 6) { const q = TR[i + 1], a = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI / 2, r = rad(i) - 1; seg1(K, [p[0] - Math.cos(a) * r, p[1] - Math.sin(a) * r], [p[0] + Math.cos(a) * r * 0.4, p[1] + Math.sin(a) * r * 0.4], ED); } });
        /* the agent at its tiny desk */
        const cx = 78, fo = 130, C = LI, sc = Math.floor(t * 6) % 2; ell(K, 78, 148, 38, 2, SHD); robo(K, cx, fo, C, { d: 0, up: -1, unsure: 1, nL: 1, nR: 1 });
        /* the note at the end of the trunk */
        { const x = 97, y = Math.round(106 + nd); box(x, y, 15, 15, "#FFCA54"); R(x + 1, y + 1, 13, 3, "#FFE08C"); [6, 9, 12].forEach((d, i) => wav(K, x + 3, y + d - 1, i === 2 ? 6 : 9)); R(x + 4, y - 1, 6, 3, E); R(x + 3, y - 2, 1, 4, OUTL); R(x + 10, y - 2, 1, 4, OUTL); R(x + 4, y + 2, 6, 1, OUTL); }
        poly(K, [[52, 121], [104, 121], [110, 130], [46, 130]], "#EBCFA3"); poly(K, [[66, 122], [86, 122], [88, 128], [64, 128]], "#FFFFFF"); box(46, 130, 65, 4, "#DDB98D"); box(50, 134, 57, 14, "#C29468"); 
        arm2(K, [cx - 9, fo - 15], [cx - 24, fo - 25], [cx - 12 + sc * 2, fo - 42], C); arm2(K, [cx + 9, fo - 15], [cx + 14, fo - 9], [cx + 9, fo - 6], C); seg1(K, [cx + 6, fo - 4], [cx + 11, fo - 14], OUTL, 3); seg1(K, [cx + 6, fo - 4], [cx + 11, fo - 14], "#7FD8AE");
        pxDisc(K, cx + 9, fo - 6, 2, C.l);
      });
    },
  };

  /* a big mug: x is its middle, y its foot; the handle is on the left */
  const bigMug = (K, x, y, liq, t, o = {}) => {
    x = Math.round(x); y = Math.round(y); const { R, rbox } = K; rbox(x - 15, y - 15, 8, 11, MNT); R(x - 12, y - 12, 5, 5, o.bg || "#FFFDF6"); R(x - 13, y - 12, 1, 5, OUTL); R(x - 12, y - 13, 4, 1, OUTL); R(x - 12, y - 7, 4, 1, OUTL);
    rbox(x - 9, y - 18, 19, 19, MNT); R(x - 8, y - 14, 2, 13, MNL); R(x + 6, y - 14, 3, 13, MND); ell(K, x, y - 18, 9, 2, OUTL); ell(K, x, y - 18, 8, 1, liq || "#E9FBF3");
    if (liq && t !== undefined) [-4, 0, 4].forEach((d, i) => { const q = Math.floor(t * 3 + i) % 2; R(x + d + q, y - 24 - i % 2, 1, 3, "#B9C4CE"); R(x + d + 1 - q, y - 27 - i % 2, 1, 3, "#B9C4CE"); });
  };
  /* a paper tag on a string: k turns it over */
  const tagP = (K, x, y, k = 1, wr = 1) => { x = Math.round(x); y = Math.round(y); const w = Math.max(1, Math.round(7 * Math.abs(k))); K.box(x - w, y, w * 2 + 1, 13, "#FFCA54"); if (w > 3) { K.R(x - w + 1, y + 1, w * 2 - 1, 1, "#FFE08C"); K.R(x, y + 2, 1, 1, OUTL); if (k > 0) [5, 8, 10].forEach((d, i) => { const n = Math.round([10, 10, 6][i] * cl(wr * 3 - i)); if (n > 0) wav(K, x - 5, y + d, n); }); } };
  /* a glass pot of coffee: tip pours it to the left */
  const pot = (K, x, y, tip = 0, s = 1) => { const q = (a, b) => [x + (a * Math.cos(tip) - b * Math.sin(tip)) * s, y + (a * Math.sin(tip) + b * Math.cos(tip)) * s]; seg1(K, q(8, -13), q(13, -11), OUTL, 3); seg1(K, q(13, -11), q(12, -4), OUTL, 3); seg1(K, q(12, -4), q(8, -3), OUTL, 3); poly(K, [q(-7, 0), q(7, 0), q(9, -7), q(6, -16), q(-6, -16), q(-9, -7)], "#EAF6FF"); poly(K, [q(-6, -1), q(6, -1), q(8, -7), q(7, -10), q(-7, -10), q(-8, -7)], "#6B4A2E", "#6B4A2E"); poly(K, [q(-6, -16), q(6, -16), q(5, -20), q(-10, -19)], "#8FC3F7"); };

  SC.mug = {
    dur: 13.8, still: 13.2,
    build(svg, api) {
      const L = { you: "you correct it", note: "it writes a note", next: "next session" };
      const W1 = 1.0, M0 = 1.05, M1 = 1.45, SK0 = 1.6, P0 = 2.15, P1 = 3.1, ND = 3.0, T0 = 3.6, T1 = 4.6, TI = 5.0, N0 = 5.6, H0 = 5.7, H1 = 6.3, NM = 6.95, N1 = 7.5, V0 = 7.3, V1 = 8.0, R0 = 8.2, R1 = 8.6, FL = 8.7, BU = 9.5, D0 = 9.9, D1 = 10.4, Q0 = 10.6, Q1 = 11.5, U0 = 11.7, U1 = 12.2, AX = 66, ENG = "oscar", DT = 100, MX = 114, HK = [106, 46], C = SK;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, am = t > NM, nt = t < NM ? mov(t, N0, N0 + 0.7) : 1 - mov(t, NM + 0.05, N1);
        hall(K, SW, SH, 116, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        /* the window: day, a short evening, next morning */
        box(8, 12, 54, 48, "#C29468"); K.vgrad(10, 14, 50, 44, nt > 0.5 ? "#A9A2E8" : "#BFE3FA", nt > 0.5 ? "#E6DEFF" : "#FFF6DC", 5); if (nt > 0.5) { pxDisc(K, 46, 26, 6, "#FFF3CC"); pxDisc(K, 43, 24, 5, "#B7B0EC"); [[18, 22], [28, 34], [20, 46]].forEach(([x, y]) => R(x, y, 2, 2, "#FFFFFF")); } else { const y = am ? 44 - Math.round(mov(t, N1 - 0.4, N1 + 0.6) * 12) : 24; pxDisc(K, am ? 22 : 46, y, 6, "#FFE08C"); [[0, 0, 4], [6, -2, 5], [13, 0, 4]].forEach(([a, b, r]) => pxDisc(K, (am ? 38 : 18) + a, 40 + b, r, "#FFFFFF")); } R(34, 13, 2, 46, "#C29468"); R(9, 35, 52, 2, "#C29468"); R(4, 60, 62, 3, "#DDB98D");
        /* a rail with a hook for the mug */
        box(84, HK[1] - 6, 40, 5, "#DDB98D"); [[HK[0] - 14, 0]].forEach(([x]) => { R(x, HK[1] - 1, 2, 5, OUTL); R(x + 2, HK[1] + 3, 2, 2, OUTL); });
        /* the engineer at the desk */
        const ex = 152 + Math.round(56 * mov(t, N0, N0 + 0.7) * (1 - mov(t, NM + 0.1, N1 + 0.3))), ey = 45, sh = t > SK0 && t < SK0 + 0.95 ? Math.round(Math.sin(((t - SK0) / 0.95) * Math.PI * 4) * 2) : 0, up = mov(t, U0, U1); person(K, ENG, ex, ey, { dx: sh, d: sh ? Math.sign(sh) : t < V0 && t > P1 + 0.3 ? -1 : t > U1 ? 0 : -1, sm: t > P1 });
        rbox(94, DT, 112, 6, "#EBCFA3"); R(95, DT + 1, 105, 1, "#F8E6C8"); box(100, DT + 6, 106, 36, "#DDB98D"); R(101, DT + 7, 99, 2, "#C29468"); ell(K, 152, 144, 52, 2, SHD); box(172, DT + 14, 14, 4, "#C29468");
        /* the coffee pot on its plate */
        const hop = t > P0 + 0.2 && t < P1 ? Math.abs(Math.sin((t - P0) * 8)) * 2 : 0, pr = mov(t, Q0, Q0 + 0.3) * (1 - mov(t, Q1 - 0.25, Q1)), PT = [141, DT - 1]; box(PT[0] - 10, DT - 2, 21, 3, "#A7AEBB");
        /* where the agent is */
        let cx, wk; if (!am) { cx = lerp(lerp(-20, AX, mov(t, 0, W1)), -34, mov(t, H1 + 0.05, NM)); wk = t < W1 || t > H1 + 0.05; } else { cx = lerp(-30, AX, mov(t, V0, V1)); wk = t > V0 && t < V1; } cx = Math.round(cx); const fo = 136, sL = [cx - 9, fo - 15], sR = [cx + 9, fo - 15], bub = am && t > V0;
        /* where the mug is */
        let mp, liq = t < N0 ? "#E3BE5A" : t > Q0 + 0.45 ? "#6B4A2E" : 0, on = 1; const hang = [HK[0] - 1, HK[1] + 19];
        if (!am) { const m = mov(t, M0, M1), z = mov(t, H0, H1); mp = t < M0 ? [cx + 31, fo - 18] : t < H0 ? [lerp(AX + 31, MX, m), lerp(fo - 18, DT, m) - Math.sin(m * Math.PI) * 10] : [lerp(MX, hang[0], z), lerp(DT, hang[1], z)]; } else if (t < D0) mp = hang; else if (t < U0) mp = [lerp(hang[0], MX, mov(t, D0, D1)), lerp(hang[1], DT, mov(t, D0, D1))]; else mp = [lerp(MX, 138, up), lerp(DT, 62, up)];
        const nod = t > ND && t < ND + 0.7 ? Math.round((1 - Math.cos(((t - ND) / 0.7) * Math.PI * 4)) * 1) : 0;
        robo(K, cx, fo + nod, C, { d: t < W1 ? 2 : t > H1 + 0.05 && !am ? -3 : 3, up: t > R0 && t < D0 ? 3 : t > T0 && t < T1 ? -1 : 0, step: ft(t, wk), happy: t > U0 + 0.2, nL: 1, nR: 1 });
        /* pour */
        const pq = [lerp(PT[0], MX + 19, pr), lerp(PT[1], DT - 27, pr) - hop]; if (t > Q0 + 0.32 && t < Q1 - 0.28) { R(MX + 1, DT - 37, 2, 19, "#6B4A2E"); }
        bigMug(K, mp[0], mp[1], liq, liq && !(t > N0 && t < N1) ? t : undefined, { bg: "#FFFDF6" });
        pot(K, pq[0], pq[1], -0.95 * pr);
        /* the tag: written in the hand of the agent, then tied to the handle */
        const hx = [mp[0] - 13, mp[1] - 5], tie = mov(t, T1, TI), hold = [cx + 23, fo - 34]; if (t > T0) { const sw = Math.sin(t * 3) * 0.4; const tg = !am && t < TI ? [lerp(hold[0], hx[0] - 1, tie), lerp(hold[1], hx[1] + 5, tie)] : [hx[0] - 1 + sw, hx[1] + 5], turn = t < H0 ? 1 : t < FL ? Math.cos(mov(t, H0, H1) * Math.PI) : -Math.cos(mov(t, FL, FL + 0.35) * Math.PI); if (tie > 0.9) seg1(K, hx, [tg[0], tg[1] + 1], OUTL); tagP(K, tg[0], tg[1], turn, run1(t, T0 + 0.3, T1 - 0.1)); }
        /* the arms of the agent */
        const idL = [cx - 13, fo - 8], idR = [cx + 13, fo - 8]; let hL = idL, hR = idR, eL = [cx - 14, fo - 11], eR = [cx + 14, fo - 11];
        if (!am) { if (t < M1 + 0.1) { hR = [mp[0] - 9, mp[1] - 3]; eR = [(sR[0] + hR[0]) / 2, Math.max(sR[1], hR[1]) + 3]; } else if (t < M1 + 0.4) { const k = mov(t, M1 + 0.1, M1 + 0.4); hR = [lerp(MX - 9, idR[0], k), lerp(DT - 3, idR[1], k)]; eR = [lerp(cx + 18, cx + 14, k), fo - 11]; } else if (t > T0 - 0.35) { const k = mov(t, T0 - 0.35, T0), z = mov(t, TI + 0.1, TI + 0.5), w = t > T0 + 0.2 && t < T1 - 0.1; const tx = lerp(hold[0], hx[0] - 1, tie), ty = lerp(hold[1], hx[1] + 5, tie); hR = [lerp(lerp(idR[0], tx + (w ? 3 + Math.sin(t * 16) * 3 : 3), k), idR[0], z), lerp(lerp(idR[1], ty + 6 + (w ? ((t - T0) * 4) % 5 : 0), k), idR[1], z)]; eR = [cx + 17, fo - 14]; if (t > H0 - 0.25) { const p = mov(t, H0 - 0.25, H0) * (1 - mov(t, H1, H1 + 0.2)); hR = [lerp(idR[0], mp[0] - 9, p), lerp(idR[1], mp[1] - 1, p)]; } hL = [lerp(lerp(idL[0], tx - 6, k), idL[0], z), lerp(lerp(idL[1], ty + 11, k), idL[1], z)]; eL = [lerp(cx - 14, cx + 6, k * (1 - z)), lerp(fo - 11, fo - 9, k * (1 - z))]; } }
        else { if (t > R0 && t < D1 + 0.15) { const k = mov(t, R0, R1); const g = t < D0 - 0.1 ? [mp[0] - 14, mp[1] + 12] : [lerp(mp[0] - 14, mp[0] - 9, mov(t, D0 - 0.1, D0)), lerp(mp[1] + 12, mp[1] - 1, mov(t, D0 - 0.1, D0))]; hR = [lerp(idR[0], g[0], k), lerp(idR[1], g[1], k)]; eR = [cx + 21, lerp(fo - 11, fo - 18, k)]; } else if (t > D1 && t < Q1 + 0.4) { const k = mov(t, D1 + 0.15, Q0 + 0.05) * (1 - mov(t, Q1, Q1 + 0.35)); hR = [lerp(idR[0], pq[0] - 3 - pr * 11, k), lerp(idR[1], pq[1] - 21 + pr * 8, k)]; eR = [lerp(cx + 14, cx + 24, k), lerp(fo - 11, fo - 56, k)]; } }
        { arm2(K, sL, eL, hL, C); arm2(K, sR, eR, hR, C); if (!am && t > T0 + 0.1 && t < T1) { seg1(K, [hR[0], hR[1]], [hR[0] + 5, hR[1] - 7], OUTL, 3); seg1(K, [hR[0], hR[1]], [hR[0] + 5, hR[1] - 7], "#6C8EF5"); } }
        /* the arms of the engineer: one points at the pot, later it raises the mug */
        { const s = [ex + 5, ey + 45], pt = mov(t, P0 - 0.3, P0) * (1 - mov(t, P1, P1 + 0.35)), rest = [ex - 1, DT - 2]; let h = [lerp(rest[0], PT[0] + 17, pt), lerp(rest[1], PT[1] - 12, pt)]; if (t > U0 - 0.3) { const a = mov(t, U0 - 0.3, U0); h = t < U0 ? [lerp(rest[0], MX + 12, a), lerp(rest[1], DT - 9, a)] : [mp[0] + 11, mp[1] - 7]; } armW(K, ENG, [ex + 31, ey + 45], [ex + 35, DT - 2]); armW(K, ENG, s, h); if (pt > 0.9) { const c = tint(ENG, 8, 10); R(Math.round(h[0]) - 9, Math.round(h[1]) - 1, 6, 4, OUTL); R(Math.round(h[0]) - 8, Math.round(h[1]), 6, 2, c); } }
        /* the thought bubble: empty, then a pot of coffee */
        if (bub && t > V1 - 0.2) { const k = Math.min(1, pop(t, V1 - 0.2)) * (1 - mov(t, U0, U0 + 0.3)), bx = cx - 38, by = 84; if (k > 0.05) { [[cx - 20, fo - 40, 2], [cx - 25, fo - 44, 3]].forEach(([x, y, r]) => { pxDisc(K, x, y, r, OUTL); pxDisc(K, x, y, r - 1, "#FFFFFF"); }); const S = [[-9, 0, 10, 9], [0, -3, 12, 11], [10, 0, 9, 9], [0, 4, 12, 8]].map(([a, b, rx, ry]) => [bx + a, by + b, Math.round(rx * k), Math.round(ry * k)]); blob(K, S, "#FFFFFF"); const f = pop(t, BU); if (f > 0.2 && k > 0.8) pot(K, bx - 1, by + 9, 0, Math.min(1, f) * 0.9); } }
        /* the evening passes over the room */
        if (nt > 0) R(0, 0, SW, SH, `rgba(182,170,240,${(nt * 0.55).toFixed(2)})`);
      }, (g) => {
        const A = mpl(g, L.you, { size: 21, fill: "#FFE08C" }).g, B = mpl(g, L.note, { size: 21, fill: "#FFFFFF" }).g, C2 = mpl(g, L.next, { size: 21, fill: "#BFF0D8" }).g;
        return (t) => { popPut(A, t, SK0 + 0.1, 680, 140); if (t > N0) { const k = 1 - mov(t, N0, N0 + 0.3); see(A, k > 0.05 ? 1 : 0); put(A, 680, 140, k || 0.01, k || 0.01); } popPut(B, t, T0 + 0.35, 536, 484); popPut(C2, t, U1, 612, 98); };
      });
    },
  };

  SC.sizer = {
    dur: 12.4, still: 11.8,
    build(svg, api) {
      const L = { roll: "MEMORY.md", size: "200 lines or 25KB", topic: "topic files, when needed" };
      const W1 = 1.3, U0 = 1.5, U1 = 1.95, U2 = 2.4, C0 = 2.7, C1 = 3.4, S0 = 3.6, S1 = 4.2, X0 = 4.4, X1 = 4.8, X2 = 5.15, G0 = 5.3, G1 = 7.1, TH = 7.4, TQ = 8.3, A0 = 8.5, A1 = 8.9, D1 = 9.2, F0 = 9.5, F1 = 10.0, H1 = 10.5;
      const SX = 84, RIM = 84, BASE = 126, FL = 138, PAN = 56, C = SK, RH = 56, CUT = BASE - 3 - RIM, CTR = 124, LK = [196, 210, 224, 238], UP = RIM + 2, UQ = 102, LY = 46;
      return pxStage(svg, api, (K0, t) => {
        const pan = Math.round(PAN * mov(t, G0 + 0.3, G1)), K = pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K0.R(Math.round(x) - pan, y, w, h, this.fillStyle); } }), W = 260;
        const { R, P, box, rbox } = K; hall(K, W, SH, 118, "#E6F2FF", "#FFFDF6", "#D9E7F6");
        /* the big window: a small plane waits outside */
        box(6, 10, 48, 44, "#C29468"); K.vgrad(8, 12, 44, 40, "#BFE3FA", "#EAF6FF", 5); R(8, 42, 44, 10, "#CDEFB9"); R(8, 46, 44, 6, "#D9DCE4"); rbox(16, 36, 26, 8, "#FFFFFF"); poly(K, [[36, 37], [40, 28], [44, 28], [42, 40]], BLU); [20, 25, 30].forEach((x) => R(x, 38, 2, 2, "#6C8EF5")); poly(K, [[24, 42], [32, 42], [28, 47], [22, 47]], "#D9DCE4"); R(2, 54, 56, 3, "#DDB98D");
        /* the lockers on the wall */
        const op = mov(t, A1, D1); box(LK[0] - 3, LY - 3, 62, 42, "#8FA6C9"); LK.forEach((x, i) => { box(x, LY, 14, 36, "#DCE5FF"); if (i === 1 && op > 0.1) { R(x + 1, LY + 1, 12, 34, "#5B6478"); R(x + 1, LY + 18, 12, 1, "#8FA6C9"); const n = t > F0 ? 2 : 3; for (let j = 0; j < n; j++) box(x + 1 + j * 4, LY + 22, 4, 13, ["#FFCA54", "#FFE08C", "#FFCA54"][j]); for (let j = 0; j < 3; j++) box(x + 1 + j * 4, LY + 5, 4, 13, ["#BFF0D8", "#D6E0FF", "#BFF0D8"][j]); } });
        LK.forEach((x, i) => { if (i === 1 && op > 0.1) return; [4, 7, 10].forEach((d) => R(x + 3, LY + d, 8, 1, "#8FA6C9")); R(x + 10, LY + 17, 2, 4, OUTL); R(x + 1, LY + 1, 12, 1, "#F2F6FF"); }); if (op > 0.1) { const w = Math.round(11 * Math.sin(op * 1.35)); poly(K, [[LK[1] - 1, LY], [LK[1] - 1 - w, LY + 3], [LK[1] - 1 - w, LY + 39], [LK[1] - 1, LY + 36]], "#F2F6FF"); }
        /* the counter, a little further back */
        ell(K, CTR, 128, 20, 2, SHD); rbox(CTR - 19, 101, 39, 5, "#EBCFA3"); box(CTR - 17, 106, 35, 22, "#C29468"); R(CTR - 16, 107, 33, 2, "#A37853");
        /* where the roll and the agent are */
        const wk = t < W1 || (t > G0 && t < G1) || (t > TQ && t < A0), cx = Math.round(t < W1 ? lerp(-48, 53, mov(t, 0, W1)) : t < TQ ? lerp(53, 194, mov(t, G0, G1)) : lerp(194, 200, mov(t, TQ, A0)));
        const inn = mov(t, U0, U1) * (1 - mov(t, X1, X2)), dn = mov(t, U1, U2) * (1 - mov(t, X0, X1)); const cutd = t > C1, h = cutd ? CUT : RH; let rx, rb;
        if (t < U0) { rx = cx + 31; rb = FL - 3; } else if (t < X2) { rx = SX; rb = t < X0 ? lerp(lerp(FL - 3, UP, inn), BASE - 3, dn) : t < X1 ? lerp(BASE - 3, UQ, 1 - dn) : lerp(UQ, FL - 3, mov(t, X1, X2)); } else { rx = cx + 31; rb = FL - 3; } if (t > TQ) rx = lerp(225, 233, mov(t, TQ, A0));
        const roll = (Q, x, b, hh, g, wheels, spi = 1) => { x = Math.round(x); b = Math.round(b); const c = g ? "#E4E7EC" : "#FFFFFF", ln = g ? "#C6CCD8" : "#A7AEBB"; if (wheels) { [-7, 5].forEach((d) => { pxDisc(Q, x + d + 1, b + 1, 2, OUTL); Q.P(x + d + 1, b + 1, "#D9DCE4"); }); } ell(Q, x, b - 2, 11, 2, OUTL); Q.R(x - 11, b - hh, 23, hh - 1, OUTL); Q.R(x - 10, b - hh, 21, hh - 2, c); ell(Q, x, b - 3, 10, 2, c); Q.R(x + 6, b - hh + 2, 4, hh - 4, g ? "#D3D8E0" : "#E8ECF2"); for (let y = b - 6, i = 0; y > b - hh + 5; y -= 5, i++) Q.R(x - 7, y, [12, 9, 12, 7][i % 4], 1, ln); ell(Q, x, b - hh, 11, 3, OUTL); ell(Q, x, b - hh, 10, 2, g ? "#EEF0F4" : "#F7F9FC"); if (spi) { ell(Q, x, b - hh, 5, 1, ln); Q.R(x - 2, b - hh, 5, 1, g ? "#EEF0F4" : "#FFFFFF"); } };
        /* the sizer: its sign, its back, then the roll, then its front */
        ell(K, SX, 128, 22, 2, SHD); [SX - 17, SX + 15].forEach((x) => { box(x, 60, 3, 66, "#A7AEBB"); }); box(SX - 25, 46, 51, 15, "#6C8EF5"); R(SX - 24, 47, 49, 1, "#A9BDF9"); R(SX - 16, RIM, 32, BASE - RIM, "rgba(143,166,201,0.35)");
        const inFrame = t > U1 && t < X1; if (inFrame) roll(K, rx, rb, h, 0, 0); const front = () => { box(SX - 19, BASE - 3, 39, 5, "#A7AEBB"); box(SX - 19, RIM, 39, 4, "#C6CCD8"); [SX - 19, SX + 16].forEach((x) => box(x, RIM, 4, BASE - RIM + 2, "#C6CCD8")); R(SX - 18, RIM + 1, 37, 1, "#F2F6FF"); }; front();
        /* the knife runs along the rim */
        if (t > C0 - 0.25 && t < C1 + 0.25) { const x = lerp(SX - 22, SX + 20, mov(t, C0, C1)); box(x - 3, RIM - 5, 8, 5, "#FFCA54"); poly(K, [[x - 1, RIM - 1], [x + 4, RIM - 1], [x + 1, RIM + 3]], "#FFFFFF"); if (t > C0) R(SX - 10, RIM - 1, Math.max(0, x - SX + 8), 1, OUTL); }
        /* the extra strip goes to the counter and turns grey */
        if (cutd) { const s = mov(t, S0, S1), g = s > 0.55; roll(K, lerp(SX, CTR, s), lerp(RIM + 1, 104, s) - Math.sin(s * Math.PI) * 14, RH - CUT, g, 0); }
        /* the gate: the far post, the agent, the near post */
        const pass = t > G0 + 0.9; ell(K, 163, 140, 20, 2, SHD); box(149, 62, 6, 72, "#DCE5FF"); R(150, 63, 1, 70, "#FFFFFF");
        const think = mov(t, TH, TH + 0.3) * (1 - mov(t, TQ - 0.3, TQ)), got = mov(t, F0, F1), nod = 0;
        const up = mov(t, A0, A1), happy = t > F1 + 0.1; robo(K, cx, FL, C, { d: t < TQ - 0.5 ? (think > 0.5 ? 0 : 3) : up > 0.3 && !happy ? 2 : 0, up: think > 0.5 || (up > 0.2 && !happy) ? 3 : 0, step: ft(t, wk), happy, nL: 1, nR: 1 });
        if (!inFrame) roll(K, rx, rb, h, 0, t < U0 || t > X2);
        const sL = [cx - 9, FL - 15], sR = [cx + 9, FL - 15], idL = [cx - 13, FL - 8], idR = [cx + 13, FL - 8];
        /* the arms: on the roll, on the rim, at the chin, then at one locker */
        const on = t < U2 || (t > X0 && t < TH), grip = [rx - 11, Math.min(rb - 14, FL - 16)]; let hR = idR, eR = [cx + 14, FL - 11], hL = idL, eL = [cx - 14, FL - 11];
        if (on) { hR = grip; eR = [(sR[0] + grip[0]) / 2, Math.max(sR[1], grip[1]) + 3]; } else if (t < X0) { const k = mov(t, U2, U2 + 0.25) * (1 - mov(t, X0 - 0.2, X0)); hR = [lerp(cx + 16, idR[0], k), lerp(FL - 16, idR[1], k)]; eR = [cx + 14, FL - 11]; } else if (t > TQ) { const lock = [LK[1] + 3, LY + 22], hold = [cx - 22, FL - 24]; const k = up; hR = t < A1 ? [lerp(idR[0], lock[0] + 8, k), lerp(idR[1], lock[1], k)] : t < D1 ? [lerp(lock[0] + 8, LK[1] - 10, op), lock[1]] : t < F0 ? [lerp(LK[1] - 10, LK[1] + 9, mov(t, D1, F0)), lerp(lock[1], LY + 31, mov(t, D1, F0))] : [lerp(LK[1] + 9, cx + 22, got), lerp(LY + 31, FL - 37, got)]; eR = [cx + 19, lerp(FL - 11, FL - 18, Math.min(1, k))]; }
        if (think > 0) { hL = [lerp(idL[0], cx - 3, think), lerp(idL[1], FL - 20, think)]; eL = [cx - 16, FL - 9]; }
        arm2(K, sL, eL, hL, C); if (t > F0) { const x = Math.round(hR[0]), y = Math.round(hR[1]); box(x - 9, y - 15, 20, 15, "#FFCA54"); box(x - 9, y - 18, 9, 4, "#FFCA54"); R(x - 8, y - 14, 18, 1, "#FFE08C"); R(x - 5, y - 9, 11, 1, "#B98A2E"); R(x - 5, y - 6, 7, 1, "#B98A2E"); } arm2(K, sR, eR, hR, C);
        /* the near post and the beam of the gate */
        poly(K, [[148, 58], [154, 55], [180, 63], [180, 72], [148, 64]], "#DCE5FF"); box(173, 66, 7, 76, "#DCE5FF"); R(174, 67, 2, 74, "#FFFFFF"); pxDisc(K, 164, 64, 4, OUTL); pxDisc(K, 164, 64, 3, pass ? MNT : "#FFE08C"); if (pass) { seg1(K, [162, 64], [163, 65], OUTL); seg1(K, [163, 65], [166, 62], OUTL); }
      }, (g) => {
        const A = mpl(g, L.roll, { size: 17, fill: "#FFFFFF" }).g, B = mpl(g, L.size, { size: 19, fill: "#FFFFFF" }).g, D = mpl(g, L.topic, { size: 18, fill: "#FFE08C" }).g;
        return (t) => {
          const pan = Math.round(PAN * mov(t, G0 + 0.3, G1)), cx = Math.round(t < W1 ? lerp(-48, 53, mov(t, 0, W1)) : t < TQ ? lerp(53, 194, mov(t, G0, G1)) : 194), inn = mov(t, U0, U1) * (1 - mov(t, X1, X2)), dn = mov(t, U1, U2) * (1 - mov(t, X0, X1)), rx = t > TQ ? lerp(225, 233, mov(t, TQ, A0)) : cx + 31; let rb = FL - 3; if (t > U0 && t < X2) rb = t < X0 ? lerp(lerp(FL - 3, UP, inn), BASE - 3, dn) : t < X1 ? lerp(BASE - 3, UQ, 1 - dn) : lerp(UQ, FL - 3, mov(t, X1, X2));
          popPut(A, t, W1 - 0.45, (rx - pan) * 4 + 2, (rb - 19) * 4); popPut(B, t, U2 - 0.1, (SX - pan) * 4 + 2, 214); popPut(D, t, A0, 654, 142);
        };
      });
    },
  };

  SC.balloon = {
    dur: 11.4, still: 10.8,
    build(svg, api) {
      const L = { cloud: "cloud session", repo: "CLAUDE.md, in the repo", mine: "auto memory, on your computer" };
      const W1 = 0.9, J1 = 1.4, B1 = 1.9, R0 = 3.0, R1 = 3.5, UP0 = 3.9, TG = 4.9, SL = 5.5, LD = 5.95, UP2 = 6.3, LK = 6.4, SR = 7.0, SR1 = 7.9, P0 = 8.1, P1 = 8.8, BX = 98, GB = 134, DT = 105, NB = [160, DT], TIE = [143, 124], LEN = 37, C = SK;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 112, "#BFE6FB", "#FFF9E8", 8); pxDisc(K, 180, 18, 10, "#FFE9A0"); [[22, 20, 1], [150, 40, 0], [44, 62, 0]].forEach(([x, y, b], i) => { const q = x + Math.round(t * 0.7); [[0, 0, 5], [8, -4, 8], [18, 0, 6]].forEach(([a, c, r]) => pxDisc(K, q + a, y + c, r - (b ? 0 : 1), "#FFFFFF")); R(q - 4, y + 3, 27, 3, "#FFFFFF"); });
        /* the town behind, the rail, the floor of the terrace */
        [[0, 22, 26], [24, 16, 18], [42, 24, 30], [68, 18, 16], [88, 26, 24], [116, 18, 34], [136, 24, 20], [162, 18, 30], [182, 20, 22]].forEach(([x, w, h], i) => { R(x, 114 - h, w, h, ["#D6E8FA", "#E3DBFB", "#DDF1EA"][i % 3]); for (let y = 118 - h; y < 104; y += 6) for (let a = x + 3; a < x + w - 3; a += 5) R(a, y, 2, 3, "#FFFFFF"); });
        R(0, 101, SW, 1, "#8FA6C9"); R(0, 99, SW, 2, "#FFFFFF"); R(0, 98, SW, 1, "#8FA6C9"); for (let x = 4; x < SW; x += 8) { R(x, 102, 1, 12, "#FFFFFF"); R(x + 1, 102, 1, 12, "#B7C7DE"); } R(0, 114, SW, 1, "#D8C7A4"); R(0, 115, SW, 35, "#F0E2C6"); for (let y = 122; y < SH; y += 9) R(0, y, SW, 1, "#E2D0AC"); for (let y = 115, i = 0; y < SH; y += 9, i++) for (let x = i % 2 ? 10 : 24; x < SW; x += 28) R(x, y, 1, 8, "#E2D0AC"); 
        /* how high the balloon is */
        const rs = 10 * mov(t, UP0, TG) + (t > TG && t < SL ? Math.sin((t - TG) * 22) * 0.6 : 0) + 8 * mov(t, SL, UP2) + (t > UP2 ? Math.sin((t - UP2) * 1.8) * 1.2 : 0), y0 = Math.round(-rs), gb = GB + y0, sway = 0, bx = BX + sway;
        ell(K, BX, 137, Math.round(24 - rs * 0.3), 2, SHD);
        /* the envelope */
        const cy = 46 + y0, half = (j) => (j <= 0 ? 31 * Math.sqrt(Math.max(0, 1 - (j * j) / 552)) : 31 * Math.pow(1 - Math.pow(j / 41, 1.9), 0.95)), w = Math.round(half(33)), my = cy + 33; [[-1, -23], [1, 23]].forEach(([k, e]) => { seg1(K, [bx + k * w, my + 2], [bx + e, gb - 18], OUTL); seg1(K, [bx + k * (w - 6), my + 2], [bx + k * 13, gb - 18], "#8A6A4A"); });
        for (let j = -23; j <= 33; j++) { const v = half(j), W = Math.round(v), y = cy + j; R(bx - W - 2, y, W * 2 + 5, 1, OUTL); R(bx - W, y, W * 2 + 1, 1, MNT); [[1, 0.62, MND], [0.62, 0.24, MNL], [0.24, -0.24, "#E9FBF3"], [-0.24, -0.62, MNL]].forEach(([p, q, c]) => R(Math.round(bx + q * v), y, Math.round(bx + p * v) - Math.round(bx + q * v) + 1, 1, c)); } R(bx - 4, cy - 24, 9, 1, OUTL); rbox(bx - w - 1, my, w * 2 + 3, 4, MND);
        /* the box with one sheet, in the basket */
        const out = mov(t, P0 + 0.2, P1), read = t > P1, sheet = (x, y, w, h) => { x = Math.round(x); y = Math.round(y); box(x, y, w, h, "#FFFFFF"); for (let d = 3; d < h - 1; d += 3) R(x + 2, y + d, w - (d % 2 ? 4 : 6), 1, "#A7AEBB"); };
        const pu = mov(t, P0, P0 + 0.2), frt = t > P0 + 0.2, sp = qb([bx - 19, gb - 45], [bx - 30, gb - 14], [bx + 1, gb - 17], out), sh = frt ? sp : [bx - 19, gb - 38 - pu * 7]; if (!frt) sheet(sh[0], sh[1], 14, 15); box(bx - 22, gb - 28, 20, 16, "#C6E2FF"); R(bx - 21, gb - 27, 18, 2, "#FFFFFF"); 
        /* the agent: walks in, hops into the basket */
        const inb = t > J1, hop = mov(t, W1, J1), beh = hop > 0.6, cx = Math.round(t < W1 ? lerp(-18, 52, mov(t, 0, W1)) : lerp(52, bx + 9, hop)), fo = Math.round(t < J1 ? lerp(140, gb - 1, hop) - Math.sin(hop * Math.PI) * 22 : gb - 1), wk = t < W1;
        const shr = t > SR && t < SR1 ? Math.sin(cl((t - SR) / (SR1 - SR)) * Math.PI) : 0, down = t > SL && t < P0 - 0.2, lift = Math.round(shr * 2);
        const paintA = () => robo(K, cx, fo - lift, C, { d: t < J1 ? 2 : read ? 0 : t > P0 - 0.2 ? -3 : t > R0 - 0.2 ? 3 : 0, up: read ? -2 : t > P0 - 0.2 ? -1 : down ? -2 : 0, step: ft(t, wk), unsure: t > SL && t < SR1, nL: 1, nR: 1 });
        if (beh) paintA();
        /* the desk of the person: open legs, one of them holds the string */
        ell(K, 160, 137, 32, 2, SHD); [[136, 0], [179, 0]].forEach(([x]) => box(x, DT + 5, 5, 26, "#C29468")); box(141, DT + 12, 38, 3, "#C29468"); rbox(131, DT, 58, 6, "#EBCFA3"); R(132, DT + 1, 56, 1, "#F8E6C8"); /* a closed laptop and a cup */ box(172, DT - 3, 14, 3, "#A7AEBB"); 
        /* the basket in front */
        const wick = () => { rbox(bx - 25, gb - 18, 51, 19, "#DDB98D"); for (let y = gb - 13; y < gb; y += 4) for (let x = bx - 23 + ((y >> 2) % 2) * 3; x < bx + 23; x += 6) R(x, y, 4, 1, "#C29468"); rbox(bx - 26, gb - 19, 53, 5, "#C29468"); R(bx - 25, gb - 18, 51, 1, "#E5C79C"); };
        /* the notebook: on the desk, in the hand, back on the desk */
        const sL = [cx - 9, fo - lift - 15], sR = [cx + 9, fo - lift - 15], held = t > R1 && t < SL, hand0 = [139, 98 + y0 * 0.9]; let nb = [NB[0], NB[1]], rot = 0; if (held) { const k = mov(t, R1, R1 + 0.35); nb = [lerp(NB[0], 141, k), lerp(NB[1], 101, k) + y0]; } else if (t >= SL && t < LD + 0.4) { const u = cl((t - SL) / (LD - SL)); nb = [lerp(141, NB[0] - 3, u), lerp(101 - 10, DT, u * u) - Math.sin(u * Math.PI) * 6]; if (t > LD) nb[1] = DT - Math.sin(cl((t - LD) / 0.4) * Math.PI) * 3; rot = Math.sin(u * Math.PI) * 0.5; } else if (t >= LD) nb = [NB[0] - 3, DT];
        /* the string */
        { const e = [nb[0] - 7, nb[1] - 3], d = Math.hypot(e[0] - TIE[0] + 4, e[1] - TIE[1]), slack = Math.max(0, LEN - d), a = [TIE[0] - 4, TIE[1]], tgt = t > TG && t < SL; [0, 2].forEach((q) => R(135, TIE[1] - 1 + q, 7, 1, "#8A6A4A")); let last = a; for (let i = 1; i <= 16; i++) { const u = i / 16, p = [lerp(a[0], e[0], u) - Math.sin(u * Math.PI) * slack * 0.12, lerp(a[1], e[1], u) + Math.sin(u * Math.PI) * slack * 0.35 + (tgt ? Math.sin(u * Math.PI) * Math.sin(t * 50) * 0.8 : 0)]; seg1(K, last, p, OUTL, 1); last = p; } }
        const book = (x, y) => { const q = (a, b) => [x + a * Math.cos(rot) - b * Math.sin(rot), y + a * Math.sin(rot) + b * Math.cos(rot)]; poly(K, [q(-8, -13), q(8, -13), q(8, -1), q(-8, -1)], "#FFCA54"); seg1(K, q(-5, -12), q(-5, -2), "#E3B93E", 1); poly(K, [q(-2, -10), q(5, -10), q(5, -7), q(-2, -7)], "#FFF3CC", "#FFF3CC"); };
        if (!beh) { wick(); paintA(); } book(nb[0], nb[1]);
        /* the arms */
        const idL = [cx - 14, gb - 18], idR = [cx + 13, gb - 18], fw = !inb; let hL = fw ? [cx - 13, fo - 8] : idL, hR = fw ? [cx + 13, fo - 8] : idR, eL = [cx - 14, fo - 12], eR = [cx + 14, fo - 12];
        if (inb) { const a = t < R1 ? mov(t, R0, R1) : t < SL ? 1 : 1 - mov(t, SL + 0.15, SL + 0.6), g = t < SL ? [nb[0] - 6, nb[1] - 8] : [136, 92 + y0 + 13]; hR = [lerp(idR[0], g[0], a), lerp(idR[1], g[1], a)]; eR = [lerp(cx + 14, cx + 20, a), lerp(fo - 14, fo - 18, a)]; if (shr > 0) { hL = [lerp(idL[0], cx - 24, shr), lerp(idL[1], fo - 27, shr)]; hR = [lerp(idR[0], cx + 24, shr), lerp(idR[1], fo - 27, shr)]; eL = [cx - 18, fo - 16]; eR = [cx + 18, fo - 16]; } if (t > P0 - 0.4) { const k = mov(t, P0 - 0.4, P0), m = [sh[0] + 1, sh[1] + 9], z = mov(t, P1 - 0.25, P1); hL = [lerp(idL[0], m[0], k), lerp(idL[1], m[1], k)]; eL = [cx - 14, fo - 16]; hR = [lerp(idR[0], sh[0] + 17, z), lerp(idR[1], sh[1] + 9, z)]; eR = [cx + 14, fo - 15]; } }
        if (inb) { if (!frt) arm2(K, sL, eL, hL, C); wick(); if (frt) { sheet(sh[0], sh[1], 17, 15); arm2(K, [sL[0], gb - 17], [eL[0], gb - 14], hL, C); } arm2(K, [sR[0], Math.min(sR[1], gb - 17)], eR, hR, C); pxDisc(K, Math.round(hL[0]), Math.round(hL[1]), 3, OUTL); pxDisc(K, Math.round(hL[0]), Math.round(hL[1]), 2, C.l); } else { arm2(K, sL, eL, hL, C); arm2(K, sR, eR, hR, C); if (beh) wick(); }
      }, (g) => {
        const A = mpl(g, L.cloud, { size: 21, fill: "#FFFFFF" }).g, B = mpl(g, L.repo, { size: 18, fill: "#DCE5FF" }).g, D = mpl(g, L.mine, { size: 17, fill: "#FFE08C" }).g;
        return (t) => { const rs = 10 * mov(t, UP0, TG) + 8 * mov(t, SL, UP2) + (t > UP2 ? Math.sin((t - UP2) * 1.8) * 1.2 : 0), y = -Math.round(rs) * 4; popPut(A, t, 0.4, BX * 4 + 2, 176 + y); popPut(B, t, B1, 142, 452 + y); popPut(D, t, R0 - 0.5, 640, 570); };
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
