/* Bright coded scenes for "When does Codex reset?". Vanilla JS, no library.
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

  /* page helpers: a filled shape with a 1 pixel dark edge, a turned rectangle, a sheet of paper, a folder, an arm that ends in a hand */
  const seg1 = (K, a, b, c, w = 1) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))), o = Math.floor(w / 2); for (let i = 0; i <= n; i++) K.R(Math.round(a[0] + ((b[0] - a[0]) * i) / n) - o, Math.round(a[1] + ((b[1] - a[1]) * i) / n) - o, w, w, c); };
  const poly = (K, pts, fill, line = OUTL) => {
    const ys = pts.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const X = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], m = y + 0.5; if (p[1] > m !== q[1] > m) X.push(p[0] + ((m - p[1]) / (q[1] - p[1])) * (q[0] - p[0])); });
      X.sort((a, b) => a - b); for (let i = 0; i + 1 < X.length; i += 2) K.R(Math.round(X[i]), y, Math.round(X[i + 1]) - Math.round(X[i]) + 1, 1, fill);
    }
    if (line) pts.forEach((p, i) => seg1(K, p, pts[(i + 1) % pts.length], line));
  };
  const turn = (cx, cy, d) => { const a = (d * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return (x, y) => [cx + x * c - y * s, cy + x * s + y * c]; };
  const sheet = (K, cx, cy, w, h, d, n = 4) => { const T = turn(cx, cy, d), a = w / 2, b = h / 2; poly(K, [T(-a, -b), T(a, -b), T(a, b), T(-a, b)], "#FFFFFF"); for (let i = 0; i < n; i++) { const y = -b + 4 + i * 4; if (y < b - 2) seg1(K, T(-a + 3, y), T(a - (i % 2 ? 6 : 3), y), i ? "#B8BEC6" : "#6C8EF5"); } };
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const arm = (K, n, a, b) => { const c = tint(n, 4, 21), s = tint(n, 8, 10); seg1(K, a, b, OUTL, 5); K.R(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, OUTL); seg1(K, a, b, c, 3); K.R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, s); };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  /* a label on two lines */
  const card2 = (p, a, b, size, fill = "#FFFFFF") => {
    const g = el("g", {}, p), r = el("rect", { fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g);
    const T = [a, b].map((s, i) => txt(g, 0, (i ? 0.98 : -0.26) * size, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL }));
    const w = Math.max(...T.map((e) => e.getComputedTextLength())) + size * 1.2, h = size * 2.9; at(r, { x: -w / 2, y: -h / 2, width: w, height: h }); return g;
  };
  /* a cast member at twice the size, corners smoothed the way old games did it, so the pixels stay as small as the rest */
  const giant = (K, n, x, y) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); });
    }
  };
  /* a round band: outer edge ro, hole ri */
  const band = (K, cx, cy, ro, ri, c) => { for (let y = -ro; y <= ro; y++) for (let x = -ro; x <= ro; x++) { const d = x * x + y * y; if (d <= (ro + 0.5) * (ro + 0.5) && d > (ri + 0.5) * (ri + 0.5)) K.P(cx + x, cy + y, c); } };
  /* an arm for the double size cast */
  const garm = (K, n, a, b) => { seg1(K, a, b, OUTL, 9); seg1(K, a, b, tint(n, 6, 21), 7); K.rbox(Math.round(b[0]) - 5, Math.round(b[1]) - 4, 10, 9, tint(n, 8, 10)); };
  /* a label of two or three lines in a box of a fixed size */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.24 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };


  /* the eyes of a cast member, turned to the left or the right */
  const look = (K, x, y, d, s = 1) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, s, s, d > 0 ? "#FAF8F4" : OUTL); K.R(x + (c + 1) * s, y + 9 * s, s, s, d > 0 ? OUTL : "#FAF8F4"); });
  /* a plain phone, wide top edge for its name; lit = screen on */
  const museph = (K, x, y, w, h, o = {}) => {
    const { R, rbox } = K, { bz = 9, a = "#9CC4FF", b = "#E4F0FF" } = o;
    R(x - 1, y + Math.round(h * 0.24), 2, Math.round(h * 0.1), OUTL); R(x + w - 1, y + Math.round(h * 0.28), 2, Math.round(h * 0.14), OUTL);
    rbox(x, y, w, h, "#3A3843"); R(x + 2, y + 1, w - 4, 1, "#6E6A7A"); const S = { x: x + 4, y: y + bz, w: w - 8, h: h - bz - 7 };
    K.vgrad(S.x, S.y, S.w, S.h, a, b, 8); R(S.x, S.y + S.h, S.w, 7, "#3A3843"); R(x + 1, y + h - 2, w - 2, 1, "#3A3843"); R(x + 1, y + h - 1, w - 2, 1, OUTL); R(x + Math.round(w / 2) - 5, y + h - 4, 10, 1, "#6E6A7A"); return S;
  };
  const word = (p, x, y, s, size) => txt(p, x, y + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL });
  const YOU = "pam", MNT = "#7FD8AE";
  const mix = (a, b, k) => { const h = (s, i) => parseInt(s.slice(i, i + 2), 16); return "#" + [1, 3, 5].map((i) => Math.round(lerp(h(a, i), h(b, i), cl(k))).toString(16).padStart(2, "0")).join(""); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  const env = (K, x, y, w = 24, h = 15, ok = 0) => { const { box, P } = K; x = Math.round(x); y = Math.round(y); box(x, y, w, h, "#FFFFFF"); for (let i = 0; i < w / 2 - 1; i++) { const d = Math.floor(i * 0.62); P(x + 1 + i, y + 1 + d, "#8E949E"); P(x + w - 2 - i, y + 1 + d, "#8E949E"); } if (ok) { pxDisc(K, x + 12, y + h - 7, 7, OUTL); pxDisc(K, x + 12, y + h - 7, 6, MNT); K.rows(x + 8, y + h - 10, ["......##", ".....##.", "#...##..", "##.##...", ".###....", "..#....."], OUTL); } };
  const garm2 = (K, n, a, e, b) => { seg1(K, a, e, OUTL, 9); seg1(K, e, b, OUTL, 9); seg1(K, a, e, tint(n, 6, 21), 7); seg1(K, e, b, tint(n, 6, 21), 7); K.rbox(Math.round(b[0]) - 5, Math.round(b[1]) - 4, 10, 9, tint(n, 8, 10)); };
  const TK2 = ["......#", ".....##", "#...##.", "##.##..", ".###...", "..#...."];
  /* a small mint tick for small things */
  const okS = (K, cx, cy, k) => { if (k <= 0) return; const r = Math.round(5 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= 5) K.rows(cx - 3, cy - 3, TK2, GRN); };
  /* the small helper of this page: a round head with two eyes, an aerial, two feet. w is odd. line = only its outline, for the plan on the wall */
  const helper = (K, cx, foot, w = 11, o = {}) => {
    const { R, P, rbox } = K, { c = "#B69CFF", d = 0, up = 0, line = "" } = o, h = (w - 1) / 2, hh = Math.round(w * 0.7), bh = Math.max(3, Math.round(w * 0.32)), b = Math.floor(w * 0.3), top = foot - 2 - bh - hh, L = line || OUTL;
    cx = Math.round(cx); R(cx, top - 2, 1, 2, L); if (line) P(cx, top - 3, L); else { R(cx - 1, top - 4, 3, 3, OUTL); P(cx, top - 3, "#FFCA54"); }
    if (line) { R(cx - h + 1, top, w - 2, 1, L); R(cx - h + 1, top + hh - 1, w - 2, 1, L); R(cx - h, top + 1, 1, hh - 2, L); R(cx + h, top + 1, 1, hh - 2, L); P(cx - 2, top + 3, L); P(cx + 2, top + 3, L); R(cx - b, top + hh, 1, bh + 1, L); R(cx + b, top + hh, 1, bh + 1, L); R(cx - b, foot - 1, b * 2 + 1, 1, L); return top; }
    const e = w > 13 ? 3 : 2, s = w > 13 ? 2 : 1; R(cx - b, foot - 2, 2, 2, OUTL); R(cx + b - 1, foot - 2, 2, 2, OUTL); rbox(cx - b - 1, top + hh - 1, b * 2 + 3, bh + 1, c);
    [-1, 1].forEach((k) => { const x0 = cx + k * (b + 1), y0 = top + hh + 1; if (up && (up === 2 || k === (d < 0 ? -1 : 1))) { const z = [x0 + k * Math.round(w * 0.3), y0 - Math.round(w * (w > 13 ? 0.5 : 0.35))]; seg1(K, [x0, y0], z, OUTL, w > 13 ? 4 : 2); if (w > 13) seg1(K, [x0, y0], z, c, 2); } else R(k > 0 ? x0 : x0 - 1, y0, 2, 2, OUTL); });
    rbox(cx - h, top, w, hh, c); R(cx - h + 1, top + 1, w - 2, 1, "#D6C8FF"); rbox(cx - h + 1, top + 2, w - 2, hh - 3, "#FFFFFF", "#FFFFFF"); [-e, e - s + 1].forEach((x) => R(cx + x + d, top + Math.round(hh * 0.42), s, s + 1, OUTL)); return top;
  };
  const clampX = (v, a, b) => Math.max(a, Math.min(b, v));

  /* this page: the coding agent is one small robot in lilac, without a name. People are cast figures */
  const FR = "jim", LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F5E4" }, SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2); };
  const kind = (K, n, x, y) => ({ dwight: [7, 11], kevin: [6, 11], ryan: [6, 11] }[n] || []).forEach((c) => K.P(x + c, y + 13, tint(n, 9, 14)));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10)); };
  const laugh = (K, n, x, y) => { const s = tint(n, 8, 10), m = tint(n, 8, 14); [5, 10].forEach((c) => { K.R(x + c * 2 - 1, y + 16, 6, 4, s); K.R(x + c * 2, y + 18, 1, 1, OUTL); K.R(x + c * 2 + 1, y + 17, 2, 1, OUTL); K.R(x + c * 2 + 3, y + 18, 1, 1, OUTL); }); K.R(x + 12, y + 26, 12, 1, m); K.R(x + 12, y + 27, 12, 2, "#FFFFFF"); K.R(x + 13, y + 29, 10, 2, m); K.R(x + 15, y + 31, 6, 1, m); };
  /* a Muse: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold */
  const museB = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x) => rbox(x, foot - 7, 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34, 3, 4, OUTL); P(x, foot - 34, "#FFFFFF"); } });
    R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  const cup = (K, x, y, t, c = "#FFFFFF") => { const { R, rbox } = K; rbox(x, y, 8, 8, c); R(x + 1, y + 1, 6, 1, "#83603F"); R(x + 8, y + 2, 1, 4, OUTL); const s = Math.floor(t * 3) % 2; [2, 5].forEach((d, i) => R(x + d + ((s + i) % 2), y - 4 - i, 1, 2, "#B8BEC6")); };
  const cardK = (K, cx, cy, w, h, c = "#FFFFFF") => K.box(Math.round(cx - w / 2), Math.round(cy - h / 2), w, h, c);

  /* the upper half of a big figure, for somebody who sits on the floor; eyes up to the clock */
  const sitG = (K, n, x, y, d) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); }; for (let j = 0; j < 25; j++) for (let i = 0; i < 18; i++) { const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), e = C(i, j + 1); [c === a && c !== e && a !== b ? a : p, a === b && a !== c && b !== e ? b : p, e === c && e !== b && c !== a ? c : p, b === e && b !== a && e !== c ? e : p].forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); }); }
    [5, 10].forEach((c) => { K.R(x + c * 2, y + 17, 4, 4, "#FAF8F4"); K.R(x + c * 2 + (d > 0 ? 2 : 0), y + 17, 2, 2, OUTL); });
    K.R(x - 9, y + 60, 54, 2, "rgba(38,34,46,0.18)"); K.rbox(x - 7, y + 48, 26, 10, "#3B3D4C"); K.rbox(x + 17, y + 48, 26, 10, "#3B3D4C"); K.rbox(x + 4, y + 54, 13, 7, "#83603F"); K.rbox(x + 19, y + 54, 13, 7, "#83603F");
    K.rbox(x + 2, y + 43, 32, 6, "#C9CFD6"); K.R(x + 3, y + 44, 30, 1, "#EEF0F4"); K.R(x + 16, y + 45, 4, 2, "#8E949E"); armW(K, n, [x + 3, y + 36], [x + 4, y + 43]); armW(K, n, [x + 33, y + 36], [x + 32, y + 43]);
  };
  /* the big robot of the battery scene */
  const bigB = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0 } = o; const limb = (k, to) => { const a = [cx + k * 15, foot - 29], b = to || [cx + k * 21, foot - 15]; seg1(K, a, b, OUTL, 8); seg1(K, a, b, C.c, 6); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 5, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 4, C.l); };
    R(cx - 20, foot - 1, 41, 2, "rgba(38,34,46,0.2)"); [cx - 14, cx + 4].forEach((x) => rbox(x, foot - 11, 11, 11, C.c)); if (!aL) limb(-1); if (!aR) limb(1); rbox(cx - 17, foot - 37, 35, 29, C.c); R(cx - 16, foot - 36, 33, 1, C.l); rbox(cx - 7, foot - 28, 15, 10, C.l, "#8C70E0");
    R(cx, foot - 79, 1, 7, OUTL); pxDisc(K, cx, foot - 80, 3, OUTL); pxDisc(K, cx, foot - 80, 2, "#FFCA54"); [cx - 25, cx + 22].forEach((x) => rbox(x, foot - 61, 4, 13, "#FFCA54")); rbox(cx - 22, foot - 73, 45, 37, C.c); R(cx - 21, foot - 72, 43, 2, C.l); rbox(cx - 18, foot - 68, 37, 27, "#FFFFFF", "#FFFFFF");
    [cx - 10 + d, cx + 6 + d].forEach((x) => { if (happy) { [[0, 2], [1, 1], [2, 0], [3, 1], [4, 2]].forEach(([a, b]) => R(x + a, foot - 60 + b, 1, 2, OUTL)); } else { R(x, foot - 62, 5, 7, OUTL); R(x, foot - 62, 2, 2, "#FFFFFF"); } });
    R(cx - 4 + d, foot - 48, 9, 1, OUTL); [cx - 5 + d, cx + 5 + d].forEach((x) => P(x, foot - 49, OUTL)); [cx - 16, cx + 13].forEach((x) => R(x, foot - 52, 4, 2, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  /* a battery with ten cells, n of them full */
  const bat = (K, x, y, n) => { x = Math.round(x); y = Math.round(y); const { R, rbox } = K; rbox(x + 4, y - 3, 6, 4, "#8E949E"); rbox(x, y, 14, 34, "#6C8EF5"); R(x + 1, y + 1, 12, 1, "#C9D7FF"); R(x + 1, y + 4, 12, 27, OUTL); R(x + 1, y + 5, 12, 25, "#F4F6FB"); const h = Math.round(n * 2.5); if (h) R(x + 1, y + 30 - h, 12, h, n < 3 ? "#FFCA54" : "#7FD8AE"); for (let i = 1; i < 5; i++) R(x + 1, y + 4 + i * 5, 12, 1, "#FFFFFF"); K.rows(x + 5, y + 13, ["...#", "..##", ".##.", "####", ".##.", "##..", "#..."], OUTL); };
  /* a padlock: body w by h, k = 0 shut, 1 sprung open */
  const lock = (K, cx, y, w, h, k, th) => { const { R, rbox } = K, q = Math.round(w * 0.32), up = Math.round(k * h * 0.4), sh = Math.round(h * 0.62); const L = (a, b, c, d) => { R(a - 1, b - 1, c + 2, d + 2, OUTL); }, F = (a, b, c, d) => R(a, b, c, d, "#D9DCE4"); const S = [[cx - q - th + 1, y - sh - up, th, sh + up + 1], [cx + q, y - sh - up, th, k > 0 ? sh - 2 : sh + 1], [cx - q - th + 1, y - sh - up, q * 2 + th * 2 - 1, th]]; S.forEach((s) => L(...s)); S.forEach((s) => F(...s)); const c = k > 0 ? "#7FD8AE" : "#FFCA54"; rbox(cx - Math.floor(w / 2), y, w, h, c); R(cx - Math.floor(w / 2) + 1, y + 1, w - 2, 1, k > 0 ? "#D3F5E4" : "#FFE9A0"); const r = w > 18 ? 3 : 2; pxDisc(K, cx, y + Math.round(h * 0.42), r - 1, OUTL); R(cx - (w > 18 ? 1 : 0), y + Math.round(h * 0.42), w > 18 ? 3 : 1, Math.round(h * 0.34), OUTL); };
  /* tools, upright, about 5 by 11 */
  const tool = (K, i, x, y) => { const { R, rbox } = K; x = Math.round(x); y = Math.round(y); if (i === 0) { rbox(x - 1, y + 3, 4, 9, "#C9CFD6"); R(x - 3, y - 1, 3, 5, OUTL); R(x + 2, y - 1, 3, 5, OUTL); R(x - 2, y, 2, 4, "#C9CFD6"); R(x + 2, y, 2, 4, "#C9CFD6"); R(x - 1, y + 3, 4, 2, "#C9CFD6"); } else if (i === 1) { rbox(x - 1, y + 3, 4, 9, "#C29468"); rbox(x - 4, y - 1, 10, 5, "#8E949E"); } else { rbox(x - 1, y, 4, 6, "#FFCA54"); R(x, y + 6, 2, 6, OUTL); } };
  /* a small smile over the big face */
  const laughS = (K, n, x, y) => { const m = tint(n, 8, 14); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  const steam = (K, x, y, t) => { const s = Math.floor(t * 3) % 2; [0, 4].forEach((d, i) => K.R(x + d + ((s + i) % 2), y - i, 1, 2, "#B8BEC6")); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 2.5,
    build(svg) {
      return pxHero16(svg, "When does Codex reset?", (K, t) => {
        const { R, P, box, rbox } = K, CX = 160, CY = 80; K.vgrad(0, 0, AW, 116, "#FFF6DC", "#FFFDF4", 8); for (let x = 9; x < AW; x += 16) R(x, 0, 1, 112, "#FBEBC0"); R(0, 111, AW, 5, "#FFFFFF"); R(0, 116, AW, 1, "#D8C7A4"); R(0, 117, AW, AH - 117, "#EBD9BC"); for (let y = 126; y < AH; y += 9) { R(0, y, AW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < AW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        [[14, 60], [246, 60]].forEach(([x, w]) => { box(x, 14, w, 46, "#C29468"); K.vgrad(x + 3, 17, w - 6, 40, "#BFE0F7", "#FFF9E2", 6); R(x + w / 2 - 1, 17, 3, 40, "#C29468"); R(x + 3, 36, w - 6, 2, "#C29468"); box(x - 3, 59, w + 6, 4, "#DDB98D"); });
        /* the clock, as tall as the room */
        ell(K, CX, 143, 52, 4, "rgba(38,34,46,0.16)"); [[-1, 128], [1, 192]].forEach(([k]) => { poly(K, [[CX + k * 30, 118], [CX + k * 40, 112], [CX + k * 47, 142], [CX + k * 38, 143]], "#8E949E"); });
        const ring = Math.sin(t * 3) > 0.9 ? 1 : 0; seg1(K, [CX - 26, 22], [CX - 12, 32], OUTL, 6); seg1(K, [CX + 26, 22], [CX + 12, 32], OUTL, 6); [-1, 1].forEach((k) => { const T = turn(CX + k * 34, 21, k * 34); const pts = []; for (let i = 0; i <= 10; i++) { const a = Math.PI + (Math.PI * i) / 10; pts.push(T(Math.cos(a) * 20, Math.sin(a) * 17)); } poly(K, pts, "#FFCA54"); seg1(K, T(-12, -7), T(-6, -12), "#FFF3CF", 2); const p = T(0, -19); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, "#C9CFD6"); });
        rbox(CX - 2, 8, 5, 22, "#8E949E"); rbox(CX - 7 + ring, 5, 15, 8, "#C9CFD6"); pxDisc(K, CX, CY, 57, OUTL); pxDisc(K, CX, CY, 56, "#6C8EF5"); band(K, CX, CY, 55, 53, "#A9BEFF"); pxDisc(K, CX, CY, 48, OUTL); pxDisc(K, CX, CY, 47, "#FFFFFF"); pxDisc(K, CX - 4, CY - 4, 40, "#FBFCFF");
        for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, b = i % 3 === 0, r = b ? 36 : 39; seg1(K, [CX + Math.sin(a) * r, CY - Math.cos(a) * r], [CX + Math.sin(a) * 43, CY - Math.cos(a) * 43], b ? OUTL : "#8E949E", b ? 4 : 2); }
        const hand = (a, l, w, c) => seg1(K, [CX - Math.sin(a) * 6, CY + Math.cos(a) * 6], [CX + Math.sin(a) * l, CY - Math.cos(a) * l], c, w); hand(-0.62, 23, 5, OUTL); hand(-0.16, 35, 3, OUTL); hand(Math.PI + 0.5 + (Math.floor(t * 2) * Math.PI) / 30, 32, 1, "#6C8EF5"); pxDisc(K, CX, CY, 4, OUTL); pxDisc(K, CX, CY, 2, "#FFCA54");
        /* the ladder and the robot that listens */
        const A = [[207, 40], [217, 142]], B = [[222, 40], [232, 142]]; for (let i = 0; i < 10; i++) { const k = 0.06 + i * 0.1; seg1(K, [lerp(A[0][0], A[1][0], k), lerp(40, 142, k)], [lerp(B[0][0], B[1][0], k), lerp(40, 142, k)], OUTL, 3); seg1(K, [lerp(A[0][0], A[1][0], k), lerp(40, 142, k)], [lerp(B[0][0], B[1][0], k), lerp(40, 142, k)], "#DDB98D", 1); } [A, B].forEach(([a, b]) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, "#C29468", 3); });
        museB(K, 207, 107, LI, { d: -2, happy: 1, aL: [187, 94], aR: [225, 88] }); [[183, 65], [179, 71], [183, 77]].forEach(([x, y], i) => { if ((Math.floor(t * 3) + i) % 3) R(x, y, 3, 1, "#8C70E0"); });
        /* the office on the floor, and the one who looks at a phone */
        [["kevin", 12, 1], ["phyllis", 62, 1], ["stanley", 244, -1]].forEach(([n, x, d]) => sitG(K, n, x, 84, d)); [[4, 0], [54, 1]].forEach(([x], i) => { cup(K, x + 46, 137, t + i, i ? "#D3F5E4" : "#DCEEFF"); }); cup(K, 233, 137, t, "#FFE9A0");
        R(281, 144, 38, 2, "rgba(38,34,46,0.2)"); giant(K, YOU, 282, 81); [5, 10].forEach((c) => { K.R(282 + c * 2, 98, 4, 4, tint(YOU, 8, 10)); K.R(282 + c * 2, 100, 4, 2, OUTL); }); laughS(K, YOU, 282, 81); armW(K, YOU, [286, 125], [294, 129]); armW(K, YOU, [314, 125], [306, 129]); rbox(294, 117, 13, 20, "#3A3843"); K.vgrad(296, 119, 9, 15, "#DCEEFF", "#FFFFFF", 3); pxDisc(K, 300, 126, 3, "#6C8EF5"); pxDisc(K, 300, 126, 2, "#FFFFFF"); R(300, 124, 1, 3, OUTL); R(300, 126, 2, 1, OUTL); [[291, 127], [305, 127]].forEach(([x, y]) => rbox(x, y, 6, 7, tint(YOU, 8, 10)));
      });
    },
  };

  SC.locks = {
    dur: 11, still: 10.4,
    build(svg, api) {
      const S1 = 1.1, PL = 1.9, LT = 2.5, LG = 3.8, S2 = 4.8, PU = 5.5, OP = 5.8, TO = [6.5, 6.95, 7.4], WK = 7.9, ST = 9, HX = [100, 109], FT = 137;
      const SF = [[65, 72], [76, 72], [65, 38]];
      const rx = (t) => lerp(76, 160, io(cl((t - WK) / (ST - WK))));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 118); R(0, 0, SW, 113, "#EEF4FF"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 113, "#DDE8FB"); [[6, 28], [160, 34]].forEach(([x, w]) => { box(x, 26, w, 40, "#C29468"); K.vgrad(x + 2, 28, w - 4, 36, "#BFE0F7", "#FFF9E2", 5); R(x + w / 2 - 1, 28, 2, 36, "#C29468"); });
        /* its desk */
        R(150, 133, 48, 2, "rgba(38,34,46,0.2)"); [153, 192].forEach((x) => box(x, 112, 4, 22, "#A37853")); box(148, 107, 52, 6, "#DDB98D"); R(149, 108, 50, 1, "#EED3AC"); box(178, 92, 20, 14, "#8E949E"); K.vgrad(180, 94, 16, 10, "#DCEEFF", "#FFFFFF", 3); box(175, 105, 25, 3, "#C9CFD6");
        /* the cupboard: a door on the left, a post with the two locks on the right */
        R(38, 126, 106, 2, "rgba(38,34,46,0.2)"); box(40, 8, 102, 119, "#C29468"); R(41, 9, 100, 2, "#E0BD92"); box(37, 5, 108, 6, "#DDB98D"); const o = io(cl((t - OP) / 0.6)), on1 = t > S1, on2 = t > S2;
        box(45, 15, 58, 108, "#83603F"); if (o > 0) { K.vgrad(46, 16, 56, 106, "#FFFDF2", "#FFEDB0", 6); [50, 84].forEach((y) => { R(46, y, 56, 3, "#C29468"); R(46, y, 56, 1, "#83603F"); }); [["#6C8EF5", 74, 34, 11, 16], ["#7FD8AE", 88, 38, 13, 12], ["#FFCA54", 87, 70, 13, 14]].forEach(([c, x, y, w, h]) => { box(x, y, w, h, c); R(x + 3, y + 4, w - 6, 3, "#FFFFFF"); }); [0, 1, 2].forEach((i) => { if (t < TO[i]) tool(K, i, SF[i][0], SF[i][1]); }); }
        const dw = Math.round(58 * (1 - o * 0.78)); if (o > 0) { const e = Math.round(o * 6); poly(K, [[45, 15], [45 + dw, 15 + e], [45 + dw, 122 + Math.round(o * 5)], [45, 122]], "#DDB98D"); R(45 + dw - 3, 97, 2, 6, "#FFCA54"); } else { box(45, 15, 58, 108, "#DDB98D"); R(46, 16, 56, 1, "#EED3AC"); [[51, 22, 46, 40], [51, 70, 46, 46]].forEach(([x, y, w, h]) => { box(x, y, w, h, "#E6C79C", "#C29468"); }); rbox(97, 103, 5, 14, "#FFCA54"); }
        if (o > 0) { for (let i = 0; i < 3; i++) { const a = 0.22 * o; poly(K, [[58, 124], [102, 124], [102 + (8 + i * 8) * o, 150], [58 - (4 + i * 8) * o, 150]], `rgba(255,236,170,${a})`, null); } }
        /* bolts from the post into the door */
        const b1 = io(cl((t - S1 - 0.1) / 0.25)), b2 = io(cl((t - S2 - 0.1) / 0.25)); rbox(Math.round(lerp(95, 106, b1)), 44, 17, 5, "#C9CFD6"); rbox(Math.round(lerp(92, 106, b2)), 94, 20, 8, "#C9CFD6");
        const pulling = (t > PL + 0.3 && t < LG - 0.3), jig = pulling ? [0, 1, 0, -1][Math.floor(t * 12) % 4] : 0, h1 = t > S1 && t < S1 + 0.25 ? 1 : 0, h2 = t > S2 && t < S2 + 0.25 ? 1 : 0; lock(K, 122, 40 - h1, 15, 13, on1 ? 1 : 0, 2); lock(K, 122 + jig, 89 - h2, 25, 20, on2 ? 1 : 0, 3);
        [[S1, 122, 46, 12], [S2, 122, 99, 18]].forEach(([a, x, y, r]) => { if (t > a && t < a + 0.6) [[-1, -0.6], [1, -0.6], [-1, 0.5], [1, 0.5]].forEach(([p, q]) => { const d = r + (t - a) * 8; if (x + p * d < 142) R(Math.round(x + p * d), Math.round(y + q * d), 2, 2, "#3F8F5E"); }); });
        /* the robot */
        const x = rx(t), walk = t > WK && t < ST, F = FT - (walk ? Math.floor(t * 8) % 2 : 0), grab = io(cl((t - PL) / 0.3)) * (1 - io(cl((t - LG) / 0.3))) + io(cl((t - PU) / 0.25)) * (1 - io(cl((t - OP - 0.02) / 0.15))), lean = pulling ? Math.round(2 + Math.sin(t * 14)) : 0, cx = Math.round(x) - lean, end = t > ST;
        let aR = null; if (grab > 0.02) aR = [lerp(cx + 13, HX[0], grab), lerp(F - 8, HX[1], grab)]; const ti = TO.findIndex((a) => t > a && t < a + 0.42); let held = null; if (ti >= 0) { const k = cl((t - TO[ti]) / 0.42), H = [cx + 19, F - 48]; if (k < 0.5) { const p = qb(SF[ti], [86, SF[ti][1] - 8], [H[0], H[1] - 6], io(k * 2)); held = [ti, p[0], p[1]]; aR = [lerp(cx + 14, H[0], io(k * 2)), lerp(F - 14, H[1], io(k * 2))]; } else { const p = qb(H, [cx + 25, F - 4], [cx + [-6, 0, 7][ti], F - 12], io(k * 2 - 1)); aR = p; held = [ti, p[0], p[1] - 6]; } } if (end) aR = [cx + 17, F - 27 - (Math.floor(t * 3) % 2) * 2];
        R(Math.round(x) - 12, FT - 1, 25, 2, "rgba(38,34,46,0.2)"); museB(K, cx, F, LI, { d: walk || end ? 1 : t < PL ? 1 : t > LG && t < PU ? 1 : 1, happy: t > OP + 0.4 ? 1 : 0, aR });
        /* tool belt */
        R(cx - 11, F - 13, 23, 6, OUTL); R(cx - 10, F - 12, 21, 4, "#83603F"); R(cx - 2, F - 12, 5, 4, "#FFCA54"); [-8, 5].forEach((d) => { rbox(cx + d - 1, F - 11, 6, 6, "#A37853"); }); [[0, -6], [1, 0], [2, 7]].forEach(([i, d]) => { if (t > TO[i] + 0.42) { tool(K, i, cx + d - 1, F - 18); } }); if (t > TO[0] + 0.42) { R(cx - 10, F - 11, 21, 3, "#83603F"); R(cx - 2, F - 11, 5, 3, "#FFCA54"); } if (held) tool(K, held[0], held[1], held[2]);
      }, (g) => {
        pl(g, 488, 78, "5 hour", { size: 20 }); pl(g, 488, 248, "weekly", { size: 20 }); const Q = mpl(g, "you need room in both", { size: 22, fill: "#FFE08C" }).g; return (t) => popPut(Q, t, LT, 300, 574);
      });
    },
  };

  SC.spare = {
    dur: 12.4, still: 11.8,
    build(svg, api) {
      const LU = 1.5, TR = 1.9, SH = 2.3, BK = 3.7, DR = 4.2, ST = 0.28, OP = 6.9, OU = 7.7, NW = 8.7, IN = 9.6, CX = 84, FT = 141, PK = [107, 101], CS = [153, 51];
      const lev = (t) => (t < DR ? 9 : t < OU ? Math.max(1, 9 - Math.floor((t - DR) / ST) - 1) : 10);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 118); R(0, 0, SW, 113, "#FFF8E6"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 113, "#F8EBC9"); box(8, 26, 34, 44, "#C29468"); K.vgrad(10, 28, 30, 40, "#BFE0F7", "#FFF9E2", 5); R(24, 28, 2, 40, "#C29468"); R(10, 47, 30, 2, "#C29468");
        /* the case on the wall */
        const n = lev(t), o = io(cl((t - OP) / 0.5)), sk = t > SH && t < SH + 0.9 ? [0, 1, 0, -1][Math.floor(t * 14) % 4] : 0, ok = t > DR && (n < 8 || t >= OU) && t < NW + 0.2, x0 = 138 + sk; if (ok) { const r = 2 + (Math.floor(t * 4) % 2); rbox(x0 - r - 1, 32 - r, 46 + r * 2, 60 + r * 2, "#BFF0D8", "#BFF0D8"); }
        box(x0, 32, 44, 60, ok ? "#7FD8AE" : "#C29468"); R(x0 + 1, 33, 42, 1, ok ? "#D3F5E4" : "#E0BD92"); box(x0 + 4, 36, 36, 52, ok ? "#E8FBF2" : "#EAF3FF"); box(x0 + 9, 82, 26, 6, "#B69CFF"); R(x0 + 10, 83, 24, 1, "#D6C8FF");
        const tk = t > NW ? 1 : 0; if (!tk) bat(K, CS[0] + sk, CS[1], 10); if (o <= 0) { seg1(K, [x0 + 8, 52], [x0 + 18, 40], "#FFFFFF", 2); seg1(K, [x0 + 30, 78], [x0 + 36, 70], "#FFFFFF", 2); rbox(x0 + 2, 60, 5, 9, "#FFCA54"); } else { const w = Math.round(36 * (1 - o)) , e = Math.round(o * 5); if (w > 3) { [x0 + 40 - w].forEach((x) => { R(x, 36 + e, 1, 52, OUTL); }); } else { poly(K, [[x0 + 40, 36], [x0 + 52, 31], [x0 + 52, 93], [x0 + 40, 88]], "#DCF3FF"); seg1(K, [x0 + 43, 58], [x0 + 48, 46], "#FFFFFF", 2); rbox(x0 + 49, 58, 4, 9, "#FFCA54"); } }
        /* a crate for the empty one */
        R(144, 131, 38, 2, "rgba(38,34,46,0.2)"); const q = io(cl((t - OU - 0.1) / 0.7)), olds = t > OU; if (olds && q >= 1) bat(K, 156, 98, 1);
        /* the desk */
        R(4, 141, 62, 2, "rgba(38,34,46,0.2)"); [8, 56].forEach((x) => box(x, 115, 5, 27, "#A37853")); box(4, 110, 62, 6, "#DDB98D"); R(5, 111, 60, 1, "#EED3AC"); box(18, 90, 25, 18, "#8E949E"); K.vgrad(20, 92, 21, 13, "#DCEEFF", "#FFFFFF", 3); const wk = t < LU || (t > BK + 0.2 && t < OP - 0.1) || t > IN + 0.8; if (wk) [0, 1, 2].forEach((i) => R(22, 94 + i * 3, 4 + ((Math.floor(t * 5) + i * 5) % 12), 1, i ? "#8FA9F8" : "#6C8EF5")); box(17, 107, 34, 4, "#C9CFD6"); cup(K, 8, 102, t, "#FFE9A0");
        /* the pack on its back, then the robot */
        rbox(PK[0] - 6, PK[1] + 4, 8, 6, "#83603F"); rbox(PK[0] - 6, PK[1] + 24, 8, 6, "#83603F"); rbox(PK[0] - 2, PK[1] - 1, 18, 38, "#8C70E0"); const inP = t < OU || t > IN; if (inP) bat(K, PK[0], PK[1], t > IN ? 10 : n); else rbox(PK[0], PK[1], 14, 34, "#5E4C9E");
        const look2 = (t > LU && t < BK) || (t > OP && t < IN + 0.4), typ = Math.floor(t * 8) % 2; let aR = null; if (!aR) aR = [95, 128]; const g1 = io(cl((t - TR) / 0.35)) * (1 - io(cl((t - BK + 0.3) / 0.35))); let carry = null;
        if (g1 > 0) aR = [lerp(105, 138, g1), lerp(126, 65, g1)]; if (olds && q < 1) { const p = qb([PK[0], PK[1]], [134, 58], [156, 98], q); carry = [p[0], p[1], 1]; aR = [p[0] + 1, p[1] + 12]; } const m = io(cl((t - NW) / (IN - NW))); if (t > NW - 0.35 && t < NW) aR = [lerp(130, 152, io(cl((t - NW + 0.35) / 0.35))), lerp(100, 68, io(cl((t - NW + 0.35) / 0.35)))]; if (t > NW && t < IN) { const p = qb(CS, [122, 50], PK, m); carry = [p[0], p[1], 10]; aR = [p[0] + 1, p[1] + 16]; }
        bigB(K, CX, FT - (t > IN && t < IN + 0.5 ? Math.round(Math.sin(((t - IN) / 0.5) * Math.PI) * 3) : 0), LI, { d: look2 ? 4 : -4, happy: t > IN ? 1 : 0, aL: wk ? [49, 105 - typ] : null, aR }); if (carry) { bat(K, carry[0], carry[1], carry[2]); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 5, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 4, LI.l); }
        box(146, 112, 34, 20, "#DDB98D"); R(147, 113, 32, 1, "#EED3AC"); R(147, 121, 32, 1, "#C29468");
        if (t > IN && t < IN + 0.8) [[-4, 8], [22, 4], [24, 26], [-3, 36]].forEach(([a, b], i) => { const d = Math.floor((t - IN) * 8) % 2; R(PK[0] + a, PK[1] + b - d, 2, 2, "#3F8F5E"); });
      }, (g) => {
        pl(g, 640, 96, "1 banked reset", { size: 20 }); const A = mpl(g, "80% or more left: not yet", { size: 20, fill: "#FFE08C" }).g, B = mpl(g, "under 80% left: you can use it", { size: 20, fill: "#BFF0D8" }).g; return (t) => { popPut(A, t, SH + 0.1, 336, 190); popPut(B, t, OP + 0.1, 604, 572); };
      });
    },
  };

  SC.topup = {
    dur: 12, still: 11.4,
    build(svg, api) {
      const X0 = [32, 88, 144], MX = X0.map((x) => x + 9), IN0 = 0.2, S1 = 1.6, UP = 2.1, TP = 2.6, SP = 3, DN = 3.5, NV = 3.9, GO = 5.1, S3 = 7, UP3 = 7.1, TP3 = 7.6, SP3 = 7.9, DN3 = 8.8, OFF = 9.4, FIN = 10.2, PY = 29, DK = 97, MG = 79;
      const car = (t) => { const p1 = MX[0] - 19, p3 = MX[2] - 19; return t < S1 ? lerp(-30, p1, oc(cl((t - IN0) / (S1 - IN0)))) : t < GO ? p1 : t < S3 ? lerp(p1, p3, io(cl((t - GO) / (S3 - GO)))) : t < OFF ? p3 : lerp(p3, 176, io(cl((t - OFF) / (FIN - OFF)))); };
      const mug = (K, x, y, lv, c = "#FFFFFF") => { const { R, rbox } = K; x = Math.round(x); y = Math.round(y); R(x - 5, y + 3, 6, 10, OUTL); R(x - 4, y + 4, 5, 8, c); R(x - 2, y + 6, 3, 4, "#EFFAF4"); rbox(x, y, 17, 18, c); R(x + 2, y + 2, 13, 13, OUTL); R(x + 3, y + 1, 11, 13, "#F7FBFF"); R(x + 2, y + 1, 1, 13, OUTL); R(x + 14, y + 1, 1, 13, OUTL); const h = Math.round(lv * 13); if (h > 0) { R(x + 3, y + 14 - h, 11, h, "#83603F"); R(x + 3, y + 14 - h, 11, 1, "#C29468"); } R(x + 12, y + 3, 1, 8, "rgba(255,255,255,0.45)"); };
      const pot = (K, cx, cy, d) => { const T = turn(cx, cy, d); poly(K, [T(9, 2), T(18, -8), T(18, -11), T(14, -11), T(9, -5)], "#A9BEFF"); [[T(-10, -6), T(-16, -5)], [T(-16, -5), T(-16, 4)], [T(-16, 4), T(-11, 5)]].forEach(([a, b]) => seg1(K, a, b, OUTL, 3)); poly(K, [T(-9, -9), T(9, -9), T(11, 9), T(-11, 9)], "#6C8EF5"); poly(K, [T(-8, -12), T(8, -12), T(9, -9), T(-9, -9)], "#A9BEFF"); const p = T(0, -14); K.rbox(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 4, "#FFCA54"); seg1(K, T(-6, -5), T(-7, 5), "#A9BEFF", 2); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 119); R(0, 0, SW, 114, "#EFFAF4"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 114, "#DDF1E6"); [[4, 20], [84, 17], [141, 17]].forEach(([x, w]) => { box(x, 38, w, 26, "#C29468"); K.vgrad(x + 2, 40, w - 4, 22, "#BFE0F7", "#FFF9E2", 4); });
        const N = ["kevin", "jim", "phyllis"], c = Math.round(car(t)), up = Math.max(io(cl((t - UP) / 0.45)) * (1 - io(cl((t - DN - 0.1) / 0.45))), io(cl((t - UP3) / 0.45)) * (1 - io(cl((t - DN3 - 0.1) / 0.45)))), tip = Math.max(io(cl((t - TP) / 0.35)) * (1 - io(cl((t - DN) / 0.25))), io(cl((t - TP3) / 0.3)) * (1 - io(cl((t - DN3) / 0.25))));
        const L1 = lerp(0.9, 1, cl((t - SP - 0.1) / 0.25)), L3 = lerp(0.27, 1, cl((t - SP3 - 0.1) / 0.8)), sg = io(cl((t - 5.7) / 0.3)) * (1 - io(cl((t - 11.9) / 0.1)));
        /* three people at three desks */
        X0.forEach((x, i) => { const px = x + 18, hp = (i === 0 && t > 1.7 && t < NV) || (i === 2 && t > SP3); const b = i === 1 ? -Math.round(sg) : 0; R(px + 9, PY + 56, 18, DK - PY - 55, "#26222E"); fig(K, N[i], px, PY + b, i === 0 ? -1 : i === 1 ? (t > GO + 0.6 && t < S3 - 0.6 ? (c < px ? -1 : 1) : t < GO ? -1 : 1) : t > S3 - 0.8 ? -1 : -1); if ((i === 2 && t > DN3) || (i === 0 && t < NV)) laughS(K, N[i], px, PY); });
        X0.forEach((x, i) => { box(x - 5, DK, 59, 6, "#DDB98D"); R(x - 4, DK + 1, 57, 1, "#EED3AC"); box(x - 3, DK + 5, 55, 22, "#A37853"); R(x - 2, DK + 6, 53, 1, "#C29468"); const inn = i !== 1; box(x + 32, 106, 15, 11, inn ? "#BFF0D8" : "#FFFFFF"); if (inn) K.rows(x + 36, 108, TK2, GRN); else R(x + 36, 111, 7, 1, "#8E949E"); mug(K, x, MG, [L1, 0.45, L3][i], ["#7FD8AE", "#FFCA54", "#8FC3F7"][i]); }); R(24, 124, 176, 2, "rgba(38,34,46,0.2)");
        /* the hopeful second mug */
        const e = io(cl((t - 1.7) / 0.4)), s2 = t > NV && t < NV + 0.6 ? [0, 1, 0, -1][Math.floor(t * 12) % 4] : 0; { const mx = 63 + s2, my = Math.round(lerp(79, 70, e)); armW(K, N[0], [54, PY + 47], [54, 97]); mug(K, mx, my, 0, "#B69CFF"); armW(K, N[0], [82, PY + 47], [mx + 19, my + 12]); }
        /* the shrug */
        { const px = X0[1] + 18; if (sg > 0) { armW(K, N[1], [px + 4, PY + 46], [lerp(px + 6, px - 5, sg), lerp(94, 76, sg)]); armW(K, N[1], [px + 32, PY + 46], [lerp(px + 30, px + 41, sg), lerp(94, 76, sg)]); } else { armW(K, N[1], [px + 4, PY + 47], [px + 10, 97]); armW(K, N[1], [px + 32, PY + 47], [px + 26, 97]); } const p3 = X0[2] + 18; const hq = io(cl((t - DN3 - 0.2) / 0.4)); armW(K, N[2], [p3 + 4, PY + 47], [lerp(p3 + 10, p3 + 3, hq), lerp(97, 89, hq)]); armW(K, N[2], [p3 + 32, PY + 47], [lerp(p3 + 26, p3 + 27, hq), lerp(97, 80, hq)]); }
        /* the trolley: it rolls by itself */
        const mv = (t > IN0 && t < S1) || (t > GO && t < S3) || (t > OFF && t < FIN), jy = mv ? Math.floor(t * 10) % 2 : 0, py = lerp(107, 75, up) - jy; if (up > 0) { seg1(K, [c, 118], [c, py + 8], OUTL, 5); seg1(K, [c, 118], [c, py + 8], "#C9CFD6", 3); }
        const pour = (t > SP && t < SP + 0.3) || (t > SP3 && t < SP3 + 0.85); if (pour) { const mx = t < 5 ? MX[0] : MX[2], lv = t < 5 ? L1 : L3; R(mx - 1, 78, 3, Math.max(2, Math.round(MG + 14 - lv * 13) - 77), "#83603F"); [[-4, -3], [5, -2]].forEach(([a, b]) => R(mx + a, MG + b - (Math.floor(t * 12) % 2), 2, 2, "#83603F")); }
        pot(K, c, Math.round(py), tip * 35); R(c - 24, 148, 50, 2, "rgba(38,34,46,0.2)"); [c - 15, c + 15].forEach((x) => { pxDisc(K, x, 143, 5, OUTL); pxDisc(K, x, 143, 3, "#C9CFD6"); const a = car(t) / 5; P(Math.round(x + Math.cos(a) * 2), Math.round(143 + Math.sin(a) * 2), OUTL); }); box(c - 23, 117 - jy, 47, 22, "#FFFFFF"); R(c - 22, 118 - jy, 45, 3, "#FFCA54"); R(c - 22, 121 - jy, 45, 1, OUTL);
      }, (g) => {
        const T = el("g", {}, g), A = mpl(g, "95%", { size: 20 }).g, B = mpl(g, "100%", { size: 20, fill: "#BFF0D8" }).g; word(T, 0, 0, "global reset", 20); const V = mpl(g, "never 200%", { size: 20, fill: "#FFE08C" }).g, W = mpl(g, "not every account", { size: 20, fill: "#FFE08C" }).g;
        return (t) => { put(T, Math.round(car(t)) * 4 + 2, 521); const h = t > SP + 0.3; see(A, t > 1.2 && !h ? 1 : 0); put(A, 164, 232); see(B, h ? 1 : 0); put(B, 160, 232); popPut(V, t, NV, 272, 84); popPut(W, t, 5.8, 496, 84); };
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
