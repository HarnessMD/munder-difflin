/* Bright coded scenes for "Ollama's agent: ask, auto or full?". Vanilla JS, no library.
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
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (o.apr) { R(cx - 7, foot - 18, 15, 12, "#FFFFFF"); R(cx - 7, foot - 7, 15, 1, "#D9DCE4"); R(cx - 4, foot - 12, 9, 1, "#D9DCE4"); } R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* a small picture made of rows, cx its middle, foot its last row, sx and sy its size (sx below 0 turns it round) */
  const spr = (K, rs, pal, cx, foot, sx = 1, sy = 1) => { const n = rs[0].length, w = Math.max(1, Math.round(n * Math.abs(sx))), h = Math.max(1, Math.round(rs.length * sy)), x0 = Math.round(cx - w / 2), y0 = Math.round(foot) - h + 1; for (let j = 0; j < h; j++) { const r = rs[Math.min(rs.length - 1, Math.floor((j + 0.5) / sy))]; for (let i = 0; i < w; i++) { let q = Math.min(n - 1, Math.floor((i + 0.5) / Math.abs(sx))); if (sx < 0) q = n - 1 - q; const c = pal[r[q]]; if (c) K.P(x0 + i, y0 + j, c); } } };
  /* a plain sneaker, no mark on it */
  const SHOE = ["....oooo..........", "...obbbbo.........", "...obbbbwo........", "...obbbbbwo.......", "...obbbbbbwoo.....", "...olbbbbbbbboo...", "...ollbbbbbbbbbo..", "..oollbbbbbbbttto.", "..owwwwwwwwwwwwwo.", "...ooooooooooooo.."], SHP = { o: OUTL, b: "#6C8EF5", l: "#B69CFF", w: "#FFFFFF", t: "#C9D7FF" };
  /* a plain mint coin, lying down */
  const coin = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 2, y - 2, 6, 4, MNT); K.R(x - 1, y - 1, 3, 1, "#D3F6E5"); };
  /* a teapot: x its middle, f its foot, s its size, dir the side of the spout */
  const teapot = (K, x, f, s = 1, dir = -1, C = { Y: "#7FD8AE", H: "#D3F6E5", D: "#5FC296", M: "#A5E8C8" }) => {
    x = Math.round(x); f = Math.round(f); const q = (n) => Math.round(n * s), cy = f - q(9); const { Y, H, D, M } = C;
    const sp = [[x + dir * q(7), cy + q(3)], [x + dir * q(14), cy - q(1)], [x + dir * q(17), cy - q(8)]], hd = [[x - dir * q(8), cy - q(5)], [x - dir * q(16), cy - q(5)], [x - dir * q(16), cy + q(3)], [x - dir * q(8), cy + q(4)]];
    [[OUTL, q(3) + 2], [Y, Math.max(1, q(3))]].forEach(([c, w]) => { for (let i = 0; i < 2; i++) seg1(K, sp[i], sp[i + 1], c, w + (i ? 0 : 1)); }); [[OUTL, q(2) + 2], [D, Math.max(1, q(2))]].forEach(([c, w]) => { for (let i = 0; i < 3; i++) seg1(K, hd[i], hd[i + 1], c, w); });
    ell(K, x, cy, q(12) + 1, q(9) + 1, OUTL); ell(K, x, cy, q(12), q(9), Y); ell(K, x - q(1), cy - q(2), q(9), q(5), M); ell(K, x - q(5), cy - q(4), q(2), q(1), H); K.R(x - q(8), f - q(2), q(16), 1, D); K.R(x - q(8), f, q(16) + 1, 1, OUTL);
    ell(K, x, cy - q(9), q(7) + 1, q(2) + 1, OUTL); ell(K, x, cy - q(9), q(7), q(2), H); pxDisc(K, x, cy - q(12), q(2) + 1, OUTL); pxDisc(K, x, cy - q(12), q(2), Y);
  };
  /* a small office agent, 19 wide and 31 high */
  const mini = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 5, foot - 10], b = to || [cx + k * 9, foot - 6]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    [cx - 5, cx + 1].forEach((x, i) => rbox(x, foot - 5 - (step === i + 1 ? 1 : 0), 5, 5, C.c)); const hi = (q) => q && q[1] < foot - 18; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 6, foot - 13, 13, 10, C.c); R(cx, foot - 30, 1, 4, OUTL); rbox(cx - 2, foot - 32, 5, 4, "#FFCA54"); rbox(cx - 9, foot - 26, 19, 15, C.c); R(cx - 8, foot - 25, 17, 1, C.l); R(cx - 7, foot - 24, 15, 11, "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, foot - 19, OUTL); P(x, foot - 20, OUTL); P(x + 1, foot - 20, OUTL); P(x + 2, foot - 19, OUTL); } else R(x, foot - 21 - up, 2, 3, OUTL); });
    R(cx - 1 + d, foot - 15, 3, 1, OUTL); P(cx - 2 + d, foot - 16, OUTL); P(cx + 2 + d, foot - 16, OUTL); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a heap of n coins, counted: x its middle, f its foot; m, when given, is the widest row, for a cup or a bucket */
  const heap = (K, x, f, n, m) => { if (m) { for (let row = 0, left = n; left > 0; row++) { const c = Math.min(m - (row % 2), left); for (let i = 0; i < c; i++) coin(K, x + (i - (c - 1) / 2) * 5 - 0.5, f - 2 - row * 3); left -= c; } return; } let b = 1; while ((b * (b + 1)) / 2 < n) b++; for (let row = 0, left = n; left > 0 && b - row > 0; row++) { const c = Math.min(b - row, left); for (let i = 0; i < c; i++) coin(K, x + (i - (c - 1) / 2) * 5 - 0.5, f - 2 - row * 3); left -= c; } };
  /* a box with round corners, turned by a: c its middle */
  const turn2 = (c, a) => (x, y) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)];
  const rr = (K, c, w, h, a, r, fill, line = OUTL) => { const q = turn2(c, a), P0 = []; [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([i, j, d]) => { for (let k = 0; k <= 4; k++) { const z = ((d + k * 22.5) * Math.PI) / 180; P0.push(q(i * (w / 2 - r) + Math.cos(z) * r, j * (h / 2 - r) + Math.sin(z) * r)); } }); poly(K, P0, fill, line); };
  /* a soft tube through some points */
  const tube = (K, pts, w, c, l) => { [[OUTL, w + 2], [c, w]].forEach(([k, q]) => { for (let i = 0; i + 1 < pts.length; i++) { seg1(K, pts[i], pts[i + 1], k, q); } }); if (l) for (let i = 0; i + 1 < pts.length; i++) seg1(K, [pts[i][0] - 1, pts[i][1] - Math.floor(w / 4)], [pts[i + 1][0] - 1, pts[i + 1][1] - Math.floor(w / 4)], l, Math.max(1, Math.floor(w / 5))); };
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* a tall stool: x its middle, s the height of its seat, f the floor */
  const stool = (K, x, s, f, w = 13, c = "#C29468") => { const { R, rbox } = K; [-1, 1].forEach((k) => { for (let i = 0; i < 2; i++) seg1(K, [x + k * (w - 4), s + 3], [x + k * (w - 1), f], i ? c : OUTL, i ? 2 : 4); }); for (let y = s + (f - s > 24 ? 16 : 9); y < f - 3; y += 18) { R(x - w + 2, y - 1, w * 2 - 3, 4, OUTL); R(x - w + 2, y, w * 2 - 3, 2, "#DDB98D"); } rbox(x - w, s, w * 2 + 1, 5, "#EBCFA3"); R(x - w + 1, s + 1, w * 2 - 1, 1, "#F8E6C8"); };
  /* a painter that turns the picture round a point: q quarter turns, then mirrored when m is set */
  const turnP = (K, cx, cy, q, m = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { let a = x - cx, b = y - cy, c = w, d = h; for (let i = 0; i < q; i++) { const n = [-(b + d), a, d, c]; a = n[0]; b = n[1]; c = n[2]; d = n[3]; } if (m) a = -(a + c); K.R(cx + a, cy + b, c, d, this.fillStyle); } });
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Ollama's agent: ask, auto or full?", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), FL = 108; hall(K, AW, AH, FL, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        /* the classroom corner: a chalk board with three shapes, a shelf with a globe */
        box(12, 14, 78, 48, "#DDB98D"); box(15, 17, 72, 42, "#A9DEC4"); R(16, 18, 70, 1, "#C9EFDC"); for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; R(Math.round(31 + Math.cos(a) * 8), Math.round(38 + Math.sin(a) * 8), 2, 2, "#FFFFFF"); } [[[43, 46], [59, 46]], [[59, 46], [51, 31]], [[51, 31], [43, 46]]].forEach(([a, b]) => seg1(K, a, b, "#FFFFFF", 2)); [[[66, 31], [80, 31]], [[80, 31], [80, 46]], [[80, 46], [66, 46]], [[66, 46], [66, 31]]].forEach(([a, b]) => seg1(K, a, b, "#FFFFFF", 2)); box(20, 61, 62, 3, "#C29468"); R(28, 59, 7, 2, "#FFFFFF"); R(40, 59, 5, 2, "#FFE08C");
        /* the open door and the one who looks on */
        box(250, 34, 58, 112, "#EBCFA3"); box(255, 39, 48, 107, "#EAF6FF"); K.vgrad(256, 40, 46, 80, "#D6EEFB", "#FFFFFF", 5); R(256, 120, 46, 25, "#E8E4DA"); poly(K, [[302, 39], [316, 33], [316, 154], [302, 146]], "#C29468"); pxDisc(K, 306, 96, 2, "#FFCA54");
        { const n = "angela", x = 261, y = 82; ell(K, x + 18, 145, 17, 2, SHD); fig(K, n, x, y, -1, 0); const sk = tint(n, 8, 10); R(x + 11, y + 25, 16, 6, sk); R(x + 13, y + 28, 9, 2, "#9E5650"); R(x + 9, y + 13, 7, 3, sk); R(x + 9, y + 15, 7, 2, "#A37853"); const up = Math.round((br + 1) * 0.5); R(x + 19, y + 11, 8, 6, sk); R(x + 20, y + 11 - up, 7, 2, "#A37853"); 
          const c = tint(n, 6, 21), q = (a, b) => { seg1(K, a, b, OUTL, 8); seg1(K, a, b, c, 6); }; q([x + 4, y + 45], [x + 3, y + 51]); q([x + 32, y + 45], [x + 33, y + 51]); q([x + 5, y + 52], [x + 31, y + 50]); R(x + 6, y + 49, 24, 1, "#B9B6D2"); seg1(K, [x + 14, y + 53], [x + 22, y + 47], OUTL, 1); hand(K, n, [x + 9, y + 49]); }
        /* the tiny desk under the sheet, with its chair behind */
        ell(K, 153, 147, 70, 3, SHD); [[108, 0], [194, 0]].forEach(([x]) => box(x, 120, 6, 28, "#C29468")); R(114, 138, 80, 3, OUTL); R(114, 139, 80, 1, "#DDB98D");
        /* the small agent behind the desk, twice as proud as it is tall */
        const C = "#8FC3F7", CL = "#DCEEFF", bob = Math.round(br * 0.8), hc = [160, 38 + bob]; rr(K, [160, 66 + bob], 40, 28, 0, 5, C); seg1(K, [160, 18 + bob], [160, 9 + bob], OUTL, 2); pxDisc(K, 160, 7 + bob, 4, OUTL); pxDisc(K, 160, 7 + bob, 3, "#FFCA54"); R(158, 5 + bob, 2, 1, "#FFF3CC");
        [-28, 28].forEach((d) => rbox(hc[0] + d - 3, hc[1] - 7, 7, 16, "#FFCA54")); rr(K, hc, 52, 40, 0, 7, C); R(hc[0] - 20, hc[1] - 18, 40, 2, CL); rr(K, [hc[0], hc[1] + 1], 43, 29, 0, 5, "#FFFFFF");
        { const look2 = t > 2.9 && t < 3.05 ? 9 : 0; [-10, 10].forEach((ex) => { const x = hc[0] + ex, y = hc[1] - 2; if (look2) { R(x - 5, y, 11, 2, OUTL); return; } pxDisc(K, x, y, 7, OUTL); pxDisc(K, x, y, 6, "#EAF4FF"); pxDisc(K, x - 3, y + 1, 3, OUTL); R(x - 4, y - 1, 2, 2, "#FFFFFF"); }); [[-17, -12, 1], [5, -13, -1]].forEach(([a, b]) => R(hc[0] + a, hc[1] + b, 11, 2, OUTL)); const m = [hc[0] + 1, hc[1] + 9]; R(m[0] - 6, m[1], 13, 2, OUTL); R(m[0] - 8, m[1] - 2, 2, 2, OUTL); R(m[0] + 7, m[1] - 2, 2, 2, OUTL); [-19, 15].forEach((d) => R(hc[0] + d, hc[1] + 8, 5, 2, "#CFE2FB")); }
        /* the test paper, as big as a bed sheet, over the whole desk */
        const top = 68, SHT = [[74, top], [236, top], [244, 82], [252, 141], [234, 136], [214, 143], [198, 130], [150, 127], [108, 130], [92, 143], [72, 136], [50, 142], [62, 82]]; poly(K, SHT, "#FFFFFF"); poly(K, [[75, top + 1], [235, top + 1], [242, 82], [64, 82]], "#F4F8FF", null); R(64, 82, 180, 1, "#D5DEEC"); [[[92, 84], [90, 140]], [[214, 84], [216, 140]], [[70, 84], [66, 136]], [[237, 84], [242, 136]]].forEach(([a, b]) => { seg1(K, a, b, "#E4EAF4", 2); });
        [[88, 28], [97, 46], [106, 36], [115, 50], [124, 22]].forEach(([y, w], i) => { pxDisc(K, 78, y + 1, 2, "#C3CBD8"); R(84, y, w, 3, "#C3CBD8"); R(150 + (i % 2) * 6, y, 60 - i * 7, 3, "#C3CBD8"); }); R(92, 73, 70, 4, "#C3CBD8");
        /* the enormous tick, drawn with an enormous pen */
        const s = (Math.sin(w4 * 2) + 1) / 2, a = [84, 94], b = [122, 124], e = [lerp(212, 218, s), lerp(75, 70, s)]; [[OUTL, 17], ["#5FC296", 15], ["#7FD8AE", 13]].forEach(([c, w]) => { seg1(K, a, b, c, w); seg1(K, b, e, c, w); }); seg1(K, [84, 90], [121, 119], "#BFF0D8", 3); seg1(K, [123, 119], [e[0] - 4, e[1] - 3], "#BFF0D8", 3);
        const dx = -0.42, dy = -0.907, at = (k, o = 0) => [e[0] + dx * k - dy * o, e[1] + dy * k + dx * o]; poly(K, [at(0), at(12, 6), at(12, -6)], "#EBCFA3"); poly(K, [at(0), at(4, 2), at(4, -2)], "#3E9A72"); poly(K, [at(12, 6), at(74, 6), at(74, -6), at(12, -6)], "#7FD8AE"); poly(K, [at(13, 4), at(73, 4), at(73, 1), at(13, 1)], "#BFF0D8", null); poly(K, [at(63, 6), at(67, 6), at(67, -6), at(63, -6)], "#FFFFFF"); 
        /* both arms on the pen, the far one under the chin */
        const h1 = at(19), h2 = at(35); tube(K, [[142, 66 + bob], [166, 73 + bob], h1], 7, C, CL); tube(K, [[180, 64 + bob], [194, 58 + bob], h2], 7, C, CL); [h1, h2].forEach((h) => { const q = h.map(Math.round); pxDisc(K, q[0], q[1], 6, OUTL); pxDisc(K, q[0], q[1], 5, CL); });
      });
    },
  };
  /* one cookie: brown with dark chips; b how much is bitten off */
  const cookie = (K, x, y, b = 0) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, 5, OUTL); pxDisc(K, x, y, 4, "#D3A067"); K.R(x - 2, y - 3, 3, 1, "#EBC797"); [[-2, 0], [1, -1], [0, 2], [2, 2]].forEach(([a, c]) => K.R(x + a, y + c, 1, 1, "#6B4A33")); };
  /* a big glass jar: x its middle, f its foot, n how many cookies are in it */
  const jar = (K, x, f, n, sh = 0) => { const { R, rbox } = K; x += sh; rbox(x - 15, f - 31, 31, 31, "#EAF6FF"); const Q = clip(K, x - 14, f - 30, x + 15, f - 1); for (let i = 0; i < n; i++) { const r = Math.floor(i / 3); cookie(Q, x - 9 + (i % 3) * 9 + (r % 2 ? 3 : -1), f - 6 - r * 7); } R(x - 13, f - 28, 2, 24, "#FFFFFF"); R(x - 10, f - 28, 1, 14, "#FFFFFF"); rbox(x - 16, f - 34, 33, 5, "#CFE6F7"); R(x - 14, f - 33, 28, 1, "#FFFFFF"); };
  /* round glasses on an agent: cx, foot and d as in robo */
  const specs = (K, cx, foot, d) => { cx = Math.round(cx); foot = Math.round(foot); [-5, 5].forEach((e) => { for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; K.P(Math.round(cx + e + d + Math.cos(a) * 4), Math.round(foot - 32 + Math.sin(a) * 4), "#5B6ED8"); } }); K.R(cx + d - 1, foot - 33, 3, 1, "#5B6ED8"); };
  SC.jar = {
    dur: 14.6, still: 13.9,
    build(svg, api) {
      const L = { ask: "Ask", auto: "Auto", full: "Full" };
      const F = 142, S1 = 100, CT = 78, X1 = 17, J1 = 41, PX = 41, X2 = 96, J2 = 123, XG = 131, X3 = 161, J3 = 181, PY = 78;
      /* pick, show, nod, eat for each cookie */
      const A = [{ p: 1, s: 1.5, n: 2, e: 2.6 }, { p: 3.1, s: 3.6, n: 4, e: 4.6 }, { p: 11.9, s: 12.4, n: 99, e: 99 }], B = [{ p: 5.2, s: 5.6, n: 6, e: 6.6 }, { p: 7, s: 7.4, n: 7.8, e: 8.4 }, { p: 8.8, s: 9.2, n: 9.6, e: 99, no: 1, ps: 10.3 }], LL2 = 11.1, LR = 11.5, CR = 11.9, DV = 12.1, DE = 12.8;
      const nodAt = (t, a) => (t > a && t < a + 0.55 ? Math.round(Math.abs(Math.sin(((t - a) / 0.55) * Math.PI * 2)) * 2) : 0);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 128, "#FFF6DE", "#FFFDF6", "#F6E8C6"); [[62, 38], [142, 26]].forEach(([x, w]) => { pane(K, x, 8, w, 30); R(x - 3, 38, w + 6, 3, "#DDB98D"); });
        const act = (C0, x, jx, sx) => { const o = { d: 0, up: 0, y: 0, c: null, h: null, eat: 0, side: 1 }; C0.forEach((c) => { if (t >= c.p && t < c.e + 0.35) { const top = [jx - 7, CT - 34], sh = [sx, S1 - 5]; if (t < c.s) { const k = cl((t - c.p) / 0.2), d = mov(t, c.p + 0.25, c.s); o.y = -Math.round(Math.sin(cl((t - c.p) / (c.s - c.p)) * Math.PI) * 12); o.h = t < c.p + 0.2 ? [lerp(x + 13, top[0], k), lerp(S1 - 14, top[1] + 3, k)] : [lerp(top[0], sh[0], d), lerp(top[1] + 3, sh[1], d)]; o.up = 1; o.d = 3; if (t > c.p + 0.18) o.c = o.h; } else if (c.ps && t > c.ps) { const k = mov(t, c.ps, c.ps + 0.4); o.d = -3; o.h = [x + 15, S1 - 12]; o.l = [lerp(x - 13, x - 17, k), lerp(S1 - 10, S1 - 6, k)]; o.lc = 1; o.unsure = 0; } else { const e = mov(t, c.e, c.e + 0.2); o.h = [lerp(sh[0], x + 7, e), lerp(sh[1], S1 - 21, e)]; o.d = 3; o.c = t < c.e + 0.2 ? o.h : null; if (t > c.e) { o.d = 1; o.happy = 1; o.bite = 1; } } } if (t >= c.e + 0.35 && t < c.e + 0.9) { o.happy = 1; } }); return o; };
        const taken = (C0) => C0.filter((c) => t > c.p + 0.18).length, a = act(A, X1, J1, 36), b = act(B, X2, J2, 112);
        /* the counter */
        box(-2, CT + 4, 204, 44, "#F6E2C2"); for (let x = 12; x < SW; x += 22) R(x, CT + 6, 1, 41, "#E6CDA2"); box(-2, CT, 204, 5, "#DDB98D"); R(0, CT + 1, SW, 1, "#F2DDBD"); R(0, 127, SW, 2, SHD);
        /* Full: one long look round, then head first into the jar */
        const inJar = t > DV + 0.25, dk = cl((t - DV) / (DE - DV)), wob = t > DE - 0.2 ? Math.round(Math.sin(t * 16) * (t < DE + 0.5 ? 1 : 0)) : 0;
        if (inJar) { const u = cl((t - DV) / (DE - DV)), y = t < DV + 0.42 ? lerp(42, 32, cl((u - 0.36) / 0.24)) : lerp(18, 39, Math.pow(cl((u - 0.6) / 0.4), 1.5)), x = t < DV + 0.42 ? lerp(166, 171, cl((u - 0.36) / 0.24)) : J3; const kick = Math.floor(t * 7) % 2; if (t < DV + 0.42) robo(turnP(K, Math.round(x), Math.round(y), 1), Math.round(x), Math.round(y) + 20, SK, { happy: 1, aL: [x - 12, y - 6], aR: [x + 12, y - 6] }); else { const Q = clip(K, 0, 0, SW, CT - 3), T = turnP(Q, J3, 0, 2), ft0 = Math.round(y); if (u < 1) robo(T, J3, -ft0 + 1, SK, { happy: 1, step: kick + 1 }); else { [[-8, 0], [3, 1]].forEach(([d, i]) => { const h = kick === i && t < DE + 2.4 ? 2 : 0; rbox(J3 + d - 1, CT - 48 - h, 8, 18, SK.c); rbox(J3 + d - 2, CT - 51 - h, 10, 6, SK.l); }); } } }
        jar(K, J1, CT, 12 - taken(A)); jar(K, J2, CT, 12 - taken(B)); jar(K, J3, CT, 12, wob); 
        if (t > DE - 0.15) { const q = (t - DE + 0.15) * 1.5; [[-13, 34, 166, 134, 30], [13, 40, 194, 136, 26], [-11, 70, 180, 139, 6]].forEach(([dx, vy, gx, gy, vx], i) => { const x0 = J3 + dx, y = CT - 40 - vy * q + 62 * q * q, k = cl(q / 1.7), x = lerp(x0, gx, k); if (y < gy) cookie(K, i === 2 ? lerp(J3 - 16, 164, cl(q * 2)) + (q > 1.6 ? 16 * cl((q - 1.6) * 3) : 0) : i === 1 ? Math.min(193, x0 + 8 * cl(q * 3)) : lerp(x0, 163, cl(q * 2)), y); else cookie(K, i === 1 ? 193 : i === 2 ? 180 : 163, gy); }); for (let i = 0; i < 12; i++) { const vx = (i % 2 ? 1 : -1) * (12 + ((i * 37) % 13)), vy = 30 + ((i * 23) % 30), w = (q * 0.8 + i * 0.13) % 1.2, x = J3 + (i % 2 ? 12 : -12) + vx * w * 0.6, y = CT - 36 - vy * w + 70 * w * w; if (t < DE + 2.6 && y < CT) R(Math.round(x), Math.round(y), 2, 2, i % 3 ? "#D3A067" : "#83603F"); } }
        /* the stools */
        [[X1, S1], [X2, S1], [X3, S1], [XG, 126]].forEach(([x, s]) => { ell(K, x, F + 1, 13, 2, SHD); stool(K, x, s, F + 1, 11); });
        /* Ask: the person beside the jar */
        const pn = A.reduce((s, c) => s + nodAt(t, c.n), 0), toB = t > 10.2 && t < 99, toA = !toB; { const n = "oscar"; ell(K, PX + 18, F, 16, 2, SHD); fig(K, n, PX, PY + pn, t > 10.2 ? 1 : -1, 0); smile(K, n, PX, PY + pn); [[5, 1], [31, 35]].forEach(([p, q]) => armW(K, n, [PX + p, PY + 45], [PX + q, PY + 55])); }
        robo(K, X1, S1 + a.y, SK, { d: a.d, up: a.up, happy: a.happy, aR: a.h || [X1 + 13, S1 - 9] }); if (a.c) cookie(K, a.c[0] + 1, a.c[1] - 4);
        /* Auto: a second agent with round glasses beside the jar */
        const gn = B.reduce((s, c) => s + (c.no ? 0 : nodAt(t, c.n)), 0), no = t > 9.6 && t < 10.4 ? Math.round(Math.sin(((t - 9.6) / 0.8) * Math.PI * 4) * 3) : 0, gd = no || (t > B[0].p && t < 10.6 ? -3 : t > 10.6 ? -3 : 0); robo(K, XG, 126 + gn, LI, { d: gd, up: t > 5.6 && t < 10.4 ? 1 : 0, unsure: t > 9.6 }); specs(K, XG, 126 + gn, gd);
        robo(K, X2, S1 + b.y, SK, { d: b.d, up: b.up, happy: b.happy, aR: b.h || [X2 + 13, S1 - 9], aL: b.l }); if (b.c) cookie(K, b.c[0] + 1, b.c[1] - 4); if (b.lc) cookie(K, b.l[0], b.l[1] - 4);
        /* bites */
        [[A, X1], [B, X2]].forEach(([C0, x]) => C0.forEach((c) => { const q = t - c.e - 0.15; if (q > 0 && q < 0.6) [[-5, 0], [4, 1], [8, 0], [0, 2]].forEach(([d, e], i) => R(x + 4 + Math.round(d * q * 1.6), Math.round(S1 - 22 + q * 26 + e), 1, 1, i % 2 ? "#D3A067" : "#83603F")); }));
        /* Full: before the jump */
        if (!inJar) { const cr = mov(t, CR, DV), j = cl((t - DV) / 0.25); robo(K, X3 + j * 12, S1 + Math.round(cr * 3) - Math.round(j * 24), SK, { d: t > LL2 && t < LR ? -4 : t > LR && t < CR ? 4 : t > CR ? 3 : 0, happy: 0, aR: t > CR ? [X3 + 14 + j * 14, S1 - 27 - j * 30] : undefined, aL: j > 0 ? [X3 + 4, S1 - 60] : undefined }); }
      }, (g) => {
        const W = [[L.ask, J1, MNL], [L.auto, J2, "#E6DEFF"], [L.full, J3, PYL]].map(([s, x, c]) => [mpl(g, s, { size: 25, fill: c }).g, x]); return (t) => W.forEach(([p, x], i) => popPut(p, t, 0.2 + i * 0.2, x * 4 + (i === 2 ? -6 : 0), i === 2 && t > DV - 0.3 ? lerp(116, 42, mov(t, DV - 0.4, DV)) : 116));
      });
    },
  };
  /* a big happy dog seen from the side: x the middle of its body, f the ground.
     dir where the body points, hd where the head points, hy how far the head is lifted, ph the step, tl the tail, eyes and mouth in o */
  const hound = (K0, x, f, o = {}) => {
    const { dir = 1, hd = dir, hy = 0, hx = 0, ph = null, tl = 0, ex = 0, ey = 0, mouth = 0, shut = 0, ears = 0, chest = 0 } = o, U = "#F0CF94", UL = "#FBE9C6", UD = "#D9AE6A", EA = "#A37853"; x = Math.round(x); f = Math.round(f);
    const K = dir < 0 ? turnP(K0, x, 0, 0, 1) : K0, leg = (a, i, far) => { const s = ph === null ? 0 : Math.sin(ph + i * Math.PI) * 6, l = ph === null ? 0 : Math.max(0, Math.cos(ph + i * Math.PI)) * 3, c = far ? UD : U; [[OUTL, 9], [c, 7]].forEach(([q, w]) => { seg1(K, [a, f - 18], [a + s, f - 4 - l], q, w); }); K.rbox(Math.round(a + s) - 4, Math.round(f - 5 - l), 10, 5, far ? U : UL); };
    { const w = Math.sin(tl) * 5, p = spline([[x - 20, f - 30], [x - 30, f - 36], [x - 33 + w * 0.6, f - 46], [x - 28 + w, f - 54]]); [[OUTL, 4], [U, 3]].forEach(([c, r]) => p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), r, c))); pxDisc(K, Math.round(p[p.length - 1][0]), Math.round(p[p.length - 1][1]), 2, UL); }
    leg(x - 10, 1, 1); leg(x + 17, 0, 1);
    const cy = f - 27 - chest; pxDisc(K, x - 14, f - 26, 13, OUTL); pxDisc(K, x + 13, cy, 14 + (chest ? 1 : 0), OUTL); K.R(x - 14, f - 39, 28, 26, OUTL); pxDisc(K, x - 14, f - 26, 12, U); pxDisc(K, x + 13, cy, 13 + (chest ? 1 : 0), U); K.R(x - 14, f - 38, 28, 24, U); K.R(x - 16, f - 37, 26, 2, UL); pxDisc(K, x + 17, cy + 4, 7, UL); K.R(x - 12, f - 16, 24, 2, UD);
    leg(x - 17, 0, 0); leg(x + 11, 1, 0);
    /* neck, collar, head */
    const nk = [x + 17 + hx * 0.5, f - 42 - hy * 0.6], hc = [x + 21 + hx, f - 52 - hy]; [[OUTL, 15], [U, 13]].forEach(([c, w]) => seg1(K, [x + 15, f - 33], nk, c, w)); const col = [x + 17 + Math.round(hx * 0.3), f - 39 - Math.round(hy * 0.4)]; K.rbox(col[0] - 9, col[1] - 2, 18, 5, "#6C8EF5"); pxDisc(K, col[0] + 5, col[1] + 4, 2, "#FFCA54");
    const wx = dir < 0 ? 2 * x - hc[0] : hc[0], H = hd < 0 ? turnP(K0, Math.round(wx), 0, 0, 1) : K0, a = Math.round(wx), b = Math.round(hc[1]);
    H.rbox(a - 11, b - 10, 23, 21, U); H.R(a - 9, b - 9, 18, 2, UL); H.rbox(a + 5, b - 1, 15, 11, UL); H.R(a + 6, b, 6, 9, UL); H.rbox(a + 16, b - 2, 5, 5, OUTL); H.R(a + 17, b - 1, 1, 1, "#8E949E");
    if (shut) H.R(a + 2, b - 3, 5, 1, OUTL); else { H.R(a + 2 + ex, b - 5 + ey, 4, 5, OUTL); H.R(a + 3 + ex, b - 5 + ey, 1, 2, "#FFFFFF"); } H.R(a + 2, b - 9 + (ears ? -1 : 0), 5, 1, EA);
    if (mouth === 1) { H.R(a + 9, b + 6, 9, 1, OUTL); H.R(a + 11, b + 7, 5, 5, OUTL); H.R(a + 12, b + 7, 3, 4, "#F4B6C6"); } else { H.R(a + 8, b + 6, 10, 1, OUTL); H.P(a + 7, b + 5, OUTL); }
    { const e = ears ? -4 : 0; poly(H, [[a - 10, b - 10], [a - 2, b - 10], [a - 3, b + 4 + e], [a - 8, b + 8 + e], [a - 13, b + 2 + e]], EA); H.R(a - 9, b - 8, 3, 6, "#BF9672"); }
    return { collar: [dir < 0 ? 2 * x - col[0] : col[0], col[1]], mouth: [wx + hd * 13, b + 8] };
  };
  /* a small grey brown squirrel; d where it looks */
  const squir = (K0, x, f, d, up = 0) => { x = Math.round(x); f = Math.round(f); const K = d < 0 ? turnP(K0, x, 0, 0, 1) : K0, C = "#A08F80", L2 = "#D8CCC0"; [[-9, -7, 5], [-11, -14, 6], [-8, -20, 4]].forEach(([a, b, r]) => pxDisc(K, x + a, f + b, r + 1, OUTL)); [[-9, -7, 5], [-11, -14, 6], [-8, -20, 4]].forEach(([a, b, r]) => pxDisc(K, x + a, f + b, r, L2)); pxDisc(K, x - 11, f - 14, 3, C); K.rbox(x - 6, f - 13, 11, 13, C); K.R(x + 1, f - 10, 3, 8, L2); K.rbox(x - 3, f - 22 - up, 12, 11, C); K.rbox(x - 2, f - 26 - up, 4, 5, C); K.R(x + 4, f - 18 - up, 2, 3, OUTL); K.R(x + 8, f - 16 - up, 2, 2, OUTL); K.R(x + 3, f - 14 - up, 5, 1, L2); K.R(x + 4, f - 10, 5, 2, OUTL); K.rbox(x - 6, f - 3, 12, 3, C); };
  SC.leash = {
    dur: 14.4, still: 13.8,
    build(svg, api) {
      const L = { you: "you check", same: "the same model checks" };
      const F = 138, W1 = 1.6, Q0 = 1.8, PU = 2.2, HO = 2.7, QF = 3.3, BK = 3.9, SI = 5, GV = 5.6, TK = 6, TN = 6.4, WK = 6.7, WE = 7.9, Q2 = 8.2, S1 = 8.6, S2 = 9.2, S3 = 9.8, ND = 10.4, GO = 11.1, GE = 11.9, LB = 12.3, N = "pam";
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 104, "#BFE6FB", "#F7FDFF", 8); pxDisc(K, 176, 18, 8, "#FFE9A0"); [[96, 16], [140, 30]].forEach(([x, y]) => { [[0, 0, 5], [7, -3, 6], [14, 0, 5]].forEach(([a, b, r]) => pxDisc(K, x + a, y + b, r, "#FFFFFF")); R(x - 3, y + 1, 21, 5, "#FFFFFF"); });
        /* the office at the edge of the park, trees, grass, a path */
        box(-2, 24, 58, 84, "#FFF1D2"); R(-2, 20, 60, 5, "#CDB8E8"); for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) { rbox(4 + i * 13, 31 + j * 12, 9, 8, "#BFE3FA", "#DDB98D"); }
        ell(K, 100, 112, 130, 20, "#CDEFD8"); [[78, 76, 15], [170, 70, 17]].forEach(([x, y, r]) => { box(x - 2, y + 8, 6, 34, "#C29468"); [[-9, 4, r - 5], [9, 3, r - 5], [0, -6, r - 2]].forEach(([a, b, q]) => pxDisc(K, x + a, y + b, q, "#8FDDB8")); [[-5, -8, 5], [6, 0, 4]].forEach(([a, b, q]) => pxDisc(K, x + a, y + b, q, "#BFF0D8")); });
        R(0, 108, SW, 42, "#BDEBCB"); for (let i = 0; i < 22; i++) R((i * 47) % 200, 111 + ((i * 13) % 12), 3, 1, "#8FDDB8"); R(0, 126, SW, 24, "#F3E4C6"); R(0, 126, SW, 1, "#DDC79C"); for (let i = 0; i < 16; i++) R((i * 61 + 9) % 200, 130 + ((i * 7) % 17), 4, 1, "#E2CFA8");
        /* the bench */
        const BX = 6; [BX + 4, BX + 46].forEach((x) => box(x, 98, 4, 40, "#8E949E")); [98, 107].forEach((y) => box(BX, y, 54, 7, "#DDB98D"));
        /* the person */
        const walk = t < W1, bk = t > BK && t < SI - 0.3, sit = t > SI, sd = mov(t, SI - 0.3, SI), lean = mov(t, PU, PU + 0.2) * (1 - mov(t, QF, QF + 0.4)), px = walk ? lerp(-46, 38, t / W1) : t < BK ? 38 + lean * 3 : lerp(38, 15, mov(t, BK, SI - 0.3)), py = 74 + Math.round(sd * 6) + ((walk || bk) && Math.floor(t * 8) % 2 ? -1 : 0), x = Math.round(px), pd = t < BK ? 1 : bk ? -1 : 1, lookUp = t > GO + 0.1;
        box(BX - 1, 124, 56, 5, "#EBCFA3"); /* the tail never covers the face: while the dog is ahead, the person is drawn after it */ const ahead = t < BK + 0.45, who = () => { if (!sit) { ell(K, x + 18, F, 16, 2, SHD); fig(K, N, x, py, pd, 0); } else { ell(K, x + 18, F + 4, 18, 2, SHD); fig(clip(K, 0, 0, SW, py + 50), N, x, py, pd, lookUp ? 1 : t > WK && t < GO ? -1 : 0); [[6], [19]].forEach(([d]) => { rbox(x + d, py + 48, 12, 9, "#474A5E"); box(x + d + 1, py + 56, 9, 5, "#363846"); rbox(x + d - 1, py + 59, 13, 5, "#5B6478"); }); } if (lookUp) { R(x + 10, py + 24, 16, 8, tint(N, 8, 10)); rbox(x + 15, py + 26, 6, 5, "#9E5650", "#9E5650"); } }; if (!ahead) who();
        /* the dog */
        const pull = t > PU && t < QF, run = t > GO && t < GE; let dx, o = { mouth: 1, tl: t * 9 };
        if (walk) { dx = lerp(18, 104, t / W1); o.ph = t * 11; } else if (t < BK + 0.45) { dx = 104 + lean * 14 + (pull && t < HO ? Math.sin(t * 40) * 1 : 0); if (pull && t < HO) { o.ph = t * 20; o.mouth = 0; } if (t > QF + 0.1) { o.hd = -1; o.hx = -4; } if (t > Q0 && t < QF) o.ears = 1; } else if (t < TN) { const m = t < SI; o.dir = -1; if (m) o.ph = t * 11; dx = lerp(104, 92, mov(t, BK + 0.45, SI)); } else if (t < WK) { dx = 92; o.dir = 1; } else if (t < WE) { dx = lerp(92, 112, (t - WK) / (WE - WK)); o.ph = t * 9; o.chest = 2; o.hy = 4; } else if (t < GO) { dx = 112; o.chest = 2; o.hy = 4; } else { dx = lerp(112, 153, Math.pow(cl((t - GO) / (GE - GO)), 1.3)); if (run) { o.ph = t * 24; o.hy = 0; } else o.hy = 2; if (t > LB) { o.hd = -1; o.hx = -4; } }
        const own = t > TK; if (own) o.mouth = 2; if (t > WK && t < Q2) o.shut = 1; if (t > Q2 && t < GO) { if (t < S2) { o.ears = 1; o.ex = 1; o.tl = 0; } else if (t < S3) { o.ey = 3; o.ex = 2; o.hy = 1; o.tl = 0; } else if (t < ND) { o.ey = -2; o.ex = -1; o.hy = 6; o.tl = 0; } else { o.hy = 4 - Math.abs(Math.sin(((t - ND) / 0.6) * Math.PI * 2)) * 7; o.shut = t < ND + 0.6 ? 1 : 0; } }
        const jump = run ? Math.round(Math.abs(Math.sin(t * 12)) * 5) : 0; ell(K, Math.round(dx), F + 1, 28, 3, SHD);
        /* the squirrel behind the dog's plans */
        const q2 = t > Q2 && t < GO + 0.9; if (t > Q0 && t < QF + 0.7) { const k = t < QF ? mov(t, Q0, Q0 + 0.35) : 1 - mov(t, QF, QF + 0.5); squir(K, lerp(212, 180, k), F - 2 - Math.round(Math.abs(Math.sin(k * Math.PI * 2)) * 4), t < QF ? -1 : 1, 0); } if (q2) { const k = t < GO + 0.1 ? mov(t, Q2, Q2 + 0.4) : 1 - mov(t, GO + 0.1, GO + 0.55); squir(K, lerp(212, 180, k), F - 2 - Math.round(Math.abs(Math.sin(k * Math.PI * 2)) * 4), t < GO + 0.1 ? -1 : 1, 0); }
        const D = hound(K, dx, F - jump, o); if (ahead) who();
        /* the lead */
        const rope = (pts) => { pts.forEach((p) => R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 4, 4, OUTL)); pts.forEach((p) => R(Math.round(p[0]), Math.round(p[1]), 2, 2, "#6C8EF5")); }, loop = (c) => { for (let q = 0; q < 2; q++) for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; R(Math.round(c[0] + Math.cos(a) * 4) - (q ? 0 : 1), Math.round(c[1] + Math.sin(a) * 5) - (q ? 0 : 1), q ? 2 : 4, q ? 2 : 4, q ? "#6C8EF5" : OUTL); } };
        let h = null; if (!own) { const g = mov(t, SI + 0.1, GV); h = sit ? [lerp(x + 38, D.mouth[0] - 5, g), lerp(py + 52, D.mouth[1] + 3, g)] : [x + 41 - lean * 2, py + 46 - lean * 3]; const c = D.collar, sag = sit ? 14 * (1 - g * 0.4) : pull ? 0 : 12, c2 = [c[0] + (sit || bk ? 0 : -8), c[1]]; rope(spline([h, [(h[0] + c2[0]) / 2, (h[1] + c2[1]) / 2 + sag], c2])); loop([h[0] + (sit ? 1 : -1), h[1] + 5]); arm2(K, N, [x + 31, py + 45], [(x + 31 + h[0]) / 2 + (sit ? 0 : 2), Math.max(py + 47, (py + 45 + h[1]) / 2 + (sit ? 5 : 3))], h); armW(K, N, [x + 5, py + 45], lean > 0.3 ? [x + 3, py + 53] : [x + 2, py + (sit ? 51 : 55)]); }
        else { const m = D.mouth, c = D.collar, s = o.hd || o.dir || 1, sw = run ? -6 : Math.sin(t * 5) * 1; rope(spline([[c[0] + s * 4, c[1] + 2], [c[0] + s * 9 + sw, c[1] + 15], [m[0] + s * 3 + sw, m[1] + 13], [m[0], m[1]]])); loop([m[0] + s * 4 + (run ? -4 : 0), m[1] + 5]); armW(K, N, [x + 31, py + 45], [x + 34, py + 51]); armW(K, N, [x + 5, py + 45], [x + 2, py + 51]); }
        /* a thought, then a nod */
        if (t > S3 && t < ND) [0, 1, 2].forEach((i) => { if (t > S3 + i * 0.15) { const c = [[158, 76], [165, 73], [174, 69]][i]; pxDisc(K, c[0], c[1], 3 + i, OUTL); pxDisc(K, c[0], c[1], 2 + i, "#FFFFFF"); } });
      }, (g) => {
        const A = mpl(g, L.you, { size: 22, fill: PYL }).g, B = mpl(g, L.same, { size: 20, fill: "#DCE5FF" }).g;
        return (t) => { const ax = lerp(236, 140, mov(t, BK, SI - 0.3)); if (t < TK) popPut(A, t, HO, ax, 262); else { const k = 1 - mov(t, TK, TK + 0.25); see(A, k > 0.05 ? 1 : 0); put(A, ax, 262, k || 0.01, k || 0.01); } popPut(B, t, WK + 0.5, 576, 232); };
      });
    },
  };
  /* a paper slip with grey lines: x its middle, y its top; w wide, h long; wave bends it like a scarf; gone lets it dissolve */
  const slip2 = (K, x, y, w, h, wave, gone = 0, c = "#FFFFFF") => { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) { const o = Math.round(wave ? Math.sin(j * 0.28 + wave) * Math.min(2.4, j * 0.12) : 0), x0 = x - Math.floor(w / 2) + o, ln = j % 5 === 3 && j < h - 2; for (let i = 0; i < w; i++) { const hs = ((i * 73 + j * 151 + i * j * 7) % 97) / 97; if (gone > 0 && hs < gone * 1.05) continue; const edge = i === 0 || i === w - 1 || j === 0 || j === h - 1; K.R(x0 + i, y + j - Math.round(gone * hs * 7), 1, 1, edge ? OUTL : ln && i > 1 && i < w - 2 - (j % 10 === 8 ? 3 : 0) ? "#A9B4C6" : c); } } };
  /* a thumbs up on a mint card */
  const thumb = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 9, y - 10, 19, 20, "#BFF0D8"); K.R(x - 7, y - 8, 15, 1, "#FFFFFF"); K.rbox(x - 6, y - 1, 4, 8, "#6C8EF5"); K.rbox(x - 3, y - 2, 10, 9, "#FFE08C"); K.rbox(x - 2, y - 7, 4, 7, "#FFE08C"); K.R(x - 1, y - 2, 2, 2, "#FFE08C"); [0, 3].forEach((d) => K.R(x + 2, y + d, 4, 1, "#C9962B")); };
  SC.basket = {
    dur: 15, still: 4.9,
    build(svg, api) {
      const L = { cloud: "Ollama Cloud", req: "your request", plan: "the planned action" };
      const W1 = 0.9, W2 = 1.9, P1 = 2.3, W3 = 2.7, W4 = 3.8, P2 = 4.2, U0 = 5.4, U1 = 7, T1 = 7.1, T2 = 7.5, R2 = 8.4, R3 = 8.8, ST = 9, RE = 10.7, TH = 10.9, D0 = 11.4, D1 = 12.6, GN = 11.6, GE = 12.6, GO = 12.9;
      const RX = 121, LOW = 114, HIGH = 47, CX = 173, AX = 27, DT = 115, AF = 134;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 80, "#BFE6FB", "#F3FBFF", 7); pxDisc(K, 20, 18, 8, "#FFE9A0"); [[58, 58]].forEach(([x, y]) => { [[0, 0, 4], [6, -3, 5], [13, 0, 4]].forEach(([a, b, r]) => pxDisc(K, x + a, y + b, r, "#FFFFFF")); R(x - 2, y + 1, 18, 4, "#FFFFFF"); });
        /* the room under the roof */
        K.vgrad(0, 84, SW, 42, "#FFF6DE", "#FFFDF6", 4); for (let x = 6; x < SW; x += 13) R(x, 84, 1, 42, "#F6E8C6"); R(0, 126, SW, 24, "#EBD9BC"); R(0, 126, SW, 1, "#D8C29A"); [134, 143].forEach((y) => R(0, y, SW, 1, "#DCC8A2")); R(0, 84, 104, 2, "#E9D9B4"); R(141, 84, 59, 2, "#E9D9B4"); R(104, 78, 37, 9, "#FFFFFF"); poly(K, [[104, 86], [141, 86], [156, 126], [90, 126]], "#FFFFFF", null);
        /* the roof with its open window */
        [[-2, 105], [140, 64]].forEach(([x, w]) => { box(x, 76, w, 9, "#CDB8E8"); R(x + 1, 77, w - 2, 1, "#E6DEFF"); for (let i = x + 8; i < x + w - 2; i += 11) R(i, 78, 1, 6, "#B8A2D8"); }); box(101, 74, 5, 13, "#FFFFFF"); box(137, 74, 5, 13, "#FFFFFF"); poly(K, [[101, 75], [82, 56], [87, 51], [106, 70]], "#EAF6FF"); 
        /* the cloud with the desk of the reviewer */
        const br = Math.round(Math.sin(t * 1.4) * 0.6), puff = (c, d) => { [[140, 60, 9], [156, 57, 11], [174, 58, 12], [188, 61, 9]].forEach(([x, y, r]) => pxDisc(K, x, y + br, r + d, c)); rbox(134 - d, 58 - d + br, 63 + d * 2, 13 + d * 2, c, c); }; puff(OUTL, 1); puff("#FFFFFF", 0); R(137, 69 + br, 58, 1, "#D5E6F4");
        const stand = mov(t, ST, ST + 0.3) * (1 - mov(t, RE + 0.1, RE + 0.4)), rf = 57 - Math.round(stand * 8) + br, rd1 = t > T2 && t < R2, rd2 = t > ST && t < RE, k1 = (t - T2) / (R2 - T2), k2 = (t - ST - 0.3) / (RE - ST - 0.3), card = t > TH && t < D0;
        /* the mast that carries the rope, and the slips hung on it */
        box(133, 3, 4, 51 + br, "#DDB98D"); box(118, 3, 33, 4, "#DDB98D"); pxDisc(K, RX, 8, 3, OUTL); pxDisc(K, RX, 8, 2, "#8E949E");
        const gone = cl((t - GN) / (GE - GN)), s1 = t > T1 && gone < 1, s2 = t > R2 && gone < 1; const F1 = [144, 9], fin = rd1 ? [152, lerp(13, 22, cl(k1))] : rd2 ? [152, lerp(12, 44, cl(k2))] : card ? [lerp(CX - 16, 134, mov(t, TH, TH + 0.3)), 36] : null;
        /* the reviewer, its glasses, its desk */
        const nod = t > RE && t < RE + 0.5 ? Math.round(Math.abs(Math.sin(((t - RE) / 0.5) * Math.PI * 2)) * 2) : 0, rdx = t > U0 + 0.6 && t < D0 ? -3 : t > D0 && t < D1 + 0.6 ? -4 : 0; robo(K, CX, rf + nod, LI, { d: rdx, up: rd1 || (rd2 && k2 < 0.4) ? 1 : 0, happy: 0, aL: fin || [CX - 15, rf - 15], aR: [CX + 15, rf - 15] }); specs(K, CX, rf + nod, rdx);
        box(156, 41 + br, 41, 4, "#DDB98D"); box(158, 45 + br, 37, 11, "#EBCFA3"); R(176, 45 + br, 1, 11, "#C29468"); [166, 184].forEach((x) => R(x, 50 + br, 4, 1, "#83603F"));
        if (fin && (rd1 || rd2)) { const h = fin.map(Math.round), a = [CX - 9, rf - 15 + nod]; if (h[1] > rf - 28) { seg1(K, a, h, OUTL, 5); seg1(K, a, h, LI.c, 3); } pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, LI.l); }
        /* rope and basket */
        const jerk = (k) => k + Math.sin(k * Math.PI * 8) * 0.022, up = t < U0 ? 0 : t < U1 ? jerk((t - U0) / (U1 - U0)) : t < D0 ? 1 : t < D1 ? 1 - io((t - D0) / (D1 - D0)) : 0, by = Math.round(lerp(LOW, HIGH, up)), sw = Math.round(Math.sin(t * 5) * (t > U0 && t < U1 ? 1 : 0)), bx = RX + sw; seg1(K, [RX, 11], [bx, by - 13], OUTL, 3); seg1(K, [RX, 11], [bx, by - 13], "#EBCFA3", 1);
        [[bx - 11, by], [bx + 11, by]].forEach((q) => { seg1(K, [bx, by - 13], q, OUTL, 1); });
        const w1 = cl((t - W1) / (W2 - W1)), w2 = cl((t - W3) / (W4 - W3)), f1 = mov(t, W2, P1), f2 = mov(t, W4, P2), hx1 = (a, b, k, h) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - Math.sin(k * Math.PI) * h];
        if (t > W2 && t < T1) { const p = hx1([66, DT - 12], [bx - 5, by - 9], f1, 18); slip2(K, p[0], p[1], 11, 16, 0); }
        if (t > W4 && t < R2 && f2 >= 1) slip2(K, bx + 4, by - 8, 10, 14, 0); if (t > W4 && f2 < 1) { const p = hx1([66, DT - 12], [bx + 9, by - 9], f2, 20); slip2(K, p[0], p[1], 10, Math.round(lerp(18, 34, f2)), t * 6); }
        if (t > TH && (t < D0 + 0.05 || true)) { const k = pop(t, TH + 0.25); if (k > 0.3) thumb(K, bx, by - 8); }
        rbox(bx - 13, by, 27, 12, "#DDB98D"); for (let j = 0; j < 2; j++) for (let i = 0; i < 6 - j; i++) R(bx - 11 + i * 4 + (j ? 2 : 0), by + 3 + j * 4, 3, 2, "#C29468"); R(bx - 12, by + 1, 25, 1, "#F2DDBD");
        if (t > W4 && t < R2 && f2 >= 1) { R(bx + 3, by - 8, 10, 3, OUTL); R(bx + 4, by - 7, 8, 3, "#FFFFFF"); slip2(K, bx + 10, by - 5, 10, 34, 1 + t * (t > U0 && t < U1 ? 7 : 1.6)); }
        /* the slips up in the cloud */
        if (s1) { const k = mov(t, T1, T1 + 0.35); slip2(K, lerp(RX - 5, F1[0], k), lerp(HIGH - 9, F1[1], k), 11, 16, 0, gone); } if (s2) { const k = mov(t, R2, R2 + 0.4), h = Math.round(lerp(34, 44, k)); if (k < 1) slip2(K, lerp(RX + 10, F1[0], k), lerp(HIGH - 5, F1[1], k), 11, h, 0, 0); else slip2(K, F1[0], F1[1], 11, h, 0, gone); }
        if (fin && (rd1 || rd2)) { const h = fin.map(Math.round); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, LI.l); }
        /* the agent on the floor, its desk and its laptop */
        const wr = (t > W1 && t < W2) || (t > W3 && t < W4), lay = (t > W2 && t < P1 + 0.1) || (t > W4 && t < P2 + 0.1), job = t > GO, tk = Math.floor(t * 9) % 2, wx = 60 + Math.round(Math.sin(t * 13) * 4), wy = DT - 3 - Math.round(Math.abs(Math.sin(t * 7)) * 2); ell(K, AX, 142, 14, 2, SHD); box(AX - 11, AF, 23, 9, "#EBCFA3"); R(AX - 10, AF + 1, 21, 1, "#F8E6C8"); R(AX - 3, AF + 4, 7, 2, "#A37853"); robo(K, AX, AF, SK, { d: t > U0 && t < D1 ? 3 : wr ? 3 : job ? 3 : t > D0 ? 3 : 2, up: t > U0 && t < D1 - 0.3 ? 2 : wr ? -2 : 0, happy: t > D1 && t < GO + 0.5 ? 1 : 0, aR: job ? [AX + 26 + tk * 5, DT - 4 + tk] : wr ? [wx - 5, wy] : lay ? [AX + 26, DT - 5] : [AX + 16, DT - 2] });
        ell(K, 70, 141, 26, 2, SHD); [[47, 0], [89, 0]].forEach(([x]) => { box(x, DT + 3, 5, 24, "#C29468"); }); box(43, DT, 55, 5, "#DDB98D"); R(44, DT + 1, 53, 1, "#F2DDBD"); R(52, DT + 16, 37, 3, OUTL); R(52, DT + 17, 37, 1, "#DDB98D");
        /* the laptop, its screen towards the agent */
        { const sc = [[77, DT - 19], [96, DT - 19], [92, DT - 1], [73, DT - 1]]; poly(K, sc, "#A7AEBB"); poly(K, [[79, DT - 17], [93, DT - 17], [90, DT - 3], [76, DT - 3]], job ? "#D3F6E5" : "#EAF4FF", null); if (job) for (let i = 0; i < 3; i++) { const l = Math.round(10 * cl((t - GO - i * 0.35) / 0.5)); if (l > 0) R(78 + (2 - i), DT - 15 + i * 4, l, 2, "#5FC296"); } else { R(80, DT - 14, 9, 1, "#C3CBD8"); R(79, DT - 10, 7, 1, "#C3CBD8"); } box(54, DT - 3, 21, 3, "#C9CFDC"); }
        if (wr) { slip2(K, 64, DT - 14, 11, Math.round(lerp(4, 14, t < W2 ? w1 : w2)), 0); const h = [wx - 1, wy - 4]; seg1(K, h, [h[0] + 4, h[1] - 8], OUTL, 3); seg1(K, h, [h[0] + 4, h[1] - 8], "#FFCA54", 1); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, SK.l); }
        if (t > D1 && t < D1 + 0.8) [[-17, -14], [16, -16], [0, -26]].forEach(([a, b], i) => { if (Math.floor(t * 8 + i) % 2) { R(RX + a, LOW + b, 1, 3, "#5FC296"); R(RX + a - 1, LOW + b + 1, 3, 1, "#5FC296"); } });
      }, (g) => {
        const A = mpl(g, L.cloud, { size: 20, fill: "#DCE5FF" }).g, B = mpl(g, L.req, { size: 19, fill: PYL }).g, C = mpl(g, L.plan, { size: 19, fill: MNL }).g;
        const tw = (n, t, s) => { const c = s.find(([a, b]) => t >= a && t < b + 0.2); if (!c) { see(n, 0); put(n, 400, 300, 0.01, 0.01); return; } const [a, b, x, y] = c, k = pop(t, a) * (1 - mov(t, b, b + 0.2)); see(n, k > 0.05 ? 1 : 0); put(n, x, y, k || 0.01, k || 0.01); };
        return (t) => { popPut(A, t, 0.3, 666, 256); tw(B, t, [[P1 + 0.05, U0 - 0.2, 660, 402], [T1 + 0.4, GN - 0.3, 376, 58]]); tw(C, t, [[P2 + 0.05, U0 - 0.2, 668, 494], [R2 + 0.45, GN - 0.3, 318, 122]]); };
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
