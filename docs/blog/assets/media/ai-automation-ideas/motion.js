/* Bright coded scenes for "AI automation ideas". Vanilla JS, no library.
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
  /* SEVERAL ENGINES, ONE OFFICE: five animals from the front. x the middle, f the ground, s the size */
  const YB = "#FFD84A", ELC = "#CFD3EE", ELD = "#AEB4DC", GTC = "#FBF2DF", GTD = "#DCCBA8", HRN = "#B9A98A";
  /* two eyes: e 0 open, 1 happy, 2 wide, 3 shut, 4 the right one shut */
  const eyeA = (K, x, y, g, s, o = {}) => { const { e = 0, d = 0, up = 0 } = o, w = Math.max(2, Math.round(2.4 * s)), h = Math.max(3, Math.round(3.6 * s)); [-1, 1].forEach((k) => { const a = Math.round(x + k * g - w / 2) + Math.round(d), b = Math.round(y - h / 2) - Math.round(up), m = e === 4 ? (k > 0 ? 3 : 2) : e; if (m === 1) { K.R(a, b, w, 1, OUTL); K.P(a - 1, b + 1, OUTL); K.P(a + w, b + 1, OUTL); } else if (m === 3) K.R(a - 1, b + Math.floor(h / 2), w + 2, 1, OUTL); else { if (m === 2) K.rbox(a - 2, b - 2, w + 4, h + 4, "#FFFFFF"); K.R(a, b, w, h, OUTL); K.P(a, b, "#FFFFFF"); } }); };
  const legA = (K, x, f, w, h, c, foot, up) => { x = Math.round(x); K.rbox(x - Math.floor(w / 2), f - h - up, w, h, c); K.rbox(x - Math.floor(w / 2) - 1, f - 4 - up, w + 2, 5, foot); };
  const gooseH = (K, x, y, s, o = {}) => { x = Math.round(x); y = Math.round(y); const r = (v) => Math.round(v * s); lump(K, [[x, y, r(8), r(7)]], "#FFFFFF"); K.R(x - r(4), y - r(6), r(6), 1, "#FFFFFF"); eyeA(K, x, y - r(2), r(4.5), s, o); K.rbox(x - r(4) + Math.round((o.d || 0) * 0.7), y + r(1), r(8) + 1, r(5) + (o.m ? 2 : 0), YB); K.R(x - r(4) + 1 + Math.round((o.d || 0) * 0.7), y + r(3) + (o.m ? 1 : 0), r(8) - 1, 1, "#C79A1E"); };
  const goose = (K, x, f, s, o = {}) => { x = Math.round(x); f = Math.round(f); const r = (v) => Math.round(v * s), { step = 0, hy = 0, nl = 0 } = o; if (!nl) [-6, 6].forEach((a, i) => { const u = step === i + 1 ? r(4) : 0; K.rbox(x + r(a) - 1, f - r(9) - u, 3, r(8), YB); K.rbox(x + r(a) - r(4), f - 3 - u, r(8) + 1, 4, YB); }); lump(K, [[x - r(13), f - r(21), r(4), r(9)], [x + r(13), f - r(21), r(4), r(9)], [x, f - r(20), r(13), r(12)]], "#FFFFFF"); [-13, 13].forEach((a) => { K.R(x + r(a) - 1, f - r(17), 3, 1, "#C9D3E2"); K.R(x + r(a) - 1, f - r(20), 3, 1, "#C9D3E2"); }); K.R(x - r(5), f - r(52) + hy, r(10) + 1, r(24) - hy, OUTL); K.R(x - r(5) + 1, f - r(52) + hy, r(10) - 1, r(26) - hy, "#FFFFFF"); K.R(x + r(3), f - r(48) + hy, 1, r(18), "#DDE4EE"); if (!o.nh) gooseH(K, x, f - r(55) + hy, s, o); };
  const goatH = (K, x, y, s, o = {}) => { x = Math.round(x); y = Math.round(y); const r = (v) => Math.round(v * s), D = Math.round((o.d || 0) * 0.8); [-1, 1].forEach((k) => { const T = spline([[x + k * r(3), y - r(7)], [x + k * r(6), y - r(14)], [x + k * r(11), y - r(18)], [x + k * r(14), y - r(15)]]); tube(K, T, Math.max(2, r(3)), HRN); }); lump(K, [[x - r(14), y - r(1), r(6), r(3)], [x + r(14), y - r(1), r(6), r(3)]], GTC); [-14, 14].forEach((a) => K.R(x + r(a) - r(3), y - r(1), r(6), 1, "#F4C9D4")); poly(K, [[x - r(4) + D, y + r(13)], [x + r(4) + D, y + r(13)], [x + D, y + r(21)]], GTD); lump(K, [[x, y, r(9), r(9)], [x + D, y + r(9), r(7), r(6)]], GTC); K.R(x - r(4), y - r(8), r(8), r(2), GTD); eyeA(K, x, y, r(5), s, o); K.R(x - r(3) + D, y + r(7), 2, 2, "#A98F66"); K.R(x + r(2) + D, y + r(7), 2, 2, "#A98F66"); const c = o.m ? 1 : 0; K.R(x - r(3) + D + (o.ch || 0), y + r(11), r(6), 1 + c, "#8C6B47"); if (!c) { K.P(x - r(3) + D - 1 + (o.ch || 0), y + r(11) - 1, "#8C6B47"); K.P(x + r(3) + D + (o.ch || 0), y + r(11) - 1, "#8C6B47"); } };
  const goat = (K, x, f, s, o = {}) => { x = Math.round(x); f = Math.round(f); const r = (v) => Math.round(v * s), { step = 0, hy = 0, hx = 0, nl = 0 } = o; if (!nl) [-8, 8].forEach((a, i) => legA(K, x + r(a), f, r(7), r(15), GTC, "#8E9BB3", step === i + 1 ? r(4) : 0)); lump(K, [[x, f - r(24), r(15), r(13)]], GTC); [[-9, -16], [6, -14], [-3, -13]].forEach(([a, b]) => K.R(x + r(a), f + r(b), r(5), 1, GTD)); if (!o.nh) goatH(K, x + hx, f - r(45) + hy, s, o); };
  const dogH = (K, x, y, s, o = {}) => { x = Math.round(x); y = Math.round(y); const r = (v) => Math.round(v * s), D = Math.round((o.d || 0) * 0.8), fl = o.fl || 0; lump(K, [[x, y, r(14), r(11)]], DG); K.R(x - r(2), y - r(10), r(4), r(9), DL); [-1, 1].forEach((k) => lump(K, [[x + k * r(14), y + r(3) - fl, r(4), r(10)]], DE)); lump(K, [[x + D, y + r(6), r(8), r(6)]], "#FFFFFF"); if (o.m) K.rbox(x - r(2) + D, y + r(9), r(5), r(6), "#F2A9BC"); K.rbox(x - r(3) + D, y + r(1), r(6) + 1, r(4), OUTL); K.R(x - r(1) + D, y + r(2), 2, 1, "#FFFFFF"); K.R(x - r(4) + D, y + r(8), r(8) + 1, 1, OUTL); eyeA(K, x, y - r(2), r(7), s, o); };
  const dogB = (K, x, f, s, o = {}) => { x = Math.round(x); f = Math.round(f); const r = (v) => Math.round(v * s), { step = 0, hy = 0, nl = 0 } = o; if (!nl) [-10, 10].forEach((a, i) => legA(K, x + r(a), f, r(9), r(15), DG, "#FFFFFF", step === i + 1 ? r(4) : 0)); lump(K, [[x, f - r(25), r(18), r(14)]], DG); lump(K, [[x, f - r(23), r(10), r(11)]], DL); ell(K, x, f - r(23), r(10) + 1, r(11) + 1, DL); if (!o.nh) dogH(K, x, f - r(48) + hy, s, o); };
  const eleF = (K, x, f, s, o = {}) => { x = Math.round(x); f = Math.round(f); const r = (v) => Math.round(v * s), { step = 0, hy = 0, fl = 0 } = o, y = f - r(45) + hy; [-10, 10].forEach((a, i) => { const u = step === i + 1 ? r(4) : 0; K.rbox(x + r(a) - r(6), f - r(15) - u, r(12), r(15) + 1, ELC); [-4, -1, 2].forEach((q) => K.R(x + r(a) + r(q), f - 2 - u, 2, 2, "#FFFFFF")); }); lump(K, [[x, f - r(24), r(19), r(14)]], ELC); [-1, 1].forEach((k) => { lump(K, [[x + k * (r(20) + fl), y - r(1), r(10), r(13)]], ELC); ell(K, x + k * (r(20) + fl), y, r(6), r(9), "#F1DDF0"); }); lump(K, [[x, y, r(14), r(12)]], ELC); K.R(x - r(5), y - r(12), r(3), 2, ELD); K.R(x + r(1), y - r(12), r(3), 2, ELD); const T = spline([[x, y + r(3)], [x, y + r(13)], [x - r(3), y + r(21)], [x - r(9), y + r(22)]]); tube(K, T, r(6), ELC); [7, 11, 15].forEach((q) => K.R(x - r(2), y + r(q), r(4), 1, ELD)); eyeA(K, x, y - r(1), r(7), s, o); [-1, 1].forEach((k) => K.R(x + k * r(10) - 1, y + r(5), 3, 1, "#F2A9BC")); K.R(x + r(5), y + r(7), r(4), 1, OUTL); K.P(x + r(5) + r(4), y + r(7) - 1, OUTL); };
  const torF = (K, x, f, s, o = {}) => { x = Math.round(x); f = Math.round(f); const r = (v) => Math.round(v * s), { step = 0, hy = 0 } = o, G = "#A6E6C8", GD = "#5FC296", y = f - r(32) + hy; { const Y = f - r(16); for (let q = -r(23); q <= r(6); q++) { const w = Math.round(r(24) * Math.sqrt(Math.max(0, 1 - (q < 0 ? (q * q) / (r(23.5) * r(23.5)) : (q * q) / (r(12) * r(12)))))); K.R(x - w - 1, Y + q - (q === -r(23) ? 1 : 0), w * 2 + 3, 1, OUTL); K.R(x - w, Y + q, w * 2 + 1, 1, "#7FD8AE"); } [[-15, -8], [15, -8], [-8, -17], [8, -17], [-19, 0], [19, 0]].forEach(([a, b]) => { ell(K, x + r(a), Y + r(b), r(4), r(3), GD); ell(K, x + r(a), Y + r(b), r(3), r(2), "#BFF0D8"); }); K.R(x - r(22), Y + r(3), r(44), 2, GD); K.R(x - r(21), Y + r(6), r(42) + 1, 1, OUTL); }
    [-13, 13].forEach((a, i) => { const u = step === i + 1 ? r(4) : 0, q = x + r(a); K.rbox(q - r(4), f - r(15) - u, r(8) + 1, r(9), G); K.rbox(q - r(5), f - r(10) - u, r(10) + 1, r(6), "#CDB8FF"); K.R(q - r(4), f - r(9) - u, r(8), 1, "#F1EBFF"); K.R(q - r(5), f - r(4) - u, r(10) + 1, 1, OUTL); [-3, 3].forEach((b) => { pxDisc(K, q + r(b), f - 1 - u, 2, OUTL); K.P(q + r(b), f - 1 - u, YLW); }); }); K.R(x - r(5) - 1, y + r(4), r(10) + 3, r(14), OUTL); K.R(x - r(5), y + r(4), r(10) + 1, r(14), G); lump(K, [[x, y, r(9), r(9)]], G); K.R(x - r(4), y - r(7), r(6), 1, "#E3F8EE"); eyeA(K, x, y - r(1), r(5), s, o); K.R(x - r(3), y + r(5), r(6) + 1, 1, OUTL); K.P(x - r(3) - 1, y + r(5) - 1, OUTL); K.P(x + r(4), y + r(5) - 1, OUTL); [-1, 1].forEach((k) => K.R(x + k * r(7) - 1, y + r(3), 2, 1, "#F2A9BC")); };
  /* a small lunch bag on a string round the neck */
  const lunchB = (K, x, y, c, l, w = 9) => { x = Math.round(x); y = Math.round(y); seg1(K, [x - 4, y + 1], [x - w, y - 9], OUTL, 1); seg1(K, [x + 4, y + 1], [x + w, y - 9], OUTL, 1); K.rbox(x - 6, y, 13, 13, c); K.rbox(x - 6, y, 13, 4, l); K.R(x - 5, y + 11, 11, 1, l); };
  /* an office mug, a plant, a desk lamp: f is the desk top */
  const lampD = (K, x, f, k = 1, c = "#CDB8FF") => { x = Math.round(x); K.rbox(x - 7, f - 3, 15, 3, c); seg1(K, [x, f - 3], [x - k * 5, f - 17], OUTL, 3); seg1(K, [x - k * 5, f - 17], [x + k * 5, f - 27], OUTL, 3); seg1(K, [x, f - 3], [x - k * 5, f - 17], c, 1); seg1(K, [x - k * 5, f - 17], [x + k * 5, f - 27], c, 1); poly(K, [[x + k * 3, f - 32], [x + k * 9, f - 28], [x + k * 13, f - 18], [x - k * 1, f - 23]], c); pxDisc(K, x + k * 8, f - 20, 2, "#FFF3B0"); };
  /* a taller agent for the mirror scene: o.back shows it from behind, o.jk gives it the blue jacket, o.hook leaves the coat hanger in it */
  const JB = "#6C8EF5", JL = "#A9C0FA", JD = "#4E6FD0";
  const tallB = (K, cx, f, s, C, o = {}) => { cx = Math.round(cx); f = Math.round(f); const { R, P, rbox } = K, r = (v) => Math.round(v * s), { d = 0, up = 0, step = 0, e = 0, m = 0, back = 0, jk = 0, hook = 0, hx = 0, dy = 0 } = o, B = f - r(29), H = f - r(50) + Math.round(dy), hw = r(13), hh = r(22), x = cx + Math.round(hx);
    [-6, 6].forEach((a, i) => { const u = step === i + 1 ? r(3) : 0; rbox(cx + r(a) - r(3), f - r(9) - u, r(6) + 1, r(9) + 1, C.c); rbox(cx + r(a) - r(4), f - r(3) - u, r(8) + 1, r(3) + 1, C.l); });
    if (jk) { const q = hook ? 3 : 0; poly(K, [[cx - r(11) - q, B + 1], [cx + r(11) + q, B + 1], [cx + r(12) + q, B + 6], [cx + r(13), f - r(7)], [cx - r(13), f - r(7)], [cx - r(12) - q, B + 6]], JB); R(cx - r(12), f - r(8), r(24) + 1, 1, JD); if (back) { R(cx, B + r(6), 1, r(15), JD); R(cx - r(5), f - r(12), r(10), 1, JD); } else { poly(K, [[cx - r(5), B + 1], [cx + r(5), B + 1], [cx, B + r(11)]], "#FFFFFF"); seg1(K, [cx - r(5), B + 1], [cx, B + r(11)], JL, 2); seg1(K, [cx + r(5), B + 1], [cx, B + r(11)], JL, 2); seg1(K, [cx, B + r(12)], [cx, f - r(8)], JD, 1); [14, 18].forEach((v) => R(cx + 2, B + r(v), 2, 2, YLW)); R(cx - r(10), B + r(12), r(5), 1, JL); } }
    else { rbox(cx - r(11), B, r(22) + 1, r(22), C.c); R(cx - r(11) + 1, B + 1, r(22) - 1, 1, C.l); }
    R(x, H - r(6), 1, r(6) + 1, OUTL); pxDisc(K, x, H - r(6), 3, OUTL); pxDisc(K, x, H - r(6), 2, YLW); [-1, 1].forEach((k) => rbox(k < 0 ? x - hw - r(2) : x + hw, H + r(7), r(3), r(8), YLW)); rbox(x - hw, H, hw * 2 + 1, hh, C.c); R(x - hw + 1, H + 1, hw * 2 - 1, 1, C.l);
    if (back) { [0, 1, 2].forEach((i) => R(x - r(5), H + r(4) + i * 3, r(10) + 1, 1, "rgba(38,34,46,0.22)")); if (jk) { rbox(cx - r(8), B - 2, r(16) + 1, r(5), JL); } if (hook) { const p = spline([[cx, B + 2], [cx, B - r(5)], [cx + r(4), B - r(9)], [cx + r(3), B - r(14)], [cx - r(1), B - r(15)], [cx - r(4), B - r(12)]]); tube(K, p, 2, "#EEF2F8"); } }
    else { rbox(x - hw + 2, H + r(3), hw * 2 - 3, hh - r(6), "#FFFFFF", "#FFFFFF"); eyeA(K, x + d, H + r(9) - up, r(5), s * 1.1, { e }); const my = H + r(15); if (m === 2) rbox(x - 2 + d, my - 2, 5, 5, "#9E5650"); else if (m === 3) { rbox(x - 4 + d, my - 2, 9, 5, "#9E5650"); R(x - 3 + d, my - 1, 7, 1, "#FFFFFF"); } else { R(x - 2 + d, my, 5, 1, OUTL); if (m === 0) { P(x - 3 + d, my - 1, OUTL); P(x + 3 + d, my - 1, OUTL); } } [-1, 1].forEach((k) => R(x + k * r(9) - 1 + d, my - 3, 3, 1, "#F2A9BC")); }
    return H; };
  const armT = (K, cx, f, s, k, e, h, C, jk) => { const q = [Math.round(cx) + k * Math.round(11 * s), Math.round(f) - Math.round(25 * s)]; [[OUTL, 7], [jk ? JB : C.c, 5]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 4, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, C.l); };
  /* a coat hanger: (x, y) is the top of its hook */
  const hangK = (K, x, y, a = 0) => { const q = turn2([x, y], a), L = (p, w, c) => { for (let i = 0; i + 1 < p.length; i++) seg1(K, p[i], p[i + 1], c, w); }, hk = spline([[-4, 4], [-3, 0], [1, -1], [4, 2], [2, 6], [0, 9], [0, 12]].map(([u, v]) => q(u, v))), wd = [q(-16, 21), q(-14, 18), q(0, 12), q(14, 18), q(16, 21)]; L(hk, 4, OUTL); L(hk, 2, "#EEF2F8"); L([q(-15, 22), q(15, 22)], 3, OUTL); L([q(-15, 22), q(15, 22)], 1, "#C9D3E2"); L(wd, 6, OUTL); L(wd, 4, "#EBCFA3"); };
  /* ASK BEFORE YOU ACT: instruments far too large for small agents. k is the side they point to */
  const WD = "#C9A06E", WL = "#EBCFA3", WN = "#7A5A44", GD = "#FFD84A", GL = "#FFF0A8", GK = "#C79A1E";
  const bowA = (K, h, a, n = 24) => { const u = [Math.cos(a), Math.sin(a)], p = [h[0] - u[0] * 3, h[1] - u[1] * 3], q = [h[0] + u[0] * n, h[1] + u[1] * n], v = [-u[1] * 2, u[0] * 2]; seg1(K, p, q, OUTL, 4); seg1(K, [p[0] + v[0], p[1] + v[1]], [q[0] + v[0] * 0.6, q[1] + v[1] * 0.6], OUTL, 2); seg1(K, p, q, WL, 2); };
  /* a violin or a cello along the line from its foot b to its scroll e; w its half width */
  const fiddle = (K, b, e, w) => { const n = Math.hypot(e[0] - b[0], e[1] - b[1]) || 1, u = [(e[0] - b[0]) / n, (e[1] - b[1]) / n], at = (v, s = 0) => [b[0] + u[0] * v - u[1] * s, b[1] + u[1] * v + u[0] * s], L = n * 0.6, A = at(L * 0.28), B = at(L * 0.76); seg1(K, at(L * 0.8), e, OUTL, w > 7 ? 5 : 4); seg1(K, at(L * 0.8), e, WN, w > 7 ? 3 : 2); pxDisc(K, Math.round(e[0]), Math.round(e[1]), w > 7 ? 3 : 2, OUTL); lump(K, [[A[0], A[1], w, w], [B[0], B[1], w * 0.78, w * 0.78], [at(L * 0.5)[0], at(L * 0.5)[1], w * 0.6, w * 0.6]].map((q) => q.map((v) => Math.round(v))), WD); const C = at(L * 0.3, -w * 0.45); K.R(Math.round(C[0]) - 1, Math.round(C[1]) - 1, 2, 2, WL); [-1, 1].forEach((s) => seg1(K, at(L * 0.42, s * w * 0.4), at(L * 0.6, s * w * 0.4), WN, 1)); seg1(K, at(L * 0.12), at(n * 0.95), "#FFFFFF", 1); };
  const cheeks = (K, x, f, s, p = 0) => [-1, 1].forEach((k) => { const a = Math.round(x + k * (8.4 * s + p)), b = Math.round(f - 22.5 * s), r = 2; pxDisc(K, a, b, 3, OUTL); pxDisc(K, a, b, 2, "#FBC9D8"); K.P(a - 1, b - 1, "#FFFFFF"); });
  /* a trumpet from the mouth m to its bell e */
  const trump = (K, m, e, r) => { seg1(K, m, e, OUTL, 5); seg1(K, m, e, GD, 3); const n = Math.hypot(e[0] - m[0], e[1] - m[1]), u = [(e[0] - m[0]) / n, (e[1] - m[1]) / n], c = [m[0] + u[0] * n * 0.5, m[1] + u[1] * n * 0.5]; [-2, 1, 4].forEach((q) => { K.R(Math.round(c[0] + u[0] * q) - 1, Math.round(c[1] + u[1] * q) - 5, 2, 4, OUTL); }); poly(K, [[e[0] - u[0] * 8 - u[1] * 2, e[1] - u[1] * 8 + u[0] * 2], [e[0] - u[1] * r, e[1] + u[0] * r], [e[0] + u[1] * r, e[1] - u[0] * r], [e[0] - u[0] * 8 + u[1] * 2, e[1] - u[1] * 8 - u[0] * 2]], GD); ell(K, Math.round(e[0]), Math.round(e[1]), Math.round(r * 0.6) + 1, r + 1, OUTL); ell(K, Math.round(e[0]), Math.round(e[1]), Math.round(r * 0.6), r, GL); ell(K, Math.round(e[0]), Math.round(e[1]), Math.max(1, Math.round(r * 0.3)), Math.round(r * 0.55), GK); };
  /* a small brass hand bell: (x, y) is the grip, a its swing */
  const bellH = (K, x, y, a = 0, s = 1) => { const q = turn2([x, y], a), p = (u, v) => q(u * s, v * s); seg1(K, p(0, -5), p(0, 4), OUTL, 4); seg1(K, p(0, -4), p(0, 4), WD, 2); const c = p(0, 14.5); pxDisc(K, Math.round(c[0]), Math.round(c[1]), 2, OUTL); poly(K, [p(-2, 4), p(2, 4), p(4, 8), p(5, 11), p(7, 14), p(-7, 14), p(-5, 11), p(-4, 8)], GD); seg1(K, p(-2, 7), p(-3, 11), "#FFFFFF", 1); };
  const ringS = (K, x, y, t, r = 11) => { if (Math.floor(t * 9) % 2) [[-1, -0.5], [-1.1, 0.3], [-0.8, 1.1]].forEach(([a, b]) => seg1(K, [x + a * r, y + b * r], [x + a * (r + 4), y + b * (r + 4)], "#6C8EF5", 2)); };
  /* a chest with three drawers; v says how far each one is open */
  const cabD = (K, x, f, v, c = "#CFE6FB", l = "#F4FAFF") => { K.rbox(x - 13, f - 46, 27, 46, c); K.R(x - 12, f - 45, 25, 1, "#FFFFFF"); const box = (i) => { const y = f - 43 + i * 14, o = v[i] || 0, d = Math.round(o * 6); if (o > 0.05) { K.rbox(x - 11, y, 23, 7, "#6F6A8E"); K.rbox(x - 7, y - Math.round(o * 3), 14, 7, "#FFFFFF"); K.R(x - 5, y + 2 - Math.round(o * 3), 9, 1, "#A9B4C8"); } const g = o > 0.5 ? 1 : 0; K.rbox(x - 11 - g, y + d, 23 + g * 2, 13, l); K.R(x - 3, y + d + 6, 7, 2, OUTL); }; [0, 1, 2].forEach((i) => { if (!(v[i] > 0.05)) box(i); }); [0, 1, 2].forEach((i) => { if (v[i] > 0.05) box(i); }); };
  const stoolD = (K, x, f, c = "#CDB8FF") => { K.rbox(x - 1, f - 8, 3, 8, "#A9B4C8"); K.R(x - 8, f - 1, 17, 2, OUTL); K.rbox(x - 11, f - 11, 23, 4, c); };
  /* a paper plane from the side, k the way it flies; (x, y) its middle */
  const dartP = (K, x, y, k, s, a = 0, c = "#DCE8FA") => { const q = turn2([x, y], a * k), p = (u, v) => q(u * k * s, v * s); poly(K, [p(17, 0), p(-14, 2), p(-9, 8)], c); poly(K, [p(17, 0), p(-16, -7), p(-10, 2)], "#FFFFFF"); seg1(K, p(15, 0), p(-10, 2), "#8E9BB3", 1); };
  /* the caretaker: an old, calm agent in a gray coat */
  const GC = "#C9D0DC", GCL = "#E6EAF1", GCD = "#A9B4C8", CTK = { c: GC, l: "#DDF7EA" };
  const careT = (K, x, f, s, o = {}) => { const H = tallB(K, x, f, s, MA, o), r = (v) => Math.round(v * s), X = Math.round(x), B = Math.round(f) - r(28) + 1, hx = X + Math.round(o.hx || 0), d = o.d || 0; poly(K, [[X - r(11), B], [X + r(11), B], [X + r(13), f - r(5)], [X - r(13), f - r(5)]], GC); K.R(X, B + 2, 1, f - r(6) - B, GCD); [6, 12].forEach((v) => K.R(X + 2, B + r(v), 2, 2, "#FFFFFF")); poly(K, [[X - r(6), B], [X, B + r(6)], [X - r(2), B + r(8)], [X - r(9), B + 1]], GCL); poly(K, [[X + r(6), B], [X, B + r(6)], [X + r(2), B + r(8)], [X + r(9), B + 1]], GCL); K.rbox(X - r(10), f - r(14), r(6), r(5), GCL); [-1, 1].forEach((k) => { K.R(hx + k * r(5) - 3 + d, H + r(4), 6, 2, "#A9B4C8"); }); const m = H + r(13); K.R(hx - 6 + d, m, 5, 3, "#A9B4C8"); K.R(hx + 2 + d, m, 5, 3, "#A9B4C8"); K.R(hx - 1 + d, m, 3, 2, "#A9B4C8"); K.R(hx - 7 + d, m + 2, 2, 2, "#A9B4C8"); K.R(hx + 6 + d, m + 2, 2, 2, "#A9B4C8"); K.R(hx - 2 + d, m + 5, 5, 1, OUTL); K.P(hx - 3 + d, m + 4, OUTL); K.P(hx + 3 + d, m + 4, OUTL); return H; };
  /* a potted plant that leans over by a */
  const potG = (K, x, f, a, j = 0) => { spinB(K, x + (a > 0 ? 6 : -6), f, a, (Q) => { [[-10, -20], [-6, -30], [0, -35], [7, -29], [11, -19]].forEach(([u, v], i) => { seg1(Q, [x, f - 13], [x + u * 0.6, f + v * 0.75], "#3FA57A", 2); lump(Q, [[x + u + Math.round(Math.sin(i * 2 + j) * (j ? 1 : 0)), f + v, 6, 5]], i % 2 ? "#A6E6C8" : "#7FD8AE"); }); poly(Q, [[x - 9, f - 14], [x + 9, f - 14], [x + 6, f], [x - 6, f]], "#8FC3F7"); Q.rbox(x - 10, f - 17, 21, 5, "#CFE6FB"); }); };
  /* a flat shining ring on the floor */
  const ringE = (K, cx, cy, a, b, p, q, c) => { for (let y = -b; y <= b; y++) { const u = Math.round(a * Math.sqrt(1 - (y * y) / (b * b + b))), v = Math.abs(y) > q ? -1 : Math.round(p * Math.sqrt(1 - (y * y) / (q * q + q))); if (v < 0) K.R(cx - u, cy + y, u * 2 + 1, 1, c); else { K.R(cx - u, cy + y, u - v, 1, c); K.R(cx + v + 1, cy + y, u - v, 1, c); } } };
  const sandw = (K, x, y, k = 0) => { x = Math.round(x); y = Math.round(y); if (k) { sandw(clip(K, 0, 0, x + 4, 400), x, y); [[4, -5], [3, -4], [2, -3], [2, -2], [3, -1], [3, 0], [2, 1], [2, 2], [3, 3], [4, 4], [4, 5]].forEach(([a, b]) => K.P(x + a, y + b, OUTL)); return; } K.rbox(x - 8, y - 5, 17, 4, "#F6E3BC"); K.R(x - 7, y - 4, 15, 1, "#FFF6DC"); K.R(x - 9, y - 1, 19, 2, "#7FD8AE"); K.R(x - 8, y + 1, 17, 1, "#FFFFFF"); K.rbox(x - 8, y + 2, 17, 4, "#EBCFA3"); };
  /* AI AUTOMATION IDEAS: the parts of a machine for one spoon of tea */
  const bootL = (K, x, y, c = "#CDB8FF", l = "#F1EBFF") => { x = Math.round(x); y = Math.round(y); poly(K, [[x - 7, y], [x + 4, y], [x + 4, y + 11], [x + 12, y + 14], [x + 15, y + 19], [x + 15, y + 21], [x - 8, y + 21], [x - 8, y + 8]], c); K.rbox(x - 9, y - 1, 15, 5, l); K.R(x - 7, y + 20, 22, 1, OUTL); K.R(x - 8, y + 22, 23, 2, OUTL); [7, 10, 13].forEach((a, i) => K.R(x + 1 + i, y + a, 4, 1, "#FFFFFF")); };
  const fanH = (K, x, y, r, a, f) => { K.rbox(x - 1, y + r - 1, 4, f - y - r - 2, "#A9B4C8"); K.rbox(x - 9, f - 5, 20, 5, "#7FD8AE"); K.R(x - 8, f - 4, 18, 1, "#DDF7EA"); pxDisc(K, x, y, r, OUTL); pxDisc(K, x, y, r - 1, "#EAF6FF"); for (let i = 0; i < 4; i++) { const q = turn2([x, y], a + (i * Math.PI) / 2); poly(K, [q(0, 0), q(r - 5, -4), q(r - 3, 0), q(r - 6, 3)], "#8FC3F7", null); } ring(K, x, y, r - 4, 1, "#C3D3E8"); [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([p, q]) => seg1(K, [x + p * (r - 1), y + q * (r - 1)], [x + p * 3, y + q * 3], "#C3D3E8")); pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, YLW); };
  const craneT = (K, x, f, top, L, Rr, hx, hy) => { const c = "#FFD978"; K.rbox(x - 10, f - 6, 21, 6, "#8FC3F7"); K.R(x - 9, f - 5, 19, 1, "#DCEEFF"); [x - 5, x + 3].forEach((q) => K.rbox(q, top, 3, f - top - 5, c)); for (let y = top + 6, i = 0; y < f - 10; y += 8, i++) seg1(K, [x - 3, y + (i % 2 ? 6 : 0)], [x + 3, y + (i % 2 ? 0 : 6)], OUTL); K.rbox(L, top - 3, Rr - L, 5, c); K.R(L + 1, top - 2, Rr - L - 2, 1, "#FFF3CC"); for (let q = L + 5; q < Rr - 3; q += 6) K.P(q, top, OUTL); seg1(K, [x, top - 13], [L + 3, top - 3], OUTL); seg1(K, [x, top - 13], [Rr - 4, top - 3], OUTL); K.rbox(x - 1, top - 14, 3, 12, c); K.rbox(L - 1, top + 1, 9, 8, "#CDB8FF"); K.rbox(x - 7, top + 1, 14, 11, "#FFFFFF"); K.R(x - 5, top + 3, 10, 5, "#BFE3FA"); seg1(K, [hx, top + 2], [hx, hy], OUTL); K.rbox(hx - 2, top, 5, 4, "#A9B4C8"); };
  const cupH = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); seg1(K, [x, y], [x, y + 3], OUTL); K.rbox(x + 3, y + 5, 4, 5, "#FFFFFF"); K.rbox(x - 5, y + 3, 10, 9, c); K.R(x - 4, y + 4, 8, 1, "#FFFFFF"); };
  const chairO = (K, x, f, s, c = "#8FAAF8", back = 0) => { K.rbox(x - 1, s + 4, 3, f - s - 9, "#A9B4C8"); seg1(K, [x - 9, f - 3], [x, f - 7], OUTL, 3); seg1(K, [x + 9, f - 3], [x, f - 7], OUTL, 3); [x - 10, x, x + 10].forEach((q) => pxDisc(K, q, f - 2, 2, OUTL)); K.rbox(x - 13, s, 27, 5, c); K.R(x - 12, s + 1, 25, 1, "#DCE6FF"); if (back) { K.rbox(x + back * 12 - 1, s - 8, 3, 9, "#A9B4C8"); K.rbox(x + back * 13 - 3, s - 24, 6, 18, c); } };
  /* CATS with a small envelope at the neck; k is the way they walk */
  const FUR = [{ b: "#F6E3BC", s: "#DDC08A", w: "#FFFFFF", n: "#E89BB0" }, { b: "#7C7896", s: "#615D7C", w: "#E9E6F2", n: "#E89BB0" }, { b: "#FFFFFF", s: "#DDE3EE", w: "#FFFFFF", n: "#E89BB0" }, { b: "#D9C3AE", s: "#B99C82", w: "#FFFFFF", n: "#E89BB0" }];
  const envL = (K, x, y, w = 10, h = 7) => { x = Math.round(x - w / 2); y = Math.round(y); K.rbox(x, y, w, h, "#FFFFFF"); seg1(K, [x + 1, y + 1], [x + w / 2 - 0.5, y + h - 3], "#6C8EF5"); seg1(K, [x + w - 2, y + 1], [x + w / 2 - 0.5, y + h - 3], "#6C8EF5"); };
  const catE = (K, x, f, k, C, o = {}) => { x = Math.round(x); f = Math.round(f); const { s = 0, up = 0, env = 1, shut = 0 } = o, T = spline([[x - k * 10, f - 12], [x - k * 16, f - 14], [x - k * 17, f - 21], [x - k * 13, f - 26]]); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 5) % 3 === 2 ? C.s : C.b));
    [[-9, 0], [-4, 1], [4, 1], [9, 0]].forEach(([a, q], i) => { const l = s && Math.floor(s) % 2 === q ? 2 : 0; K.rbox(x + k * a - 2, f - 7 - l, 5, 7, i % 3 ? C.s : C.b); K.R(x + k * a - 1, f - 3 - l, 3, 2, C.w); });
    lump(K, [[x, f - 11, 12, 5]], C.b); [-6, -1, 4].forEach((a) => K.R(x + a, f - 16, 2, 5, C.s)); const hx = x + k * 12, hy = f - 18 - up; [-1, 1].forEach((q) => poly(K, [[hx + q * 8, hy - 3], [hx + q * 7, hy - 12], [hx + q * 2, hy - 7]], C.b)); lump(K, [[hx, hy, 9, 7]], C.b); [-3, 0, 3].forEach((a) => K.R(hx + a, hy - 7, 1, 3, C.s)); ell(K, hx + k, hy + 4, 4, 2, C.w); K.R(hx - 1 + k, hy + 2, 2, 1, C.n); [-5, 3].forEach((a) => { K.R(hx + a + k - 1, hy, 4, 1, OUTL); if (!shut) K.R(hx + a + k, hy, 2, 2, OUTL); }); if (env) { K.R(hx - 5, hy + 8, 10, 1, "#8F72E8"); envL(K, hx, hy + 9); } };
  /* the very long one: x is the middle of its head, L its length to the right. lie 0 to 1 folds its legs away */
  const catL = (K, x, f, L, o = {}) => { x = Math.round(x); f = Math.round(f); const { s = 0, lie = 0, env = 1, shut = 0, tl = 0, hy: hh = 0, purr = 0 } = o, C = CATC, d = Math.round(lie * 7), by = f - 11 + d, e = x + L;
    const T = lie > 0.5 ? spline([[e - 2, by], [e + 7, by + 1], [e + 10, by + 8], [e + 9 + tl, by + 17]]) : spline([[e - 2, by - 1], [e + 6, by - 3], [e + 7, by - 11], [e + 3, by - 16]]); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 5) % 3 === 2 ? C.s : C.b));
    if (lie < 0.6) [[8, 0], [14, 1], [L - 9, 1], [L - 3, 0]].forEach(([a, q], i) => { const l = s && Math.floor(s) % 2 === q ? 2 : 0, h = 7 - d; if (h > 1) { K.rbox(x + a - 2, f - h - l, 5, h, i % 3 ? C.s : C.b); K.R(x + a - 1, f - 3 - l, 3, 2, C.w); } });
    const m = Math.round((x + 6 + e) / 2); { const x0 = x + 5, x1 = e; for (let y = -6 - purr; y <= 6; y++) { const q = Math.round(6 - Math.sqrt(Math.max(0, 42 - y * y))); K.R(x0 + q, by + y, x1 - x0 - q * 2 + 1, 1, OUTL); } for (let y = -5 - purr; y <= 5; y++) { const q = Math.round(6 - Math.sqrt(Math.max(0, 30 - y * y))); K.R(x0 + q + 1, by + y, x1 - x0 - q * 2 - 1, 1, C.b); } } for (let a = 14; a < L - 3; a += 7) K.R(x + a, by - 5 - purr, 3, 6, C.s); void m;
    const hx = x, hy = f - 18 + Math.round(lie * 6) + hh; [-1, 1].forEach((q) => poly(K, [[hx + q * 9, hy - 3], [hx + q * 8, hy - 13], [hx + q * 2, hy - 7]], C.b)); lump(K, [[hx, hy, 10, 7]], C.b); [-3, 0, 3].forEach((a) => K.R(hx + a, hy - 7, 1, 3, C.s)); ell(K, hx - 1, hy + 4, 4, 2, C.w); K.R(hx - 2, hy + 2, 2, 1, C.n); [-7, 2].forEach((a) => { if (shut) { K.R(hx + a, hy + 1, 4, 1, OUTL); K.P(hx + a - 1, hy, OUTL); K.P(hx + a + 4, hy, OUTL); } else { K.R(hx + a, hy - 1, 4, 1, OUTL); K.R(hx + a + 1, hy, 2, 2, OUTL); } }); if (env) { K.R(hx - 5, hy + 8, 10, 1, "#8F72E8"); envL(K, hx, hy + 9); } return [hx, hy]; };
  /* an open cardboard box: first the inside, then the front */
  const boxI = (K, x, w, top) => { poly(K, [[x + 3, top - 7], [x + w - 4, top - 7], [x + w - 9, top - 13], [x + 8, top - 13]], "#F6E3BF"); K.rbox(x, top - 7, w, 12, "#C7A271"); K.R(x + 1, top - 6, w - 2, 1, "#A98758"); };
  const boxF = (K, x, w, top, f) => { K.rbox(x, top, w, f - top, "#EBCFA3"); K.rbox(x + 1, top, w - 2, 6, "#F6E3BF"); K.R(x + 2, f - 2, w - 4, 1, "#D9B988"); };
  /* a clipboard, seen from behind when b is set */
  const clipB = (K, x, y, b) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 6, y - 8, 13, 17, "#A37853"); if (!b) { K.R(x - 4, y - 5, 9, 12, "#FFFFFF"); [0, 3, 6].forEach((q) => K.R(x - 3, y - 3 + q, 7, 1, "#A9B4C8")); } K.rbox(x - 2, y - 10, 5, 4, "#C9D3E4"); };
  /* only the head of a cat, looking out of a box. e: 0 half open, 1 wide, 2 asleep */
  const headC = (K, x, y, C, e = 0, d = 0) => { x = Math.round(x); y = Math.round(y); [-1, 1].forEach((q) => { poly(K, [[x + q * 9, y - 3], [x + q * 8, y - 12], [x + q * 2, y - 7]], C.b); K.R(x + q * 7 - 1, y - 8, 2, 3, "#F2B8C6"); }); lump(K, [[x, y, 9, 7]], C.b); [-3, 0, 3].forEach((a) => K.R(x + a, y - 7, 1, 3, C.s)); ell(K, x + d, y + 4, 4, 2, C.w); K.R(x - 1 + d, y + 2, 2, 1, C.n); [-6, 3].forEach((a) => { const q = x + a + d; if (e === 2) { K.R(q, y + 1, 4, 1, OUTL); K.P(q - 1, y, OUTL); K.P(q + 4, y, OUTL); } else if (e === 1) { K.R(q, y - 3, 4, 5, OUTL); K.R(q + (d > 0 ? 2 : 0), y - 2, 1, 1, "#FFFFFF"); } else { K.R(q - 1, y - 1, 5, 1, OUTL); K.R(q + 1, y, 2, 2, OUTL); } }); };
  /* a balloon on a string: (x, y) its middle, h the point that holds the string */
  const balT = (K, x, y, h, c, l, w = 0) => { x = Math.round(x); y = Math.round(y); const m = [(x + h[0]) / 2 + Math.sin(w) * 2, (y + 15 + h[1]) / 2]; spline([[x, y + 16], m, h]).forEach((p) => K.R(Math.round(p[0]), Math.round(p[1]), 1, 1, "#5F6B85")); poly(K, [[x, y + 12], [x + 3, y + 17], [x - 3, y + 17]], c); ell(K, x, y, 13, 14, OUTL); ell(K, x, y, 12, 13, c); ell(K, x - 5, y - 7, 2, 3, l); };
  /* a pendant lamp that can swing */
  const lampN = (K, x, a) => { const q = turn2([x, 0], a); seg1(K, [x, 0], q(0, 5), OUTL, 1); poly(K, [q(-4, 4), q(4, 4), q(13, 13), q(-13, 13)], "#7FD8AE"); seg1(K, q(-11, 12), q(11, 12), "#FFF3B0", 2); };
  /* the back of an office chair behind a table */
  const chairK = (K, x, y, c, l) => { K.rbox(x - 1, y + 14, 3, 8, "#A9B4C8"); K.rbox(x - 10, y, 21, 16, c); K.R(x - 8, y + 1, 17, 1, l); };
  /* legs that hang in the air */
  const legsF = (K, x, f, s, a, C) => [-1, 1].forEach((k, i) => { const p = [x + k * 5 * s, f - 8 * s], q = [p[0] + Math.sin(a + i * 2.4) * 4, f - 1 - Math.abs(Math.sin(a + i * 2.4)) * 1]; seg1(K, p, q, OUTL, 8); seg1(K, p, q, C.c, 6); });
  /* A BREAKFAST TRAY: v is how full the glass is. e: 0 loose egg, 1 no egg, 2 egg in its cup under a lid; lid lifts it; nap adds a napkin; r rolls the loose egg */
  const COF = "#9A6B48", trayE = (K, x, y, a, o = {}) => { x = Math.round(x); y = Math.round(y); const { v = 1, e = 0, lid = 0, nap = 0, r = 0, st = -1, g = 1 } = o, D = (Q) => { Q.rbox(x - 15, y, 31, 3, "#8FC3F7"); Q.R(x - 14, y, 29, 1, "#DCEEFF"); if (g) { Q.rbox(x - 3, y - 8, 4, 5, "#FFFFFF"); Q.rbox(x - 12, y - 11, 10, 11, "#F4FAFF"); } const h = g ? Math.round(8 * v) : 0; if (h > 0) { Q.R(x - 11, y - 1 - h, 8, h, COF); Q.R(x - 11, y - 1 - h, 8, 1, "#C79C78"); }
    if (e === 0) { ell(Q, x + 6 + r, y - 4, 5, 4, OUTL); ell(Q, x + 6 + r, y - 4, 4, 3, "#FFFFFF"); Q.R(x + 5 + r, y - 6, 2, 1, "#FFF6DC"); } if (e === 2) { ell(Q, x + 6, y - 9, 4, 5, OUTL); ell(Q, x + 6, y - 9, 3, 4, "#FFFFFF"); if (lid > 0.3) { Q.R(x + 4, y - 12, 5, 2, "#FFDF45"); } Q.rbox(x + 2, y - 7, 9, 4, "#A6E6C8"); Q.rbox(x + 5, y - 3, 3, 3, "#A6E6C8"); if (lid <= 0) lidE(Q, x + 6, y - 9); } if (nap) poly(Q, [[x + 10, y], [x + 16, y], [x + 13, y - 9]], "#CDB8FF"); };
    if (a) spinB(K, x, y, a, D); else D(K); if (st >= 0) [0, 1].forEach((i) => { const u = (st / 1.6 + i / 2) % 1; K.R(x - 9 + i * 3 + Math.round(Math.sin(u * 7)), y - 15 - Math.round(u * 6), 1, 3, "#C9D3E4"); }); };
  const lidE = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 1, y - 9, 3, 3, YLW); ell(K, x, y - 3, 5, 4, OUTL); ell(K, x, y - 3, 4, 3, "#B69CFF"); K.R(x - 5, y, 11, 1, OUTL); K.R(x - 4, y - 1, 9, 1, "#E6DEFF"); };
  /* an egg that sits on a head like a cap: (x, y) is the middle of the top of the head */
  const eggCap = (K, x, y) => { x = Math.round(x); y = Math.round(y); for (let j = 0; j < 9; j++) { const w = Math.round(9 * Math.sqrt(1 - ((8 - j) / 9) ** 2)); K.R(x - w - 1, y - 8 + j, w * 2 + 3, 1, OUTL); K.R(x - w, y - 8 + j, w * 2 + 1, 1, "#FFFFFF"); } K.R(x - 3, y - 9, 7, 1, OUTL); [-9, -3, 3, 9].forEach((a) => poly(K, [[x + a - 3, y], [x + a + 3, y], [x + a, y + 3]], "#FFFFFF")); K.R(x - 10, y - 1, 21, 1, "#FFFFFF"); ell(K, x + 3, y - 5, 3, 2, "#FFDF45"); K.R(x + 5, y - 4, 2, 6, "#FFDF45"); };
  /* a small round clock on a ribbon: (x, y) its middle, w how far the ribbon opens, h how high */
  const clockR = (K, x, y, w, h, a = 0) => { x = Math.round(x); y = Math.round(y); [-1, 1].forEach((k) => { seg1(K, [x, y - 5], [x + k * w, y - h], OUTL, 3); seg1(K, [x, y - 5], [x + k * w, y - h], "#7FD8AE", 1); }); [-4, 4].forEach((k) => pxDisc(K, x + k, y - 6, 2, OUTL)); [-4, 4].forEach((k) => pxDisc(K, x + k, y - 6, 1, YLW)); pxDisc(K, x, y, 7, OUTL); pxDisc(K, x, y, 6, YLW); pxDisc(K, x, y, 4, "#FFFFFF"); seg1(K, [x, y], [x + Math.round(Math.sin(a) * 3), y - Math.round(Math.cos(a) * 3)], OUTL); K.R(x, y, 3, 1, OUTL); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 0.5,
    build(svg) {
      return pxHero16(svg, "AI automation ideas", (K, t) => {
        const { R, P, rbox } = K, w = (2 * Math.PI * t) / 4, n = "pamU", F = 142, sw = Math.sin(w);
        /* one long sunny office */
        K.vgrad(0, 0, 320, 116, "#FFF6DA", "#FFFEF8", 6); for (let x = 10; x < 320; x += 20) R(x, 0, 1, 112, "#FBEFCB"); R(0, 112, 320, 5, "#FFFFFF"); R(0, 117, 320, 63, "#EFE0C4"); R(0, 117, 320, 1, "#D8C7A4"); [128, 141, 156].forEach((y) => R(0, y, 320, 1, "#E2CFAA"));
        winS(K, 54, 6, 48, 34); { rbox(214, 6, 56, 34, "#FFFFFF"); K.vgrad(217, 9, 50, 28, "#BFE3FA", "#F4FBFF", 4); cloudS(K, 231, 24); cloudS(K, 254, 18); R(241, 8, 2, 30, "#FFFFFF"); }
        /* a desk, and a shelf full of books */
        const desk = (x, y, z) => { rbox(x + 4, y + 5, z - 8, F - y - 5, "#FFFFFF"); R(x + 6, y + 9, z - 12, 1, "#DDE4EE"); R(x + 6, y + 20, z - 12, 1, "#DDE4EE"); rbox(x, y, z, 5, "#EBCFA3"); R(x + 1, y + 1, z - 2, 1, "#FBE9C6"); };
        desk(2, 98, 52); { rbox(92, 98, 68, F - 98, "#EBCFA3"); [101, 122].forEach((y, j) => { rbox(95, y, 62, 18, "#FFF8E6", "#C9A777"); let x = 97; [4, 5, 3, 6, 4, 5, 4, 3, 5, 6, 4].forEach((b, i) => { if (x + b > 154) return; const h = 11 + ((i * 5 + j * 3) % 5); rbox(x, y + 17 - h, b + 1, h, ["#8FC3F7", "#CDB8FF", "#7FD8AE", "#FFE27A", "#DCEEFF"][(i + j * 2) % 5]); x += b + 1; }); }); }
        /* the gutter on two sticks */
        [[62, 63], [96, 71]].forEach(([x, y]) => { const f = x < 90 ? F : 98; seg1(K, [x, y], [x, f], OUTL, 3); seg1(K, [x, y], [x, f], "#C9D3E4", 1); }); seg1(K, [56, F - 1], [68, F - 1], OUTL, 3);
        { const a = [44, 60], b = [101, 73]; seg1(K, a, b, OUTL, 9); seg1(K, a, b, "#A9CFF5", 7); seg1(K, [a[0], a[1] - 2], [b[0], b[1] - 2], "#5F8CC4", 2); seg1(K, [a[0], a[1] + 1], [b[0], b[1] + 1], "#DCEEFF", 2); }
        /* the boot on its string */
        { const x = 115 + Math.round(sw * 1), y = 65; seg1(K, [115, 0], [x, y], OUTL, 1); rbox(110, -2, 11, 5, "#A9B4C8"); pxDisc(K, x - 1, y, 2, OUTL); bootL(K, x, y); }
        /* the desk fan with a button for the boot */
        rbox(136, 90, 8, 4, "#A9B4C8"); rbox(133, 84, 5, 12, "#7FD8AE"); R(134, 85, 1, 10, "#DDF7EA"); fanH(K, 149, 72, 15, w / 4, 98); [[166, 66, 8], [168, 74, 11], [166, 82, 8]].forEach(([x, y, l], i) => { const o = Math.round((t * 6 + i * 2) % 4); R(x + o, y, l - 4, 1, "#8FC3F7"); });
        /* the toy crane */
        desk(164, 112, 42); { const q = Math.round(sw); craneT(K, 185, 112, 50, 172, 214, 208, 76 + q); rbox(202, 76 + q, 13, 11, "#7FD8AE"); R(203, 77 + q, 11, 1, "#DDF7EA"); R(206, 81 + q, 5, 1, "#3FA57A"); }
        /* the seesaw on a chair */
        chairO(K, 222, F, 119, "#8FAAF8"); poly(K, [[215, 119], [229, 119], [222, 109]], "#FFE27A"); seg1(K, [203, 103], [241, 115], OUTL, 5); seg1(K, [203, 103], [241, 115], "#EBCFA3", 3); potG(zoomP(K, 236, 112, 0.62), 236, 112, 0.02 * sw, 0);
        /* the wheel with three cups */
        { const x = 254, y = 67, r = 18; seg1(K, [x, y], [x, F - 1], OUTL, 5); seg1(K, [x, y], [x, F - 2], "#C9D3E4", 3); rbox(x - 8, F - 4, 17, 4, "#A9B4C8"); ring(K, x, y, r + 1, 4, OUTL); ring(K, x, y, r, 2, "#B69CFF"); const A = [0, 1, 2].map((i) => -Math.PI / 2 + (i * 2 * Math.PI) / 3 + sw * 0.05).map((a) => [x + Math.cos(a) * r, y + Math.sin(a) * r]); A.forEach((h) => { seg1(K, [x, y], h, OUTL, 3); seg1(K, [x, y], h, "#B69CFF", 1); }); A.forEach((h, i) => cupH(K, h[0], h[1], ["#8FC3F7", "#7FD8AE", "#FFE27A"][i])); pxDisc(K, x, y, 4, OUTL); pxDisc(K, x, y, 3, YLW); }
        /* the person behind one small cup of tea */
        const X = 280, DY = 120, Y = DY - 57; bust(clip(K, 0, 0, 320, DY + 2), n, X, Y, { d: -1 }); joyE(K, n, X, Y); beam(K, n, X, Y);
        rbox(268, DY + 5, 56, F - DY - 5, "#FFFFFF"); R(270, DY + 10, 50, 1, "#DDE4EE"); rbox(264, DY, 60, 5, "#EBCFA3"); R(265, DY + 1, 58, 1, "#FBE9C6");
        arm2(K, n, [X + 5, Y + 46], [X + 1, DY - 3], [X + 8, Y + 36]); arm2(K, n, [X + 31, Y + 46], [X + 35, DY - 3], [X + 28, Y + 36]);
        { const c = [X + 17, DY], j = Math.round(Math.sin(w * 2)), e = [260, 94], b = [c[0] - 2 + j, c[1] - 12]; for (let i = 0; i < 2; i++) { const u = (t / 2 + i / 2) % 1; R(c[0] + 1 + i * 4 + Math.round(Math.sin(u * 6)), c[1] - 17 - Math.round(u * 5), 1, 3, "#FFFFFF"); } seg1(K, [254, 68], e, OUTL, 4); seg1(K, [254, 68], e, "#B69CFF", 2); ell(K, c[0], c[1] - 12, 7, 2, OUTL); ell(K, c[0], c[1] - 12, 6, 1, "#EBCB78"); seg1(K, e, b, OUTL, 5); seg1(K, e, b, "#F1F5FC", 3); rbox(c[0] + 6, c[1] - 9, 5, 6, "#FFFFFF"); rbox(c[0] - 7, c[1] - 11, 15, 10, "#7FD8AE"); R(c[0] - 6, c[1] - 10, 13, 1, "#DDF7EA"); rbox(c[0] - 10, c[1] - 2, 21, 3, "#FFFFFF"); pxDisc(K, e[0], e[1], 4, OUTL); pxDisc(K, e[0], e[1], 3, "#F1F5FC"); pxDisc(K, e[0], e[1], 1, OUTL); }
        /* now? */
        { const x = 22, f = 98, s = 0.98, h = [44, 48 + Math.round(sw * 0.8)]; ell(K, x, f, 13, 1, "#D9B988"); botS(K, x, f, s, SK, { na: 1, d: 2, up: 0, oh: 1 }); armB(K, x, f, s, -1, [x - 16, f - 11], [x - 11, f - 7], SK); pxDisc(K, h[0] + 7, h[1] - 2, 7, OUTL); pxDisc(K, h[0] + 7, h[1] - 2, 6, "#FFDF45"); R(h[0] + 4, h[1] - 6, 3, 2, "#FFFFFF"); armB(K, x, f, s, 1, [x + 19, f - 23], h, SK); }
      }, () => () => {});
    },
  };
  SC.catbox = {
    dur: 26, still: 24.4,
    build(svg, api) {
      const N = "phyC", W = 46, BX = [14, 64, 114], TOP = 114, FB = 141, MID = (i) => BX[i] + 23, C0 = [0.6, 2.7, 4.8, 6.9], TO = [0, 0, 1, 2], SX = [27, 47, 71, 150], SPIN = 2.6;
      const LS = 9.4, LR = 10.5, LG = 11.3, LA = 13.2, LD = 13.7, SH = 14.3, AG = 13.9, AG1 = 15.3, CB = 15.4, LK = 16.2, PU = 16.8, PD = 17.8, FL = 18.3, FL1 = 19, UPP = 19.7, PW = 20, PW1 = 21.4, EN = 21.6, EN1 = 22, RD1 = 23.1, SC1 = 23.4, L = 58, HX = 88, PX = 38;
      /* where cat i is: phase, x, ground, way */
      const at = (i, t) => { const a = t - C0[i]; if (a < 0) return null; const x1 = 158, bx = SX[i] + 12 - (TO[i] === 2 ? 6 : 0), w = 0.35 + (x1 - bx) / 62; if (a < 0.9) return { p: 0, x: lerp(204, x1, a / 0.9), f: lerp(106, 111, a / 0.9), s: 1 }; if (a < 1.6) return { p: 1, x: x1, f: 111, s: 0 }; if (a < 1.6 + w) return { p: 2, x: lerp(x1, bx, (a - 1.6) / w), f: 111, s: 1 }; const h = a - 1.6 - w; if (h < 0.55) { const u = h / 0.55; return { p: 3, x: lerp(bx, SX[i], u), f: 111 - Math.sin(u * Math.PI) * 15 + u * 12, s: 0 }; } return { p: 4, x: SX[i], a: h - 0.55 }; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K;
        /* a bright office with an open door */
        K.vgrad(0, 0, 200, 92, "#EAF7FF", "#FFFFFF", 5); winS(K, 64, 6, 78, 42); R(0, 90, 200, 5, "#FFFFFF"); R(0, 89, 200, 1, "#C9DCEB"); R(0, 95, 200, 55, "#F5E9D0"); R(0, 95, 200, 1, "#D8C7A4"); [106, 122, 140].forEach((y) => R(0, y, 200, 1, "#EADBB9"));
        rbox(163, 26, 32, 71, "#FFFFFF"); rbox(166, 29, 26, 68, "#D8F0FF"); { const D = clip(K, 167, 30, 191, 96); K.vgrad(167, 30, 24, 40, "#BFE6FF", "#F6FCFF", 4); D.R(167, 70, 24, 26, "#C9EFD6"); cloudS(D, 182, 44); poly(D, [[174, 74], [184, 74], [194, 96], [162, 96]], "#FFF6DC", null); } R(166, 96, 26, 2, "#F5E9D0"); rbox(191, 27, 6, 71, "#7FD8AE"); R(192, 60, 3, 3, OUTL);
        /* the person at the desk */
        const pw = mov(t, PW, PW1), X = lerp(5, PX, pw), F = lerp(98, 119, pw), walkP = t > PW && t < PW1, Y = Math.round(F) - 71, xP = Math.round(X), front = pw > 0.35;
        const person = () => { const rd = t > EN && t < RD1, sc = t > SC1 - 0.4; const o = { d: t < 1 ? 0 : t < UPP ? (Math.floor(t / 2.1) % 2 || t > LS ? 1 : 0) : walkP ? 1 : rd ? -1 : 1, up: t > UPP ? (rd || sc ? -1 : 0) : 0, step: walkP ? ft(t, 1, 6) : 0 }; stand(clip(K, 0, 0, 200, front ? 125 : 140), N, Math.round(X), Math.round(F), o); if (t > SC1) beam(K, N, Math.round(X), Y); else if (t > UPP) smile(K, N, Math.round(X), Y); if (front) { const lh = [xP + (t > EN1 + 0.4 ? 8 : 1), Y + (t > EN1 + 0.4 ? 56 : 62)]; if (t > EN1 + 0.4) { rbox(xP + 8, Y + 41, 20, 16, "#FFFFFF"); [0, 4, 8].forEach((q) => R(xP + 11, Y + 45 + q, q === 8 ? 8 : 14, 1, "#6C8EF5")); } arm2(K, N, [xP + 5, Y + 46], [xP - 2, Y + 54], lh); if (t < EN - 0.1) arm2(K, N, [xP + 31, Y + 46], [xP + 38, Y + 54], [xP + 37, Y + 62]); } };
        const deskP = () => { rbox(3, 90, 46, 20, "#FFFFFF"); R(5, 94, 42, 1, "#DDE4EE"); rbox(0, 85, 53, 5, "#EBCFA3"); R(0, 86, 52, 1, "#FBE9C6"); teaC(K, 45, 82, "#8FC3F7"); rbox(13, 83, 20, 2, "#FFFFFF"); };
        const armsP = () => { const xx = Math.round(X), a = (k, e, h) => arm2(K, N, [xx + (k < 0 ? 5 : 31), Y + 46], e, h); if (t < UPP) { const w = t < LS && t % 2.1 < 1.3 ? Math.round(Math.sin(t * 14)) : 0; a(-1, [xx - 1, Y + 54], [xx + 7, 82]); a(1, [xx + 37, Y + 54], [xx + 26 + w, 81]); pencil(K, [xx + 30 + w, 71], [xx + 22 + w, 82]); } else if (t < EN) { a(-1, [xx - 2, Y + 54], [xx, Y + 63]); a(1, [xx + 38, Y + 53], [xx + 38, Y + 62]); } };
        if (!front) { person(); deskP(); armsP(); } else deskP();
        /* boxes: the insides */
        BX.forEach((x) => boxI(K, x, W, TOP)); if (front) person();
        const Cc = clip(K, 0, 0, 200, TOP + 1), Dc = clip(K, 0, 0, 191, 150);
        /* the agent with the clipboard: first at the door, then at the long cat */
        const k1 = mov(t, AG, AG + 0.5), k2 = mov(t, AG + 0.5, AG1), ax = lerp(178, 119, k2), af = lerp(140, 112, k1), aw = t > AG && t < AG1, s = 0.86, cur = [0, 1, 2, 3].find((i) => { const q = at(i, t); return q && q.p === 1; }), curL = t > LR && t < LG, ptg = [0, 1, 2, 3].find((i) => { const q = at(i, t); return q && (q.p === 1 && t - C0[i] > 1.25 || q.p === 2); });
        const agent = () => { const rd = cur !== undefined && t - C0[cur] < 1.25 || curL, lk = t > LK && t < PD, end = t > FL1; ell(K, ax, af + 1, 13, 1, "#E2CFAA"); botS(K, ax, af, s, SK, { na: 1, d: end ? -2 : t > CB && t < LK ? 1 : -2, up: t > CB && t < LK ? -1 : end ? 2 : lk ? -1 : rd ? 1 : t > AG1 ? -1 : 1, step: aw ? ft(t, 1, 8) : 0, happy: t > SC1 ? 1 : 0, unsure: t > LG + 1.8 && t < FL ? 1 : 0 });
          if (t < FL - 0.3) { const c = [ax + 11, af - 14 - (t > CB && t < LK ? 3 : 0)]; clipB(K, c[0], c[1]); armB(K, ax, af, s, 1, [ax + 14, af - 9], [c[0] + 1, c[1] + 5], SK); }
          if (t < FL - 0.3) { const p = ptg !== undefined ? 1 : 0, u = mov(t, PU, PU + 0.4) * (1 - mov(t, PU + 0.7, PD - 0.05)); let e = [ax - 13, af - 11], h = [ax - 11, af - 6]; if (p) { e = [ax - 15, af - 17]; h = [ax - 24, af - 24]; } if (u > 0) { e = [lerp(ax - 13, ax - 16, u), lerp(af - 11, af - 18, u)]; h = [lerp(ax - 11, ax - 20, u), lerp(af - 6, af - 23, u)]; } armB(K, ax, af, s, -1, e, h, SK); } };
        if (af < 118) agent();
        /* cats on their way, and cats in boxes */
        const seen = t > LA - 0.6 && t < SH + 0.8;
        const inBox = (i, q) => { if (i === 2 && q.a < SPIN) { const n = Math.floor(q.a / (SPIN / 10)), k = n % 2 ? 1 : -1; catE(Cc, SX[i] + 14 - k * 3, 121 - (q.a % (SPIN / 10) < 0.09 ? 1 : 0), k, FUR[i], { env: 0, s: n }); return; } const a = i === 2 ? q.a - SPIN : q.a, u = Math.min(1, a / 0.3); headC(Cc, SX[i], Math.round(118 - 10 * u), FUR[i], seen ? 1 : a < 1.3 ? 0 : 2, seen ? (SX[i] < 100 ? 1 : -1) : 0); };
        const Q = [0, 1, 2, 3].map((i) => at(i, t)); Q.forEach((q, i) => { if (q && q.p === 4) inBox(i, q); }); Q.forEach((q, i) => { if (q && q.p < 4) catE(q.p === 3 ? clip(K, 0, 0, 200, q.f > 111 ? TOP + 1 : 200) : Dc, q.x, q.f, -1, FUR[i], { s: q.s ? 1 + Math.floor(t * 9) : 0, up: q.p === 1 ? 2 : 0 }); });
        if (t > LS) { const x = t < LR ? lerp(204, 152, run1(t, LS, LR)) : t < LG ? 152 : lerp(152, HX, run1(t, LG, LA)), u = run1(t, LA, LD), f = 110 - Math.sin(u * Math.PI) * 14 + mov(t, LA, LD) * 2, lie = mov(t, LD - 0.15, SH), wk = t < LR || (t > LG && t < LA), tk = t > EN1 - 0.1, pr = t > SC1 ? Math.round(Math.max(0, Math.sin(t * 7)) * 0.7) : t > SH ? Math.round(Math.max(0, Math.sin(t * 2.2)) * 0.6) : 0; catL(t < LA ? Dc : K, x, f, L, { s: wk ? 1 + Math.floor(t * 9) : 0, lie, shut: t > SH ? 1 : 0, env: tk ? 0 : t < LA || lie < 0.4 ? 1 : 0, hy: pr, tl: Math.round(Math.sin(t * 2) * 1.2) }); }
        /* the front of the boxes, and what hangs over it */
        BX.forEach((x) => boxF(K, x, W, TOP, FB)); if (t > LD) { const u = mov(t, LD, SH); [HX - 10, HX + 8].forEach((x) => { rbox(x - 3, TOP - 3, 7, 3 + Math.round(6 * u), CATC.b); R(x - 2, TOP - 1 + Math.round(4 * u), 5, 2, "#FFFFFF"); }); if (t < EN1 - 0.1 && u > 0.4) { R(HX - 5, 108, 10, 1, "#8F72E8"); envL(K, HX, 109); } }
        if (af >= 118) agent();
        /* the flag on the cat */
        if (t > FL - 0.3) { const u = mov(t, FL, FL1), fx = lerp(ax + 17, 138, u), fy = lerp(94, 100, u) - Math.sin(u * Math.PI) * 5, top = fy - 37; if (t > FL1 - 0.1) rbox(134, 97, 9, 4, "#8F72E8"); seg1(K, [fx, fy], [fx, top], OUTL, 3); seg1(K, [fx, fy], [fx, top], "#EBCFA3", 1); rbox(fx, top - 1, 37, 17, "#FFE27A"); R(fx + 1, top, 35, 1, "#FFF6CC"); const q = mov(t, FL1 + 0.1, FL1 + 0.4), wv = t > FL1 + 0.3 && t < UPP + 0.6; armB(K, ax, af, s, 1, [ax + 13, af - 12], [lerp(fx - 1, ax + 11, q), lerp(fy - 8, af - 7, q)], SK); armB(K, ax, af, s, -1, wv ? [ax - 16, af - 17] : [ax - 13, af - 11], wv ? [ax - 19 + Math.round(Math.sin(t * 14) * 2), af - 30] : [ax - 11, af - 6], SK); }
        /* the person reads, and scratches the cat behind the ear */
        if (t >= EN - 0.1 && front) { const rh = kfE(t, [[EN - 0.1, xP + 37, Y + 62], [EN1 - 0.05, HX - 6, 111], [EN1 + 0.4, xP + 24, Y + 56], [RD1, xP + 24, Y + 56], [SC1, HX - 11, 92]]), sc = t > SC1 ? Math.round(Math.sin(t * 13) * 2) : 0, lt = t > EN1 - 0.05 && t < EN1 + 0.4; arm2(K, N, [xP + 31, Y + 46], [Math.max(xP + 37, (xP + 31 + rh[0]) / 2), Math.max(Y + 53, rh[1] - 3)], [rh[0] + sc, rh[1]]); if (lt) envL(K, rh[0] + 1, rh[1] - 7, 13, 9); if (t > SC1 && Math.floor(t * 3) % 2) burst1(K, HX - 8, 84, 6, "#8F72E8", [[0.2, -1.2], [1.1, -0.8]]); }
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, a = ["READ", "REPLY", "NOTHING"].map(Q), b = Q("ASK ME"); return (t) => { a.forEach((q, i) => popQ(q, t, 0.05 + i * 0.12, BX[i] + 23, 131)); popQ(b, t, FL1 - 0.1, 157, 70.5); }; });
    },
  };
  SC.adrift = {
    dur: 26.8, still: 19.5,
    build(svg, api) {
      const N = "oscM", X = 161, F = 149, Y = F - 71, s = 0.86, G = 146, CH = [28, 66, 104], PP = [["kelY", 9], ["jimL", 47], ["pamB", 85]], BC = [["#A6E6C8", "#E9FBF2"], ["#CDB8FF", "#F1EBFF"], ["#FFE27A", "#FFF9DC"]], CC = ["#8FC3F7", "#DCEEFF"], TY = 40;
      const UP = 0.6, T1 = 3, T1b = 3.7, L1 = 3.8, T2 = 5.2, T2b = 5.9, L2 = 6, HM = 6.4, HM1 = 8, L3 = 8.1, TOE = 10.6, FLY = 11.7, TOP = 16.2, CA = 16.7, CA1 = 17.3, L4 = 17.6, HU = 18.6, DN = 20.4, DN1 = 21.7, W3 = 21.9, T3 = 22.8, T3b = 23.5, PA = 23.7, PA1 = 25.2;
      const ax = (t) => t < FLY ? kf1(t, [[1.2, 132], [T1 - 0.1, 24], [T1b + 0.1, 24], [T2 - 0.1, 62], [T2b + 0.3, 62], [HM1, 136]]) : t < DN ? lerp(136, 142, mov(t, FLY, TOP)) + Math.sin((t - FLY) * 1.5) * 3 * mov(t, FLY, FLY + 1.5) * (1 - mov(t, TOP - 0.8, TOP)) : kf1(t, [[DN, 142], [DN1, 134], [W3, 134], [T3 - 0.1, 101]]), af = (t) => t < TOE ? G : t < FLY ? G - 3 * mov(t, TOE, FLY) : t < DN ? lerp(G - 3, 93, run1(t, FLY, TOP) ** 1.15) + (t > CA1 && t < CA1 + 0.5 ? Math.sin((t - CA1) * 12) * 1.5 : 0) : lerp(93, G, mov(t, DN, DN1));
      const hd = (t) => [ax(t) + 8, af(t) - 41], LN = (t) => lerp(60, 32, mov(t, HM1, TOE)), sw = (t, i) => Math.sin(t * 1.5 + i * 2) * 1.5;
      const T0 = [T1, T2, T3], T0b = [T1b, T2b, T3b], held = (t, i) => { const h = hd(t), o = [[-13, 5], [13, 5], [0, -4]][i], one = i === 2 ? mov(t, T2b, T2b + 0.6) : 0; return [h[0] + o[0] * (1 - one) + sw(t, i), h[1] - LN(t) + o[1] * (1 - one) - (i === 2 && t > DN1 ? 0 : 0)]; };
      const bal = (t, i) => { const a = held(t, i), b = [CH[i] + sw(t, i), TY], u = mov(t, T0[i], T0b[i]); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; }, strg = (t, i) => { const h = hd(t), u = mov(t, T0[i], T0b[i] - 0.2); return [lerp(h[0], CH[i], u), lerp(h[1], 86, u)]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K;
        /* a bright meeting room */
        K.vgrad(0, 0, 200, 96, "#EFF8FF", "#FFFFFF", 5); { rbox(6, 8, 96, 44, "#FFFFFF"); K.vgrad(9, 11, 90, 38, "#BFE6FF", "#F6FCFF", 5); const D = clip(K, 9, 11, 99, 49); sunC(D, 48, 24, 7); cloudS(D, 86, 20); cloudS(D, 14, 40); ell(D, 74, 51, 34, 7, "#C9EFD6"); [37, 67].forEach((x) => R(x, 9, 2, 42, "#FFFFFF")); } R(0, 94, 200, 5, "#FFFFFF"); R(0, 93, 200, 1, "#C9DCEB"); R(0, 99, 200, 51, "#F3ECFF"); R(0, 99, 200, 1, "#CFC3EC"); [112, 128, 142].forEach((y) => R(0, y, 200, 1, "#E6DCFA"));
        rbox(116, 22, 54, 38, "#D3DBE8"); rbox(118, 24, 50, 34, "#FFFFFF", "#C3CCDA"); [[122, 29, 20, "#8FC3F7"], [122, 34, 14, "#8FC3F7"], [122, 39, 17, "#8FC3F7"]].forEach(([x, y, w, c]) => R(x, y, w, 2, c)); ring(K, 156, 36, 6, 2, "#7FD8AE"); seg1(K, [146, 50], [152, 45], "#B69CFF", 2); seg1(K, [152, 45], [162, 51], "#B69CFF", 2); rbox(134, 58, 18, 3, "#FFFFFF");
        { const b = t - TOP; lampN(K, 143, b > 0 && b < 2.4 ? Math.sin(b * 7) * 0.12 * (1 - b / 2.4) : 0); }
        /* chairs and three people behind the table, all busy */
        CH.forEach((x) => chairK(K, x, 82, CC[0], CC[1]));
        const hnd = mov(t, HU, HU + 0.4) * (1 - mov(t, T3b + 0.4, T3b + 0.8)), look1 = t > L4 + 0.2;
        PP.forEach(([n, x], i) => { const u = mov(t, UP + i * 0.25, UP + i * 0.25 + 0.6), f = lerp(114, 104, u), up = 1 - u; void up; const th = look1 && i !== 2 ? 1 : 0, d = look1 ? (i === 2 && t > HU ? 1 : i === 2 ? 1 : t > HU + 0.4 && t < T3b ? 1 : 1) : i === 0 ? 1 : i === 1 ? -1 : 0; const y = f - 36, q = { d: u > 0.9 ? d : [1, 0, -1][i], up: look1 && t < DN1 ? 1 : u > 0.9 ? -1 : 0, noLegs: 1 }; void th;
          const ph = i === 0 ? [x + 7, y + 23] : i === 2 ? [x + 8, y + 26] : [x + 8, y + 26]; q.aL = [x - 7, y + 27]; q.aR = [x + 8, y + 27]; const KP = clip(K, 0, 0, 200, 99); smP(KP, n, x, f, q);
          if (u > 0.9) { if (i === 0) { rbox(x + 1, y + 20, 6, 8, "#6C8EF5"); R(x + 2, y + 21, 4, 5, "#EAF6FF"); armS(K, n, [x + 6, y + 22], [x + 7, y + 27], [x + 10, y + 26]); } if (i === 1) { rbox(x - 7, y + 23, 13, 9, "#FFE27A"); R(x - 6, y + 24, 11, 1, "#FFF6CC"); seg1(K, [x - 6, y + 23], [x + 4, y + 18], OUTL, 1); armS(K, n, [x + 6, y + 22], [x + 3, y + 25], [x + 9, y + 26]); } if (i === 2) { rbox(x - 7, y + 21, 13, 10, "#FFFFFF"); [0, 3, 6].forEach((v) => R(x - 5, y + 23 + v, 8, 1, "#A9B4C8")); armS(K, n, [x - 6, y + 22], [x - 7, y + 27], [x - 9, y + 25]); if (hnd > 0) armS(K, n, [x + 6, y + 22], [lerp(x + 6, x + 13, hnd), lerp(y + 28, y - 4, hnd)], [x + 13, y + 18]); else armS(K, n, [x + 6, y + 22], [x + 6, y + 28], [x + 9, y + 26]); } } });
        /* the table */
        rbox(8, 103, 110, 25, "#FFFFFF"); R(10, 108, 106, 1, "#DDE4EE"); rbox(4, 98, 118, 6, "#EBCFA3"); R(5, 99, 116, 1, "#FBE9C6"); teaC(K, 22, 95, "#CDB8FF"); teaC(K, 112, 95, "#8FC3F7"); rbox(58, 95, 15, 3, "#FFFFFF");
        /* balloons that have a chair */
        const tick = t > T3b - 0.1; [0, 1, 2].forEach((i) => { if (t >= T0b[i]) { const b = bal(t, i); rbox(CH[i] - 2, 84, 5, 4, "#8F72E8"); balT(K, b[0], b[1], [CH[i], 85], ...BC[i], t * 1.5 + i); if (i === 2) { seg1(K, [b[0] - 5, b[1] + 1], [b[0] - 1, b[1] + 5], "#2F8F63", 2); seg1(K, [b[0] - 1, b[1] + 5], [b[0] + 6, b[1] - 4], "#2F8F63", 2); } } }); void tick;
        /* the person at the head of the table */
        const see1 = t > CA - 0.9, cy = af(t), cxA = ax(t), got = mov(t, CA, CA1) * (1 - mov(t, DN + 0.8, DN1)), fr = [cxA + 5, cy - 2]; stand(clip(K, 0, 0, 200, 150), N, X, F, { d: see1 ? -1 : 0, up: see1 ? (t < DN + 0.7 ? 2 : 0) : -1, shut: !see1 && t % 4.4 < 0.12 ? 1 : 0 }); if (t > PA) beam(K, N, X, Y); else if (t > HU + 0.4) smile(K, N, X, Y); if (t > L4 && t < L4 + 1.2) { R(X + 10, Y + 25, 16, 7, tint(N, 8, 10)); rbox(X + 14, Y + 25, 8, 6, "#9E5650"); }
        { const w = !see1 && t % 2.4 < 1.5 ? Math.round(Math.sin(t * 13)) : 0; rbox(X + 8, Y + 51, 20, 15, "#8FAAF8"); R(X + 10, Y + 53, 16, 11, "#FFFFFF"); [0, 3, 6].forEach((v) => R(X + 12, Y + 55 + v, 11, 1, "#A9B4C8")); arm2(K, N, [X + 31, Y + 46], [X + 37, Y + 56], [X + 28, Y + 62]); if (got <= 0) { arm2(K, N, [X + 5, Y + 46], [X - 1, Y + 57], [X + 9 + w, Y + 61]); } }
        /* the agent and what it still holds */
        const x = ax(t), f = af(t), air = t > TOE && t < DN1, wk = (t > 1.2 && t < T1 - 0.1) || (t > T1b + 0.1 && t < T2 - 0.1) || (t > T2b + 0.3 && t < HM1) || (t > W3 && t < T3 - 0.1), ty = [0, 1, 2].find((i) => t > T0[i] - 0.15 && t < T0b[i] + 0.1), lk = t > L3 && t < TOE ? (t < 9 ? -2 : t < 9.8 ? 2 : -1) : 0; ell(K, x, G + 1, air ? Math.max(5, 13 - (G - f) * 0.15) : 13, 1, "#D8CBF0");
        [0, 1, 2].forEach((i) => { if (t < T0b[i]) { const b = bal(t, i); balT(K, b[0], b[1], strg(t, i), ...BC[i], t * 1.5 + i); if (i === 2 && t > T2b) askM(K, b[0] - 5, b[1] - 7, "#4E6FD0", 2); } });
        const o = { na: 1, d: wk ? (t > HM && t < HM1 ? 2 : -2) : ty !== undefined ? 1 : t > L3 && t < TOE ? lk : air ? (t > CA1 ? 2 : -1) : t > T3b ? (t < PA1 ? 1 : 0) : 1, up: ty !== undefined ? 2 : t > L3 && t < TOE ? 1 : t > CA1 && t < DN1 ? -2 : t > T3b && t < PA1 ? 2 : 0, step: wk ? ft(t, 1, 8) : 0, unsure: t > L3 + 0.4 && t < TOE + 0.6 ? 1 : 0, happy: t > PA1 || (t > FLY + 1 && t < TOP) ? 1 : 0 };
        if (air && t > FLY) { legsF(K, x, f, s, t > CA1 ? 0.4 : t * 3.2, SK); botS(clip(K, 0, 0, 200, Math.round(f) - 5), x, f, s, SK, o); } else botS(K, x, f, s, SK, o);
        { const rest1 = [x - 12, f - 7], pat = t > PA && t < PA1 ? Math.abs(Math.sin((t - PA) * 6)) * 4 : 0; let h = t < T3b ? hd(t) : [x + 12, f - 7], e = [x + 14, f - 22]; if (ty !== undefined) { h = [CH[ty] + 1, 90]; e = [x + 15, f - 26]; } else if (t > PA - 0.2 && t < PA1 + 0.1) { h = [CH[2] + 6, 88 - pat]; e = [x + 16, f - 27]; } else if (t >= T3b) e = [x + 14, f - 12]; armB(K, x, f, s, 1, e, h, SK); const ls = t > L3 + 1.7 && t < TOE ? [x - 17, f - 19] : t > FLY && t < DN ? [x - 15, f - 11 + Math.round(Math.sin(t * 3) * 1.5)] : rest1; armB(K, x, f, s, -1, [x - 14, f - 12], ls, SK); }
        /* caught by one shoe */
        if (got > 0) { const h = [lerp(X + 9, fr[0] + 1, got), lerp(Y + 61, fr[1] + 2, got)]; arm2(K, N, [X + 5, Y + 46], [lerp(X - 1, (X + h[0]) / 2 + 1, got), lerp(Y + 57, (Y + 46 + h[1]) / 2 + 6, got)], h); if (t < CA1 + 0.4 && t > CA1 - 0.1) burst1(K, h[0], h[1], 8, "#6C8EF5", [[-1, 0.5], [-0.4, 1.1], [1, -0.8]]); }
        if (t > L4 && t < DN1 + 0.6) poly(K, [[X + 13, 72], [X + 19, 72], [X + 15, 78]], "#FFFFFF");
      }, (g) => { const Q = (v) => mpl(g, v, { size: 18, fill: "#FFFFFF" }).g, a = Q("Priya"), b = Q("Tom"), c = Q("no name"), d = Q("who?"); return (t) => { const p = bal(t, 0), q = bal(t, 1), z = bal(t, 2), u = mov(t, FLY, TOP - 1.5) * (1 - mov(t, DN, DN1)); popQ(a, t, L1, p[0], p[1]); popQ(b, t, L2, q[0], q[1]); popQ(c, t, L3, lerp(z[0], z[0] - 29, u), lerp(z[1] - 19, z[1] + 1, u), HU + 2.4); popQ(d, t, L4, X + 19, 68, DN1 + 0.6); }; });
    },
  };
  SC.breakfast = {
    dur: 27, still: 25.4,
    build(svg, api) {
      const N = "pamU", X = 161, F = 96, Y = F - 71, s = 0.92, ST = [[30, 140], [61, 129], [83, 118], [103, 107], [120, 96]], TX = 146, TT = 80, MK = [129, 136, 143];
      const R1 = 0.3, H1 = 0.9, E1 = 2.5, B1 = 2.8, M1 = 3.8, D1 = 4.4, R2 = 5.5, H2 = 6.1, E2 = 7.8, P2 = 8, TWO = 8.7, GR = 9.3, M2 = 9.7, D2 = 10.3, R3 = 11.4, H3 = 12.1, E3 = 14.1, M3 = 14.3, CK = 15.1, CK1 = 15.8, CK2 = 16.3, L2 = 16.4, D3 = 17.3, NI = 17.9, PK = 18.6, NI1 = 19.3, RG = 19.4, RG1 = 20.2, H4 = 20.3, E4 = 22.1, TH = 22.5, TH1 = 23.4, LI1 = 23.7, LI2 = 24.3;
      /* where the agent is */
      const hop = (u) => { const i = Math.min(3, Math.floor(u)), v = Math.min(1, u - i), a = ST[i], b = ST[i + 1]; return [lerp(a[0], b[0], io(v)), lerp(a[1], b[1], io(v)) - Math.sin(v * Math.PI) * 5]; };
      const upR = (t, r, h, e) => t < h ? [lerp(-26, 30, run1(t, r, h)), 140] : hop(4 * run1(t, h, e)), dnR = (t, d) => { const u = (t - d) / 0.72; return u < 1 ? hop(4 * (1 - u)) : [30 - (t - d - 0.72) * 170, 140]; };
      const at = (t) => t < D1 ? upR(t, R1, H1, E1) : t < R2 ? dnR(t, D1) : t < D2 ? upR(t, R2, H2, E2) : t < R3 ? dnR(t, D2) : t < D3 ? upR(t, R3, H3, E3) : t < PK ? dnR(t, D3) : t < H4 ? [30, 140] : hop(4 * run1(t, H4, E4));
      const moves = (t) => (t > R1 && t < E1) || (t > D1 && t < R2) || (t > R2 && t < E2) || (t > D2 && t < R3) || (t > R3 && t < E3) || (t > D3 && t < PK - 0.2) || (t > H4 && t < E4);
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K;
        /* a bright stairwell; the light in the window says what time it is */
        K.vgrad(0, 0, 200, 140, "#FFF9E6", "#FFFFFF", 6); const nt = mov(t, NI, PK) * (1 - mov(t, PK, NI1)); { rbox(10, 10, 66, 50, "#FFFFFF"); K.vgrad(13, 13, 60, 44, "#BFE6FF", "#F6FCFF", 5); const D = clip(K, 13, 13, 73, 57); if (nt > 0) D.R(13, 13, 60, 44, `rgba(143,114,232,${(nt * 0.5).toFixed(2)})`); const sy = t < PK ? lerp(27, 66, mov(t, NI - 0.4, PK - 0.1)) : lerp(66, 27, mov(t, PK + 0.1, NI1 + 0.3)); sunC(D, 30, Math.round(sy), 7); if (nt > 0.5) [[22, 20], [38, 28], [56, 19], [66, 33], [50, 38]].forEach(([x, y]) => plus(D, x, y, "#FFF6BF")); cloudS(D, 60, 30); ell(D, 50, 60, 34, 8, "#C9EFD6"); R(42, 11, 2, 48, "#FFFFFF"); }
        /* the board with its marks */
        rbox(106, 15, 48, 29, "#EBCFA3"); rbox(108, 17, 44, 25, "#3F9A72", "#B99C82"); R(110, 40, 40, 1, "#5FB48E"); [M1, M2, M3].forEach((m, i) => { const u = cl((t - m - 0.2) / 0.25); if (u > 0) R(MK[i], 23, 2, Math.round(14 * u), "#FFFFFF"); }); [[113, 23, 9], [113, 28, 6]].forEach(([x, y, w]) => R(x, y, w, 1, "#8CCBB0"));
        /* the stairs */
        R(0, 140, 200, 10, "#EFE0C4"); R(0, 140, 200, 1, "#CDB88F"); { const c = [[50, 129], [72, 118], [94, 107], [112, 96]]; c.forEach(([x, y], i) => { rbox(x, y, 201 - x, 141 - y, i % 2 ? "#F3ECFF" : "#FBF8FF"); }); c.forEach(([x, y], i) => { const w = i < 3 ? c[i + 1][0] - x + 1 : 201 - x; rbox(x - 2, y, w + 2, 4, "#EBCFA3"); R(x - 1, y + 1, w, 1, "#FBE9C6"); }); }
        /* the rail behind the stairs */
        const drops = t > H1 && t < R2 + 0.4; if (drops) [[56, 128, 0.25], [66, 128, 0.35], [78, 117, 0.5], [89, 117, 0.55], [100, 106, 0.75], [117, 95, 0.95]].forEach(([x, y, u]) => { if (t > H1 + u * (E1 - H1) + 0.1) { R(x, y, 6, 2, COF); R(x + 1, y, 3, 1, "#C79C78"); } }); if (t > H2 && t < R3 + 0.4) [[64, 128, 0.3], [102, 106, 0.8]].forEach(([x, y, u]) => { if (t > H2 + u * (E2 - H2) + 0.1) R(x, y, 5, 2, COF); });
        /* a small table */
        rbox(TX - 1, TT + 4, 3, 12, "#A9B4C8"); R(TX - 7, F - 1, 15, 2, OUTL); rbox(TX - 13, TT, 27, 4, "#FFFFFF");
        /* the person at the top */
        const lh = kfE(t, [[0, X + 1, Y + 63], [M1 - 0.2, X + 1, Y + 63], [M1 + 0.15, MK[0] + 5, 25], [M1 + 0.45, MK[0] + 5, 37], [M1 + 0.8, X + 1, Y + 63], [P2, X + 1, Y + 63], [P2 + 0.3, TX + 6, 63], [TWO - 0.1, TX + 6, 63], [TWO + 0.2, X - 3, 66], [M2 - 0.15, X - 3, 66], [M2 + 0.15, MK[1] + 5, 25], [M2 + 0.45, MK[1] + 5, 37], [M2 + 0.8, X + 1, Y + 63], [M3 - 0.1, X + 1, Y + 63], [M3 + 0.2, MK[2] + 5, 25], [M3 + 0.45, MK[2] + 5, 37], [M3 + 0.75, X + 9, Y + 61], [CK, X + 9, Y + 61], [CK1, 137, 48], [CK2, 134, 69], [CK2 + 0.4, X + 1, Y + 63], [NI - 0.2, X + 1, Y + 63], [NI + 0.1, TX - 1, TT - 6], [NI + 0.4, X + 6, Y + 40], [PK, X + 6, Y + 40], [PK + 0.1, X + 1, Y + 63], [TH, X + 1, Y + 63], [TH + 0.35, X + 15, Y + 52], [TH1, X + 15, Y + 52], [LI1 + 0.1, TX + 14, TT - 19], [LI2, TX + 12, TT - 30], [60, TX + 12, TT - 30]]);
        const two = mov(t, TWO - 0.1, TWO + 0.2) * (1 - mov(t, M2 - 0.15, M2 + 0.1)), mk = [M1, M2, M3].some((m) => t > m - 0.15 && t < m + 0.6), talk = t > B1 && t < M1 - 0.1, nod = t > TH && t < TH1 ? Math.round(Math.abs(Math.sin((t - TH) / 0.9 * Math.PI)) * 3) : 0, sip = t > NI + 0.35 && t < PK;
        stand(clip(K, 0, 0, 200, 97), N, X, F, { d: t > H1 + 0.6 || t < 0.2 ? -1 : 0, up: mk ? 1 : t > LI1 ? -1 : t > E4 || (t > E1 && t < D1) || (t > E2 && t < D2) || (t > E3 && t < D3) ? -1 : 0, shut: nod ? 1 : 0, dy: nod }); if (t > H3 + 1 && !nod && !sip) (t > E3 && t < NI) || t > LI2 ? beam(K, N, X, Y) : smile(K, N, X, Y); if (nod) smile(slide(K, 0, nod), N, X, Y); if (talk && Math.floor(t * 7) % 2) { R(X + 10, Y + 25, 16, 7, tint(N, 8, 10)); rbox(X + 14, Y + 26, 8, 5, "#9E5650"); }
        if (talk) { const k = pop(t, B1); if (k > 0.5) bub(K, X + 17, 12, 30, 15, { tail: 1, lines: 2 }); }
        { const h = [lerp(X + 35, X + 41, two), lerp(Y + 63, 66, two)]; arm2(K, N, [X + 31, Y + 46], [lerp(X + 37, X + 38, two), lerp(Y + 54, Y + 53, two)], h); if (two > 0.8) palmU(K, N, [X + 34, 66]); }
        /* the agent */
        const [x, f] = at(t), here = t < PK || t >= PK, mv = moves(t), run = t < R2 ? 1 : t < R3 ? 2 : t < PK ? 3 : 4, down = (t > D1 && t < R2) || (t > D2 && t < R3) || (t > D3 && t < PK), air = mv && !down && ((run === 1 && t > H1) || (run === 2 && t > H2) || (run === 3 && t > H3) || (run === 4 && t > H4)), hv = run === 1 ? 4 * run1(t, H1, E1) : run === 2 ? 4 * run1(t, H2, E2) : 0, wob = run === 1 && t > H1 && t < E1 ? Math.sin(t * 17) * 0.2 : run === 2 && t > H2 && t < E2 ? Math.sin(t * 13) * 0.11 : 0, clk = t > CK2 - 0.05, egg1 = run === 1 && t > H1 + (E1 - H1) * 0.93;
        const v = run === 1 ? [1, 0.7, 0.4, 0.15, 0][Math.min(4, Math.floor(hv + 0.4))] : run === 2 ? [1, 0.8, 0.7, 0.6, 0.5][Math.min(4, Math.floor(hv + 0.4))] : 1, both = run > 2 || (run === 2 && t > GR), top = !mv && x > 110, left3 = t > D3 && t < PK, put = run === 4 && t > E4 ? mov(t, E4, E4 + 0.25) : 0;
        if (here && x > -24) { ell(K, x, (x < 48 ? 140 : f) + 1, 12, 1, x < 48 ? "#D9C6A0" : "#D9C6A0"); const ring4 = t > RG && t < RG1, jig = ring4 ? Math.round(Math.sin(t * 40)) : 0; botS(K, x + jig, f, s, SK, { na: 1, step: mv ? ft(t, 1, down ? 10 : 7) : 0, d: down ? -2 : top ? 2 : 2, up: top && t < CK ? (t > E1 && run === 1 ? 1 : t > P2 && run === 2 && t < M2 ? (t < TWO + 0.4 ? 1 : -1) : 0) : t > CK && t < CK1 + 0.2 ? 3 : t > CK2 && t < D3 ? -1 : ring4 ? -1 : 0, unsure: (run === 1 && t > E1 - 0.4 && !down) || (run === 2 && t > H2 && t < TWO + 0.6) ? 1 : 0, wide: run === 1 && t > H1 && t < E1 - 0.4 ? 1 : 0, happy: (run === 3 && t > E3 + 0.2 && t < CK) || t > TH || (t > L2 && t < D3) || (run === 2 && t > GR + 0.2 && t < D2) ? 1 : 0, oh: ring4 ? 1 : 0 }); if (clk) clockR(K, x + jig, f - 12, 6, 9, run === 4 ? Math.PI : 0); if (ring4 && Math.floor(t * 8) % 2) burst1(K, x, f - 12, 11, "#6C8EF5"); if (egg1 || (run === 1 && down)) eggCap(K, x, f - 41 * s + 1); }
        /* the tray: on one paw, then on two */
        const tray = () => { if (left3) { trayE(K, TX, TT - 3, 0, { g: t > NI + 0.1 ? 0 : 1, e: 2, nap: 1, st: t > NI + 0.1 ? -1 : t }); return; } const tx = lerp(x + 26, TX, top ? 1 : 0), ty = top ? TT - 3 : f - 18 - (run === 1 && t > H1 ? Math.abs(Math.sin(t * 9)) * 2 : 0); if (x < -30) return; const eg = run < 3 ? (egg1 || (run === 1 && (down || hv > 2.9)) ? 1 : 0) : 2, ld = mov(t, LI1 + 0.1, LI2); trayE(K, tx, ty, wob, { v, e: eg, lid: ld, nap: run > 2 ? 1 : 0, r: run === 2 && !top ? Math.round(Math.sin(t * 6) * 3) : 0, st: run > 2 ? t : -1 });
          if (run === 1 && hv > 2.9 && !egg1) { const u = (hv - 2.9) / 0.85, p = arcP([tx + 6, ty - 5], [x, f - 41 * s - 4], cl(u), 16); ell(K, p[0], p[1], 5, 4, OUTL); ell(K, p[0], p[1], 4, 3, "#FFFFFF"); }
          if ((run === 1 && air) || (run === 2 && air && Math.floor(t * 3) % 2)) [0, 1, 2].slice(0, run === 1 ? 3 : 1).forEach((i) => { const u = (t * 2.4 + i / 3) % 1; if (v > 0) R(tx - 7 + (i - 0.6) * 9 * u, ty - 13 - Math.sin(u * Math.PI) * 11 + u * 7, 2, 2, COF); }); 
          const off = put >= 1 || (run === 3 && t > CK), hr = off ? [x + 12, f - 8] : [tx + (both ? 9 : 0), ty + 5], hl = both && !off ? [tx - 11, ty + 4] : t > TWO + 0.2 && t < GR && run === 2 ? [x - 12, f - 20] : [x - 12, f - 7]; armB(K, x, f, s, 1, off ? [x + 14, f - 12] : [x + 14, f - 10], hr, SK); armB(K, x, f, s, -1, both && !off ? [x - 3, f - 9] : [x - 14, f - 12], hl, SK); };
        if (left3 || x > -24) tray(); if (left3 && x > -24) [-1, 1].forEach((k) => armB(K, x, f, s, k, [x + k * 14, f - 12], [x + k * 12, f - 7], SK)); if (clk && both && x > -24) clockR(clip(K, 0, 0, 200, 200), x, f - 12, 6, 9, run === 4 ? Math.PI : 0);
        /* the hand of the person, and what it holds */
        const el = [Math.min(X - 2, (X + 5 + lh[0]) / 2 - 2), lh[1] < 60 ? (Y + 46 + lh[1]) / 2 + 3 : Y + 54]; if (mk) R(lh[0] - 5, lh[1] - 3, 3, 4, "#FFFFFF"); if (t > M3 + 0.75 && t < CK2) { const u = mov(t, CK, CK1); clockR(K, lh[0] - 14 * u + (1 - u) * 0, lh[1] + 6 + 14 * u - (1 - u) * 6, 3 + 9 * u, 6 + 10 * u, 0); }
        const lft = t > LI1 + 0.1 ? mov(t, LI1 + 0.1, LI2) : 0; if (sip) { rbox(lh[0] + 2, lh[1] - 7, 10, 11, "#F4FAFF"); R(lh[0] + 3, lh[1] - 2, 8, 5, COF); }
        if (two > 0.8) { arm2(K, N, [X + 5, Y + 46], [X - 2, Y + 54], [lh[0], lh[1] + 2]); palmU(K, N, [lh[0], lh[1]]); } else if (t > P2 + 0.2 && t < TWO - 0.1) { arm2(K, N, [X + 5, Y + 46], el, lh); rbox(lh[0] - 7, lh[1] + 1, 6, 4, tint(N, 8, 10)); } else arm2(K, N, [X + 5, Y + 46], el, lh); if (lft > 0) lidE(K, lh[0] - 8, lh[1] + 7);
        if (nt > 0) R(0, 0, 200, 150, `rgba(182,156,255,${(nt * 0.22).toFixed(2)})`);
      }, (g) => { const Q = (v) => mpl(g, v, { size: 18, fill: "#FFFFFF" }).g, a = Q("by hand"), b = Q("on a schedule"); return (t) => { popQ(a, t, 0.3, 130, 8); const [x, f] = at(t), k = t < D3 ? pop(t, L2) : t < RG ? 0 : pop(t, RG); see(b, k > 0.25 ? 1 : 0); put(b, Math.max(24, x) * 4, lerp(145, f + 9, cl((x - 30) / 24)) * 4, k || 0.01, k || 0.01); }; });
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
