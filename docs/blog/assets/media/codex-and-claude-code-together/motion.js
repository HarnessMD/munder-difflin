/* Bright coded scenes for "Codex and Claude Code together". Vanilla JS, no library.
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
  const paw1 = (K, h, s, C = SK) => { const q = Math.max(2, Math.round(3 * s)); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q - 1, C.l); };
  const armB = (K, cx, f, s, k, e, h, C = SK) => { const r = (v) => Math.round(v * s), w1 = Math.max(1, r(3)), q = [Math.round(cx) + k * r(9), Math.round(f) - r(15)]; [[OUTL, w1 + 2], [C.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); paw1(K, h, s, C); };
  const popQ = (g, t, a, x, y, off = 1e9) => { const k = t < off ? pop(t, a) : 1 - cl((t - off) / 0.25); see(g, k > 0.25 ? 1 : 0); put(g, x * 4, y * 4, k || 0.01, k || 0.01); };
  const ring = (K, cx, cy, r, w, c) => { for (let y = -r; y <= r; y++) { const a = Math.round(Math.sqrt(Math.max(0, (r + 0.4) ** 2 - y * y))), q = r - w, b = Math.abs(y) > q ? -1 : Math.round(Math.sqrt(Math.max(0, (q + 0.4) ** 2 - y * y))); if (b < 0) K.R(cx - a, cy + y, a * 2 + 1, 1, c); else { K.R(cx - a, cy + y, a - b, 1, c); K.R(cx + b + 1, cy + y, a - b, 1, c); } } };
  const kfE = (t, q) => { if (t <= q[0][0]) return q[0].slice(1); for (let i = 0; i + 1 < q.length; i++) if (t < q[i + 1][0]) { const u = io(run1(t, q[i][0], q[i + 1][0])); return q[i].slice(1).map((v, j) => lerp(v, q[i + 1][j + 1], u)); } return q[q.length - 1].slice(1); };
  const goesK = (t, q) => { for (let i = 0; i + 1 < q.length; i++) if (t >= q[i][0] && t < q[i + 1][0]) return Math.abs(q[i][1] - q[i + 1][1]) + Math.abs(q[i][2] - q[i + 1][2]) > 3 ? 1 : 0; return 0; };
  const arcP = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * h];
  const kf1 = (t, a) => kfE(t, a)[0];
  const treeP = (K, x, f, h, c = "#CDB8FF") => { K.rbox(x - 2, f - h, 5, h - 8, "#C9A97C"); [[-13, 4, 10, 6], [13, 3, 10, 6], [-7, -8, 9, 7], [8, -9, 9, 7], [0, 1, 11, 7]].forEach(([a, b, p, q]) => ell(K, x + a, f - h + b, p + 1, q + 1, OUTL)); [[-13, 4, 10, 6], [13, 3, 10, 6], [-7, -8, 9, 7], [8, -9, 9, 7], [0, 1, 11, 7]].forEach(([a, b, p, q]) => { ell(K, x + a, f - h + b, p, q, "#7FD8AE"); K.R(x + a - 4, f - h + b - 3, 5, 1, "#BFF0D8"); K.R(x + a, f - h + b + 2, 4, 1, "#5FC296"); }); poly(K, [[x - 10, f - 13], [x + 10, f - 13], [x + 7, f], [x - 7, f]], c); K.rbox(x - 11, f - 16, 23, 5, c); K.R(x - 10, f - 15, 21, 1, "#FFFFFF"); };
  const clipD = (K, cx, cy, r) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = Math.round(y); j < Math.round(y) + h; j++) { const d = r * r + r - (j - cy) ** 2; if (d < 0) continue; const q = Math.floor(Math.sqrt(d)), a = Math.max(Math.round(x), cx - q), b = Math.min(Math.round(x) + w, cx + q + 1); if (b > a) K.R(a, j, b - a, 1, this.fillStyle); } } });
  const lawn = (K, W, H, h, sx = 40) => { K.vgrad(0, 0, W, h, "#C6E9FF", "#F6FCFF", 6); sunC(K, sx, 18, 9); [[W * 0.2, 60, 12], [W * 0.62, 80, 15], [W * 0.95, 50, 11]].forEach(([x, a, b]) => ell(K, Math.round(x), h + 3, a, b, "#D5F2DF")); K.R(0, h, W, H - h, "#C6EED2"); K.R(0, h, W, 1, "#A9DDBB"); for (let i = 0; i < W * (H - h) / 420; i++) { const x = (i * 67 + 13) % W, y = h + 6 + ((i * 37) % Math.max(1, H - h - 8)); K.R(x, y, 1, 2, "#A3DAB6"); K.R(x + 2, y - 1, 1, 3, "#A3DAB6"); } };
  const smP = (K, n, x, f, o = {}) => { x = Math.round(x); f = Math.round(f); const y = f - 36, X = x - 9, dy = Math.round(o.dy || 0); if (!o.noLegs) [[-5, 1], [1, 2]].forEach(([a, i]) => { const l = o.step === i ? 2 : 0; K.rbox(x + a, f - 8, 5, 6 - l, "#363846"); K.rbox(x + a - 1, f - 3 - l, 6, 4, "#6C8EF5"); }); const H = slide(K, 0, dy); [[0, y + 18, 400, 400], [0, 0, X - 1, y + 18], [X + 19, 0, 400, y + 18]].forEach((q) => small(clip(K, ...q), n, X, y, { aL: o.aL, aR: o.aR })); { const D = clip(H, X - 2, y - 2, X + 21, y + 19), c0 = CAST[n]; for (let j = 0; j < 19; j++) for (let i = 0; i < 18; i++) { const c = c0.r[j] && c0.r[j][i]; if (c && c !== ".") D.P(X + i, y + j, tint(n, i, j)); } if (o.d || o.up) look(D, X, y, o.d || 0, 1, o.up || 0); } return y; };
  const armS = (K, n, q, h, e) => { const sl = tint(n, 6, 21), sk = tint(n, 8, 10), m = e || q; [[OUTL, 4], [sl, 2]].forEach(([c, w]) => { seg1(K, q, m, c, w); seg1(K, m, h, c, w); }); K.R(Math.round(h[0]) - 2, Math.round(h[1]) - 2, 5, 5, OUTL); K.R(Math.round(h[0]) - 1, Math.round(h[1]) - 1, 3, 3, sk); };
  const bunting = (K, x0, x1, y, sag) => { const C = ["#7FD8AE", "#CDB8FF", "#8FC3F7", "#FFE27A"], n = Math.round((x1 - x0) / 13); for (let x = x0; x < x1; x++) K.R(x, Math.round(y + sag * 4 * ((x - x0) / (x1 - x0)) * (1 - (x - x0) / (x1 - x0))), 1, 1, "#8E9BB3"); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = Math.round(x0 + (x1 - x0) * u), b = Math.round(y + sag * 4 * u * (1 - u)); poly(K, [[x - 4, b + 1], [x + 4, b + 1], [x, b + 9]], C[i % 4]); } };
  const treeV = (K, x, f, h, s = 1) => { K.rbox(x - 2, f - h * 0.5, 5, Math.round(h * 0.5), "#C9A777"); const E = [[-9, 3, 7, 6], [9, 3, 7, 6], [-5, -5, 7, 6], [6, -6, 7, 6], [0, 0, 9, 7]].map(([a, b, p, q]) => [x + a * s, f - h * 0.62 + b * s, Math.round(p * s), Math.round(q * s)]); lump(K, E, "#7FD8AE"); E.slice(2, 4).forEach(([a, b]) => K.R(Math.round(a) - 3, Math.round(b) - 3, 4, 1, "#BFF0D8")); };
  const bodyR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 30, y, x + 30, y + 60), x, y + Math.round(21 * s), s, C, { na: 1, ...o })); };
  const headR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 40, y - 60, x + 40, y + Math.round(2 * s)), x, y + Math.round(20 * s), s, C, { na: 1, ...o })); };
  const limR = (K, q, e, h, s, C) => { [[OUTL, 5], [C.c, 3]].forEach(([c, z]) => { seg1(K, q, e, c, z); seg1(K, e, h, c, z); }); paw1(K, h, s, C); };
  const beam = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.R(x + 11, y + 25, 14, 1, "#9E5650"); K.R(x + 12, y + 26, 12, 2, "#FFFFFF"); K.R(x + 12, y + 28, 12, 1, "#9E5650"); K.R(x + 14, y + 29, 8, 1, "#9E5650"); K.R(x + 9, y + 24, 2, 1, "#9E5650"); K.R(x + 25, y + 24, 2, 1, "#9E5650"); };
  const canW = (K, x, f, c, a = 0) => { x = Math.round(x); f = Math.round(f); const D = (Q) => { seg1(Q, [x + 7, f - 5], [x + 15, f - 13], OUTL, 4); seg1(Q, [x + 7, f - 5], [x + 15, f - 13], c, 2); Q.rbox(x + 13, f - 17, 6, 5, c); ring(Q, x - 8, f - 8, 5, 3, OUTL); ring(Q, x - 8, f - 8, 4, 1, c); Q.rbox(x - 7, f - 14, 15, 14, c); Q.R(x - 5, f - 12, 2, 9, "#FFFFFF"); seg1(Q, [x - 5, f - 15], [x, f - 20], OUTL, 3); seg1(Q, [x, f - 20], [x + 5, f - 15], OUTL, 3); }; a ? spinB(K, x, f - 18, a, D) : D(K); };
  const lensM = (K, m, g) => { seg1(K, g, m, OUTL, 4); seg1(K, g, m, "#CDB8FF", 2); const x = Math.round(m[0]), y = Math.round(m[1]); pxDisc(K, x, y, 9, OUTL); pxDisc(K, x, y, 8, "#CDB8FF"); pxDisc(K, x, y, 6, OUTL); pxDisc(K, x, y, 5, "#EAF8FF"); K.R(x - 3, y - 3, 3, 1, "#FFFFFF"); K.R(x - 4, y - 2, 1, 3, "#FFFFFF"); };
  const snailB = (K, x, f, k) => { x = Math.round(x); f = Math.round(f); const c = "#FFE9B0"; ell(K, x, f + 1, 18, 1, SHD); K.rbox(x - 15, f - 4, 31, 5, c); K.rbox(x + 10, f - 14, 8, 14, c); K.R(x + 9, f - 3, 6, 3, c); [0, 5].forEach((a) => { seg1(K, [x + 11 + a, f - 14], [x + 11 + a + k * 3, f - 21], OUTL, 1); pxDisc(K, x + 11 + a + k * 3, f - 22, 2, OUTL); pxDisc(K, x + 11 + a + k * 3, f - 22, 1, "#FFFFFF"); K.P(x + 11 + a + k * 4, f - 22, OUTL); }); K.R(x + 13 + k * 2, f - 9, 3, 1, OUTL); pxDisc(K, x - 1, f - 11, 10, OUTL); pxDisc(K, x - 1, f - 11, 9, "#CDB8FF"); pxDisc(K, x - 1, f - 11, 6, "#8F72E8"); pxDisc(K, x - 1, f - 11, 5, "#E6DEFF"); pxDisc(K, x - 1, f - 11, 2, "#8F72E8"); K.R(x - 6, f - 18, 4, 1, "#F1EBFF"); };
  wear("kelY", "kelly", { 14: "#FFDF7A", 15: "#FFF0B8", 16: "#DDBF3A" });
  wear("angB", "angela", { 12: "#8FC3F7", 13: "#CFE4FF", 14: "#6FA3DC", 15: "#8FC3F7" });
  wear("oscY", "oscar", { 11: "#FFDF7A", 12: "#DDBF3A" });
  /* a leg with a knee and a blue shoe; k is where the toe points */
  const legJ = (K, a, e, b, w, c, k, shoe = "#6C8EF5") => { [[OUTL, w + 2], [c, w]].forEach(([q, z]) => { seg1(K, a, e, q, z); seg1(K, e, b, q, z); }); const x = Math.round(b[0]), y = Math.round(b[1]); K.rbox(x - 6 + k * 2, y - 2, 13, 6, shoe); K.R(x - 4 + k * 2, y - 1, 5, 1, "#A9BDFA"); };
  /* a duck: k is the way it looks, up lifts its head, sit folds the legs away */
  const duckW = (K, x, f, k, o = {}) => { x = Math.round(x); f = Math.round(f); const { step = 0, up = 0, sit = 0, happy = 0, t = 0 } = o, by = f - (sit ? 5 : 9), W = "#FFFFFF"; if (!sit) [[-2, 1], [3, 2]].forEach(([a, i]) => { const u = step === i ? 2 : 0; K.R(x + a, f - 5, 1, 5 - u, OUTL); K.R(x + a - (k < 0 ? 3 : 0), f - 1 - u, 4, 1, YLD); });
    const tl = sit && happy ? Math.round(Math.sin(t * 9)) : 0, hx = x + k * (up ? 7 : 8), hy = by - (up ? 13 : 11); poly(K, [[x - k * 6, by - 3], [x - k * 14, by - 7 + tl], [x - k * 9, by + 2]], W); lump(K, [[x, by, 9, 5], [x + k * 6, by - 5, 3, 5], [hx, hy, 4, 4]], W); K.R(x + k * 6 - 2, by - 4, 5, 2, "#CDB8FF"); K.R(x - 5, by - 1, 8, 1, "#C9CFDC"); K.R(x - 4, by + 1, 6, 1, "#C9CFDC");
    if (up) poly(K, [[hx + k * 3, hy - 3], [hx + k * 8, hy - 7], [hx + k * 5, hy + 1]], YLW); else poly(K, [[hx + k * 4, hy - 1], [hx + k * 10, hy + 1], [hx + k * 4, hy + 3]], YLW); const ex = hx + k; if (happy) { K.R(ex - 1, hy - 1, 3, 1, OUTL); K.P(ex - 2, hy, OUTL); K.P(ex + 2, hy, OUTL); } else K.R(ex - (k < 0 ? 1 : 0), hy - 2, 2, 2, OUTL); };
  /* a tea cup on a saucer */
  const teaC = (K, x, y, c = "#8FC3F7") => { x = Math.round(x); y = Math.round(y); K.rbox(x - 5, y, 11, 3, "#FFFFFF"); K.rbox(x + 2, y - 4, 4, 4, c); K.rbox(x - 3, y - 5, 7, 6, c); K.R(x - 2, y - 4, 5, 1, "#FFFFFF"); };
  /* a small leaf from a tree */
  const leafT = (K, x, y, c, k = 1, s = 1) => { x = Math.round(x); y = Math.round(y); const D = c ? ["#FFE27A", "#B08F26"] : ["#7FD8AE", "#3F9A72"], q = (a, b) => [x + k * a * s, y + b * s]; seg1(K, q(-6, 4), q(-3, 1), D[1], 1); poly(K, [q(-4, 2), q(-3, -2), q(0, -4), q(5, -4), q(4, 0), q(1, 3)], D[0], D[1]); seg1(K, q(-4, 2), q(2, -2), D[1], 1); };
  /* a rake: a is the end of the handle, b the head on the ground, k the side its teeth point to */
  const rakeT = (K, a, b, c = "#8FAAF8", v = 1) => { seg1(K, a, b, OUTL, 4); seg1(K, a, b, "#EBCFA3", 2); const x = Math.round(b[0]), y = Math.round(b[1]); [-8, -4, 0, 4, 8].forEach((q) => { seg1(K, [x, y], [x + q, y + 8 * v], OUTL, 3); }); [-8, -4, 0, 4, 8].forEach((q) => { seg1(K, [x, y], [x + q, y + 8 * v], c, 1); }); K.rbox(x - 7, y + (v > 0 ? 2 : -5), 15, 4, c); };
  /* small sound lines round a point */
  const burst1 = (K, x, y, r, c = "#6C8EF5", D = [[-1, -0.7], [1, -0.7], [-1, 0.6], [1, 0.6]]) => D.forEach(([a, b]) => seg1(K, [x + a * r, y + b * r], [x + a * (r + 3), y + b * (r + 3)], c, 2));
  /* a small snail on its way to the right; k moves its eyes */
  const snailR = (K, x, f, k) => { x = Math.round(x); f = Math.round(f); const c = "#FFE9B0"; K.R(x - 11, f, 24, 1, "#A3DAB6"); K.R(x - 11, f - 4, 21, 4, OUTL); K.R(x - 10, f - 3, 20, 2, c); K.rbox(x + 6, f - 10, 6, 10, c); K.R(x + 4, f - 3, 5, 2, c); [[7, 5], [10, 13]].forEach(([a, b]) => { const e = [x + b + Math.round(k), f - 15]; seg1(K, [x + a, f - 10], e, OUTL, 1); K.R(e[0] - 1, e[1] - 1, 2, 2, OUTL); }); K.R(x + 9, f - 7, 1, 1, OUTL); K.R(x + 9, f - 5, 2, 1, OUTL); pxDisc(K, x - 2, f - 7, 7, OUTL); pxDisc(K, x - 2, f - 7, 6, "#CDB8FF"); pxDisc(K, x - 2, f - 7, 4, "#8F72E8"); pxDisc(K, x - 2, f - 7, 3, "#E6DEFF"); pxDisc(K, x - 2, f - 7, 1, "#8F72E8"); };
  /* a fist with the thumb up; h is the wrist, on its left */
  const thumbU = (K, n, h) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10), d = "#8C5A3C"; K.rbox(x, y - 11, 5, 9, c); K.rbox(x - 1, y - 5, 12, 11, c); K.R(x + 1, y - 7, 3, 5, c); [-2, 1, 4].forEach((q, i) => i < 3 && K.R(x + 5, y + q - 1, 5, 1, d)); K.R(x + 4, y - 3, 1, 7, d); };
  wear("pamU", "pam", { 14: "#CDB8FF", 15: "#A58BEF" });
  /* a new backpack, a little too big: x is its middle, f its bottom */
  const bagN = (K, x, f, c, l, t = 0) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 4, f - 27, 9, 5, c); K.rbox(x - 10, f - 25, 20, 25, c); K.R(x - 9, f - 24, 18, 1, "#FFFFFF"); K.R(x - 8, f - 21, 2, 9, l); K.rbox(x - 8, f - 11, 14, 9, l); K.R(x - 3, f - 9, 5, 1, OUTL); { const y = f - 19; seg1(K, [x - 9, y], [x - 13, y + 3], OUTL, 1); K.rbox(x - 17 + Math.round(t), y + 3, 6, 5, "#FFFFFF"); } };
  /* a flat open hand that says stop */
  const palmU = (K, n, h) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10); K.rbox(x - 6, y - 7, 12, 11, c); [-6, -3, 0, 3].forEach((a) => K.rbox(x + a, y - 14, 4, 9, c)); K.R(x - 4, y - 7, 9, 4, c); K.rbox(x + 5, y - 6, 5, 4, c); K.R(x + 4, y - 5, 2, 2, c); };
  const bellB = (K, x, y, s = 1) => { x = Math.round(x); y = Math.round(y); const w = Math.round(6 * s), h = Math.round(7 * s), D = clip(K, 0, 0, 400, y); ell(D, x, y, w + 1, h + 1, OUTL); ell(D, x, y, w, h, "#FFDF45"); K.R(x - w - 1, y, w * 2 + 3, 1, OUTL); K.R(x - Math.round(3 * s), y - Math.round(5 * s), Math.max(1, Math.round(2 * s)), Math.max(1, Math.round(2 * s)), "#FFFFFF"); if (s > 0.7) { K.R(x - 1, y - h - 2, 3, 2, OUTL); K.rbox(x + w, y - 3, 5, 3, YLW); K.R(x - 1, y + 1, 3, 2, OUTL); } else K.R(x + w + 1, y - 1, 2, 1, OUTL); };
  /* eyebrows that go up, over a bust at (x, y) */
  const browU = (K, n, x, y, up) => { [10, 20].forEach((a, i) => { K.R(x + a, y + 14 - up, 5, 1, "#6B4A2A"); K.R(x + a + (i ? 0 : 1), y + 13 - up, 4, 1, "#6B4A2A"); }); };
  /* a small mouth that blows */
  const blowM = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.rbox(x + 12, y + 25, 6, 5, "#9E5650"); };
  /* a fist with the first finger up: wait */
  const waitF = (K, n, h) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10); K.rbox(x - 5, y - 13, 5, 11, c); K.rbox(x - 5, y - 4, 12, 9, c); K.R(x - 4, y - 5, 3, 3, c); [2, 4].forEach((a) => K.R(x + a, y - 3, 1, 4, OUTL)); K.rbox(x - 7, y, 8, 4, c); };
  /* a striped sailor shirt: the body gets even stripes, the sleeve is striped along its length */
  const STB = "#6C8EF5", STW = "#FFFFFE"; wear("oscS", "oscar", { 11: "#FFFFFE", 12: "#FFFFFD" });
  const stripeP = (K) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const c = this.fillStyle; if (c !== "#FFFFFE" && c !== "#FFFFFD") { K.R(x, y, w, h, c); return; } for (let j = 0; j < h; j++) K.R(x, y + j, w, 1, (Math.round(y + j) + 600) % 6 < 3 ? STB : c === "#FFFFFD" ? "#E3E9F7" : STW); } });
  const stArm = (K, pts, w, off = 0) => { const q = spline(pts), a = Math.floor(w / 2); q.forEach(([x, y]) => pxDisc(K, Math.round(x), Math.round(y), a + 1, OUTL)); let L = off; q.forEach(([x, y], i) => { if (i) L += Math.hypot(x - q[i - 1][0], y - q[i - 1][1]); pxDisc(K, Math.round(x), Math.round(y), a, Math.floor(L / 5) % 2 ? STW : STB); }); return L; };
  /* the three coding tools as small robots: 0 round, 1 square, 2 flat and folding. fold 0 to 1 opens the flat one, sock dresses the feet, boot gives the right foot a boot */
  const PK = { c: "#F4B3D0", l: "#FFEAF3" }, RC = [PK, YE, LI];
  const faceK = (K, x, y, s, o) => { const r = (v) => Math.max(1, Math.round(v * s)), { d = 0, up = 0, happy = 0, oh = 0 } = o, e = Math.round(4 * s); [-1, 1].forEach((k) => { const a = x + k * e + d - 1; if (happy) { K.R(a, y - 1 - up, r(2), 1, OUTL); K.P(a - 1, y - up, OUTL); K.P(a + r(2), y - up, OUTL); } else { K.R(a, y - 2 - up, r(2), r(4), OUTL); K.P(a, y - 2 - up, "#FFFFFF"); } K.R(x + k * Math.round(7 * s) + d - 1, y + r(2), r(2), 1, "#F2A9BC"); }); if (oh) K.rbox(x - 1 + d, y + r(2), 3, 4, "#9E5650"); else { K.R(x - 1 + d, y + r(3), 3, 1, OUTL); K.P(x - 2 + d, y + r(3) - 1, OUTL); K.P(x + 2 + d, y + r(3) - 1, OUTL); } };
  const robK = (K, k, x, f, s, o = {}) => { x = Math.round(x); f = Math.round(f); const { R, rbox } = K, r = (v) => Math.round(v * s), C = o.C || RC[k], { step = 0, aL, aR, eL, eR, sock = 0, sit = 0, fold = 1, na = 0, nl = 0 } = o, cy = k === 2 ? f - r(9 + 16 * fold) : k ? f - r(17) : f - r(sit ? 11 : 16), hw = [10, 10, 12][k];
    const arm = (m, e, h) => { const q = [x + m * r(hw), k === 2 ? cy + r(2) : cy + r(3)]; h = h || [x + m * r(hw + 4), cy + r(9)]; e = e || [(q[0] + h[0]) / 2, (q[1] + h[1]) / 2]; [[OUTL, 3], [C.c, 1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(2, r(2)), OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(1, r(2) - 1), C.l); };
    if (!na) { if (k !== 2 || fold > 0.8) { arm(-1, eL, aL); arm(1, eR, aR); } }
    if (k !== 2 && !nl) { if (sit) [-6, 6].forEach((a) => { pxDisc(K, x + r(a), f - 2, 3, OUTL); pxDisc(K, x + r(a), f - 2, 2, C.l); }); else [-5, 5].forEach((a, i) => { const u = step === i + 1 ? r(2) : 0, q = x + r(a); if (o.bootOn && i) return; rbox(q - 1, f - r(8) - u, 4, r(8), sock ? "#FFFFFF" : C.c); if (sock) { for (let j = 0; j < 2; j++) R(q, f - r(6) - u + j * 3, 2, 1, "#8F72E8"); rbox(q - 2, f - r(3) - u, r(6), r(3) + 1, "#CDB8FF"); } else rbox(q - 2, f - 3 - u, r(6), 4, C.c); }); }
    if (k === 0) { R(x, cy - r(14), 1, 5, OUTL); pxDisc(K, x, cy - r(14), 2, OUTL); pxDisc(K, x, cy - r(14), 1, YLW); pxDisc(K, x, cy, r(10) + 1, OUTL); pxDisc(K, x, cy, r(10), C.c); pxDisc(K, x, cy, r(8), C.l); R(x - r(6), cy - r(8), r(5), 1, "#FFFFFF"); faceK(K, x, cy, s, o); }
    if (k === 1) { [-4, 4].forEach((a) => { R(x + r(a), cy - r(14), 1, r(4), OUTL); R(x + r(a) - 1, cy - r(15), 3, 2, OUTL); }); rbox(x - r(10), cy - r(10), r(10) * 2 + 1, r(20), C.c); R(x - r(10) + 1, cy - r(10) + 1, r(10) * 2 - 1, 1, C.l); rbox(x - r(8), cy - r(7), r(8) * 2 + 1, r(12), "#FFFFFF", "#FFFFFF"); faceK(K, x, cy - 1, s, o); [-3, 0, 3].forEach((a) => R(x + r(a), cy + r(7), 1, 1, OUTL)); }
    if (k === 2) { const n = 4, h = 16 * fold * s; for (let i = 0; i < n; i++) { const w = i % 2 ? r(7) : r(10), y = Math.round(f - (h * (i + 1)) / n), z = Math.max(2, Math.ceil(h / n) + 1); rbox(x - w, y, w * 2 + 1, z, i % 2 ? C.c : C.l); } rbox(x - r(13), cy - r(6), r(13) * 2 + 1, r(12), C.c); R(x - r(13) + 1, cy - r(6) + 1, r(13) * 2 - 1, 1, C.l); rbox(x - r(11), cy - r(4), r(11) * 2 + 1, r(9), "#FFFFFF", "#FFFFFF"); faceK(K, x, cy - 1, s, o); [-1, 1].forEach((m) => { seg1(K, [x + m * r(6), cy - r(6)], [x + m * r(9), cy - r(10)], OUTL, 1); R(x + m * r(9) - 1, cy - r(11), 2, 2, OUTL); }); }
    return cy; };
  /* a mint key ring with one key */
  const keyR = (K, x, y) => { x = Math.round(x); y = Math.round(y); ring(K, x, y, 5, 4, OUTL); ring(K, x, y, 4, 2, MNT); K.R(x - 1, y - 4, 2, 1, "#DDF7EA"); K.rbox(x - 1, y + 5, 4, 9, MNT); K.rbox(x + 2, y + 9, 4, 4, MNT); K.R(x, y + 6, 1, 6, "#DDF7EA"); };
  /* OUR GREENHOUSE, the same in every picture of this page: glass wall, lawn, lemon trees, wooden tables. ln is the line round things, soft when it is only painted */
  const GSOFT = "#8FC9AC";
  const leafG = (K, x, y, k, c = "#7FD8AE") => { K.R(x - 1, y - 1, 4, 3, c); K.P(x + (k > 0 ? 3 : -2), y, c); K.R(x, y - 1, 2, 1, "#BFF0D8"); };
  const glassW = (K0, x0, y0, x1, fy, off = 0, t = 0) => { x0 = Math.round(x0); x1 = Math.round(x1); if (x1 <= x0) return; const K = clip(K0, x0, y0, x1, fy), h = fy - y0, { R } = K, P = 28; K.vgrad(x0, y0, x1 - x0, h, "#C9E9FB", "#F4FCF0", 6); for (let i = -1; i < 14; i++) { const x = off + i * 62; ell(K, x, fy - 8, 38, Math.round(h * 0.26), "#D5F2DF"); ell(K, x + 32, fy - 6, 30, Math.round(h * 0.17), "#C3EBCF"); }
    for (let i = Math.floor((x0 - off) / P) - 1; off + i * P < x1 + P; i++) { const x = off + i * P; poly(K, [[x + 8, y0 + 40], [x + 14, y0 + 40], [x + 5, fy - 20], [x + 2, fy - 20], [x + 2, y0 + 62]], "rgba(255,255,255,0.45)", null); for (let j = 0; j < 10; j++) { const w = Math.round(14 - Math.sqrt(Math.max(0, 196 - (14 - j * 1.4) ** 2))); R(x, y0 + 4 + j, w, 1, "#FFFFFF"); R(x + P - w, y0 + 4 + j, w, 1, "#FFFFFF"); if (w > 0) { R(x + w, y0 + 4 + j, 1, 1, "#A9DDC4"); R(x + P - w - 1, y0 + 4 + j, 1, 1, "#A9DDC4"); } } R(x - 2, y0, 5, h, "#A9DDC4"); R(x - 1, y0, 3, h, "#FFFFFF"); }
    R(x0, y0, x1 - x0, 5, "#FFFFFF"); R(x0, y0 + 5, x1 - x0, 1, "#A9DDC4"); { const y = y0 + Math.round(h * 0.42); R(x0, y - 1, x1 - x0, 4, "#A9DDC4"); R(x0, y, x1 - x0, 2, "#FFFFFF"); }
    R(x0, fy - 12, x1 - x0, 12, "#EBCFA3"); R(x0, fy - 12, x1 - x0, 1, "#C9A56F"); R(x0, fy - 11, x1 - x0, 1, "#F8E6C6"); R(x0, fy - 6, x1 - x0, 1, "#D9BC8C");
    for (let i = Math.floor((x0 - off) / 56) - 1; off + i * 56 < x1 + 20; i++) { const x = off + i * 56 + 28; for (let j = 0; j < 7; j++) { const a = x + Math.round(Math.sin(j * 1.1 + i + t * 1.2) * 2), y = y0 + 5 + j * 4; R(a, y, 1, 4, "#5FC296"); leafG(K, a + (j % 2 ? 2 : -4), y + 2, j % 2 ? 1 : -1); } } };
  const lawnF = (K, x0, y0, x1, y1) => { x0 = Math.round(x0); x1 = Math.round(x1); if (x1 <= x0) return; K.R(x0, y0, x1 - x0, y1 - y0, "#C6EED2"); K.R(x0, y0, x1 - x0, 1, "#8FCFAA"); for (let i = 0; i < 90; i++) { const x = (i * 67 + 13) % 330, y = y0 + 4 + ((i * 37) % Math.max(1, y1 - y0 - 6)); if (x > x0 + 1 && x < x1 - 4) { K.R(x, y, 1, 2, "#9AD6B0"); K.R(x + 2, y - 1, 1, 3, "#9AD6B0"); } } };
  const lemonF = (K, x, y, s = 1, ln = OUTL) => { x = Math.round(x); y = Math.round(y); const a = Math.round(2 * s), b = Math.round(3 * s); ell(K, x, y, a + 1, b + 1, ln); ell(K, x, y, a, b, YLW); K.R(x - 1, y - b + 1, 1, Math.max(1, b - 1), "#FFFBE0"); };
  const LEM = [[-9, -2], [8, -4], [-3, -12], [3, 3], [12, 3], [-13, 5]];
  const lemonT = (K, x, f, h, o = {}) => { x = Math.round(x); f = Math.round(f); const { ln = OUTL, pot = "#CDB8FF", sw = 0, skip = -1 } = o, y = f - h; K.rbox(x - 2, y + 4, 5, h - 14, "#C9A777", ln); const E = [[-11, 3, 8, 7], [11, 3, 8, 7], [-6, -7, 9, 7], [7, -8, 9, 7], [0, 0, 11, 9]].map(([a, b, p, q]) => [x + a + sw, y + b, p, q]); E.forEach(([a, b, p, q]) => ell(K, Math.round(a), Math.round(b), p + 1, q + 1, ln)); E.forEach(([a, b, p, q]) => ell(K, Math.round(a), Math.round(b), p, q, "#7FD8AE")); E.forEach(([a, b], i) => { K.R(Math.round(a) - 5, Math.round(b) - 4, 5, 1, "#BFF0D8"); K.R(Math.round(a) + 1, Math.round(b) + 2, 4, 1, "#5FC296"); }); LEM.forEach(([a, b], i) => { if (i !== skip) lemonF(K, x + a + sw, y + b, 1, ln); }); poly(K, [[x - 9, f - 13], [x + 9, f - 13], [x + 6, f], [x - 6, f]], pot, ln); K.rbox(x - 11, f - 16, 23, 5, pot, ln); K.R(x - 10, f - 15, 21, 1, "#FFFFFF"); };
  /* a wooden table and a plain gray office desk of the same size */
  const tableW = (K, x, y, w, f, ln = OUTL) => { x = Math.round(x); y = Math.round(y); f = Math.round(f); const a = x - Math.floor(w / 2); [a + 3, a + w - 7].forEach((q) => K.rbox(q, y + 4, 4, f - y - 4, "#D9B988", ln)); K.rbox(a + 3, y + 8, w - 6, 4, "#D9B988", ln); K.rbox(a, y, w, 6, "#EBCFA3", ln); K.R(a + 1, y + 1, w - 2, 1, "#F8E6C6"); K.R(a + 4, y + 3, 7, 1, "#C9A56F"); K.R(a + w - 14, y + 3, 6, 1, "#C9A56F"); };
  const deskG = (K, x, y, w, f, ln = OUTL) => { x = Math.round(x); y = Math.round(y); f = Math.round(f); const a = x - Math.floor(w / 2); K.rbox(a + 2, y + 4, w - 4, f - y - 4, "#E9EDF4", ln); K.R(a + 4, y + 7, w - 8, 1, "#FFFFFF"); K.rbox(a, y, w, 5, "#C9D1DE", ln); K.R(a + 1, y + 1, w - 2, 1, "#EEF2F8"); };
  /* the plain office: cream wall, clock, filing cabinet */
  const clockO = (K, x, y, r, ln = OUTL) => { pxDisc(K, x, y, r, ln); pxDisc(K, x, y, r - 1, "#FFFFFF"); [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b]) => K.R(x + a * (r - 3), y + b * (r - 3), 1, 1, "#8E9BB3")); seg1(K, [x, y], [x, y - r + 4], ln, 1); seg1(K, [x, y], [x + r - 5, y + 2], ln, 1); };
  const cabO = (K, x, f, n = 3, ln = OUTL) => { const h = n * 14 + 2; K.rbox(x - 12, f - h, 25, h, "#D3DBE8", ln); for (let i = 0; i < n; i++) { K.rbox(x - 10, f - h + 2 + i * 14, 21, 12, "#EEF2F8", ln === OUTL ? "#8E9BB3" : ln); K.R(x - 3, f - h + 7 + i * 14, 7, 2, ln); } };
  const plainW = (K0, x0, y0, x1, fy) => { x0 = Math.round(x0); x1 = Math.round(x1); if (x1 <= x0) return; const K = clip(K0, x0, y0, x1, fy); K.vgrad(x0, y0, x1 - x0, fy - y0, "#F7F9FD", "#FFFDF6", 4); K.R(x0, fy - 5, x1 - x0, 5, "#FFFFFF"); K.R(x0, fy - 5, x1 - x0, 1, "#D5DCE8"); };
  const grayF = (K, x0, y0, x1, y1) => { x0 = Math.round(x0); x1 = Math.round(x1); if (x1 <= x0) return; K.R(x0, y0, x1 - x0, y1 - y0, "#DDE2EB"); K.R(x0, y0, x1 - x0, 1, "#B9C3D6"); for (let y = y0 + 10; y < y1; y += 11) K.R(x0, y, x1 - x0, 1, "#CDD4E0"); };
  /* an open laptop from behind the desk */
  const lapB = (K, x, y, ln = OUTL) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 8, y - 10, 17, 10, "#DCE4F2", ln); K.R(x - 7, y - 9, 15, 1, "#FFFFFF"); K.R(x - 1, y - 5, 3, 2, "#A9B4C8"); };
  const catW = (K, x, f, k = 1, o = {}) => { x = Math.round(x); f = Math.round(f); const { s = 0, wide = 0, up = 0, d = 0, paw = 0 } = o, C = CATC, T = spline([[x - k * 10, f - 12], [x - k * 17, f - 14], [x - k * 18, f - 22], [x - k * 14, f - 26]]); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 5) % 3 === 2 ? C.s : C.b));
    [[-9, 0], [-4, 1], [4, 1], [9, 0]].forEach(([a, q], i) => { const l = s && Math.floor(s) % 2 === q ? 2 : paw && i === 3 ? paw : 0; K.rbox(x + k * a - 2, f - 7 - l, 5, 7, i % 3 ? C.s : C.b); K.R(x + k * a - 1, f - 3 - l, 3, 2, C.w); });
    lump(K, [[x, f - 11, 12, 5]], C.b); [-6, -1, 4].forEach((a) => K.R(x + a, f - 16, 2, 5, C.s)); const hx = x + k * 12, hy = f - 18 - up; [-1, 1].forEach((q) => poly(K, [[hx + q * 8, hy - 3], [hx + q * 7, hy - 12], [hx + q * 2, hy - 7]], C.b)); lump(K, [[hx, hy, 9, 7]], C.b); [-3, 0, 3].forEach((a) => K.R(hx + a, hy - 7, 1, 3, C.s)); ell(K, hx + d, hy + 4, 4, 2, C.w); K.R(hx - 1 + d, hy + 2, 2, 1, C.n); [-5, 3].forEach((a) => { if (wide) { K.R(hx + a + d - 1, hy - 3, 4, 4, "#FFFFFF"); K.R(hx + a + d, hy - 2, 2, 3, OUTL); } else { K.R(hx + a + d - 1, hy - 1, 4, 1, OUTL); K.R(hx + a + d, hy, 2, 2, OUTL); } }); };
  const ladder = (K, x, f, h) => { x = Math.round(x); [[-1], [1]].forEach(([k]) => { seg1(K, [x + k * 11, f], [x + k * 7, f - h], OUTL, 4); seg1(K, [x + k * 11, f], [x + k * 7, f - h], "#A9CFF5", 2); }); for (let y = 8; y < h - 3; y += 9) { const w = Math.round(lerp(10, 7, y / h)); K.rbox(x - w, f - y, w * 2 + 1, 3, "#DCEEFF"); } K.rbox(x - 9, f - h - 1, 19, 4, "#DCEEFF"); };
  /* cut by rows: q(y) gives the open part [from, to] of each row */
  const rowP = (K, q) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) { const e = q(y + j); if (!e) continue; const a = Math.max(x, Math.round(e[0])), b = Math.min(x + w, Math.round(e[1])); if (b > a) K.R(a, y + j, b - a, 1, this.fillStyle); } } });
  /* a straw hat for a small agent, x is the middle, y the brim */
  const strawS = (K, x, y, ln = OUTL) => { x = Math.round(x); y = Math.round(y); ell(K, x, y, 16, 3, ln); ell(K, x, y, 15, 2, "#FFE9A8"); K.rbox(x - 8, y - 9, 17, 10, "#FFE9A8", ln); K.R(x - 7, y - 8, 13, 1, "#FFF8DD"); K.R(x - 7, y - 3, 15, 3, "#B69CFF"); [-11, -4, 3, 10].forEach((a) => K.R(x + a, y + 1, 2, 1, "#E3C878")); };
  /* STARTUP HIRING: the people and things of this page */
  wear("oscM", "oscar", { 11: "#7FD8AE", 12: "#5FC296" });
  wear("pamY", "pam", { 14: "#FFDF7A", 15: "#DDBF3A" });
  wear("ryanS", "ryan", { 10: "#8FC3F7", 11: "#6FA3DC", 12: "#DCEEFF", 13: "#8FC3F7", 14: "#6FA3DC", 15: "#5F8CC4" });
  wear("phyC", "phyllis", { 7: "#F2C6A4", 8: "#F2C6A4", 13: "#CDB8FF", 14: "#F1EBFF", 15: "#A58BEF" });
  wear("stanL", "stanley", { 12: "#CDB8FF", 13: "#A58BEF", 14: "#FFFFFF" });
  /* closed laughing eyes over a bust at (x, y) */
  const joyE = (K, n, x, y) => { const sk = tint(n, 8, 10); [10, 20].forEach((a) => { K.R(x + a, y + 17, 5, 4, sk); K.R(x + a + 1, y + 17, 3, 1, OUTL); K.R(x + a, y + 18, 1, 2, OUTL); K.R(x + a + 4, y + 18, 1, 2, OUTL); }); };
  /* flowers seen from the front: 0 daisy, 1 sunflower, 2 tulip, 3 peony, 4 cornflower; r is the size */
  const PINK = "#F7C6DD", flo = (K, x, y, r, k) => { x = Math.round(x); y = Math.round(y); const ring1 = (n, d, q, c, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + (i / n) * Math.PI * 2; pxDisc(K, Math.round(x + Math.cos(a) * d), Math.round(y + Math.sin(a) * d), q + 1, OUTL); } for (let i = 0; i < n; i++) { const a = a0 + (i / n) * Math.PI * 2; pxDisc(K, Math.round(x + Math.cos(a) * d), Math.round(y + Math.sin(a) * d), q, c); } };
    if (k === 0 || k === 4) { const c = k ? "#8FC3F7" : "#FFFFFF"; ring1(7, r * 0.62, Math.round(r * 0.3), c, 0.2); pxDisc(K, x, y, Math.round(r * 0.6), c); for (let i = 0; i < 7; i++) { const a = 0.2 + ((i + 0.5) / 7) * Math.PI * 2; seg1(K, [x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35], [x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62], k ? "#5E97D6" : "#C9CFDC", 1); } pxDisc(K, x, y, Math.round(r * 0.33) + 1, OUTL); pxDisc(K, x, y, Math.round(r * 0.33), k ? "#FFFFFF" : YLW); }
    if (k === 1) { ring1(11, r * 0.78, Math.round(r * 0.2), YLW); pxDisc(K, x, y, Math.round(r * 0.72), YLW); pxDisc(K, x, y, Math.round(r * 0.5) + 1, OUTL); pxDisc(K, x, y, Math.round(r * 0.5), "#C29468"); [[-2, -1], [1, -2], [2, 1], [-1, 2], [0, 0]].forEach(([a, b]) => K.P(x + a, y + b, "#8A6238")); }
    if (k === 2) { const w = Math.round(r * 0.72), h = Math.round(r * 0.9); poly(K, [[x - w, y - h], [x - w * 0.45, y - h * 0.45], [x, y - h * 1.1], [x + w * 0.45, y - h * 0.45], [x + w, y - h], [x + w * 0.95, y + h * 0.35], [x + w * 0.4, y + h * 0.9], [x - w * 0.4, y + h * 0.9], [x - w * 0.95, y + h * 0.35]], "#CDB8FF"); poly(K, [[x - w * 0.45, y - h * 0.3], [x, y - h * 0.8], [x + w * 0.45, y - h * 0.3], [x + w * 0.3, y + h * 0.7], [x - w * 0.3, y + h * 0.7]], "#E6DEFF", "#8F72E8"); }
    if (k === 3) { ring1(6, r * 0.55, Math.round(r * 0.38), PINK, 0.5); pxDisc(K, x, y, Math.round(r * 0.62), PINK); ring(K, x, y, Math.round(r * 0.5), 1, "#DB8FB4"); ring(K, x, y, Math.max(1, Math.round(r * 0.22)), 1, "#DB8FB4"); K.R(x - Math.round(r * 0.6), y - Math.round(r * 0.6), 3, 1, "#FFFFFF"); } };
  const recvA = (K, x, y, c, l = "#FFFFFF") => { x = Math.round(x); y = Math.round(y); K.rbox(x - 11, y - 2, 23, 4, c); [x - 13, x + 7].forEach((a) => K.rbox(a, y - 3, 7, 8, c)); K.R(x - 9, y - 1, 19, 1, l); };
  const telA = (K, x, y, c, l, on = 1, lift = 0) => { x = Math.round(x); y = Math.round(y); [x - 7, x + 4].forEach((a) => K.rbox(a, y - 17, 4, 6, c)); poly(K, [[x - 7, y - 13], [x + 7, y - 13], [x + 11, y - 1], [x - 11, y - 1]], c); K.R(x - 6, y - 12, 12, 1, l); pxDisc(K, x, y - 7, 5, OUTL); pxDisc(K, x, y - 7, 4, "#FFFFFF"); pxDisc(K, x, y - 7, 1, c); [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, -2], [2, -2], [-2, 2], [2, 2]].forEach(([a, b]) => K.P(x + a, y - 7 + b, "#A9AFBF")); if (on) recvA(K, x, y - 18 - lift, c, l); };
  /* CODEX AND CLAUDE CODE TOGETHER: one round and one square agent, both pale. Never say which is which */
  const LM = { c: "#FFE38A", l: "#FFF9E0" }, AQ = { c: "#9ADCE6", l: "#EAFAFC" }, CQ = [LM, AQ];
  const cyQ = (k, f, s, sit) => Math.round(f) - Math.round((sit ? 17 : 22) * s);
  /* k 0 round, 1 square. e eyes: 0 open, 1 happy, 2 wide, 3 shut. m mouth: 0 smile, 1 flat, 2 round, 3 laugh, 4 whistle, 5 unsure */
  const agQ = (K, k, x, f, s, o = {}) => { x = Math.round(x); f = Math.round(f); const { R, P, rbox } = K, C = CQ[k], r = (v) => Math.round(v * s), { step = 0, sit = 0, nl = 0, d = 0, up = 0, e = 0, m = 0, brow = 0, dy = 0 } = o, cy = cyQ(k, f, s, sit) + Math.round(dy);
    if (!nl) [-6, 6].forEach((a, i) => { if (o.skip === i + 1) return; if (sit) { pxDisc(K, x + r(a * 1.15), f - 3, r(4), OUTL); pxDisc(K, x + r(a * 1.15), f - 3, r(4) - 1, C.l); return; } const u = step === i + 1 ? r(3) : 0; rbox(x + r(a) - 2, f - r(11) - u, 5, r(9), C.c); rbox(x + r(a) - r(4), f - r(4) - u, r(4) * 2 + 1, r(4) + 1, C.c); R(x + r(a) - r(4) + 1, f - r(4) - u + 1, r(4) * 2 - 1, 1, C.l); });
    if (k === 0) { R(x, cy - r(20), 1, r(7), OUTL); pxDisc(K, x, cy - r(20), 3, OUTL); pxDisc(K, x, cy - r(20), 2, "#FFFFFF"); pxDisc(K, x, cy, r(14) + 1, OUTL); pxDisc(K, x, cy, r(14), C.c); pxDisc(K, x, cy, r(11), C.l); R(x - r(7), cy - r(12), r(6), 1, "#FFFFFF"); }
    else { [-7, 7].forEach((a) => { R(x + r(a), cy - r(18), 1, r(6), OUTL); rbox(x + r(a) - 1, cy - r(19) - 1, 4, 3, "#FFFFFF"); }); rbox(x - r(13), cy - r(13), r(13) * 2 + 1, r(13) * 2 + 1, C.c); R(x - r(13) + 1, cy - r(13) + 1, r(13) * 2 - 1, 1, C.l); R(x - r(10), cy - r(10), r(10) * 2 + 1, r(17), C.l); [-4, 0, 4].forEach((a) => R(x + r(a), cy + r(10), 2, 1, OUTL)); }
    const fx = x + Math.round(d * 1.3), fy = cy - r(k ? 2 : 1) - Math.round(up * 0.8), E = r(5), w = Math.max(2, r(3)), h = Math.max(3, r(5));
    [-1, 1].forEach((q) => { const a = fx + q * E - Math.floor(w / 2), b = fy - r(3); if (e === 1) { R(a, b, w, 1, OUTL); P(a - 1, b + 1, OUTL); P(a + w, b + 1, OUTL); P(a - 1, b + 2, OUTL); P(a + w, b + 2, OUTL); } else if (e === 3) R(a - 1, b + 2, w + 2, 1, OUTL); else if (e === 2) { rbox(a - 2, b - 2, w + 4, h + 2, "#FFFFFF"); R(a + (d > 0 ? 1 : d < 0 ? -1 : 0), b + (up > 0 ? -1 : up < 0 ? 1 : 0), w, h - 2, OUTL); } else { R(a, b, w, h - 1, OUTL); P(a, b, "#FFFFFF"); } if (brow) R(a - 1, b - 3, w + 2, 1, OUTL); R(fx + q * r(9) - 1, fy + r(3), r(2), 1, "#F2A9BC"); });
    const my = fy + r(5); if (m === 0) { R(fx - 2, my, 5, 1, OUTL); P(fx - 3, my - 1, OUTL); P(fx + 3, my - 1, OUTL); } else if (m === 1) R(fx - 2, my, 5, 1, OUTL); else if (m === 2) rbox(fx - 2, my - 2, 5, 5, "#9E5650"); else if (m === 3) { rbox(fx - 4, my - 2, 9, 5, "#9E5650"); R(fx - 3, my - 1, 7, 1, "#FFFFFF"); } else if (m === 4) { rbox(fx + 2, my - 1, 4, 4, "#9E5650"); } else { R(fx - 3, my, 2, 1, OUTL); R(fx - 1, my - 1, 3, 1, OUTL); R(fx + 2, my, 2, 1, OUTL); }
    return cy; };
  const pawQ = (K, k, h, s) => { const q = Math.max(2, Math.round(3 * s)); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q + 1, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q, CQ[k].l); };
  const armQ = (K, k, x, f, s, side, e, h, o = {}) => { const q = [Math.round(x) + side * Math.round(12 * s), cyQ(k, f, s, o.sit) + Math.round(4 * s) + Math.round(o.dy || 0)]; e = e || [(q[0] + h[0]) / 2 + side * 3, (q[1] + h[1]) / 2 + 2]; [[OUTL, 5], [CQ[k].c, 3]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pawQ(K, k, h, s * 0.8); };
  /* a knitted band along a path. pat(i, j) gives the color: i along, j across */
  const bandK = (K, pts, w, pat, o = {}) => { const S1 = [], hw = w / 2; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2)); for (let j = 0; j < n; j++) S1.push([lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)]); } S1.push(pts[pts.length - 1]); let L = o.from || 0; const N = S1.map((p, i) => { const a = S1[Math.max(0, i - 5)], b = S1[Math.min(S1.length - 1, i + 5)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; if (i) L += Math.hypot(p[0] - S1[i - 1][0], p[1] - S1[i - 1][1]); return [p[0], p[1], -(b[1] - a[1]) / q, (b[0] - a[0]) / q, L]; });
    N.forEach(([x, y, u, v], i) => { const e = i < 2 || i > N.length - 3 ? hw + 1 : hw + 1; for (let j = -e; j <= e; j += 0.5) K.P(Math.round(x + u * j), Math.round(y + v * j), OUTL); if (i === 0 || i === N.length - 1) { const k = i ? 1 : -1; for (let j = -hw; j <= hw; j += 0.5) K.P(Math.round(x + u * j + k * v), Math.round(y + v * j - k * u), OUTL); } });
    N.forEach(([x, y, u, v, l]) => { for (let j = -hw; j <= hw; j += 0.5) K.P(Math.round(x + u * j), Math.round(y + v * j), pat(l, j + hw)); }); };
  const SG = "#7FD8AE", patS = (i) => { const q = ((i % 10) + 10) % 10; return q < 5 ? SG : q < 5.6 || q > 9.4 ? "#E3F6EC" : "#FFFFFF"; };
  const patD = (i, j) => { const a = ((i % 12) + 12) % 12, r1 = Math.hypot(a - 3, j - 3.5), r2 = Math.hypot(a - 9, j - 9); return r1 < 2 || r2 < 2 ? "#FFFFFF" : "#7FB2F5"; };
  /* a music note */
  const noteM = (K, x, y, c = "#8F72E8") => { x = Math.round(x); y = Math.round(y); K.R(x, y, 1, 7, c); K.R(x, y, 4, 2, c); K.R(x - 2, y + 6, 3, 2, c); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "Codex and Claude Code together", (K, t) => {
        const { R, P, rbox } = K, w = (2 * Math.PI * t) / 4, st = Math.floor(t * 2) % 2, hop = Math.round(Math.abs(Math.sin(w * 2)) * 2), n = "stanL", GY = 106;
        /* the sunny office */
        K.vgrad(0, 0, 320, GY - 5, "#FFF8E2", "#FFFEF8", 5); R(0, GY - 6, 320, 6, "#FFFFFF"); R(0, GY - 7, 320, 1, "#E3D9BF"); R(0, GY, 320, 80, "#F0DFC2"); R(0, GY, 320, 1, "#CDB88F"); for (let y = GY + 8, i = 0; y < 180; y += 10, i++) { R(0, y, 320, 1, "#E3CFAA"); for (let x = (i % 2) * 40 + 12; x < 320; x += 80) R(x, y - 9, 1, 9, "#E3CFAA"); }
        winS(K, 96, 8, 66, 52); [[176, 8, 0], [252, 8, 1]].forEach(([x, y, i]) => { rbox(x, y, 66, 52, "#FFFFFF"); K.vgrad(x + 3, y + 3, 60, 46, "#BFE3FA", "#F4FBFF", 4); const D = clip(K, x + 3, y + 3, x + 63, y + 49); ell(D, x + (i ? 50 : 20), y + 52, 24, 8, "#BFEBCB"); cloudS(D, x + (i ? 48 : 16), y + (i ? 14 : 17)); R(x + 32, y + 2, 2, 48, "#FFFFFF"); });
        poly(K, [[120, 146], [320, 146], [320, 116], [160, 112]], "#FBF0D2", null);
        bunting(K, 2, 92, 9, 2);
        /* desks at the back wall */
        rbox(0, 86, 30, 4, "#EBCFA3"); R(2, 90, 3, 20, "#C49A6C"); R(24, 90, 3, 20, "#C49A6C"); lapB(K, 12, 86); 
        /* office chairs and the two colleagues who pull them away */
        const chair = (x, f, c, l) => { ell(K, x, f, 9, 1, "#DCC79E"); R(x, f - 9, 2, 6, "#8E9BB3"); seg1(K, [x - 7, f - 2], [x + 8, f - 2], OUTL, 2); [-7, 0, 7].forEach((a) => R(x + a, f - 1, 2, 2, OUTL)); rbox(x - 8, f - 13, 17, 5, c); rbox(x - 7, f - 27, 15, 14, c); R(x - 6, f - 26, 13, 1, l); };
        /* the camel, tall and pale blue */
        const CB = "#A9D2F7", CDK = "#84B5E6", CLT = "#E2F1FF", serious = (x, y, c) => { R(x - 1, y - 2, 6, 2, c || OUTL); R(x, y, 4, 4, "#FFFFFF"); R(x + 1, y, 3, 3, OUTL); };
        const cx = 210, f = 138, b = -hop;
        ell(K, cx + 2, f + 1, 46, 3, "#DCC79E");
        const T = spline([[cx - 34, f - 56 + b], [cx - 43, f - 58 + b], [cx - 47, f - 48 + b]]); tube(K, T, 2, CDK); lump(K, [[cx - 47, f - 45 + b, 3, 5]], CDK);
        const leg = (x, c, u) => { rbox(x - 4, f - 46, 9, 44 - u, c); rbox(x - 5, f - 25 - Math.round(u / 2), 11, 7, c); R(x - 3, f - 24 - Math.round(u / 2), 7, 5, c); rbox(x - 6, f - 4 - u, 12, 5, "#6C8EF5"); };
        leg(cx - 14, CDK, st ? 0 : 5); leg(cx + 19, CDK, st ? 5 : 0);
        lump(K, [[cx - 15, f - 72 + b, 12, 16], [cx + 13, f - 72 + b, 12, 16]], CB); [cx - 15, cx + 13].forEach((x) => { lump(K, [[x, f - 86 + b, 7, 4]], CDK); [[-6, 0], [0, 2], [5, 0]].forEach(([a, q]) => R(x + a, f - 82 + b + q, 2, 3, CDK)); });
        const N = spline([[cx + 26, f - 56 + b], [cx + 40, f - 50 + b], [cx + 49, f - 66 + b], [cx + 47, f - 92 + b]]); N.forEach((p) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), 9, OUTL)); lump(K, [[cx, f - 54 + b, 35, 15]], CB); [cx - 15, cx + 13].forEach((x) => R(x - 11, f - 70 + b, 23, 8, CB)); N.forEach((p) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), 8, CB)); ell(K, cx - 2, f - 44 + b, 27, 4, CLT);
        leg(cx - 27, CB, st ? 5 : 0); leg(cx + 29, CB, st ? 0 : 5); ell(K, cx - 26, f - 47 + b, 7, 5, CB); ell(K, cx + 28, f - 47 + b, 6, 5, CB);
        { const hx = cx + 47, hy = f - 95 + b; poly(K, [[hx - 9, hy - 6], [hx - 13, hy - 14], [hx - 4, hy - 9]], CB); poly(K, [[hx + 1, hy - 8], [hx + 2, hy - 17], [hx + 8, hy - 8]], CB); lump(K, [[hx, hy, 12, 10], [hx + 14, hy + 5, 11, 8]], CB); ell(K, hx + 17, hy + 6, 7, 5, CLT); lump(K, [[hx - 2, hy - 11, 7, 3]], CDK); serious(hx - 4, hy - 2); serious(hx + 6, hy - 2); R(hx + 17, hy + 1, 2, 2, OUTL); R(hx + 22, hy + 1, 2, 2, OUTL); R(hx + 10, hy + 9, 13, 1, OUTL); R(hx + 9, hy + 10, 1, 1, OUTL);
          /* collar and bridle */
          seg1(K, [cx + 38, f - 71 + b], [cx + 57, f - 62 + b], OUTL, 6); seg1(K, [cx + 38, f - 71 + b], [cx + 57, f - 62 + b], "#CDB8FF", 4); seg1(K, [hx + 10, hy + 12], [hx + 14, hy - 2], "#8F72E8", 2); seg1(K, [cx - 1, f - 68 + b], [cx - 1, f - 40 + b], OUTL, 6); seg1(K, [cx - 1, f - 68 + b], [cx - 1, 121], "#CDB8FF", 4); [cx - 4, cx + 2].forEach((x) => R(x, f - 39 + b, 1, 122 - (f - 39 + b), OUTL)); }
        /* the pole from the cart */
        const trace = (a, q) => { seg1(K, a, q, OUTL, 4); seg1(K, a, q, "#EBCFA3", 2); };
        trace([128, 122], [226, 122]);
        { const x = 149, g = 138, D = zoomP(K, x, g, 1.15); ell(K, x, g, 11, 2, "#DCC79E"); chair(168, 139, "#8FC3F7", "#DCEEFF"); smP(D, "pamB", x, g, { d: 1, up: 1, aL: [x - 9, g - 9], aR: [x + 9, g - 18] }); }
        /* the sheep, short and white */
        { const x = 246, g = 143, y = g - hop; ell(K, x + 4, g, 28, 2, "#DCC79E"); [[-13, 1], [-6, 0], [9, 1], [16, 0]].forEach(([a, q]) => { const u = st === q ? 0 : 4; rbox(x + a - 2, g - 12, 6, 12 - u, "#6B6580"); });
          const W = [[0, -22, 19, 11], [-16, -22, 8, 8], [-11, -30, 8, 6], [0, -33, 9, 6], [11, -30, 8, 6], [17, -20, 7, 8], [-8, -13, 8, 5], [8, -13, 8, 5]]; lump(K, W.map(([a, c, p, q]) => [x + a, y + c, p, q]), "#FFFFFF"); [[-13, -24], [-3, -29], [7, -24], [-7, -17], [4, -15], [14, -28]].forEach(([a, c]) => { R(x + a, y + c, 4, 1, "#CBD3E2"); R(x + a + 4, y + c - 1, 1, 1, "#CBD3E2"); });
          const hx = x + 25, hy = y - 29; lump(K, [[hx - 11, hy - 1, 4, 2], [hx + 11, hy - 1, 4, 2]], "#F3E2CB"); lump(K, [[hx, hy, 8, 9]], "#F3E2CB"); lump(K, [[hx - 5, hy - 9, 4, 3], [hx + 4, hy - 9, 4, 3], [hx, hy - 11, 5, 4]], "#FFFFFF"); R(hx - 6, hy - 9, 13, 3, "#FFFFFF"); serious(hx - 6, hy - 2); serious(hx + 2, hy - 2); R(hx - 1, hy + 4, 3, 1, "#A37853"); R(hx - 2, hy + 7, 5, 1, OUTL);
          seg1(K, [hx - 12, hy + 5], [hx - 5, hy + 12], OUTL, 6); seg1(K, [hx - 12, hy + 5], [hx - 5, hy + 12], "#CDB8FF", 4); }
        /* the cart */
        const cb = Math.round(Math.sin(w * 2) * 0.6), wheel = (x) => { pxDisc(K, x, 131, 14, OUTL); pxDisc(K, x, 131, 13, YLW); pxDisc(K, x, 131, 10, OUTL); pxDisc(K, x, 131, 9, "#FFFDF2"); for (let i = 0; i < 4; i++) { const a = w + (i * Math.PI) / 4, c = Math.cos(a) * 9, s = Math.sin(a) * 9; seg1(K, [x - c, 131 - s], [x + c, 131 + s], "#DDBF3A", 1); } pxDisc(K, x, 131, 3, OUTL); pxDisc(K, x, 131, 2, "#FFFFFF"); };
        ell(K, 82, 145, 58, 2, "#DCC79E");
        /* the person: on a stool, mug in one hand */
        const X = 40, Y = 38 + cb; rbox(X - 3, 92 + cb, 42, 18, "#BFF0D8"); 
        sitP(K, n, X, Y, 92 + cb, 113 + cb, { d: 1 }); smile(K, n, X, Y);
        /* desk with laptop */
        rbox(84, 86 + cb, 46, 5, "#FFFFFF"); R(85, 87 + cb, 44, 1, "#F4F7FC"); [88, 122].forEach((x) => rbox(x, 90 + cb, 4, 22, "#DCE4F2")); poly(K, [[100, 85 + cb], [104, 85 + cb], [113, 67 + cb], [109, 67 + cb]], "#DCE4F2"); rbox(86, 83 + cb, 19, 4, "#DCE4F2"); R(87, 84 + cb, 16, 1, "#FFFFFF");
        /* mug */
        { const h = [X - 10, Y + 42]; const mx = h[0] - 2, my = h[1] + 4; rbox(mx - 8, my - 9, 4, 6, "#FFFFFF"); rbox(mx - 5, my - 12, 11, 12, "#8FC3F7"); R(mx - 4, my - 11, 9, 1, "#FFFFFF"); R(mx - 2, my - 7, 5, 2, "#DCEEFF"); [0, 1].forEach((i) => { const p = (t / 2 + i / 2) % 1; if (p < 0.8) R(mx - 2 + i * 4 + Math.round(Math.sin(p * 9)), my - 15 - p * 8, 1, 3, "#B9C0CF"); }); arm2(K, n, [X + 5, Y + 46], [X - 3, Y + 56], [X - 6, Y + 44]); }
        /* the bed of the cart, in front */
        rbox(22, 110 + cb, 112, 13, "#7FD8AE"); R(23, 111 + cb, 110, 2, "#DDF7EA"); R(23, 120 + cb, 110, 1, "#5FC296"); [40, 64, 92, 116].forEach((x) => { pxDisc(K, x, 116 + cb, 1, "#FFFFFF"); }); rbox(18, 107 + cb, 5, 17, "#BFF0D8"); rbox(132, 107 + cb, 5, 17, "#BFF0D8"); wheel(46); wheel(110);
        /* one pair of reins */
        const H = [X + 50, Y + 30 + Math.round(Math.sin(w) * 1)]; const rein = (q, sg) => { const p = spline([H, [(H[0] + q[0]) / 2, (H[1] + q[1]) / 2 + sg], q]); tube(K, p, 1, "#8F72E8"); }; rein([cx + 58, f - 85 + b], 6); rein([261, 119 - hop], 7);
        arm2(K, n, [X + 31, Y + 46], [X + 42, Y + 46], H);
        /* the second colleague in front of them */
        { const x = 304, g = 141, D = zoomP(K, x, g, 1.3); chair(290, 142, "#CDB8FF", "#F1EBFF"); ell(K, x, g, 11, 2, "#DCC79E"); smP(D, "oscY", x, g, { d: -1, up: 1, aR: [x + 9, g - 10], aL: [x - 8, g - 15] }); }
      }, () => () => {});
    },
  };
  SC.wobble = {
    dur: 26, still: 17.4,
    build(svg, api) {
      const F = 136, S = 1.15, CX = 84, N = "angB", GAP = 6, LN = 0.165, PX = CX + 19, WX = CX + 18, CX2 = WX - GAP - 19, RT = Math.PI / 2;
      const HT = [0.55, 1.05, 1.55], BK = 2.1, L1 = 2.5, LE = 3.4, LE1 = 4.2, FT = 4.6, FT1 = 4.95, FO = 5.3, EN = 6.4, EN1 = 7.7, L2 = 7.5, LV = 8.1, LV1 = 8.5, LO = 9.5, DN = 10, WK = 10.4, WK1 = 11.1, GR = 11.5, LF = 11.8, LF1 = 12.5, BA = 12.8, BA1 = 13.5, AW = 12.9, AW1 = 13.5, TP = 13.5, TP1 = 15.1, SQ = 15.6, SQ1 = 16.2, PO = 16.5, PO1 = 18.4, GO = 17.9, GO1 = 18.6, BL = 18.9, H2 = [19.25, 19.65], RB = 19.9, RB1 = 20.5, UP = 20.7, UP1 = 21.7, PE = 21.5, PE1 = 22.8, SI = 22.9, SI1 = 23.2;
      const WD = "#F0CF94", WDL = "#FBE9C6", WDD = "#D9B271";
      const chairU = (Q, cx, fix) => { const l = cx - 19, q = cx + 15; [l, q].forEach((x, i) => { Q.rbox(x, F - 66, 5, 46 + (i ? 14 : 20) + (i ? 0 : 1), WD); Q.R(x + 1, F - 65, 1, 58, WDL); }); [[F - 64, 9], [F - 49, 6]].forEach(([y, h]) => { Q.rbox(l, y, 39, h, WD); Q.R(l + 1, y + 1, 37, 1, WDL); }); [l, q].forEach((x) => Q.R(x + 1, F - 19, 1, 11, WDL)); Q.rbox(l + 4, F - 13, 31, 3, WDD); Q.rbox(cx - 22, F - 27, 45, 7, WD); Q.R(cx - 21, F - 26, 43, 2, WDL); if (fix) { Q.rbox(q - 1, F - 7, 7, 8, "#7FD8AE"); Q.R(q, F - 6, 5, 1, "#DDF7EA"); } };
      const level = (Q, x, y, b = 0) => { x = Math.round(x); y = Math.round(y); Q.rbox(x - 14, y - 6, 29, 7, "#CDB8FF"); Q.R(x - 13, y - 5, 27, 1, "#F1EBFF"); Q.rbox(x - 5, y - 5, 11, 5, "#E8FBF0"); Q.R(x - 3 + Math.round(b * 2) + 1, y - 3, 4, 2, "#5FC296"); };
      const hammer = (Q, h, a) => { const c = Math.cos(a), s = Math.sin(a), e = [h[0] + c * 15, h[1] + s * 15]; seg1(Q, [h[0] - c * 4, h[1] - s * 4], e, OUTL, 4); seg1(Q, [h[0] - c * 4, h[1] - s * 4], e, WD, 2); const A = [e[0] + s * 6, e[1] - c * 6], B = [e[0] - s * 5, e[1] + c * 5]; seg1(Q, A, B, OUTL, 8); seg1(Q, A, B, "#A9B4C8", 6); seg1(Q, [A[0] - c, A[1] - s], [B[0] - c, B[1] - s], "#DDE4EE", 1); };
      const hitA = (t, H) => { let v = 1; H.forEach((h) => { const d = h - t; if (d > 0 && d < 0.3) v = Math.min(v, d / 0.3); else if (d <= 0 && d > -0.2) v = Math.min(v, -d / 0.2); }); return v; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K;
        /* a bright workshop */
        K.vgrad(0, 0, 200, 112, "#F2FAFF", "#FFFEF8", 5); R(0, 107, 200, 5, "#FFFFFF"); R(0, 106, 200, 1, "#D5DEE8"); R(0, 112, 200, 40, "#F1E2C6"); R(0, 112, 200, 1, "#CDB88F"); [121, 131, 142].forEach((y, i) => { R(0, y, 200, 1, "#E4D2AE"); for (let x = 20 + i * 30; x < 200; x += 84) R(x, y - 9, 1, 9, "#E4D2AE"); });
        winS(K, 134, 10, 56, 42);
        rbox(10, 10, 66, 44, "#FFF6DC"); for (let y = 15; y < 52; y += 6) for (let x = 15; x < 74; x += 6) P(x, y, "#E3D3A8"); { poly(K, [[18, 22], [44, 18], [44, 27], [20, 27]], "#DDE4EE"); rbox(43, 16, 9, 13, "#8FC3F7"); R(46, 20, 3, 5, "#FFF6DC"); seg1(K, [60, 18], [60, 34], OUTL, 4); seg1(K, [60, 18], [60, 34], "#CDB8FF", 2); rbox(58, 32, 5, 12, "#A9B4C8"); poly(K, [[18, 48], [34, 48], [34, 34]], "#BFF0D8"); R(28, 44, 4, 2, "#FFF6DC"); ring(K, 46, 41, 7, 5, OUTL); ring(K, 46, 41, 6, 4, YLW); }
        rbox(150, 92, 46, 4, "#EBCFA3"); [153, 189].forEach((x) => rbox(x, 96, 4, 20, "#D9B271")); [[156, 88, 30], [159, 84, 26]].forEach(([x, y, w]) => { rbox(x, y, w, 5, WD); R(x + 1, y + 1, w - 2, 1, WDL); });
        [[112, 128], [120, 141], [22, 144], [54, 130], [150, 140]].forEach(([x, y], i) => { R(x, y, 4, 1, WDD); R(x + (i % 2) * 3, y - 1, 1, 1, WDD); });
        /* where is everybody */
        const fx = t > BL, a = t < LE ? 0 : t < FT + 0.1 ? LN * mov(t, LE, LE1) : t < FT1 ? LN * (1 - mov(t, FT + 0.1, FT1)) : t < LF + 0.25 ? 0 : t < TP ? LN * mov(t, LF + 0.25, LF1 + 0.3) : t < TP1 ? LN + (RT - LN) * Math.pow(run1(t, TP, TP1), 2.3) : t < UP ? RT - 0.07 * Math.sin(Math.min(1, (t - TP1) / 0.35) * Math.PI) : RT * (1 - mov(t, UP, UP1));
        const turnC = (x, y) => { if (t >= UP) { const p = turn2([WX - GAP, F], a); return p(x - PX, y - F); } if (a > LN) { const p = turn2([WX, F], a); return p(x - PX, y - (F - GAP)); } const p = turn2([CX - 19, F], a); return p(x - (CX - 19), y - F); };
        const drawC = () => { ell(K, a > 0.6 ? 132 : t > UP ? CX2 : CX, F + 1, a > 0.6 ? 38 : 26, 2, "#D9C8A6"); if (t >= UP1) { chairU(K, CX2, 1); return; } if (a < 0.004) { chairU(K, CX, fx); return; } if (t >= UP) spinB(K, WX - GAP, F, a, (Q) => chairU(slide(Q, WX - GAP - PX, 0), CX, 1)); else if (a > LN) spinB(K, WX, F, a, (Q) => chairU(slide(Q, WX - PX, GAP), CX, fx)); else spinB(K, CX - 19, F, a, (Q) => chairU(Q, CX, fx)); };
        const rx = kf1(t, [[0, 138], [BK, 138], [BK + 0.4, 144], [FT, 144], [FT1 - 0.1, 127], [AW, 127], [AW1, 183], [GO, 183], [GO1, 124], [RB, 124], [RB1, 183], [UP, 183], [UP1, 116], [UP1 + 0.2, 116], [UP1 + 0.7, 152], [40, 152]]), rfr = t > GO && t < RB1, rw = (t > AW && t < AW1) || (t > GO && t < GO1) || (t > RB && t < RB1) || (t > UP && t < UP1) || (t > UP1 + 0.2 && t < UP1 + 0.7) || (t > BK && t < BK + 0.4), rf = kf1(t, [[0, F], [GO, F], [GO + 0.3, F + 8], [RB1 - 0.3, F + 8], [RB1, F], [40, F]]) - (rw ? Math.round(Math.abs(Math.sin(t * 12)) * 2) : 0) - (t > FT && t < FT1 ? Math.round(Math.sin(run1(t, FT, FT1) * Math.PI) * 5) : 0);
        const sx = kf1(t, [[0, -22], [EN, -22], [EN1, 36], [WK, 36], [WK1, 76], [BA, 76], [BA1, 32], [SQ, 32], [SQ1, 64], [19.4, 64], [20, 30], [40, 30]]), sw = (t > EN && t < EN1) || (t > WK && t < WK1) || (t > BA && t < BA1) || (t > SQ && t < SQ1) || (t > 19.4 && t < 20), sfr = t > WK && t < BA1, sf = kf1(t, [[0, F], [WK, F], [WK + 0.4, F + 8], [BA1 - 0.4, F + 8], [BA1, F], [40, F]]) - (sw ? Math.round(Math.abs(Math.sin(t * 12)) * 2) : 0);
        /* the round one: it builds */
        const round = () => { const A = (k, e, h) => armQ(K, 0, rx, rf, S, k, e, h), foot = t > FT + 0.15 && t < BA; ell(K, rx, (rfr ? F + 8 : F) + 1, 15, 2, "#D9C8A6");
          const calm = t > FO && t < GR, o = { step: rw ? ft(t, 1, 9) : 0, skip: foot ? 1 : 0 };
          if (t < BK) Object.assign(o, { d: -2, m: 0 }); else if (t < LE + 0.4) Object.assign(o, { e: 1, m: 3 }); else if (t < FO) Object.assign(o, { e: 2, m: 2, d: -2 }); else if (calm) Object.assign(o, { m: 4, d: 2, up: 2 }); else if (t < GO) Object.assign(o, { e: 2, m: t < TP1 ? 2 : 5, d: -2, up: t > GR && t < BA ? -1 : 0 }); else if (t < RB) Object.assign(o, { d: -2, up: -1, m: 1 }); else if (t < UP1) Object.assign(o, { d: -1, m: 1, brow: t > UP ? 1 : 0 }); else if (t < SI1) Object.assign(o, { d: -2, m: 0 }); else Object.assign(o, { e: 1, m: 3, d: -1 });
          if (foot) { const u = mov(t, LF, LF1), v = mov(t, LF1, BA), q = [lerp(lerp(CX + 19, 112, u), rx - 7, v), lerp(lerp(F, F - 8, u), F, v)], hip = [rx - 7, rf - 12]; [[OUTL, 7], [LM.c, 5]].forEach(([c, w]) => { seg1(K, hip, [(hip[0] + q[0]) / 2 + 2, q[1] - 7], c, w); seg1(K, [(hip[0] + q[0]) / 2 + 2, q[1] - 7], [q[0], q[1] - 4], c, w); }); rbox(q[0] - 7, q[1] - 5, 13, 6, LM.c); R(q[0] - 6, q[1] - 4, 11, 1, LM.l); }
          const cy = agQ(K, 0, rx, rf, S, o), rest = (k) => A(k, [rx + k * 19, rf - 16], [rx + k * 17, rf - 9]), hip = (k) => A(k, [rx + k * 23, rf - 20], [rx + k * 14, rf - 14]);
          if (t < BK) { const v = hitA(t, HT), h = [rx - 19 + v * 3, F - 13 - v * 2]; hammer(K, h, lerp(-2.0, -1.1, v)); A(-1, [rx - 18, F - 18], h); rest(1); HT.forEach((q) => { if (t > q && t < q + 0.18) burst1(K, CX + 24, F - 24, 8, "#6C8EF5", [[0.3, -1], [1, -0.7], [0.7, 0.9]]); }); }
          else if (t < LE + 0.4) { hip(-1); hip(1); } else if (t < FO) { const j = Math.round(Math.sin(t * 20)); A(-1, [rx - 21, rf - 26], [rx - 18, rf - 38 + j]); A(1, [rx + 21, rf - 26], [rx + 18, rf - 38 - j]); }
          else if (calm || t < BA) { A(-1, [rx - 18, rf - 12], [rx + 5, rf - 14]); A(1, [rx + 18, rf - 12], [rx - 5, rf - 11]); }
          else if (t < GO) { if (t > TP1 - 0.2) { const w = Math.round(Math.sin(t * 9)); A(-1, [rx - 21, rf - 16], [rx - 13, rf - 25 + w]); A(1, [rx + 21, rf - 16], [rx + 13, rf - 25 - w]); } else { rest(-1); rest(1); } }
          else if (t < RB) { const v = t > BL ? hitA(t, H2) : 1, b = t < BL ? [Math.max(98, rx - 20), rf - 13] : null; if (b && t < BL) { const u = mov(t, GO1, BL), p = [lerp(b[0], 100, u), lerp(b[1], F - 2, u)]; rbox(p[0] - 4, p[1] - 3, 8, 7, "#7FD8AE"); R(p[0] - 3, p[1] - 2, 6, 1, "#DDF7EA"); A(-1, [rx - 20, rf - 12], [p[0] + 5, p[1]]); hammer(K, [rx + 19, rf - 10], -0.75); A(1, [rx + 21, rf - 17], [rx + 19, rf - 10]); } else { rest(1); const h = [rx - 14 + v * 3, F + 1 - v * 3]; hammer(K, h, lerp(-2.75, -1.9, v)); A(-1, [rx - 18, rf - 14], h); H2.forEach((q) => { if (t > q && t < q + 0.18) burst1(K, 92, F - 3, 8, "#6C8EF5", [[-1, 0.4], [-1, -0.4], [-0.6, -1]]); }); } }
          else if (t > UP - 0.2 && t < UP1 + 0.2) { const u = mov(t, UP, UP1), p = turnC(lerp(CX + 2, CX + 21, u), lerp(F - 66, F - 44, u)); A(-1, [rx - 18, rf - 16], p); rest(1); }
          else if (t > SI1) { const w = Math.round(Math.sin(t * 10) * 2); A(-1, [rx - 21, rf - 26], [rx - 19, rf - 38 + w]); A(1, [rx + 21, rf - 26], [rx + 19, rf - 38 - w]); } else { rest(-1); rest(1); }
          if (calm && t < GR) for (let i = 0; i < 3; i++) { const p = ((t - FO) * 0.55 + i / 3) % 1; if (p < 0.85 && t - FO > i * 0.5) noteM(K, rx + 16 + p * 22 + Math.sin(p * 8 + i) * 2, rf - 30 - p * 26); } void cy; };
        /* the square one: it checks */
        const square = () => { if (sx < -20) return; const A = (k, e, h) => armQ(K, 1, sx, sf, S, k, e, h), rest = (k) => A(k, [sx + k * 18, sf - 16], [sx + k * 17, sf - 9]), back = (k) => A(k, [sx + k * 21, sf - 14], [sx + k * 8, sf - 8]); ell(K, sx, (sfr ? F + 8 : F) + 1, 16, 2, "#D9C8A6");
          const bh = t > PO1; if (bh) { back(-1); back(1); } else if (t > SQ && t < PO1) back(-1);
          const o = { step: sw ? ft(t, 1, 9) : 0, m: 0, d: 2 }; if (t > LV && t < LO + 0.3) Object.assign(o, { m: 1, d: 2 }); else if (t > DN && t < BA) Object.assign(o, { m: 1, d: 2, up: -2, brow: t < GR ? 1 : 0 }); else if (t > BA && t < SQ) Object.assign(o, { m: 1, d: 2 }); else if (t > SQ && t < PO1) Object.assign(o, { m: 1, d: 2, up: -1 }); else if (t > SI1) Object.assign(o, { e: 1, m: 0, d: 1 }); else if (t > PO1) Object.assign(o, { m: 0, d: 2 }); agQ(K, 1, sx, sf, S, o);
          const seat = [CX - 6, F - 28];
          if (t < LO + 0.5) { const u = mov(t, LV, LV1) * (1 - mov(t, LO, LO + 0.4)), h = [lerp(sx + 17, seat[0] - 12, u), lerp(sf - 14, seat[1] - 2, u)]; level(K, h[0] + 12, h[1] + 2, u > 0.9 ? Math.sin(t * 6) * Math.max(0, 1 - (t - LV1) * 1.4) : Math.sin(t * 9)); rest(-1); A(1, [sx + 20, sf - 22], h); }
          else if (t < BA) { rest(-1); level(K, sx - 17, sf - 6, 0); paw1(K, [sx - 19, sf - 9], S, AQ); const u = mov(t, WK1, GR), v = mov(t, LF, LF1), g = 1 - mov(t, LF1, BA); if (t > WK1) A(1, [sx + 22, sf - 14], [lerp(sx + 17, lerp(CX + 15, 107, v), Math.min(u, g)), lerp(sf - 9, lerp(F - 1, F - 7, v), Math.min(u, g))]); else rest(1); }
          else if (t < SQ) { rest(-1); rest(1); level(K, sx - 10, sf - 6, 0); }
          else if (t < PO1) { const u = mov(t, PO - 0.2, PO), n = Math.round(Math.sin(t * 7) * 1.2), h = [lerp(sx + 17, 86, u) + (u >= 1 ? n : 0), lerp(sf - 9, F - 7, u)]; A(1, [sx + 19, sf - 16], h); if (u > 0.9) { seg1(K, [h[0] + 2, h[1]], [h[0] + 7, h[1] + 1], OUTL, 4); seg1(K, [h[0] + 2, h[1]], [h[0] + 6, h[1] + 1], AQ.l, 2); } } };
        /* the person */
        const X = kf1(t, [[0, 206], [PE, 206], [PE1, CX2 - 18], [40, CX2 - 18]]), person = () => { if (t < PE) return; if (t < SI) { ell(K, X + 18, F + 1, 18, 2, "#D9C8A6"); const st = t < PE1 ? ft(t, 1, 8) : 0; stand(K, N, X, F + 2 - (st ? 1 : 0), { d: -1, step: st, smile: 1 }); [-1, 1].forEach((k) => rest(K, N, X, F - 69, k)); } else { const u = mov(t, SI, SI1), Y = lerp(F - 69, F - 81, u) - Math.sin(u * Math.PI) * 6, s = Math.round(Y + 55), hp = t > SI1 ? 1 : 0; sitP(K, N, X, Math.round(Y), s, s + 21, { d: 0 }); if (hp) beam(K, N, X, Math.round(Y)); [-1, 1].forEach((k) => arm2(K, N, [X + (k < 0 ? 5 : 31), Y + 46], [X + (k < 0 ? 0 : 36), Y + 52], [X + (k < 0 ? 9 : 27), Y + 56])); } };
        if (!rfr && t < PE) round(); if (!sfr) { if (t < LV || t > BA1) square(); }
        drawC(); if (t > TP1 && t < TP1 + 0.5) { const u = run1(t, TP1, TP1 + 0.5); [[104, 0], [140, 1], [170, 2]].forEach(([x, i]) => puff(K, x + (i - 1) * 8 * u, F - 1 - u * 5, 4 * (1 - u))); }
        if (t > FT && t < AW1) round(); if (!sfr && t >= LV && t <= BA1) square(); if (sfr) square();
        person(); if (rfr || t >= PE) round();
        if (t > UP1 && t < UP1 + 0.7) [[CX2 - 28, 100], [CX2 + 28, 84], [CX2 - 24, 78]].forEach(([x, y], i) => { if ((Math.floor(t * 7) + i) % 2) plus(K, x, y); });
        K.q = [rx, sx];
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, A = Q("builds"), B = Q("checks"); const rxA = (t) => kf1(t, [[0, 144], [FT, 144], [FT1 - 0.1, 127], [AW, 127], [AW1, 183], [GO, 183], [GO1, 124], [RB, 124], [RB1, 183], [UP, 183], [UP1, 116], [UP1 + 0.2, 116], [UP1 + 0.7, 152], [40, 152]]), sxA = (t) => kf1(t, [[0, 36], [WK, 36], [WK1, 76], [BA, 76], [BA1, 32], [SQ, 32], [SQ1, 64], [19.4, 64], [20, 30], [40, 30]]); return (t) => { popQ(A, t, L1, Math.min(183, rxA(t)), F - 66 - 17 * mov(t, PE - 0.5, PE) * (1 - mov(t, PE1 - 0.1, PE1 + 0.3))); popQ(B, t, L2, sxA(t), F - 60); }; });
    },
  };
  SC.fishbowl = {
    dur: 24, still: 22.4,
    build(svg, api) {
      const BX = 52, BY = 84, BR = 45, F = 138, S = 1.15, SX = 150, SF = 114, WT = 56, RX = 45, RF = 124, SR = 1.35;
      const LK = 1.6, SH = 3.7, SH1 = 4.9, PT = 5.3, S1 = 6.3, S1b = 7.2, S2 = 7.7, S2b = 8.5, S3 = 9, S3b = 9.7, PT1 = 9.9, T1 = 11, T2 = 12.3, T3 = 13.4, UP = 14.8, UP1 = 15.4, TN = 15.6, TN1 = 16.2, GL = 16.3, GL1 = 17.2, ST = 17.3, SW = 17.7, SW1 = 18.5, SL = 19.8, SL1 = 20.05;
      const PX = [181, 151, 120], PY = 125;
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K, in01 = (a, b, q = 0.3) => mov(t, a, a + q) * (1 - mov(t, b, b + q));
        /* a pale room */
        K.vgrad(0, 0, 200, 112, "#F7F3FF", "#FFFEFA", 5); for (let x = 12; x < 200; x += 18) R(x, 0, 1, 106, "#EFE8FB"); R(0, 106, 200, 6, "#FFFFFF"); R(0, 105, 200, 1, "#DAD2EC"); R(0, 112, 200, 40, "#EFE2CB"); R(0, 112, 200, 1, "#CDB88F"); [122, 133, 144].forEach((y) => R(0, y, 200, 1, "#E2D1B0")); winS(K, 124, 10, 62, 40);
        /* the stand with the slot */
        ell(K, BX, 145, 50, 3, "#D9C8A6"); poly(K, [[BX - 34, 126], [BX + 40, 126], [BX + 47, 143], [BX - 42, 143]], "#CDB8FF"); R(BX - 38, 139, 81, 2, "#B69CFF");
        /* the glass bowl, as high as a person */
        const inB = (y, m = 0) => { const v = (y + 0.5 - BY) / (BR - m); return Math.abs(v) < 1 ? (BR - m) * Math.sqrt(1 - v * v) : 0; }, TOP = 47;
        for (let y = TOP; y <= BY + BR; y++) { const w = inB(y); if (w > 0) R(BX - w - 1, y, w * 2 + 3, 1, OUTL); } for (let y = TOP; y < BY + BR; y++) { const w = inB(y, 1); if (w > 0) R(BX - w, y, w * 2 + 1, 1, "#F4FBFF"); }
        const G = rowP(K, (y) => { if (y < TOP) return null; const w = inB(y, 2); return w > 0 ? [BX - w, BX + w + 1] : null; });
        G.vgrad(0, WT, 110, 74, "#D9F2FF", "#B7E1FA", 6); for (let x = 4; x < 102; x++) { const z = Math.round(Math.sin(x * 0.35 + t * 2.4)); G.R(x, WT + z, 1, 2, "#FFFFFF"); G.R(x, WT + z - 1, 1, 1, "#8FC8EE"); }
        for (let i = 0; i < 26; i++) { const x = BX - 34 + ((i * 29) % 68), y = 122 + ((i * 7) % 7); G.R(x, y, 4, 3, ["#FFF3CC", "#E6DEFF", "#DDF7EA", "#FFFFFF"][i % 4]); G.R(x, y + 3, 4, 1, "#C9BFA5"); }
        [[17, 5], [24, 0], [84, 3]].forEach(([x, h], q) => { const p = []; for (let i = 0; i < 9; i++) p.push([x + Math.sin(t * 1.6 + i * 0.7 + q) * (i * 0.35), 122 - i * (3.6 - h * 0.2)]); tube(G, p, 2, "#7FD8AE"); });
        /* the round one tells its story: only bubbles come out */
        const talk = t < ST, near = mov(t, SW, SW1), slap = t > SL, g = Math.sin(t * 5.2), g2 = Math.sin(t * 5.2 + 1.7), bob = Math.round(Math.sin(t * 1.8) * 1.2), rx = RX + near * 3, rf = RF + bob;
        { const o = { d: talk ? Math.round(Math.sin(t * 1.3)) : 2, up: talk ? 1 : 0, e: 0, m: talk ? (Math.floor(t * 7) % 3 ? 3 : 2) : slap ? 5 : 2 }; const cy = agQ(G, 0, rx, rf, SR, o), A = (k, e, h) => armQ(G, 0, rx, rf, SR, k, e, h);
          /* diving mask over the eyes */
          const mx = rx + Math.round(o.d * 1.3), my = cy - 4 - Math.round(o.up * 0.8); G.R(rx - 19, my - 1, 39, 3, "#6C8EF5"); G.rbox(mx - 14, my - 7, 29, 14, "#8FAAF8"); G.rbox(mx - 12, my - 5, 25, 10, "#F4FBFF", "#4E6FD0"); const rd = t > SW1 && t < SL - 0.2 ? Math.round(Math.sin(t * 6) * 1.5) : 0, wd = t > SW1 - 0.1 && !slap ? 1 : 0; [-1, 1].forEach((k) => { const a = mx + k * 6 - 1 + (talk ? 0 : 1) + rd, b = my - 3 - wd; if (slap) { G.R(a - 1, my, 5, 1, OUTL); } else { G.R(a, b, 4, 6 + wd, OUTL); G.P(a, b, "#FFFFFF"); } }); G.R(mx - 8, my - 3, 3, 1, "#FFFFFF");
          G.R(rx - 21, my - 16, 4, 17, OUTL); G.R(rx - 20, my - 15, 2, 15, YLW); G.rbox(rx - 22, my - 18, 6, 4, "#FFE27A");
          if (talk) { const big = t > T1 ? 0.75 : 1; A(-1, [rx - 26, rf - 24 - g2 * 5 * big], [rx - 27 - g * 2, rf - 35 - g * 13 * big]); A(1, [rx + 27, rf - 24 - g * 5 * big], [rx + 28 + g2 * 3, rf - 35 - g2 * 13 * big]); }
          else { const u = mov(t, SL - 0.25, SL1), v = mov(t, ST, SW); A(1, [rx + 25, rf - 17], [rx + 20, rf - 9 - (1 - v) * 16]); A(-1, [lerp(rx - 25, rx - 29, u), lerp(rf - 19, rf - 43, u)], [lerp(rx - 20, rx - 6, u), lerp(rf - 10, cy - 15, u)]); if (slap && t < SL + 0.5) burst1(K, rx - 6, cy - 18, 10, "#4E6FD0", [[-1, -0.6], [-0.2, -1.2], [0.8, -0.9], [-1.2, 0.1]]); }
          /* bubbles rise from the mouth */
          const nb = 9; for (let i = 0; i < nb; i++) { const q = (t * 0.42 + i / nb), p = q % 1, born = t - p / 0.42; if (born < 0.1 || born > ST) continue; const r = Math.round(1 + Math.min(1, p * 4) * (1 + ((i * 5 + Math.floor(q) * 3) % 4))), o1 = Math.min(1, p / 0.16), bx = rx + 7 + o1 * (17 + (i % 3) * 5) + (o1 < 1 ? 0 : Math.sin(p * 9 + i * 2) * 2.5), by = p < 0.16 ? cy + 9 - o1 * 2 : lerp(cy + 7, WT + 6, (p - 0.16) / 0.8); if (p > 0.96) continue; [[r + 1, "#6FA8D6"], [r, "#F6FCFF"]].forEach(([z, c]) => pxDisc(G, Math.round(bx), Math.round(by), z, c)); G.R(Math.round(bx) - 1, Math.round(by) - 1, 2, 1, "#BFE3FA"); }
          if (slap) for (let i = 0; i < 4; i++) { const p = run1(t, SL + 0.1 + i * 0.12, SL + 1.6 + i * 0.12); if (p > 0 && p < 1) { pxDisc(G, Math.round(rx + 8 + i * 5 - p * 4), Math.round(cy - 6 - p * 38), 3, "#6FA8D6"); pxDisc(G, Math.round(rx + 8 + i * 5 - p * 4), Math.round(cy - 6 - p * 38), 2, "#F6FCFF"); } } }
        /* a small fish that has heard it before */
        { const a = t * 0.5 + 1.4, x = BX - 3 + Math.cos(a) * 26, k = Math.sin(a) > 0 ? -1 : 1, y = 116 + Math.sin(t * 1.4) * 1.5; if (Math.sin(a) > -2) { const q = Math.round(x), w = Math.round(Math.sin(t * 8)); poly(G, [[q - k * 5, y], [q - k * 10, y - 4 + w], [q - k * 10, y + 4 + w]], "#B69CFF"); lump(G, [[q, y, 6, 3]], "#CDB8FF"); G.R(q + k * 3 - 1, Math.round(y) - 1, 3, 1, OUTL); } }
        /* the rim and the light on the glass */
        { const w = Math.round(inB(TOP)) + 2; rbox(BX - w - 2, TOP - 4, w * 2 + 5, 5, "#F4FBFF"); R(BX - w, TOP - 3, w * 2, 1, "#FFFFFF"); } [[-36, 70, 12], [-39, 78, 8]].forEach(([a, y, h], i) => { for (let j = 0; j < h; j++) { const w = inB(y + j, 5 + i * 0); R(BX - w, y + j, i ? 1 : 2, 1, "#FFFFFF"); } });
        const light = (Math.floor(t * 5) % 2 && t > PT && t < S3b) ? 1 : 0; rbox(86, 117, 17, 15, "#8F72E8"); R(87, 118, 15, 1, "#E6DEFF"); R(93, 122, 10, 6, OUTL); pxDisc(K, 89, 125, 1, light ? YLW : "#E6DEFF");
        /* the low desk; the square one sits behind it */
        const walk = mov(t, GL, GL1), sx = SX - walk * 26, held = t > UP, A = (k, e, h) => armQ(K, 1, sx, sf, S, k, e, h), sf = SF - Math.round(mov(t, UP - 0.1, UP + 0.2) * 3) - (t > GL && t < GL1 ? Math.round(Math.abs(Math.sin(t * 12)) * 2) : 0), shr = in01(SH, SH1 - 0.3), pnt = in01(PT, PT1);
        const arms = []; { const o = { nl: 1, m: 0, d: 0 }; if (t < SH) Object.assign(o, { d: t > 0.6 ? -2 : 0, up: t > 0.6 ? Math.round(1 + Math.sin(t * 1.4)) : 0, m: 1 }); else if (t < SH1) Object.assign(o, { d: 0, m: 5, up: 1, dy: -Math.round(shr * 0) }); else if (t < S1) Object.assign(o, { d: -2, up: -1, m: 1 }); else if (t < PT1) Object.assign(o, { d: t < S1b ? 1 : -1, up: -2, m: 0 }); else if (t < T2 + 0.6) Object.assign(o, { d: t < T1 + 0.7 ? 2 : 0, up: -2, m: 0 }); else if (t < UP) Object.assign(o, { d: -2, up: -2, m: t > T3 + 0.4 ? 2 : 1, e: t > T3 + 0.4 ? 2 : 0 }); else if (t < GL) Object.assign(o, { d: -1, m: 1, brow: 1 }); else Object.assign(o, { d: -2, m: t > SL1 + 0.5 ? 0 : 1, brow: t > SL1 + 0.5 ? 0 : 1 });
          ell(K, sx, 112, 18, 1, "#D9C8A6"); agQ(K, 1, sx, sf, S, o); }
        poly(K, [[109, 112], [190, 112], [197, 133], [102, 133]], "#F8E9C8"); poly(K, [[111, 113], [189, 113], [194, 131], [105, 131]], "#FDF4DC", null); rbox(102, 133, 96, 5, "#EBCFA3"); R(103, 134, 94, 1, "#FBE9C6"); [107, 187].forEach((x) => rbox(x, 138, 6, 8, "#D9B271"));
        /* three dry sheets */
        const sheet = (x, i, tick, z = 0) => { x = Math.round(x); const y = PY - 11 - z; poly(K, [[x - 11, y], [x + 11, y], [x + 13, y + 18], [x - 13, y + 18]], "#FFFFFF"); [0, 1].forEach((q) => R(x - 8, y + 2 + q * 3, q ? 9 : 14, 1, i === 1 ? (q ? "#7FD8AE" : "#B69CFF") : "#B4BBCB")); if (tick > 0) { const a = [x, y + 1], b = [x + 3, y + 5], c = [x + 11, y - 6]; const u = cl(tick * 2), v = cl(tick * 2 - 1); const p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; seg1(K, a, p, "#2F8F63", 3); if (v > 0) seg1(K, b, [lerp(b[0], c[0], v), lerp(b[1], c[1], v)], "#2F8F63", 3); } };
        const D = clip(K, 100, 0, 200, 150); void D; [[S1, S1b, 0], [S2, S2b, 1], [S3, S3b, 2]].forEach(([a, b, i]) => { if (t < a || (i === 2 && held)) return; const u = 1 - Math.pow(1 - run1(t, a, b), 2), x = lerp(92, PX[i], u); if (x < 113) { const q = clip(K, 103, 0, 200, 150), k = K; void k; poly(q, [[x - 11, PY - 11], [x + 11, PY - 11], [x + 13, PY + 7], [x - 13, PY + 7]], "#FFFFFF"); } else sheet(x, i, i === 0 ? run1(t, T1, T1 + 0.4) : i === 1 ? run1(t, T2, T2 + 0.4) : 0); });
        /* arms over the desk */
        { const dn = (k) => A(k, [sx + k * 20, sf - 13], [sx + k * 14, sf - 1]);
          if (t < SH) { dn(-1); dn(1); } else if (t < SH1) { [-1, 1].forEach((k) => A(k, [sx + k * 20, sf - 13 + shr * 0], [lerp(sx + k * 14, sx + k * 28, shr), lerp(sf - 1, sf - 23, shr)])); if (shr > 0.9) [-1, 1].forEach((k) => R(sx + k * 30 - 1, sf - 27, 3, 2, AQ.l)); }
          else if (t < PT1 + 0.3) { const h = [lerp(sx - 14, 115, pnt), lerp(sf - 1, 109 + Math.sin(t * 7), pnt)]; A(-1, [sx - 21, lerp(sf - 13, sf - 17, pnt)], h); if (pnt > 0.7) { seg1(K, [h[0] - 2, h[1] + 2], [h[0] - 7, h[1] + 6], OUTL, 4); seg1(K, [h[0] - 2, h[1] + 2], [h[0] - 6, h[1] + 5], AQ.l, 2); } dn(1); }
          else if (t < UP - 0.2) { const p = kfE(t, [[PT1 + 0.3, sx + 14, sf - 1], [T1, PX[0], PY - 10], [T1 + 0.2, PX[0] + 3, PY - 6], [T1 + 0.4, PX[0] + 11, PY - 17], [T1 + 0.7, PX[0] + 4, PY - 16], [T2, PX[1], PY - 10], [T2 + 0.2, PX[1] + 3, PY - 6], [T2 + 0.4, PX[1] + 11, PY - 17], [T2 + 0.7, PX[1] + 14, PY - 14], [T3 + 0.3, sx + 14, PY - 12], [30, sx + 14, PY - 12]]), h = [p[0] + 1, p[1] - 6]; pencil(K, [h[0] + 1, h[1] - 7], p); A(1, [sx + 22, sf - 12], h); const v = mov(t, T3 - 0.3, T3 + 0.1); A(-1, [sx - 20, sf - 13], [lerp(sx - 14, PX[2] + 10, v), lerp(sf - 1, PY - 9, v)]); }
          else { /* the third sheet: up, round, against the glass */
            const u = mov(t, UP - 0.2, UP1), v = mov(t, GL, GL1), w = Math.abs(Math.cos(Math.PI * run1(t, TN, TN1))), c = [lerp(lerp(PX[2], 118, u), 92, v), lerp(lerp(PY - 3, 88, u), 82, v)], hw = Math.max(1, 15 * w), hh = lerp(9, 16, u), x0 = Math.round(c[0] - hw), y0 = Math.round(c[1] - hh);
            const back = t > (TN + TN1) / 2 && t < TN1; rbox(x0, y0, Math.round(hw * 2) + 1, Math.round(hh * 2) + 1, "#FFFFFF"); if (w > 0.6 && hh > 12) { [3, 7, 11].forEach((q, i) => { const bad = i === 1; if (!back) { R(x0 + 3, y0 + q + 1, 4, 3, bad ? "#8F72E8" : "#7FD8AE"); R(x0 + 9, y0 + q + 2, Math.round(hw * 2) - 13 - (i === 2 ? 5 : 0), 1, bad ? "#8F72E8" : "#A9AFBF"); } }); }
            const near1 = t > GL1, rp = near1 && t < SL ? Math.floor(t * 4) % 2 : 0; if (rp) [[x0 - 3, y0 + 4], [x0 - 3, y0 + 14]].forEach(([a, b]) => R(a, b, 1, 6, "#FFFFFF")); dn(1); A(-1, [lerp(sx - 21, sx - 20, v), sf - 14], [x0 + Math.round(hw * 2) + 1, c[1] + 7]); } }
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, a = Q("task"), b = Q("diff"), c = Q("test output"); return (t) => { popQ(a, t, S1b, PX[0] - 1, PY + 3.5); popQ(b, t, S2b, PX[1], PY + 3.5); const u = mov(t, UP - 0.2, UP1), v = mov(t, GL, GL1), w = Math.abs(Math.cos(Math.PI * run1(t, TN, TN1))); popQ(c, t, S3b, lerp(lerp(PX[2], 118, u), 92, v), lerp(lerp(PY + 3.5, 97, u), 91, v)); if (w < 0.98) put(c, lerp(PX[2], 118, u) * 4, lerp(PY + 3.5, 97, u) * 4, Math.max(0.02, w), 1); }; });
    },
  };
  SC.scarf = {
    dur: 24.5, still: 23.2,
    build(svg, api) {
      const S = 1.1, SF = 104, XA = 36, XB = 164, MID = 100, N = "ryanS", BY = 119, BW = 13;
      const KN = 5.6, MT = 5.7, KT = 6, KT1 = 6.5, LK = 6.8, PE = 8, PE1 = 9.4, HG = 9.6, HG1 = 10.2, LET = 10.7, L1 = 10.4, RD = 11.2, UN = 12.2, UN1 = 12.8, RW = 12.9, RW1 = 14.1, K2 = 14.4, K3 = 17.2, WK = 17.8, SI = 18.5, SI1 = 18.9, FL = 19.2, FL1 = 20.2, HP = 20.4;
      /* the way of the half scarf: from the needles in the lap, over the edge of the seat, to the middle */
      const way = (k) => { const x = k ? XB : XA, d = k ? -1 : 1; return spline([[x + d * 18, 98], [x + d * 19, 106], [x + d * 24, 115], [x + d * 34, BY], [x + d * 46, BY + 1], [MID, BY]]); };
      const cut = (p, u) => { let L = 0; const l = [0]; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); l.push(L); } const n = l.findIndex((q) => q >= L * u); return p.slice(0, Math.max(2, n < 0 ? p.length : n + 1)); };
      const WA = way(0), WB = way(1), wool = (K, x, y, r, c, d, a = 0) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, r + 1, OUTL); pxDisc(K, x, y, r, c); [-0.5, 0.1, 0.6].forEach((q, i) => { const w = Math.round(r * 0.75 * Math.cos(q)); seg1(K, [x - w, y + r * q + Math.sin(a + i) * 1.5], [x + w, y + r * q - Math.sin(a + i) * 1.5], d, 1); }); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K;
        /* a bright living room */
        K.vgrad(0, 0, 200, 120, "#FFFBEA", "#FFFFFF", 5); for (let x = 10; x < 200; x += 20) R(x, 0, 2, 118, "#FFF6DA"); R(0, 116, 200, 5, "#FFFFFF"); R(0, 121, 200, 30, "#F1E2C6"); R(0, 121, 200, 1, "#CDB88F"); [130, 140].forEach((y) => R(0, y, 200, 1, "#E4D2AE")); winS(K, 8, 8, 50, 38); ell(K, 100, 143, 90, 6, "#CDE6FB"); ell(K, 100, 143, 85, 4, "#E6F3FF");
        /* the person hangs up the card on the wall */
        const X = kf1(t, [[0, 206], [PE, 206], [PE1, 121], [LET + 0.4, 121], [RD, 119], [40, 119]]), hold = t < HG1, cX = lerp(X - 43, 78, hold ? mov(t, HG - 0.3, HG) : 1), cY = lerp(34, 9, hold ? mov(t, HG - 0.3, HG) : 1) , card = (x, y) => { x = Math.round(x); y = Math.round(y); rbox(x, y, 42, 33, "#FFFFFF"); R(x + 1, y + 1, 40, 1, "#F4F7FC"); const D = clip(K, x + 5, y + 18, x + 37, y + 28); for (let i = 0; i < 32; i++) for (let j = 0; j < 10; j++) D.P(x + 5 + i, y + 18 + j, patS(i)); frm(K, x + 4, y + 17, 34, 12, "#8FA0B8"); };
        if (t > PE) { const st = t < PE1 ? ft(t, 1, 8) : 0, Y = 31 - (st === 1 ? 1 : 0), nail = t > HG1; stand(K, N, X, Y + 71, { d: -1, up: t > HG - 0.3 && t < LET ? 2 : -1, step: st }); if ((t > LET && t < RD + 0.4) || (t > K2 && t < SI1)) smile(K, N, X, Y); if (t > SI1) { beam(K, N, X, Y); }
          if (t > HG - 0.3 || nail) card(cX, cY); else card(cX, cY); if (nail || t > HG) { const x = Math.round(cX + 21), y = Math.round(cY) - 1; pxDisc(K, x, y + 1, 2, OUTL); pxDisc(K, x, y + 1, 1, "#8F72E8"); }
          if (t < LET) { const u = mov(t, HG1 + 0.1, LET); arm2(K, N, [X + 5, Y + 46], [lerp(X - 5, X - 1, u), Y + 44], [lerp(cX + 40, X + 1, u), lerp(cY + 22, Y + 60, u)]); } if (t > HG1 && t < HG1 + 0.35) [[cX - 4, 14], [cX - 4, 32], [cX + 46, 8]].forEach(([x, y]) => plus(K, x, y, "#8F72E8")); }
        /* the sofa */
        rbox(6, 74, 188, 44, "#CDB8FF"); R(8, 75, 184, 2, "#F1EBFF"); [68, 132].forEach((x) => { R(x, 78, 1, 24, "#A58BEF"); }); [[37, 88], [100, 86], [163, 88]].forEach(([x, y]) => { R(x - 1, y, 3, 2, "#A58BEF"); });
        rbox(10, 101, 180, 10, "#DCCDFF"); R(12, 102, 176, 1, "#F6F2FF"); [69, 131].forEach((x) => R(x, 102, 1, 8, OUTL)); rbox(12, 110, 176, 22, "#CDB8FF"); R(13, 129, 174, 2, "#A58BEF"); [18, 176].forEach((x) => rbox(x, 131, 7, 8, "#C49A6C")); [[2, 0], [184, 1]].forEach(([x]) => { rbox(x, 88, 15, 46, "#CDB8FF"); lump(K, [[x + 7, 89, 7, 5]], "#DCCDFF"); R(x + 2, 86, 7, 1, "#F6F2FF"); });
        /* the cat between them */
        const catUp = mov(t, SI, SI1), sway = Math.round(Math.sin(t * 2)); if (t < SI) catNap(K, 100, t > KT && t < KT + 0.2 ? 101 : 102, { br: Math.round((1 + Math.sin(t * 2.2)) / 2) }); else cat(K, 100, 103 + Math.round((1 - catUp) * 5), 0.95, { eyes: t < FL1 ? (t < SI1 ? 0 : 2) : 0, d: 0, tail: sway }); if (t < SI && !(t > KT && t < KT + 1)) for (let i = 0; i < 2; i++) { const p = (t * 0.4 + i / 2) % 1; if (p < 0.8) { const x = Math.round(84 - p * 5), y = Math.round(84 - p * 10), z = 2 + Math.round(p * 2); R(x, y, z + 1, 1, "#8E9BB3"); seg1(K, [x + z, y], [x, y + z], "#8E9BB3", 1); R(x, y + z, z + 1, 1, "#8E9BB3"); } }
        /* how far each half is */
        const gA = 0.12 + 0.88 * run1(t, 0, MT), gB1 = 0.12 + 0.88 * run1(t, 0, MT), rw = 1 - run1(t, RW, RW1) * 0.9, gB2 = 0.1 + 0.9 * run1(t, K2, K3), dots = t < K2, gB = t < RW ? gB1 : t < K2 ? rw : gB2, open = mov(t, UN, UN1), kn = t > KT && t < UN1, fly = run1(t, FL, FL1), fast = t > K2 && t < K3, slow = t < MT, work = slow || fast;
        /* balls of wool on the rug */
        { const a = work ? t * (fast ? 9 : 4) : MT * 4; if (t < FL1 + 9) { wool(K, 30, 139, 6, SG, "#4FB085", a); if (dots) wool(K, 170, 139, t > RW ? Math.round(5 + run1(t, RW, RW1) * 3) : 6, "#7FB2F5", "#4E7FD0", a); else wool(K, 170, 139, 6, SG, "#4FB085", a); } if (t < FL) { seg1(K, [30, 133], [XA + 6, 103], "#4FB085", 1); seg1(K, [170, 133], [XB - 6, 103], dots ? "#4E7FD0" : "#4FB085", 1); } }
        /* the two knitters */
        [[0, XA, 1], [1, XB, -1]].forEach(([k, x, d]) => { const sp = fast ? 17 : slow ? 7 : 0, a = sp ? Math.sin(t * sp + k) * 2 : 0, cheer = t > FL1, o = { sit: 1, d: d * 2, up: -1, m: 0 };
          if (slow) Object.assign(o, { up: -2 }); else if (t < LK + 1.3) Object.assign(o, { e: 2, m: 2, up: -1 }); else if (t < PE1) Object.assign(o, { m: 5, up: -1 }); else if (t < RD + 0.6) Object.assign(o, { d: d * 2, up: 3, m: t > L1 ? 2 : 1 }); else if (t < K2) Object.assign(o, { m: 1, up: -2 }); else if (t < K3) Object.assign(o, { up: -2, brow: 0, m: 0 }); else if (t < SI1) Object.assign(o, { e: 0, m: 0 }); else Object.assign(o, { e: 1, m: 3, d }); 
          const hop = cheer ? Math.round(Math.abs(Math.sin(t * 5 + k)) * 2) : fast ? Math.round(Math.abs(Math.sin(t * 9)) * 1) : 0, f = SF - hop; agQ(K, k, x, f, S, o); const A = (s, e, h) => armQ(K, k, x, f, S, s, e, h, { sit: 1 });
          o.A = A; o.a = a; o.f = f; o.x = x; o.dd = d; K["k" + k] = o; });
        /* the scarf */
        const drawHalf = (W, g, pat) => { const p = cut(W, Math.min(1, g)); bandK(K, p, BW, pat); const e = p[p.length - 1], b = p[Math.max(0, p.length - 4)]; if (g < 0.97) { const q = Math.hypot(e[0] - b[0], e[1] - b[1]) || 1, u = [(e[0] - b[0]) / q, (e[1] - b[1]) / q]; for (let j = -5; j <= 5; j += 3) seg1(K, [e[0] + u[0] * 2 - u[1] * j, e[1] + u[1] * 2 + u[0] * j], [e[0] + u[0] * 5 - u[1] * j, e[1] + u[1] * 5 + u[0] * j], OUTL, 1); } };
        const WL = WA.concat(WB.slice().reverse()), LT = WL.reduce((a, p, i) => i ? a + Math.hypot(p[0] - WL[i - 1][0], p[1] - WL[i - 1][1]) : 0, 0), dA = (i) => patS(i), pB = (i) => patS(LT - i);
        if (t >= K3 && t < FL) bandK(K, WL, BW, patS); else if (t < FL) { drawHalf(WA, gA * (t > UN && t < K2 ? 1 - 0.4 * open : t >= K2 && t < K3 ? 0.6 + 0.4 * run1(t, K2, K3) : 1), dA); drawHalf(WB, gB, dots ? patD : pB); }
        /* the knot, as large as the cat */
        if (kn && open < 0.72) { const u = pop(t, KT) * (1 - open), w = t < KT1 + 0.3 ? Math.sin(t * 28) * 1.5 : t > UN - 0.5 ? Math.sin(t * 34) * 2 : 0, cx = 100 + w, cy = 125, s = Math.max(0.15, u); const Z = zoomP(K, Math.round(cx), cy, s), loop = (pts, w1, pat) => bandK(Z, spline(pts), w1, pat);
          loop([[cx - 18, cy + 3], [cx - 24, cy - 8], [cx - 10, cy - 15], [cx + 4, cy - 6], [cx + 10, cy + 8]], 8, patD); loop([[cx + 18, cy + 4], [cx + 25, cy - 6], [cx + 12, cy - 15], [cx - 3, cy - 8], [cx - 9, cy + 9]], 8, dA); loop([[cx - 15, cy - 2], [cx - 14, cy + 11], [cx + 2, cy + 13], [cx + 17, cy + 9], [cx + 14, cy - 3]], 8, patD); loop([[cx - 10, cy - 8], [cx, cy + 2], [cx + 12, cy + 4]], 9, dA); loop([[cx + 8, cy - 9], [cx - 1, cy], [cx - 13, cy + 5]], 8, patD); }
        if (t > KT && t < KT + 0.4) burst1(K, 100, 122, 26, "#6C8EF5", [[-1, -0.8], [-1.1, 0.3], [1, -0.8], [1.1, 0.3]]); if (t > UN1 - 0.1 && t < UN1 + 0.3) burst1(K, 100, 118, 12, "#6C8EF5", [[-0.8, -1], [0, -1.2], [0.8, -1]]);
        /* hands and needles on top of the wool */
        [0, 1].forEach((k) => { const o = K["k" + k], { A, x, f, dd: d, a } = o, nd = (h, s) => { const e = s === d ? [h[0] + s * 8, h[1] - 14 + a] : [h[0] + s * 12, h[1] + 2 - a * 0.5]; seg1(K, [h[0] - s * 5, h[1] + 4], e, OUTL, 4); seg1(K, [h[0] - s * 5, h[1] + 4], e, "#FFFFFF", 2); pxDisc(K, Math.round(e[0]), Math.round(e[1]), 3, OUTL); pxDisc(K, Math.round(e[0]), Math.round(e[1]), 2, "#8F72E8"); };
          if (t < FL) { const c = x + d * 18, h1 = [c - 7, 99 + a], h2 = [c + 7, 99 - a]; A(-1, d > 0 ? [x - 12, f - 4] : [c - 9, f - 9], h1); A(1, d > 0 ? [c + 9, f - 9] : [x + 12, f - 4], h2); nd(h1, -1); nd(h2, 1); pawQ(K, k, h1, S * 0.8); pawQ(K, k, h2, S * 0.8); }
          else { const w = Math.round(Math.sin(t * 9 + k) * 2), v = mov(t, FL, FL + 0.4); [-1, 1].forEach((s) => { const out = s === -d; A(s, [x + s * 21, lerp(f - 7, f - (out ? 22 : 9), v)], [x + s * (out ? 18 : 23), lerp(97, f - (out ? 37 : 20) + s * w, v)]); }); } });
        if (fast) for (let i = 0; i < 3; i++) if ((Math.floor(t * 12) + i) % 3 === 0) { [[XA + 40, 1], [XB - 40, -1]].forEach(([x, k]) => { const y = 84 + i * 6; seg1(K, [x, y], [x + k * 5, y - 1], "#6C8EF5", 1); }); }
        /* it flies up and lands round the neck of the cat */
        if (t >= FL && fly < 1) { const u = io(fly), y = lerp(BY, 83, u), hw = lerp(62, 26, u), d = Math.sin(u * Math.PI) * 5; bandK(K, spline([[100 - hw, y + 16 * u + d], [100 - hw * 0.5, y - d * 0.4], [100, y - d], [100 + hw * 0.5, y - d * 0.4], [100 + hw, y + 16 * u + d]]), 11, patS); }
        if (t >= FL1) { const w = Math.sin(t * 2.2) * 1, b = t < FL1 + 0.3 ? Math.round(Math.sin(run1(t, FL1, FL1 + 0.3) * Math.PI) * 2) : 0, ny = 82 + b; [[-1], [1]].forEach(([k]) => { const p = spline([[100 + k * 12, ny + 1], [100 + k * 22, ny + 12], [100 + k * 28, 102], [100 + k * 31 + w * 0.5, 116], [100 + k * 30 + w, 136]]); bandK(K, p, 11, patS); const e = p[p.length - 1]; for (let j = -5; j <= 5; j += 2) R(Math.round(e[0] + j), 138, 1, 4, j % 4 ? SG : OUTL); }); bandK(K, spline([[84, ny - 3], [91, ny + 3], [100, ny + 5], [109, ny + 3], [116, ny - 3]]), 10, patS);
          if (t > HP && t < HP + 2.4) [[70, 58], [130, 60], [76, 76], [100, 50]].forEach(([x, y], i) => { if ((Math.floor(t * 5) + i) % 3 === 0) plus(K, x, y, "#8F72E8"); }); }
      }, (g) => { const A = mpl(g, "AGENTS.md", { size: 18, fill: "#FFFFFF" }).g; return (t) => popQ(A, t, L1, 99, 18); });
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
