/* Bright coded scenes for "Is ChatGPT bad for the environment?". Vanilla JS, no library.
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

  /* paints a thing into a buffer and puts it back turned by any angle round (cx, cy), without holes */
  const spinB = (K, cx, cy, a, draw) => { const m = new Map(), cs = Math.cos(a), sn = Math.sin(a); let x0 = 1e4, y0 = 1e4, x1 = -1e4, y1 = -1e4; draw(pxPaint({ fillStyle: "", fillRect(x, y, w, h) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) m.set((y + j + 500) * 4000 + x + i + 500, this.fillStyle); [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([p, q]) => { const u = cx + (p - cx) * cs - (q - cy) * sn, v = cy + (p - cx) * sn + (q - cy) * cs; x0 = Math.min(x0, u); y0 = Math.min(y0, v); x1 = Math.max(x1, u); y1 = Math.max(y1, v); }); } })); for (let y = Math.floor(y0) - 1; y <= y1 + 1; y++) for (let x = Math.floor(x0) - 1; x <= x1 + 1; x++) { const u = x - cx, v = y - cy, q = m.get((Math.round(cy - u * sn + v * cs) + 500) * 4000 + Math.round(cx + u * cs + v * sn) + 500); if (q) K.R(x, y, 1, 1, q); } };
  const mixC = (a, b, u) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), p = h(a), q = h(b); return "#" + p.map((v, i) => Math.round(v + (q[i] - v) * u).toString(16).padStart(2, "0")).join(""); };
  /* a sunny lawn: sky, soft hills, grass. h is where the grass begins */
  const lawn = (K, W, H, h, sx = 40) => { K.vgrad(0, 0, W, h, "#C6E9FF", "#F6FCFF", 6); sunC(K, sx, 18, 9); [[W * 0.2, 60, 12], [W * 0.62, 80, 15], [W * 0.95, 50, 11]].forEach(([x, a, b]) => ell(K, Math.round(x), h + 3, a, b, "#D5F2DF")); K.R(0, h, W, H - h, "#C6EED2"); K.R(0, h, W, 1, "#A9DDBB"); for (let i = 0; i < W * (H - h) / 420; i++) { const x = (i * 67 + 13) % W, y = h + 6 + ((i * 37) % Math.max(1, H - h - 8)); K.R(x, y, 1, 2, "#A3DAB6"); K.R(x + 2, y - 1, 1, 3, "#A3DAB6"); } };
  /* a small, bright office house */
  const house = (K, x, y, w, h, n = 3) => { K.rbox(x, y, w, h, "#FFF3D0"); K.rbox(x - 3, y - 5, w + 6, 6, "#CDB8FF"); K.R(x - 1, y - 4, w + 2, 1, "#E6DEFF"); const p = Math.floor((w - 6) / n); for (let r = 0; r < Math.floor((h - 10) / 17); r++) for (let i = 0; i < n; i++) { const a = x + 5 + i * p, b = y + 6 + r * 17; if (b + 11 > y + h - 19 && i === n >> 1) continue; K.rbox(a, b, p - 5, 11, "#CDE9FB"); K.R(a + 1, b + 1, 2, 5, "#FFFFFF"); } const q = x + 5 + (n >> 1) * p + Math.floor((p - 5) / 2) - 6; K.rbox(q, y + h - 18, 12, 18, "#BFF0D8"); K.R(q + 8, y + h - 9, 2, 2, "#5FC296"); };
  /* a ladder between two points */
  const ladder = (K, a, b, w = 6) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], v = [-u[1] * w, u[0] * w]; for (let i = 7; i < d - 3; i += 10) { const p = [a[0] + u[0] * i, a[1] + u[1] * i]; seg1(K, [p[0] - v[0], p[1] - v[1]], [p[0] + v[0], p[1] + v[1]], OUTL, 4); seg1(K, [p[0] - v[0], p[1] - v[1]], [p[0] + v[0], p[1] + v[1]], "#F6DFB8", 2); } [-1, 1].forEach((s) => { const p = [a[0] + v[0] * s, a[1] + v[1] * s], q = [b[0] + v[0] * s, b[1] + v[1] * s]; seg1(K, p, q, OUTL, 5); seg1(K, p, q, "#EBCFA3", 3); }); };
  const BV = { b: "#B8936C", d: "#8A6A4E", l: "#EBD5B0" };
  /* a calm beaver from the front, s is its size: 60 high at 1. d turns the face, up lifts the eyes, hands are points in the picture */
  const beaver = (K, cx, f, s, o = {}) => { const { d = 0, up = 0, gl = 0, side = 1, hL, hR, step = 0, happy = 0 } = o, X = (v) => Math.round(cx + v * s), Y = (v) => Math.round(f + v * s), r = (v) => Math.max(1, Math.round(v * s)), E = (x, y, a, b, c) => ell(K, X(x), Y(y), r(a), r(b), c), O = (x, y, a, b, c) => { ell(K, X(x), Y(y), r(a) + 1, r(b) + 1, OUTL); ell(K, X(x), Y(y), r(a), r(b), c); };
    poly(K, [[X(side * 12), Y(-10)], [X(side * 24), Y(-13)], [X(side * 38), Y(-12)], [X(side * 42), Y(-6)], [X(side * 36), Y(-1)], [X(side * 12), Y(-2)]], BV.d); if (s > 0.7) for (let i = 0; i < 4; i++) { seg1(K, [X(side * (20 + i * 5)), Y(-11)], [X(side * (16 + i * 5)), Y(-3)], "#6E533C"); }
    [-9, 9].forEach((x, i) => O(x, -2 - (step === i + 1 ? 3 : 0), 7, 2.5, BV.d)); O(0, -19, 17, 16, BV.b); E(0, -16, 11, 12, BV.l);
    [-13, 13].forEach((x) => O(x + d, -57, 4, 4, BV.b)); O(d, -45, 17, 14, BV.b); if (s > 0.7) [-13, 13].forEach((x) => E(x + d, -57, 2, 2, "#E9B9A6")); E(d * 2, -39, 11, 7, BV.l);
    const m = d * 2; K.R(X(m - 4), Y(-46), Math.max(2, r(8)), Math.max(1, r(4)), OUTL); if (s > 0.5) { K.R(X(m), Y(-42), 1, r(4), OUTL); K.R(X(m - 4) , Y(-38), r(8) + 1, r(7) + 1, OUTL); K.R(X(m - 4) + 1, Y(-38), Math.max(1, r(4) - 1), r(6), "#FFFFFF"); K.R(X(m) + 1, Y(-38), Math.max(1, r(4) - 1), r(6), "#FFFFFF"); } else K.R(X(m - 1), Y(-39), 2, 2, "#FFFFFF");
    [-8, 8].forEach((x) => { const a = X(x + d * 1.6), b = Y(-51 - up); if (s > 0.5) { if (gl) { pxDisc(K, X(x + d), Y(-51), r(6), OUTL); pxDisc(K, X(x + d), Y(-51), r(6) - 1, "#EAF6FF"); } if (happy) { K.R(a - 2, b, 1, 1, OUTL); K.R(a - 1, b - 1, 3, 1, OUTL); K.R(a + 2, b, 1, 1, OUTL); } else { K.R(a - 1, b - 1, r(3), r(4), OUTL); K.P(a - 1, b - 1, "#FFFFFF"); } } else { K.R(a - (x < 0 ? 0 : 1), b, 2, 2, OUTL); } }); if (gl && s > 0.5) K.R(X(d - 2), Y(-52), r(4), 1, OUTL);
    [[-1, hL], [1, hR]].forEach(([k, h]) => { if (!h) h = [X(k * 13), Y(-13)]; const a = [X(k * 13), Y(-26)], w = Math.max(3, r(7)); seg1(K, a, h, OUTL, w); seg1(K, a, h, BV.b, w - 2); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(1, r(4)), OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(1, r(4)) - 1, BV.d); }); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Is ChatGPT bad for the environment?", (K, t) => {
        const { R, P, rbox } = K, w4 = (Math.PI * 2 * t) / 4, n = "stanG", F = 141; lawn(K, AW, 180, 104, 30); cloudS(K, 84, 22); cloudS(K, 286, 16); house(K, 258, 62, 56, 46, 3); bush(K, 17, 124, "#CDB8FF");
        /* the electricity meter, as tall as a house */
        const cx = 186, cy = 70, r = 62; ell(K, cx, F + 1, 40, 3, SHD); rbox(cx - 14, 122, 29, 20, "#A9C6E8"); R(cx - 12, 124, 4, 16, "#CFE3F7"); rbox(cx - 30, 137, 61, 6, "#8FB4DC"); pxDisc(K, cx, cy, r, OUTL); pxDisc(K, cx, cy, r - 1, "#BFDCF5"); pxDisc(K, cx - 1, cy - 1, r - 4, "#D6EAFA"); pxDisc(K, cx, cy, r - 9, OUTL); pxDisc(K, cx, cy, r - 10, "#FBFEFF");
        [0.785, 2.356, 3.927, 5.498].forEach((a) => { const x = Math.round(cx + Math.cos(a) * (r - 5)), y = Math.round(cy + Math.sin(a) * (r - 5)); pxDisc(K, x, y, 2, OUTL); pxDisc(K, x, y, 1, "#FFFFFF"); });
        /* five little windows with plain bars, no numbers */
        rbox(cx - 32, 36, 65, 17, "#8FB4DC"); for (let i = 0; i < 5; i++) { rbox(cx - 30 + i * 12, 38, 12, 13, "#FFFFFF"); R(cx - 27 + i * 12, 42 + (i === 4 ? Math.round(Math.sin(w4) * 1) : 0), 6, 2, "#8E9BB3"); R(cx - 27 + i * 12, 46, 6, 1, "#D3DAE6"); }
        /* the thin mint disc turns slowly */
        rbox(cx - 38, 66, 77, 26, "#EAF3FC"); { const D = clip(K, cx - 37, 67, cx + 38, 91); ell(D, cx, 81, 33, 6, OUTL); ell(D, cx, 80, 33, 6, OUTL); ell(D, cx, 79, 32, 5, "#7FD8AE"); ell(D, cx, 78, 24, 3, "#A6E6C8"); for (let i = 0; i < 2; i++) { const a = w4 / 2 + i * Math.PI + 1.1, x = cx + Math.cos(a) * 27, y = 79 + Math.sin(a) * 4; if (Math.sin(a) > -0.2) D.R(Math.round(x) - 2, Math.round(y) - 1, 5, 3, "#4E9E7C"); } D.R(cx - 1, 67, 3, 11, "#A9B4C8"); ell(D, cx, 78, 3, 1, OUTL); }
        [[-20, 30], [-8, 26], [6, 22]].forEach(([a, w], i) => R(cx + a - 8, 100 + i * 5, w, 2, ["#C3CEDF", "#D3DAE6", "#D3DAE6"][i])); poly(K, [[cx - 44, 48], [cx - 38, 36], [cx - 34, 36], [cx - 41, 50]], "#FFFFFF", null);
        /* the person on a ladder, with a magnifying glass at the glass */
        const X = 98, f = 118, Y = f - 71; ladder(K, [100, 143], [134, 26], 8); ell(K, 104, F + 2, 16, 1, SHD); stand(K, n, X - 6, f, { d: 1, up: 0 }); const x0 = X - 6, sL = [x0 + 5, Y + 46], sR = [x0 + 31, Y + 46]; armW(K, n, sL, [x0 + 12, Y + 58]);
        { const m = [x0 + 60, Y + 34 + Math.sin(w4)], g = [x0 + 50, Y + 47]; seg1(K, [g[0] + 0, g[1] + 1], [m[0] - 5, m[1] + 6], OUTL, 5); seg1(K, [g[0] + 0, g[1] + 1], [m[0] - 5, m[1] + 6], "#CDB8FF", 3); const mx = Math.round(m[0]), my = Math.round(m[1]); pxDisc(K, mx, my, 10, OUTL); pxDisc(K, mx, my, 9, "#CDB8FF"); pxDisc(K, mx, my, 7, OUTL); pxDisc(K, mx, my, 6, "#EAF8FF"); R(mx - 6, my + 1, 13, 4, "#7FD8AE"); R(mx - 5, my + 2, 11, 1, "#A6E6C8"); R(mx - 3, my - 4, 3, 1, "#FFFFFF"); armW(K, n, sR, g); }
        /* the small agent below, with one tiny speech bubble on a string */
        const ax = 56, bx = 40 + Math.sin(w4) * 2, by = 66 + Math.cos(w4) * 2; ell(K, ax, F + 1, 16, 2, SHD); { const s = spline([[bx, by + 8], [bx + 3, by + 18], [bx - 3, by + 28], [ax - 18, F - 27]]); s.forEach((p) => R(Math.round(p[0]), Math.round(p[1]), 1, 1, OUTL)); } bub(K, bx, by, 24, 16, { lines: 2, tail: 1 }); robo(K, ax, F, SK, { na: 1, d: 2, up: 3 }); rArm(K, ax, F, 1, [ax + 13, F - 8], SK); rArm2(K, ax, F, -1, [ax - 19, F - 17], [ax - 18, F - 27], SK);
        void P;
      }, () => () => {});
    },
  };

  SC.beavers = {
    dur: 18.6, still: 16.6,
    build(svg, api) {
      const L1 = 1.1, W1 = 2.5, PD = 2.7, PD1 = 3.4, PA = 3.6, PA1 = 4.7, ZT = [[5, 5.7], [6.5, 7.2], [8, 8.8]], ZZ = [2.1, 1.65, 1.28, 1], L2 = 9.5, LO = 10.4, LT = 12.4, PU = 13, PU1 = 13.5, PV = 14, PV1 = 14.5;
      const zAt = (t) => { let z = ZZ[0]; ZT.forEach(([a, b], i) => { z = lerp(z, ZZ[i + 1], mov(t, a, b)); }); return z; };
      const view = (t) => { const z = zAt(t), k = (2.1 - z) / 1.1, ox = lerp(126, 28, k), oy = lerp(134, 133, k); return { z, X: (x) => ox + (x - 28) * z, Y: (y) => oy + (y - 132) * z }; };
      const WD = ["#C29468", "#A98462", "#D9B282", "#B58E66"];
      const DP = (u) => [lerp(52, 186, u), lerp(119, 82, u)];
      /* what they carry; x, y is where the paws are, z the size */
      const load = (K, k, x, y, z) => { const r = (v) => Math.round(v * z), b = (a, c, w, h, col) => K.rbox(Math.round(x + a * z), Math.round(y + c * z), Math.max(3, r(w)), Math.max(3, r(h)), col); if (k === 0) { seg1(K, [x - 13 * z, y - 3 * z], [x + 13 * z, y - 3 * z], OUTL, Math.max(4, r(6))); seg1(K, [x - 12 * z, y - 3 * z], [x + 12 * z, y - 3 * z], WD[0], Math.max(2, r(6) - 2)); pxDisc(K, Math.round(x + 12 * z), Math.round(y - 3 * z), Math.max(1, r(2)), "#F1DDB8"); }
        if (k === 1) { b(-11, -27, 22, 27, "#CDB8FF"); K.R(Math.round(x), Math.round(y - 26 * z), 1, r(25), OUTL); K.R(Math.round(x) - 2, Math.round(y - 13 * z), 1, 2, YLW); K.R(Math.round(x) + 2, Math.round(y - 13 * z), 1, 2, YLW); b(-12, -30, 24, 4, "#E6DEFF"); }
        if (k === 2) { seg1(K, [x - 18 * z, y - 4 * z], [x + 12 * z, y - 4 * z], OUTL, 3); seg1(K, [x - 18 * z, y - 4 * z], [x + 12 * z, y - 4 * z], "#EBCFA3", 1); ell(K, Math.round(x + 17 * z), Math.round(y - 4 * z), Math.max(4, r(7)), Math.max(2, r(3)), OUTL); ell(K, Math.round(x + 17 * z), Math.round(y - 4 * z), Math.max(3, r(7) - 1), Math.max(1, r(3) - 1), "#8FC3F7"); }
        if (k === 3) { [-14, 11].forEach((a) => b(a, -20, 4, 20, "#5FC296")); b(-16, -21, 32, 7, "#A6E6C8"); b(-17, -9, 34, 5, "#7FD8AE"); } };
      const CR = [[0.15, 0], [0.3, 3], [0.45, 0], [0.58, 1], [0.71, 0], [0.83, 2], [0.95, 0]];
      return pxStage(svg, api, (K, t) => {
        const { R, P } = K, { z, X, Y } = view(t), pl = (pts, c, l) => poly(K, pts.map(([x, y]) => [X(x), Y(y)]), c, l);
        K.vgrad(0, 0, SW, SH, "#C6E9FF", "#F6FCFF", 6); if (z < 1.7) { sunC(K, Math.round(X(172)), Math.round(Y(15)), Math.round(8 * z)); cloudS(K, Math.round(X(60)), Math.round(Y(14))); }
        ell(K, Math.round(X(60)), Math.round(Y(50)), Math.round(80 * z), Math.round(16 * z), "#D5F2DF"); ell(K, Math.round(X(160)), Math.round(Y(50)), Math.round(70 * z), Math.round(12 * z), "#C6EED2");
        /* the wide river, always on the move */
        pl([[-60, 50], [230, 50], [230, 170], [-60, 170]], "#A9DAF7", null); R(0, Math.round(Y(50)), SW, 1, "#8CC8EC");
        for (let i = 0; i < 44; i++) { const y = 54 + ((i * 29) % 94), x = ((i * 53 + t * (5 + (i % 3) * 2)) % 210) - 10; const sx = X(x), sy = Y(y); if (sy > Y(51) && sx > -12 && sx < SW + 6) waves(K, sx, sy, 8 + (i % 3) * 3, i % 2 ? "#D6EFFD" : "#8CC8EC"); }
        /* the banks */
        pl([[205, 66], [186, 72], [178, 84], [186, 96], [205, 104]], "#C6EED2"); pl([[-70, 96], [20, 100], [40, 108], [52, 122], [58, 140], [66, 160], [-70, 160]], "#C6EED2"); [[-24, 108], [-6, 118], [6, 106], [14, 140], [-34, 128], [38, 142], [-14, 138], [46, 134]].forEach(([x, y]) => { const a = Math.round(X(x)), b = Math.round(Y(y)), h = Math.round(3 * z); R(a, b - h, 1, h, "#93D3AA"); R(a + 2, b - h - 1, 1, h + 1, "#93D3AA"); R(a + 4, b - h + 1, 1, h - 1, "#93D3AA"); }); [[-20, 122, "#CDB8FF"], [4, 126, "#FFE08C"], [-38, 114, "#FFFFFF"], [10, 112, "#CDB8FF"]].forEach(([x, y, c]) => { const a = Math.round(X(x)), b = Math.round(Y(y)), q = Math.max(1, Math.round(1.2 * z)); R(a, b, 1, q * 2, "#5FC296"); R(a - q, b - q, q * 2 + 1, q, c); R(a - Math.floor(q / 2), b - q * 2, q, q * 3 - 1, c); R(a, b - q, 1, 1, YLW); });
        /* the dam, right across */
        pl([[50, 118], [120, 97], [186, 81], [186, 86], [120, 105], [52, 127]], "#8A6A4E", null);
        for (let i = 0; i < 40; i++) { const u = i / 39, p = DP(u), h = lerp(11, 6, u), k = (i * 7) % 3; if (X(p[0]) > SW + 30) continue; const x = X(p[0]), y = Y(p[1] + (k - 1) * h * 0.62 + 2), a = ((i * 5) % 7 - 3) * 0.06 - 0.24, l = lerp(12, 9, u) * z, w = Math.max(2, Math.round(lerp(4.4, 3, u) * z)); seg1(K, [x - l, y - l * a], [x + l, y + l * a], OUTL, w + 2); seg1(K, [x - l + 1, y - l * a], [x + l - 1, y + l * a], WD[(i * 3) % 4], w); if (i % 4 === 1) pxDisc(K, Math.round(x + l - 1), Math.round(y + l * a), Math.max(1, Math.floor(w / 2)), "#F1DDB8"); }
        /* the water runs on through three gaps */
        [0.28, 0.55, 0.8].forEach((u, i) => { const p = DP(u), h = lerp(11, 6, u); for (let j = 0; j < 3; j++) { const x = X(p[0] - 2 + j * 2), q = ((t * 1.6 + j * 0.3 + i * 0.4) % 1); seg1(K, [x, Y(p[1] + 1)], [x, Y(p[1] + h + 4)], j % 2 ? "#EAF8FF" : "#BFE6FB", Math.max(1, Math.round(1.4 * z))); R(Math.round(x), Math.round(Y(p[1] + 1 + q * (h + 2))), 1, 2, "#FFFFFF"); } waves(K, X(p[0]) - 7 * z, Y(p[1] + h + 5), Math.round(14 * z), "#FFFFFF"); });
        /* the long line of beavers */
        if (t > 4.9) CR.slice().reverse().forEach(([u0, k], i) => { const u = Math.min(0.985, u0 + 0.0035 * Math.min(8.5, Math.max(0, t - 5))), p = DP(u), s = lerp(0.4, 0.29, u) * z, wk = t < 13.5, x = X(p[0]), y = Y(p[1] - lerp(9, 5, u)) - (wk ? Math.abs(Math.sin(t * 6 + i * 1.3)) * 1.2 : Math.max(0, Math.sin(t * 2.4 + i)) * 0.8); const top = y - 66 * s, hy = top + 1; beaver(K, x, y, s, { side: -1, step: wk ? ft(t + i * 0.2, 1, 5) : 0, hL: [x - 20 * s, hy], hR: [x + 20 * s, hy] }); load(K, k, x, hy + 1, s * 1.75); });
        /* the first beaver and its twig */
        const bx = t < W1 ? lerp(-34, 28, run1(t, 0, W1)) : 28, wk = t < W1, s = 0.52 * z, fx = X(bx), fy = Y(132) - (wk ? Math.abs(Math.sin(t * 6)) * 1.5 : 0), dn = mov(t, PD, PD1), pu = mov(t, PU, PU1) * 0.5 + mov(t, PV, PV1) * 0.5;
        const c0 = [bx + 1, 132 - 11.5], c1 = [54 - 1.4 * pu, 104 + 3 * pu], tc = [lerp(c0[0], c1[0], dn), lerp(c0[1], c1[1], dn) + Math.sin(dn * Math.PI) * 9], an = lerp(0.04, 1.08 + 0.08 * pu, dn * dn), tl = 12, A = [X(tc[0] - Math.cos(an) * tl), Y(tc[1] + Math.sin(an) * tl)], B = [X(tc[0] + Math.cos(an) * tl), Y(tc[1] - Math.sin(an) * tl)], tw = () => { const w = Math.max(1, Math.round(0.8 * z)), m = [lerp(A[0], B[0], 0.5), lerp(A[1], B[1], 0.5)], e = [m[0] + Math.cos(an + 0.75) * 6 * z, m[1] - Math.sin(an + 0.75) * 6 * z]; [[OUTL, w + 2], ["#FFEFC4", w]].forEach(([c, q]) => { seg1(K, A, B, c, q); seg1(K, m, e, c, q); }); };
        const pat = t > PA && t < PA1 ? Math.abs(Math.sin((t - PA) * 8)) * 3 : 0, lk = t > LO && t < LT, near = t > PD && t < PA1 + 0.1, push = (t > PU - 0.3 && t < PV1 + 0.4), look2 = t > LT, H = (x, y) => [X(x), Y(y)]; const o = { gl: 1, side: -1, step: ft(t, wk, 6), d: near || t > LO ? 2 : 0, up: lk ? 3 : look2 && t < 15.2 ? -2 : near ? -2 : 0, happy: (t > PA && t < PA1 + 0.4) || t > 15.2 ? 1 : 0 };
        if (t < PD) { o.hL = H(bx - 5.5, 121.6); o.hR = H(bx + 6.5, 121); } else if (dn < 1) { o.hL = H(lerp(bx - 5.5, bx - 7, dn), lerp(121.6, 125, dn)); o.hR = [lerp(X(bx + 6.5), A[0], dn), lerp(Y(121), A[1], dn)]; } else if (t < PA1) o.hR = [X(47), Y(108) - pat * z * 0.5 - 1]; else if (push) o.hR = [X(47.5 - 1.4 * pu), Y(107 + 3 * pu)];
        ell(K, Math.round(fx), Math.round(Y(132)) + 1, Math.round(9 * z), 1, SHD); if (dn >= 0.99) tw(); beaver(K, fx, fy, s, o); if (dn < 0.99) { tw(); [o.hL, o.hR].forEach((h, i) => { if (i === 0 && dn > 0) return; pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.round(2 * z), OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.round(2 * z) - 1, BV.d); }); }
        void P;
      }, (g) => { const A = mpl(g, "one question", { size: 15, fill: "#FFFFFF" }).g, B = mpl(g, "all data centers together", { size: 15, fill: "#FFF6BF" }).g; return (t) => { const { z, X, Y } = view(t), bx = lerp(-34, 28, run1(t, 0, W1)), dn = mov(t, PD, PD1), k = (2.1 - z) / 1.1; if (t < PD) popPut(A, t, L1, X(bx + 1) * 4, (Y(120.5) + 12) * 4); else if (t < PD1) see(A, 0); else popPut(A, t, PD1, (X(54) - 5 * k) * 4, (Y(104) + lerp(-31, -17, k)) * 4); popPut(B, t, L2, 112 * 4, 42 * 4); }; });
    },
  };

  SC.moose = {
    dur: 18.4, still: 15.4,
    build(svg, api) {
      const TA = 0.6, TA1 = 2, L1 = 2.3, LN = 3.4, LN1 = 4.6, ND = 4.9, ND1 = 5.7, GO = 5.8, CM = 6.4, CM1 = 8.4, L2 = 8.8, UPL = 9.2, RO = 10, RO1 = 11.4, SR = 12, SR1 = 12.5, SR2 = 99, SO = 12.9, SO1 = 13.3;
      const cam = (t) => Math.round(34 * (1 - mov(t, CM, CM1))), M = 106, C1 = "#B0906E", C2 = "#8F7356", C3 = "#E2CBA2", AN = "#F0DDB4", AS = "#D8BE8C";
      const sock = (K, x, y, c, k = 1) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 3, y, 7, 12, c); K.rbox(x - 3 + (k < 0 ? -5 : 0), y + 10, 12, 6, c); K.R(x - 2, y + 9, 5, 4, c); K.R(x - 2, y + 1, 5, 2, "#FFFFFF"); K.R(x - 2, y + 5, 5, 1, "#FFFFFF"); K.R(x - 2, y + 8, 5, 1, "#FFFFFF"); };
      return pxStage(svg, api, (K0, t) => {
        const c = cam(t), K = slide(K0, 0, -c), { R, P, rbox } = K; R(0, -20, SW, 240, "#FFFFFF"); hall(K, SW, 200, 126, "#FFF6DC", "#FFFDF3", "#F8ECC8"); R(0, -10, SW, 11, "#FFF6DC");
        /* the corridor: a picture, a plant, the door frame */
        winS(K, 158, 52, 38, 34); bush(K, 180, 134, "#8FC3F7"); rbox(68, -12, 76, 140, "#FFFFFF"); R(75, -12, 62, 139, "#CDEEDD"); R(74, -12, 1, 139, OUTL); R(137, -12, 1, 139, OUTL); R(80, 60, 1, 66, "#B5E2CB"); ell(K, M, 140, 26, 2, SHD);
        /* the moose, very straight */
        const sh = mov(t, SR, SR1) * (1 - mov(t, SR2, SR2 + 0.4)), u = Math.round(sh * 3), bl = Math.sin(t * 1.7) > 0.96;
        [M - 14, M + 4].forEach((x) => { rbox(x, 112, 11, 27, C1); rbox(x - 1, 134, 13, 6, "#5B4A3C"); }); lump(K, [[M, 98, 20, 22], [M, 84 - u, 18, 10]], C1); ell(K, M, 101, 12, 15, C3);
        [-1, 1].forEach((k) => { const a = [M + k * 18, 84 - u], e = [M + k * lerp(21, 25, sh), 97], h = [M + k * lerp(20, 32, sh), lerp(114, 90, sh)]; [[OUTL, 9], [C1, 7]].forEach(([q, w]) => { seg1(K, a, e, q, w); seg1(K, e, h, q, w); }); rbox(Math.round(h[0]) - 4, Math.round(h[1]) - 1, 8, 6, "#5B4A3C"); });
        /* the antlers, as wide as the corridor */
        const HL = [[-10, 40], [-18, 33], [-34, 34], [-58, 31], [-78, 26], [-94, 13], [-88, 9], [-77, 15], [-74, 3], [-66, 13], [-57, 0], [-50, 12], [-40, -1], [-34, 12], [-23, 3], [-20, 16], [-12, 26], [-5, 38]], dy = 1; [1, -1].forEach((k) => { poly(K, HL.map(([x, y]) => [M - k * -x, y + dy]), AN); poly(K, [[-18, 31], [-34, 31], [-58, 28], [-74, 23], [-60, 24], [-34, 27], [-20, 27]].map(([x, y]) => [M - k * -x, y + dy]), AS, null); });
        /* what hangs in them */
        { const x = 166, y = 18; R(x, y - 12, 1, 14, OUTL); poly(K, [[x - 4, y + 1], [x + 4, y + 1], [x + 10, y + 11], [x - 10, y + 11]], "#7FD8AE"); R(x - 5, y + 4, 4, 1, "#DDF7EA"); ell(K, x, y + 12, 5, 2, OUTL); ell(K, x, y + 12, 4, 1, YLW); }
        { const x = 186, y = 18; seg1(K, [x, y - 2], [x, y + 5], OUTL, 1); [[-1, -4], [0, -5], [1, -5], [2, -4], [2, -3]].forEach(([a, b]) => P(x + a, y + b, OUTL)); const T = [[x, y + 4], [x + 11, y + 13], [x - 11, y + 13]]; T.forEach((p, i) => seg1(K, p, T[(i + 1) % 3], OUTL, 3)); T.forEach((p, i) => seg1(K, p, T[(i + 1) % 3], "#CDB8FF", 1)); }
        sock(K, 144, 15, "#8FC3F7", 1);
        /* the head with a long friendly face */
        [-1, 1].forEach((k) => { poly(K, [[M + k * 9, 46], [M + k * 17, 40], [M + k * 27, 42], [M + k * 23, 49], [M + k * 11, 53]], C1); poly(K, [[M + k * 14, 46], [M + k * 23, 43], [M + k * 20, 47]], C3, null); }); lump(K, [[M, 84, 4, 7]], C2); lump(K, [[M, 51, 12, 12], [M, 60, 11, 10]], C1); lump(K, [[M, 69, 15, 10]], C3); [-6, 5].forEach((x) => { ell(K, M + x, 65, 2, 2, "#7A6048"); }); { const s = [[-8, 72], [-6, 74], [-3, 75], [0, 75], [3, 75], [6, 74], [8, 72]]; for (let i = 0; i < 6; i++) seg1(K, [M + s[i][0], s[i][1]], [M + s[i + 1][0], s[i + 1][1]], OUTL); }
        [-7, 5].forEach((x) => { const a = M + x; if (bl) { R(a - 1, 52, 5, 1, OUTL); return; } R(a - 1, 48, 5, 6, OUTL); R(a, 49, 3, 4, "#FFFFFF"); const d = t < CM ? -1 : t > SR ? -1 : 0; R(a + 1 + d, 50 + (t > UPL && t < SR ? -1 : 0), 2, 2, OUTL); }); R(M - 8, 39, 17, 1, C2);
        /* the stool and the small agent */
        const ax = 34, go = mov(t, GO, GO + 0.4) * (1 - mov(t, UPL - 0.5, UPL)), tip = mov(t, RO, RO1), f = 88, nod = t > ND && t < ND1 ? Math.round(Math.abs(Math.sin((t - ND) * 8)) * 2) : 0;
        ell(K, ax, 140, 18, 2, SHD); [[-9, -14], [9, 14]].forEach(([a, b]) => { seg1(K, [ax + a, 92], [ax + b, 139], OUTL, 5); seg1(K, [ax + a, 92], [ax + b, 139], "#EBCFA3", 3); }); rbox(ax - 13, 120, 27, 4, "#D9B282"); rbox(ax - 11, 106, 23, 4, "#D9B282"); rbox(ax - 15, 88, 31, 5, "#CDB8FF"); R(ax - 13, 89, 27, 1, "#E6DEFF");
        /* the tape: from the floor to the top of the head, later too short */
        const tx = 59, top = t < TA1 ? lerp(80, 39, mov(t, TA, TA1)) : lerp(39, 19, tip) + (t > RO1 ? Math.sin(t * 9) * 0.7 : 0), bot = lerp(139, 121, tip); rbox(tx - 2, Math.round(top), 5, Math.round(bot - top), YLW); for (let y = Math.round(bot) - 5, i = 0; y > top + 3; y -= 5, i++) R(tx - 1, y, i % 2 ? 1 : 2, 1, "#8A7420"); rbox(tx - 4, Math.round(top) - 2, 9, 3, "#A9B4C8"); if (tip < 0.05) rbox(tx - 6, 132, 13, 9, "#CDB8FF"); else { rbox(tx - 6, 132, 13, 9, "#CDB8FF"); rbox(tx - 3, Math.round(bot) - 1, 7, 3, "#A9B4C8"); }
        /* the neat line on the frame */
        const ln = mov(t, LN + 0.4, LN1 - 0.1); if (ln > 0) R(68, 38, Math.round(7 * ln), 2, "#6C8EF5");
        const drw = t > LN && t < LN1 + 0.2, hld = t < LN || t > UPL + 0.2, hat = t > SO1; robo(K, ax, f, SK, { na: 1, d: go > 0.5 ? -2 : t > SO && t < SO1 + 0.8 ? 0 : 2, up: nod ? -2 : t > UPL ? 3 : t < LN1 ? 2 : 0, happy: (t > LN1 && t < UPL - 0.5) ? 1 : 0, unsure: t > RO1 && t < 14.6 ? 1 : 0 });
        rArm(K, ax, f, -1, go > 0.05 ? [ax - lerp(13, 19, go), f - 10 - 4 * go] : [ax - 13, f - 8], SK); if (hld) { const k = t > LN ? mov(t, UPL + 0.2, UPL + 0.7) : 1, ty = Math.max(top + 4, f - 58), h = [lerp(ax + 13, tx - 2, k), lerp(f - 8, ty, k)]; rArm2(K, ax, f, 1, [ax + 19, f - 22], h, SK); } else if (drw) { const k = mov(t, LN, LN + 0.4) * (1 - mov(t, LN1 - 0.1, LN1 + 0.2)), h = [lerp(tx - 2, 60 + 6 * ln, k), lerp(44, 41, k)]; if (k > 0.3) pencil(K, [h[0] - 4, h[1] + 4], [h[0] + 7, h[1] - 2]); rArm2(K, ax, f, 1, [ax + 19, f - 22], h, SK); } else rArm(K, ax, f, 1, [ax + 13, f - 8 - nod], SK);
        /* one sock lets go and lands on the head */
        { const k = run1(t, SO, SO1), y = lerp(16, f - 57, k * k); if (!hat) sock(K, ax - 6, y - (t < SO ? 0 : 0), "#B69CFF", -1); else { const g = ax, b = f - 44 + (t < SO1 + 0.2 ? 1 : 0); rbox(g - 9, b, 18, 6, "#B69CFF"); [g - 5, g, g + 5].forEach((x) => R(x, b + 1, 2, 4, "#FFFFFF")); rbox(g - 18, b + 1, 9, 6, "#B69CFF"); rbox(g - 20, b + 4, 6, 13, "#B69CFF"); R(g - 17, b + 2, 7, 4, "#B69CFF"); R(g - 18, b + 5, 3, 3, "#B69CFF"); } }
        void P;
      }, (g) => { const A = mpl(g, "counted", { size: 15, fill: "#FFFFFF" }).g, B = mpl(g, "left out", { size: 15, fill: "#E6DEFF" }).g; return (t) => { popPut(A, t, L1, 59 * 4, (100 - cam(t)) * 4); popPut(B, t, L2, 106 * 4, 23 * 4); }; });
    },
  };

  SC.birdbath = {
    dur: 23, still: 21.4,
    build(svg, api) {
      const L1 = 1, D1 = 2.2, D1e = 3, OPN = 3.8, IN = 3.8, IN1 = 4.8, RD0 = 5, RD1 = 9.6, L2 = 10.1, D2 = 10.8, D2e = 12.2, ZO = 13, ZO1 = 14.2, FLY = 13.6, FLY1 = 14.8, LF = 14.6, LF1 = 15.5, CA = 15.6, CA1 = 16.7, SHK = 16.9, SHK1 = 18.5, BA = 18.6, BA1 = 19.7, PUT = 19.7, PUT1 = 20.5;
      const B1 = 24, B2 = 162, GY = 138, STO = "#D3DAE6", STD = "#B3BED0", WAT = "#8FD0F2", WL = "#D6F0FD";
      const bmp = (u) => (Math.abs(u) < 1 ? Math.cos((Math.PI * u) / 2) ** 2 : 0), path = (x) => 131 - 14 * bmp((x - 74) / 24) - 16 * bmp((x - 108) / 25), sst = (a) => { const q = cl(a); return q * q * (3 - 2 * q); }, gnd = (x) => lerp(139, path(x), sst((x - 57) / 18) * (1 - sst((x - 104) / 22)));
      const scX = (t) => lerp(50, 131, mov(t, RD0, RD1));
      const cam = (t) => { const z = lerp(2, 1, mov(t, ZO, ZO1)), a = mov(t, ZO, ZO1); let cx = 30; if (t > RD0) cx = lerp(30, 150, mov(t, RD0 + 0.2, RD1 + 0.2)); let cy = 107; if (t > RD0) cy = 107 - 3 * bmp((cx - 90) / 60); cx = lerp(cx, 100, a); cy = lerp(cy, 75, a); return { z, X: (x) => (x - cx) * z + 100, Y: (y) => (y - cy) * z + 75 }; };
      /* a painter that scales, but never loses a line */
      const zoomM = (K, cx, cy, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.round(cx + (x - cx) * k), b = Math.round(cy + (y - cy) * k); K.R(a, b, Math.max(1, Math.round(cx + (x + w - cx) * k) - a), Math.max(1, Math.round(cy + (y + h - cy) * k) - b), this.fillStyle); } });
      /* a stone bird bath, cut open in front so that the water can be seen; lv is the height of the water, old the height it had */
      const bath = (K, x, f, z, lv, old, sw = 0) => { const r = (v) => Math.round(v * z), X0 = Math.round(x), F0 = Math.round(f); K.rbox(X0 - r(8), F0 - r(3), r(16) + 1, r(3), STD); poly(K, [[X0 - r(3), F0 - r(9)], [X0 + r(3), F0 - r(9)], [X0 + r(5), F0 - r(3)], [X0 - r(5), F0 - r(3)]], STO); poly(K, [[X0 - r(16), F0 - r(24)], [X0 + r(16), F0 - r(24)], [X0 + r(12), F0 - r(8)], [X0 - r(12), F0 - r(8)]], STO); poly(K, [[X0 - r(13), F0 - r(24)], [X0 + r(13), F0 - r(24)], [X0 + r(10), F0 - r(11)], [X0 - r(10), F0 - r(11)]], "#FFFFFF"); const b = F0 - r(11), hw = (y) => Math.round(lerp(r(10), r(13), (b - y) / r(13))) - 1; for (let y = b - 1; y > b - r(lv); y--) K.R(X0 - hw(y), y, hw(y) * 2 + 1, 1, WAT); const ty = b - r(lv); K.R(X0 - hw(ty), ty, hw(ty) * 2 + 1, Math.max(1, r(1)), WL); if (old > lv) { const oy = b - r(old); for (let q = -hw(oy); q <= hw(oy); q += 2) K.R(X0 + q, oy, 1, 1, "#7FA9C9"); } K.R(X0 - r(15), F0 - r(23), Math.max(1, r(1)), r(5), "#FFFFFF"); void sw; return ty; };
      /* a sparrow; d is the way it looks */
      const bird = (K, x, y, z, o = {}) => { const { d = 1, fly = 0, face = 0 } = o, r = (v) => Math.round(v * z), X0 = Math.round(x), Y0 = Math.round(y), O = (a, b, p, q, c) => { ell(K, X0 + r(a), Y0 + r(b), Math.max(1, r(p)) + 1, Math.max(1, r(q)) + 1, OUTL); ell(K, X0 + r(a), Y0 + r(b), Math.max(1, r(p)), Math.max(1, r(q)), c); }; poly(K, [[X0 - d * r(4), Y0 - r(4)], [X0 - d * r(10), Y0 - r(6)], [X0 - d * r(9), Y0 - r(3)], [X0 - d * r(4), Y0 - r(1)]], "#A98B6C"); O(0, -4, 5, 4, "#F3E9D8"); if (fly) poly(K, [[X0 - r(2), Y0 - r(5)], [X0 + r(2), Y0 - r(5)], [X0 - d * r(3), Y0 - r(5) - r(fly * 7)]], "#B99C7C"); else ell(K, X0 - d * r(2), Y0 - r(4), Math.max(1, r(3)), Math.max(1, r(2)), "#B99C7C"); O(d * (face ? 1 : 3), -10, 4, 3.5, "#F3E9D8"); ell(K, X0 + r(d * (face ? 1 : 3)), Y0 - r(12), Math.max(1, r(3.4)), Math.max(1, r(1.4)), "#A98B6C"); const hx = X0 + r(d * (face ? 1 : 3)); if (z > 1.5) { K.R(hx + d * r(1) - 1, Y0 - r(11), 2, 3, OUTL); K.R(hx + d * r(4) + (d > 0 ? 0 : -r(2)), Y0 - r(10), r(2) + 1, 3, YLD); } else { K.R(hx + (d > 0 ? 1 : -1), Y0 - r(11), 1, 2, OUTL); K.R(hx + (d > 0 ? r(4) : -r(4) - 2), Y0 - r(10), 3, 2, YLD); } };
      return pxStage(svg, api, (K, t) => {
        const { R, P } = K, { z, X, Y } = cam(t), pl = (pts, c, l) => poly(K, pts.map(([x, y]) => [X(x), Y(y)]), c, l), bx = (x, y, w, h, c) => K.rbox(Math.round(X(x)), Math.round(Y(y)), Math.round(w * z), Math.round(h * z), c), fr = (x, y, w, h, c) => R(Math.round(X(x)), Math.round(Y(y)), Math.max(1, Math.round(w * z)), Math.max(1, Math.round(h * z)), c);
        K.vgrad(0, 0, SW, SH, "#C6E9FF", "#F9FDFF", 7); if (z < 1.9) { sunC(K, Math.round(X(24)), Math.round(Y(16)), 9); } cloudS(K, Math.round(X(70)), Math.round(Y(z > 1.5 ? 56 : 22))); cloudS(K, Math.round(X(134)), Math.round(Y(z > 1.5 ? 50 : 30))); ell(K, Math.round(X(100)), Math.round(Y(122)), Math.round(150 * z), Math.round(12 * z), "#DDF5E6");
        /* the wire on its poles goes from one building to the other */
        const PO = [[52, 79], [74, 75], [108, 75], [148, 79]], wire = (k) => { const a = PO[k], b = PO[k + 1], o = []; for (let i = 0; i <= 8; i++) { const u = i / 8; o.push([X(lerp(a[0], b[0], u)), Y(lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * 3)]); } return o; };
        /* the hills */
        const hill = []; for (let x = -40; x <= 240; x += 2) hill.push([x, path(x)]); [[78, 27, 15], [121, 28, 19]].forEach(([c, w, h], i) => { const q = []; for (let k = -12; k <= 12; k++) { const x = c + (k / 12) * w; q.push([x, 131 - h * bmp((x - c) / w)]); } void q; void i; });
        PO.forEach(([x, y]) => { const f = path(x) + 2; seg1(K, [X(x), Y(y)], [X(x), Y(f)], OUTL, Math.round(1.6 * z) + 2); seg1(K, [X(x), Y(y)], [X(x), Y(f)], "#D9B282", Math.max(1, Math.round(1.6 * z))); seg1(K, [X(x - 4), Y(y + 1)], [X(x + 4), Y(y + 1)], OUTL, Math.round(z) + 1); }); [0, 1, 2].forEach((k) => { const w = wire(k); for (let i = 0; i < 8; i++) seg1(K, w[i], w[i + 1], "#4E5670", 1); });
        pl(hill.concat([[240, 220], [-40, 220]]), "#BDE9CB", null); for (let i = 0; i + 1 < hill.length; i++) seg1(K, [X(hill[i][0]), Y(hill[i][1])], [X(hill[i + 1][0]), Y(hill[i + 1][1])], "#7CC59A", 1);
        /* the low, pale data center */
        bx(1, 88, 52, 43, "#E4ECF7"); bx(-1, 84, 56, 5, "#B9CBE4"); fr(2, 90, 50, 1, "#FFFFFF"); for (let i = 0; i < 6; i++) { bx(5 + i * 8, 94, 6, 14, "#CFDDEF"); for (let j = 0; j < 3; j++) fr(6 + i * 8, 97 + j * 4, 4, 1, "#8FA6C6"); if (Math.sin(t * 3 + i * 1.9) > 0) fr(7 + i * 8, 106, 1, 1, "#6C8EF5"); else fr(7 + i * 8, 106, 1, 1, "#7FD8AE"); } fr(1, 131, 52, 0.6, OUTL);
        /* the small, tidy power plant */
        pl([[171, 131], [173, 84], [189, 84], [191, 131]], "#EEF3FA"); fr(174, 85, 14, 1.5, "#FFFFFF"); [92, 104, 116].forEach((y) => fr(175, y, 12, 1, "#D3DCEA")); bx(146, 100, 30, 31, "#FFF0C4"); bx(144, 96, 34, 5, "#8FC3F7"); [[150, 105], [158, 105], [166, 105]].forEach(([x, y]) => bx(x, y, 5, 7, "#D6EEFC")); bx(157, 118, 8, 13, "#BFF0D8");
        { const q = (t * 0.22 + 0.6) % 1, sx = 181 + q * 3, sy = 78 - q * 12, s = Math.sin(Math.PI * Math.min(1, q * 1.15 + 0.12)); if (s > 0.15) { const E = [[0, 0, 5, 4], [-4, 1, 4, 3], [4, 1, 4, 3]].map(([a, b, c, d]) => [X(sx + a * s), Y(sy + b * s), Math.max(1, Math.round(c * s * z)), Math.max(1, Math.round(d * s * z))].map(Math.round)); E.forEach(([a, b, c, d]) => ell(K, a, b, c + 1, d + 1, "#C9D6E6")); E.forEach(([a, b, c, d]) => ell(K, a, b, c, d, "#FFFFFF")); } }
        /* grass in front */
        pl([[-60, 133], [260, 133], [260, 230], [-60, 230]], "#C9F0D5", null); for (let i = 0; i < 34; i++) { const x = -30 + i * 8.3, y = 137 + ((i * 7) % 13); fr(x, y, 0.5, 2, "#97D6AE"); fr(x + 1.4, y - 1, 0.5, 3, "#97D6AE"); }
        /* water levels: a tiny step here, a clearly bigger one there */
        const lv1 = 12 - 1 * mov(t, D1, D1e), lv2 = 12 - 5 * mov(t, D2, D2e), pt = (i) => Math.round(Math.sin(t * 2.2 + i) * 0.7);
        const lift = mov(t, LF, LF1) * (1 - mov(t, PUT, PUT1)), wkC = mov(t, CA, CA1) * (1 - mov(t, BA, BA1)), lu = cl(lift / 0.6), lo = mov(lift, 0.55, 1), stx = 138 - 52 * wkC, b2x = lerp(B2, stx, lo) , b2f = GY - 27 * lu, held = lift > 0.01;
        ell(K, Math.round(X(B1)), Math.round(Y(GY)), Math.round(11 * z), 1, SHD); const y1 = bath(K, X(B1), Y(GY), z, lv1, t > D1 ? 12 : 0); ell(K, Math.round(X(held ? b2x : B2)), Math.round(Y(GY)), Math.round(11 * z), 1, SHD);
        /* the agent: on the scooter, then on foot */
        const ax = scX(t), onS = t < ZO - 0.4, walk = (t > CA && t < CA1) || (t > BA && t < BA1); let y2;
        if (t < LF - 0.3) { y2 = bath(K, X(B2), Y(GY), z, lv2, t > D2 ? 12 : 0); }
        if (t < LF - 0.3 && z > 1.5) { const px = path(ax) < 130.5 ? path(ax) : 131, front = onS ? 0 : 0; const ya = Y(gnd(ax - 7.5)), yb = Y(gnd(ax + 7.5)), f0 = (ya + yb) / 2, sx = X(ax) + front, sl = (yb - ya) / 30, k = z / 2, W = zoomM(K, sx, f0, k), wy = (d) => f0 + d * sl * 1; void px;
          [[-15, 0], [15, 0]].forEach(([d]) => { const cy = Math.round(wy(d)) - 4; pxDisc(W, Math.round(sx + d), cy, 4, OUTL); pxDisc(W, Math.round(sx + d), cy, 2, "#FFFFFF"); }); const dk = [[sx - 15, wy(-15) - 7], [sx + 14, wy(14) - 7]]; seg1(W, dk[0], dk[1], OUTL, 5); seg1(W, dk[0], dk[1], "#7FD8AE", 3); const hb = [sx + 21, wy(14) - 35]; seg1(W, dk[1], hb, OUTL, 5); seg1(W, dk[1], hb, "#7FD8AE", 3); seg1(W, [hb[0] - 4, hb[1]], [hb[0] + 3, hb[1]], OUTL, 4);
          const f = Math.round(f0 - 9), g = Math.round(sx - 2); robo(W, g, f, SK, { na: 1, d: t < 4 ? -2 : 2, up: t < 4 ? 1 : t > RD1 && t < D2e + 0.4 ? 0 : t < RD0 ? 4 : 2, happy: t > RD0 && t < RD1 ? 1 : 0 }); rArm(W, g, f, -1, [g + 4, f - 15], SK); rArm(W, g, f, 1, [hb[0] - 3, hb[1] + 2], SK); }
        else { /* the scooter waits, the agent lifts the bath */ const q = X(131), fq = Y(139); [-7, 7].forEach((d) => { pxDisc(K, Math.round(q + d), Math.round(fq) - 2, 2, OUTL); P(Math.round(q + d), Math.round(fq) - 2, "#FFFFFF"); }); seg1(K, [q - 7, fq - 3], [q + 7, fq - 3], OUTL, 3); seg1(K, [q - 7, fq - 3], [q + 7, fq - 3], "#7FD8AE", 1); seg1(K, [q + 7, fq - 3], [q + 10, fq - 17], OUTL, 3); seg1(K, [q + 7, fq - 3], [q + 10, fq - 17], "#7FD8AE", 1); seg1(K, [q + 8, fq - 17], [q + 12, fq - 17], OUTL, 2);
          const g = Math.round(X(stx)), HD = (s) => [lerp(X(b2x) - 9 + (s > 0 ? 5 : 0), g + s * 9, lo), by - 3], f = Math.round(Y(142)), hop = walk ? Math.round(Math.abs(Math.sin(t * 10)) * 1) : 0, by = Y(b2f) - hop, back = t > PUT1 ? 1 : 0; if (lift > 0.02) { mini(K, g, f - hop, SK, { step: ft(t, walk, 9), d: t > SHK && t < SHK1 ? 0 : lo > 0.5 && t < BA ? -1 : 1, aL: HD(-1), aR: HD(1) }); y2 = bath(K, X(b2x), by, z, lv2, 12); [-1, 1].forEach((s) => { const h = HD(s).map(Math.round); pxDisc(K, h[0], h[1], 2, OUTL); pxDisc(K, h[0], h[1], 1, SK.l); }); } else { y2 = bath(K, X(B2), Y(GY), z, lv2, 12); mini(K, g, f, SK, { d: 1, happy: back }); } }
        /* the two sparrows: in their baths, later side by side on the wire */
        const fl = mov(t, FLY, FLY1), W1 = [79, 77.2], W2 = [103, 77.2]; [[B1, y1, W1, 1, 0], [B2, y2, W2, -1, 1.7]].forEach(([b, y, w, d, i]) => { if (fl <= 0) { const spl = (i ? t > D2 && t < D2e : t > D1 && t < D1e); bird(K, X(b), y + Math.round(z) + pt(i), z * 0.92, { d, fly: spl ? Math.abs(Math.sin(t * 14)) : 0 }); const cl2 = clip(K, X(b) - 13 * z, y + 1, X(b) + 13 * z, y + 3 * z); for (let q = -11; q <= 11; q++) cl2.R(Math.round(X(b) + q * z), y + 1, Math.ceil(z), Math.round(3 * z), WAT); if (spl) [[-7, 5], [-4, 8], [5, 8], [8, 5]].forEach(([p, h], j) => { const u = (t * 2.4 + j * 0.25) % 1; R(Math.round(X(b) + p * z * (0.7 + u * 0.5)), Math.round(y - Math.sin(u * Math.PI) * h * z), Math.max(1, Math.round(z * 0.9)), Math.max(1, Math.round(z * 0.9)), "#8FD0F2"); }); }
          else { const u = fl, x = lerp(b, w[0], u), yy = lerp(y, Y(w[1]), u) - Math.sin(u * Math.PI) * 10, no = t > SHK && t < SHK1, dd = no ? (Math.sin((t - SHK) * 12) > 0 ? 1 : -1) : u < 1 ? (i ? -1 : 1) : t < SHK ? 1 : t < PUT1 ? d : (i ? -1 : 1); bird(K, X(x), yy, 1.05, { d: dd, face: no ? 1 : 0, fly: u < 1 ? Math.abs(Math.sin(t * 16)) : 0 }); } });
        /* we start behind a sunny window */
        const wo = Math.round(mov(t, OPN, OPN + 1.1) * 40); if (wo < 40) { const q = 7 - wo; [[-40, -40 + q - 0, 280, 40], [-40, SH - q + 1, 280, 40], [-40 + q, -10, 40, 200], [SW - q, -10, 40, 200]].forEach(([x, y, w, h]) => K.rbox(x, y, w, h, "#FFFFFF")); [[-30 + q + 10, 1], [SW - q - 10, -1]].forEach(([x], i) => { const a = i ? SW - q - 13 + 0 : q - 1; poly(K, i ? [[SW - q - 15 + 0, q], [SW - q, q], [SW - q, 92], [SW - q - 7, 88]] : [[q, q], [q + 15, q], [q + 7, 88], [q, 92]], "#CDB8FF"); void a; void x; }); }
        void P;
      }, (g) => { const A = mpl(g, "at the data center", { size: 15, fill: "#FFFFFF" }).g, B = mpl(g, "at the power plant", { size: 15, fill: "#FFFFFF" }).g; return (t) => { const { X, Y } = cam(t), z = cam(t).z, y = Math.min(144.5, Y(GY) + 7 * lerp(1, 1.1, z - 1)); popPut(A, t, L1, X(B1) * 4, y * 4); if (X(B1) < 23) see(A, 0); popPut(B, t, L2, (X(B2) + 5 * (2 - z)) * 4, y * 4); }; });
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
