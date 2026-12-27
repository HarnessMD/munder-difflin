/* Bright coded scenes for "Claude Code's advisor turns off". Vanilla JS, no library.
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
  /* a label of two or three lines in a box of a fixed size */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.24 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };


  /* the eyes of a cast member, turned to the left or the right */
  const look = (K, x, y, d, s = 1) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, s, s, d > 0 ? "#FAF8F4" : OUTL); K.R(x + (c + 1) * s, y + 9 * s, s, s, d > 0 ? OUTL : "#FAF8F4"); });
  /* a plain phone, wide top edge for its name; lit = screen on */
  const YOU = "pam", MNT = "#7FD8AE";
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  /* the small helper of this page: a round head with two eyes, an aerial, two feet. w is odd. line = only its outline, for the plan on the wall */
  const helper = (K, cx, foot, w = 11, o = {}) => {
    const { R, P, rbox } = K, { c = "#B69CFF", d = 0, up = 0, line = "" } = o, h = (w - 1) / 2, hh = Math.round(w * 0.7), bh = Math.max(3, Math.round(w * 0.32)), b = Math.floor(w * 0.3), top = foot - 2 - bh - hh, L = line || OUTL;
    cx = Math.round(cx); R(cx, top - 2, 1, 2, L); if (line) P(cx, top - 3, L); else { R(cx - 1, top - 4, 3, 3, OUTL); P(cx, top - 3, "#FFCA54"); }
    if (line) { R(cx - h + 1, top, w - 2, 1, L); R(cx - h + 1, top + hh - 1, w - 2, 1, L); R(cx - h, top + 1, 1, hh - 2, L); R(cx + h, top + 1, 1, hh - 2, L); P(cx - 2, top + 3, L); P(cx + 2, top + 3, L); R(cx - b, top + hh, 1, bh + 1, L); R(cx + b, top + hh, 1, bh + 1, L); R(cx - b, foot - 1, b * 2 + 1, 1, L); return top; }
    const e = w > 13 ? 3 : 2, s = w > 13 ? 2 : 1; R(cx - b, foot - 2, 2, 2, OUTL); R(cx + b - 1, foot - 2, 2, 2, OUTL); rbox(cx - b - 1, top + hh - 1, b * 2 + 3, bh + 1, c);
    [-1, 1].forEach((k) => { const x0 = cx + k * (b + 1), y0 = top + hh + 1; if (up && (up === 2 || k === (d < 0 ? -1 : 1))) { const z = [x0 + k * Math.round(w * 0.3), y0 - Math.round(w * (w > 13 ? 0.5 : 0.35))]; seg1(K, [x0, y0], z, OUTL, w > 13 ? 4 : 2); if (w > 13) seg1(K, [x0, y0], z, c, 2); } else R(k > 0 ? x0 : x0 - 1, y0, 2, 2, OUTL); });
    rbox(cx - h, top, w, hh, c); R(cx - h + 1, top + 1, w - 2, 1, "#D6C8FF"); rbox(cx - h + 1, top + 2, w - 2, hh - 3, "#FFFFFF", "#FFFFFF"); [-e, e - s + 1].forEach((x) => R(cx + x + d, top + Math.round(hh * 0.42), s, s + 1, OUTL)); return top;
  };
  /* this page: the coding agent is one small robot in lilac, without a name. People are cast figures */
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2); };
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10)); };
  /* this page: three agents, the same on every picture. The old advisor with round glasses, the author, the reviewer */
  const AU = "jim", RV = "angela", MGN = "#8C70E0";
  CAST.old = { r: CAST.stanley.r, p: CAST.stanley.p.slice() }; [[1, "#C3C9D4"], [2, "#DDE1E9"], [6, "#C3C9D4"], [8, "#785038"], [7, "#785038"], [12, "#8CC4A8"], [13, "#5F9A80"], [14, "#F4F2EE"]].forEach(([i, c]) => { CAST.old.p[i] = c; });
  /* round glasses: d = left, middle, right; low = eyes on the paper */
  const old = (K, x, y, d = 0, low = 0) => { giant(K, "old", x, y); [12, 23].forEach((c) => { pxDisc(K, x + c, y + 19, 5, OUTL); pxDisc(K, x + c, y + 19, 4, "#F4F9FF"); K.R(x + c - 3, y + 16, 7, 1, "#785038"); K.R(x + c - 4, y + 17, 9, 1, "#785038"); K.R(x + c - 1 + d, y + 18 + low, 3, 3, OUTL); }); };
  /* a big magnifying glass: the middle of the lens, its radius, the end of the handle */
  const lens = (K, cx, cy, r, hx, hy, w = 5) => { seg1(K, [cx, cy], [hx, hy], OUTL, w + 2); seg1(K, [cx, cy], [hx, hy], "#C29468", w); pxDisc(K, cx, cy, r + 3, OUTL); pxDisc(K, cx, cy, r + 2, "#FFCA54"); pxDisc(K, cx, cy, r, OUTL); pxDisc(K, cx, cy, r - 1, "#DCF0FF"); for (let i = 0; i < Math.round(r * 0.7); i++) K.R(cx - Math.round(r * 0.55) + i, cy - Math.round(r * 0.1) - i, 2, 2, "#FFFFFF"); };
  const laptop = (K, x, y) => { K.box(x, y, 24, 14, "#8E949E"); K.R(x + 1, y + 1, 22, 1, "#C9CFD6"); K.R(x + 11, y + 6, 2, 2, "#FFE08C"); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 2.5,
    build(svg) {
      return pxHero16(svg, "Claude Code's advisor turns off", (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, AW, 128, "#FFF4D8", "#FFFCF2", 8); for (let x = 9; x < AW; x += 16) R(x, 0, 1, 124, "#FBEBC4"); R(0, 124, AW, 5, "#FFFFFF"); R(0, 129, AW, 1, "#D8C7A4"); R(0, 130, AW, AH - 130, "#EBD9BC"); for (let y = 138; y < AH; y += 9) { R(0, y, AW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < AW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        [[42, 34], [196, 40]].forEach(([x, w]) => { box(x, 12, w, 40, "#C29468"); K.vgrad(x + 3, 15, w - 6, 34, "#BFE0F7", "#FFF9E2", 6); R(x + w / 2 - 1, 15, 2, 34, "#C29468"); box(x - 3, 51, w + 6, 4, "#DDB98D"); });
        /* the two doors */
        [[-6, 26], [298, 28]].forEach(([x, w]) => { box(x, 30, w, 100, "#C29468"); K.vgrad(x + 4, 34, w - 8, 95, "#CDEBFA", "#EAF7E4", 8); R(x + 4, 112, w - 8, 17, "#BFE6C8"); });
        /* the chair, empty, still turning */
        const q = Math.round(Math.sin(t * 2.2) * 1.4), CX = 130 + q, BL = "#6C8EF5", LB = "#A9BEFF", DB = "#5170D6"; R(82, 143, 98, 3, "rgba(38,34,46,0.18)"); [[-34, 0], [34, 0], [-16, 3], [16, 3]].forEach(([a, b]) => { seg1(K, [130, 132], [130 + a, 138 + b], OUTL, 6); seg1(K, [130, 132], [130 + a, 138 + b], "#8E949E", 4); pxDisc(K, 130 + a, 141 + b, 3, OUTL); }); box(126, 118, 9, 16, "#8E949E");
        poly(K, [[CX - 38, 26], [CX - 30, 10], [CX - 16, 4], [CX + 16, 4], [CX + 30, 10], [CX + 38, 26], [CX + 36, 104], [CX - 36, 104]], BL); poly(K, [[CX - 27, 24], [CX - 20, 14], [CX - 10, 10], [CX + 10, 10], [CX + 20, 14], [CX + 27, 24], [CX + 26, 92], [CX - 26, 92]], "#86A3FB", DB); for (let j = 0; j < 5; j++) for (let i = 0; i < 3 - (j % 2); i++) { const x = CX - 16 + i * 16 + (j % 2) * 8, y = 24 + j * 14; pxDisc(K, x, y, 2, DB); P(x - 1, y - 1, "#DCE6FF"); seg1(K, [x + 3, y + 3], [x + 6, y + 10], "#7391F2"); seg1(K, [x - 3, y + 3], [x - 6, y + 10], "#7391F2"); } R(CX - 14, 5, 28, 1, LB);
        rbox(CX - 30, 88, 60, 17, LB); R(CX - 28, 89, 56, 2, "#DCE6FF"); rbox(CX - 32, 103, 64, 16, BL); R(CX - 30, 104, 60, 1, LB); [-1, 1].forEach((k) => { const x = k < 0 ? CX - 47 : CX + 30; rbox(x, 74, 18, 46, BL); R(x + 2, 86, 2, 32, LB); pxDisc(K, x + 8, 76, 10, OUTL); pxDisc(K, x + 8, 76, 9, "#86A3FB"); pxDisc(K, x + 8, 76, 5, DB); pxDisc(K, x + 8, 76, 4, BL); });
        [[-1, 0], [1, 1]].forEach(([k, i]) => { const f = Math.floor(t * 3 + i) % 2; for (let a = 0; a < 7; a++) R(130 + k * (52 + Math.round(Math.sin((a / 6) * Math.PI) * 3) + f), 118 + a * 2, 2, 2, "#B69CFF"); });
        /* the old one leaves */
        const b1 = Math.floor(t * 3) % 2; R(22, 142, 42, 3, "rgba(38,34,46,0.18)"); old(K, 27, 77 - b1, -1); const by = 112 - b1; { const x = 1; pxDisc(K, x + 7, by - 12, 7, OUTL); pxDisc(K, x + 7, by - 12, 6, "#5E9A2E"); pxDisc(K, x + 5, by - 14, 3, "#7DB548"); R(x + 6, by - 6, 3, 6, "#83603F"); box(x + 15, by - 10, 6, 12, "#8FA9F8"); box(x + 20, by - 7, 5, 10, "#FFCA54"); box(x - 3, by, 32, 20, "#DDB98D"); R(x - 2, by + 1, 30, 2, "#EED3AC"); R(x + 8, by + 3, 8, 5, "#C29468"); armW(K, "old", [30, by + 10], [23, by + 15]); }
        /* the author at the desk */
        R(186, 142, 56, 3, "rgba(38,34,46,0.18)"); fig(K, AU, 196, 65, Math.sin(t * 1.7) > 0 ? 1 : -1); box(188, 113, 52, 5, "#DDB98D"); R(189, 114, 50, 1, "#EED3AC"); box(191, 117, 46, 25, "#A37853"); R(192, 118, 44, 1, "#C29468"); laptop(K, 202, 100);
        /* the new one comes in with a glass taller than itself */
        const b2 = Math.floor(t * 3 + 1) % 2; R(262, 142, 42, 3, "rgba(38,34,46,0.18)"); fig(K, RV, 268, 78 - b2, -1); lens(K, 257, 44 - b2, 15, 257, 139 - b2, 6); armW(K, RV, [272, 122 - b2], [259, 113 - b2]);
      });
    },
  };

  SC.hotline = {
    dur: 12, still: 11.4,
    build(svg, api) {
      const D1 = 1.4, OF1 = 2.5, D2 = 4.4, OF2 = 5.7, W1 = 7, W2 = 7.9, FL = 8.5, UP = 8.8, ON = 9.4, DY = 94, P1 = 68, P2 = 168, S1 = [98, 80], S2 = [138, 80];
      const phone = (K, cx, y, lit, t, c) => { const { R, rbox } = K; if (lit) { const g = Math.floor(t * 4) % 2; pxDisc(K, cx, y - 25, 10 + g, "rgba(127,216,174,0.28)"); pxDisc(K, cx, y - 25, 8, "rgba(127,216,174,0.35)"); } R(cx - 1, y - 22, 3, 6, OUTL); pxDisc(K, cx, y - 25, 5, OUTL); pxDisc(K, cx, y - 25, 4, lit ? MNT : "#AEB4BF"); R(cx - 2, y - 28, 2, 2, lit ? "#F2FFF9" : "#D9DCE4"); R(cx - 5, y - 21, 11, 3, OUTL); poly(K, [[cx - 9, y - 14], [cx + 9, y - 14], [cx + 16, y - 1], [cx - 16, y - 1]], c[0]); seg1(K, [cx - 8, y - 13], [cx + 8, y - 13], c[1]); rbox(cx - 18, y - 19, 37, 6, c[0]); R(cx - 16, y - 18, 33, 1, c[1]); [cx - 18, cx + 11].forEach((x) => rbox(x, y - 19, 8, 9, c[0])); pxDisc(K, cx, y - 6, 5, OUTL); pxDisc(K, cx, y - 6, 4, "#FFFFFF"); [[-2, -1], [0, -2], [2, -1], [2, 1], [0, 2], [-2, 1]].forEach(([a, b]) => K.P(cx + a, y - 6 + b, "#8E949E")); };
      const cable = (K, a, m, b) => { [[OUTL, 3], ["#6E7480", 1]].forEach(([c, w]) => { let p = a; for (let i = 1; i <= 12; i++) { const q = qb(a, m, b, i / 12); seg1(K, p, q, c, w); p = q; } }); };
      const sock = (K, [x, y]) => { K.rbox(x - 5, y - 5, 11, 11, "#FFFFFF"); K.R(x - 2, y - 1, 1, 3, OUTL); K.R(x + 2, y - 1, 1, 3, OUTL); };
      const plug = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 3, y - 3, 7, 7, "#8E949E"); K.R(x - 2, y - 2, 5, 1, "#C9CFD6"); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 120); R(0, 0, SW, 115, "#EFF6FF"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 115, "#DFEBFA"); box(158, 10, 36, 32, "#C29468"); K.vgrad(160, 12, 32, 28, "#BFE0F7", "#FFF9E2", 5); R(175, 12, 2, 28, "#C29468"); R(160, 26, 32, 2, "#C29468");
        const on1 = t < OF1 || t > ON, on2 = t < OF2;
        /* the calendar */
        box(91, 10, 54, 60, "#6C8EF5"); R(92, 11, 52, 1, "#A9BEFF"); box(94, 21, 48, 46, "#FFFFFF"); R(95, 64, 46, 1, "#C9D7FF"); R(95, 62, 46, 1, "#DCE6FF"); [102, 117, 132].forEach((x) => { box(x, 6, 4, 11, "#C9CFD6"); }); if (t < D1 + 0.1) for (let a = 0; a < 6; a++) for (let b = 0; b < 4; b++) box(98 + a * 7, 25 + b * 9, 6, 7, b === 1 && a === 3 ? MNT : "#EAF1FF", "#C9D7FF");
        /* the switch on the wall */
        const sw = t > FL; rbox(39, 35, 12, 18, "#FFFFFF"); box(42, 38, 6, 12, "#C9CFD6"); rbox(41, sw ? 37 : 45, 8, 6, sw ? MNT : "#8E949E");
        /* the person */
        const w = cl((t - W1) / (W2 - W1)), X = Math.round(lerp(-40, 1, w)), wk = w > 0 && w < 1 ? Math.floor(t * 8) % 2 : 0; if (w > 0) fig(K, YOU, X, 52 - wk, 1);
        /* desks */
        [[2, 86], [142, 56]].forEach(([x, wd]) => { R(x, 126, wd, 2, "rgba(38,34,46,0.2)"); box(x, DY, wd, 5, "#DDB98D"); R(x + 1, DY + 1, wd - 2, 1, "#EED3AC"); box(x + 3, DY + 4, wd - 6, 23, "#A37853"); R(x + 4, DY + 5, wd - 8, 1, "#C29468"); });
        /* wires and phones */
        sock(K, S1); sock(K, S2); cable(K, [P2 - 14, DY - 4], [146, DY - 1], S2); plug(K, ...S2);
        const dr = cl((t - OF1) / 0.45), hop = io(cl((t - UP) / 0.5)); let e = S1; if (dr > 0) e = [lerp(S1[0], 94, dr), lerp(S1[1], 118, dr * dr)]; if (hop > 0) e = qb([94, 118], [112, 84], S1, hop); cable(K, [P1 + 14, DY - 4], dr > 0 && hop < 1 ? [90, DY - 6] : [90, DY - 1], e); plug(K, ...e);
        phone(K, P1, DY, on1, t, ["#FFCA54", "#FFE9A0"]); phone(K, P2, DY, on2, t, ["#B69CFF", "#E6DEFF"]);
        [[OF1, S1], [ON - 0.1, S1]].forEach(([a, p], i) => { if (t > a && t < a + 0.4) [[-9, -6], [9, -6], [-9, 6], [9, 6]].forEach(([x, y]) => R(p[0] + x, p[1] + y, 2, 2, i ? "#3F8F5E" : "#8E949E")); });
        const r = io(cl((t - W2) / (FL - W2))), bk2 = io(cl((t - FL - 0.4) / 0.5)), h = [lerp(lerp(X + 34, 43, r), X + 28, bk2), lerp(lerp(90, 48, r), 92, bk2)]; if (w > 0) armW(K, YOU, [X + 32, 98 - wk > 97 ? 97 : 97], [h[0], h[1]]);
        if (w > 0) { R(X < 2 ? 2 : X, DY, 40, 5, OUTL); box(2, DY, 86, 5, "#DDB98D"); R(3, DY + 1, 84, 1, "#EED3AC"); box(5, DY + 4, 40, 23, "#A37853"); R(6, DY + 5, 39, 1, "#C29468"); R(44, DY + 5, 1, 21, "#A37853"); if (bk2 > 0.9) rbox(X + 25, DY - 4, 8, 7, tint(YOU, 8, 10)); }
      }, (g) => {
        const page = (d) => { const p = el("g", {}, g); el("rect", { x: -96, y: -92, width: 192, height: 184, fill: "#FFFFFF", stroke: OUTL, "stroke-width": 3 }, p); txt(p, 0, 8, d, { "text-anchor": "middle", "font-size": 84, "font-weight": 700, fill: OUTL }); txt(p, 0, 58, "January", { "text-anchor": "middle", "font-size": 32, "font-weight": 700, fill: OUTL }); return p; };
        const B = page("20"), A = page("5"); [P1, P2].forEach((x) => pl(g, x * 4 + 2, 212, "advisor", { size: 20 })); put(cardN(g, ["subscriptions", "and Console"], 20, 184, 62), 180, 548); put(cardN(g, ["Claude Platform", "on AWS"], 20, 200, 62), 680, 548); const S = mpl(g, "set to 1", { size: 20, fill: "#BFF0D8" }).g;
        return (t) => { const a = cl((t - D1) / 0.35), k = io(cl((t - D2) / 0.9)), b = cl((t - D2) / 0.3); see(A, a > 0 ? 1 : 0); const q = qb([472, 176], [470, 430], [264, 439], k), sc = lerp(1, 0.5, k); put(A, k > 0 ? q[0] : 472, k > 0 ? q[1] : lerp(150, 176, bk(a)), sc, sc, k > 0 && k < 1 ? -Math.sin(k * Math.PI) * 14 : 0); see(B, b > 0 ? 1 : 0); put(B, 472, 176); popPut(S, t, FL, 180, 104); };
      });
    },
  };

  SC.note = {
    dur: 13, still: 12.4,
    build(svg, api) {
      const RG = 2.6, PA = 2.9, FO = 3.7, LB = 4.3, S1 = 4.9, S2 = 5.6, UN = 5.9, DR = [6.6, 7.2, 7.8], DL = [[146, 51], [166, 51], [146, 51]], RD = 8.6, RE = 10.2, B1 = 10.6, B2 = 11.3, FY = 122, HY = 96;
      const lines = (K, x, y, w, n) => { for (let i = 0; i < n; i++) K.R(x + 2, y + 3 + i * 3, i % 2 ? w - 7 : w - 4, 1, "#8E949E"); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, FY); R(0, 0, 98, FY - 5, "#FFF8E6"); for (let x = 8; x < 98; x += 14) R(x, 0, 1, FY - 5, "#F8EBC9"); R(104, 0, 96, FY - 5, "#EFEBFF"); for (let x = 112; x < SW; x += 14) R(x, 0, 1, FY - 5, "#E2DBFA");
        const pale = io(cl((t - PA) / 0.6)), W = "#FFFFFF";
        /* everything said so far: the roll on the floor, and its reader */
        box(12, 112, 26, 5, "#C29468"); [14, 32].forEach((x) => box(x, 116, 4, 14, "#83603F")); const sweep = Math.sin(t * 1.9), rd = t < PA; old(K, 7, 52, rd ? (sweep > 0.35 ? 1 : sweep < -0.35 ? -1 : 0) : 0, 1); R(12, 124, 24, 1, OUTL);
        const g = io(cl((t - 0.2) / (RG - 0.2))), xl = Math.round(lerp(50, 6, g)); if (g > 0) { R(xl, 129, 70 - xl, 15, OUTL); R(xl, 130, 69 - xl, 13, W); for (let u = 0; u < 66; u += 1) { const x = 66 - u, v = u % 26; if (x <= xl + 6 || x > 56) continue; if (v < 10) R(x, 132, 1, v < 1 || v > 8 ? 5 : 5, "#E4ECFF"); if (v > 12 && v < 24) R(x, 136, 1, 5, "#F1F2F6"); if (v > 1 && v < 8) { P(x, 134, "#8FA9F8"); } if (v > 14 && v < 22) P(x, 138, "#B8BEC6"); } pxDisc(K, xl + 2, 136, 8, OUTL); pxDisc(K, xl + 2, 136, 7, "#F4F6FB"); pxDisc(K, xl + 2, 136, 4, OUTL); pxDisc(K, xl + 2, 136, 3, W); }
        if (pale > 0) R(0, 0, 97, SH, `rgba(255,253,248,${0.58 * pale})`);
        /* the author at the desk */
        fig(K, AU, 58, 50, t < PA ? -1 : 1); R(50, 129, 47, 2, "rgba(38,34,46,0.18)"); box(48, 95, 49, 5, "#DDB98D"); R(49, 96, 47, 1, "#EED3AC"); box(51, 99, 44, 25, "#A37853"); R(52, 100, 42, 1, "#C29468"); rbox(50, 83, 22, 12, "#8E949E"); R(51, 84, 20, 1, "#C9CFD6"); R(53, 80, 16, 4, OUTL); R(54, 81, 14, 3, W);
        /* the paper falls over the front of the desk */
        box(52, 91, 15, 40, W); const mv = rd ? Math.floor(t * 8) % 24 : 0; for (let y = 0; y < 36; y++) { const v = (y - mv + 48) % 24; if (v < 9) R(54, 93 + y, 7, 1, v === 3 || v === 6 ? "#8FA9F8" : "#E4ECFF"); else if (v > 11 && v < 21) R(58, 93 + y, 7, 1, v === 14 || v === 17 ? "#B8BEC6" : "#F1F2F6"); } R(53, 128, 13, 4, W); if (pale > 0) R(52, 100, 15, 32, `rgba(255,253,248,${0.45 * pale})`);
        /* the wall between the rooms, with its hatch */
        box(97, -1, 8, FY + 6, "#C29468"); R(98, 0, 1, FY + 4, "#E0BD92"); box(94, 84, 14, 18, "#DDB98D"); R(96, 86, 10, 14, "#FFFDF4"); box(93, 100, 16, 4, "#EED3AC");
        /* the drawers */
        box(110, 23, 88, 44, "#83603F"); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const x = 112 + i * 21, y = 25 + j * 14; box(x, y, 21, 13, ["#A9BEFF", "#D6C8FF", "#BFF0D8"][j]); R(x + 1, y + 1, 19, 1, "#FFFFFF"); rbox(x + 7, y + 6, 7, 3, "#FFFFFF"); }
        DL.forEach(([x, y], i) => { const o = io(cl((t - DR[i]) / 0.25)) * (1 - io(cl((t - DR[i] - 0.7) / 0.25))), dx = 133 + (i === 1 ? 21 : 0), dy = 53; if (o > 0) { box(dx - 1, dy - 1, 23, 14 + Math.round(o * 5), OUTL); box(dx - 1, dy + Math.round(o * 5), 23, 14, "#BFF0D8"); R(dx, dy + 1 + Math.round(o * 5), 21, 1, "#FFFFFF"); rbox(dx + 7, dy + 6 + Math.round(o * 5), 7, 3, "#FFFFFF"); } });
        /* the reviewer */
        const di = DR.findIndex((a) => t > a - 0.25 && t < a + 0.5), RX = 113, RY = 68, rdg = t > RD && t < RE; R(RX + 2, RY + 63, 34, 2, "rgba(38,34,46,0.2)"); fig(K, RV, RX, RY, t < S2 + 0.1 || t > RE + 0.1 ? -1 : 1);
        /* the desk of the reviewer, with the dome */
        R(148, 137, 50, 2, "rgba(38,34,46,0.2)"); box(146, 104, 53, 5, "#DDB98D"); R(147, 105, 51, 1, "#EED3AC"); box(149, 108, 47, 27, "#A37853"); R(150, 109, 45, 1, "#C29468");
        { const cx = 184, b = 103; rbox(cx - 14, b - 3, 29, 4, "#83603F"); for (let y = 0; y <= 23; y++) { const w = y < 11 ? Math.round(Math.sqrt(Math.max(0, 144 - (11 - y) * (11 - y)))) : 12; R(cx - w - 1, b - 26 + y, w * 2 + 3, 1, OUTL); R(cx - w, b - 26 + y, w * 2 + 1, 1, "#E6F5FF"); } R(cx - 5, b - 28, 11, 1, OUTL); pxDisc(K, cx, b - 29, 2, OUTL); P(cx, b - 29, "#FFCA54"); seg1(K, [cx - 7, b - 6], [cx + 1, b - 20], OUTL, 5); seg1(K, [cx - 6, b - 8], [cx + 1, b - 20], "#FFCA54", 3); R(cx - 8, b - 6, 3, 3, OUTL); rbox(cx + 1, b - 11, 10, 8, "#8FC3F7"); R(cx + 1, b - 11, 5, 8, OUTL); R(cx + 2, b - 10, 4, 6, "#FFFFFF"); R(cx + 7, b - 22, 2, 5, "#FFFFFF"); rbox(cx - 4, b - 3, 9, 6, "#FFCA54"); P(cx, b, OUTL); if (t > RD + 0.6 && t < RD + 1.2) [[-17, -18], [17, -18], [-17, -8], [17, -8]].forEach(([a, c]) => R(cx + a, b + c, 2, 2, "#3F8F5E")); }
        /* the three folders */
        DL.forEach((q, i) => { const k = io(cl((t - DR[i] - 0.25) / 0.45)); if (k > 0) { const a = [q[0] - 2, q[1] + 8], p = qb(a, [160, 72], [147, 98 - i * 5], k); box(Math.round(p[0]) + 1, Math.round(p[1]) - 2, 7, 3, ["#FFCA54", "#8FC3F7", "#B69CFF"][i]); box(Math.round(p[0]), Math.round(p[1]), 20, 6, ["#FFCA54", "#8FC3F7", "#B69CFF"][i]); R(Math.round(p[0]) + 1, Math.round(p[1]) + 1, 18, 1, "#FFFFFF"); } });
        /* the note: written, folded, through the hatch, opened */
        const kf = io(cl((t - FO) / 0.4)), ks = io(cl((t - S1) / (S2 - S1))), ku = io(cl((t - UN) / 0.35)), gone = t > DR[0] - 0.4; let np = [87, 91]; if (ks > 0) np = [lerp(87, 110, ks), lerp(91, 93, ks)]; if (ku > 0) np = [112, lerp(93, 112, ku)];
        const nh = ku > 0 ? lerp(8, 15, ku) : lerp(15, 8, kf), handA = t > FO - 0.4 && t < S2 - 0.2; if (t > FO - 0.4 && !gone) { const x = Math.round(np[0] - 6), y = Math.round(np[1] - nh / 2); box(x, y, 13, Math.round(nh), "#FFE9A0"); if (nh > 12) [0, 1, 2].forEach((i) => R(x + 3, y + 4 + i * 3, i % 2 ? 5 : 7, 1, "#A37853")); else R(x + 1, y + Math.round(nh / 2), 11, 1, "#E0BD5A"); }
        if (gone) { box(114, 109, 13, 6, "#FFE9A0"); }
        /* the list goes back */
        const kb = io(cl((t - B1) / (B2 - B1))), lst = t > RE + 0.1; let lp = [lerp(124, 110, io(cl((t - RE - 0.1) / 0.3))), lerp(112, 95, io(cl((t - RE - 0.1) / 0.3)))]; if (kb > 0) lp = [lerp(110, 87, kb), lerp(95, 92, kb)]; if (lst) { const x = Math.round(lp[0] - 6), y = Math.round(lp[1] - 8); box(x, y, 13, 16, "#FFFFFF"); [0, 1, 2].forEach((i) => { R(x + 2, y + 3 + i * 4, 2, 2, "#3F8F5E"); R(x + 5, y + 3 + i * 4, 6, 1, "#8E949E"); }); }
        /* arms */
        const aHas = (t > FO - 0.4 && ks < 0.4) || kb > 0.6; armW(K, AU, [89, 95], aHas ? [ks > 0 ? Math.min(np[0] + 4, 95) : 91, 97] : [84, 92]); { const ty = Math.floor(t * 7) % 2; if (rd) armW(K, AU, [63, 95], [72, 91 - ty]); }
        const lh = lst ? (kb > 0.4 ? [lerp(108, 113, cl((kb - 0.4) / 0.6)), lerp(99, 112, cl((kb - 0.4) / 0.6))] : [lp[0], lp[1] + 6]) : ks > 0.6 && !gone ? [np[0] - 2, np[1] + 4] : gone && t < RD ? [115, 114] : [114, 114]; armW(K, RV, [RX + 5, RY + 45], lh);
        let rh = [RX + 36, RY + 48]; if (di >= 0) { const k = io(cl((t - DR[di] + 0.25) / 0.25)) * (1 - io(cl((t - DR[di] - 0.3) / 0.2))); rh = [lerp(rh[0], DL[di][0] + (di === 1 ? -3 : 3), k), lerp(rh[1], DL[di][1] + 13, k)]; } const kg = io(cl((t - RD + 0.3) / 0.3)); if (kg > 0) { const lx = rdg ? 158 + Math.round(Math.sin((t - RD) * 3.4) * 3) : 157; lens(K, lx, 81, 9, lx - 10, 100, 4); [[-5, 7], [-2, 10], [1, 8], [4, 5]].forEach(([q, w], i) => R(lx - 5 + (rdg ? Math.round(Math.sin((t - RD) * 3.4) * -1) : 0), 81 + q, w, 2, i ? "#8E949E" : "#6C8EF5")); rh = [lx - 10, 101]; } armW(K, RV, [RX + 31, RY + 45], rh);
      }, (g) => {
        const A = cardN(g, ["advisor: the full", "conversation"], 20, 216, 62), N = cardN(g, ["one task", "message"], 20, 124, 62, "#FFE08C"), F = mpl(g, "Read, Grep, Glob", { size: 20 }).g; const E = mpl(g, "no edits", { size: 20, fill: "#BFF0D8" }).g;
        return (t) => { popPut(A, t, 0.5, 116, 160); popPut(N, t, LB, 310, 160); popPut(F, t, DR[0] - 0.4, 616, 56); popPut(E, t, RD + 0.6, 692, 490); };
      });
    },
  };

  SC.bug = {
    dur: 12.2, still: 11.6,
    build(svg, api) {
      const B0 = 0.5, B1 = 4.2, ND = 4.5, TH = 5.2, SL = 6.4, SE = 7.7, HU = 7.8, HE = 9, JP = 9.1, GO = 9.7, TY = 100, AX = 6, RX = 72, FY = 36, MX = 146;
      const beetle = (K, x, y, t, walk) => { const { R, P } = K; x = Math.round(x); y = Math.round(y); const s = walk ? Math.floor(t * 8) % 2 : 0; [-4, 0, 4].forEach((d, i) => { R(x + d + ((s + i) % 2), y - 6, 1, 2, OUTL); R(x + d + ((s + i + 1) % 2), y + 4, 1, 3, OUTL); }); ell(K, x, y, 8, 5, OUTL); ell(K, x, y, 7, 4, "#B69CFF"); R(x - 7, y, 11, 1, OUTL); [[-4, -2], [0, -2], [-4, 2], [0, 2]].forEach(([a, b]) => R(x + a, y + b, 2, 1, "#6A4FC4")); R(x - 3, y - 4, 5, 1, "#E6DEFF"); pxDisc(K, x + 8, y, 3, OUTL); pxDisc(K, x + 8, y, 2, "#6E7480"); P(x + 9, y - 1, "#FFFFFF"); P(x + 9, y + 1, "#FFFFFF"); R(x + 11, y - 4, 1, 2, OUTL); R(x + 11, y + 3, 1, 2, OUTL); P(x + 12, y - 5, OUTL); P(x + 12, y + 5, OUTL); };
      const shades = (K, x, y) => { const { R, rbox } = K; x = Math.round(x); y = Math.round(y); R(x + 11, y + 3, 6, 3, OUTL); [x, x + 15].forEach((a) => { rbox(a, y, 13, 12, "#6C7FD8"); R(a + 1, y + 1, 11, 3, "#4A5BB0"); seg1(K, [a + 3, y + 9], [a + 8, y + 4], "#C9D7FF", 2); }); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 122); R(0, 0, SW, 117, "#EFFAF4"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 117, "#DDF1E6"); box(112, 10, 28, 30, "#C29468"); K.vgrad(114, 12, 24, 26, "#BFE0F7", "#FFF9E2", 5); R(125, 12, 2, 26, "#C29468");
        const nod = t > ND && t < ND + 0.8 ? Math.abs(Math.round(Math.sin(((t - ND) / 0.8) * Math.PI * 2) * 3)) : 0, off = io(cl((t - GO) / 0.45)), gone = t > JP;
        fig(K, AU, AX, FY + nod, 1); fig(K, RV, RX, FY + nod, gone ? 1 : -1);
        if (gone) [[AX, AU], [RX, RV]].forEach(([x, n]) => { const sk = tint(n, 8, 10); [5, 10].forEach((c) => { R(x + c * 2 - 1, FY + 16, 6, 6, sk); R(x + c * 2 - 1, FY + 16, 5, 5, "#FAF8F4"); R(x + c * 2 + 2, FY + 17, 2, 3, OUTL); }); R(x + 11, FY + 26, 13, n === RV ? 6 : 4, sk); pxDisc(K, x + 17, FY + 28, 2, "#9E5650"); });
        if (off <= 0) { shades(K, AX + 4, FY + 13 + nod); shades(K, RX + 4, FY + 13 + nod); }
        /* the table */
        R(2, 141, 114, 2, "rgba(38,34,46,0.2)"); [8, 104].forEach((x) => box(x, 112, 6, 30, "#A37853")); box(0, TY - 13, 117, 21, "#DDB98D"); R(1, TY - 12, 115, 1, "#EED3AC"); box(0, TY + 7, 117, 6, "#C29468");
        /* the belt */
        R(116, 141, 32, 2, "rgba(38,34,46,0.18)"); box(124, 112, 5, 30, "#8E949E"); rbox(115, TY + 3, 36, 11, "#8E949E"); R(116, TY + 4, 34, 3, "#4B4F5E"); const rl = t > SL && t < SE ? Math.floor(t * 20) % 8 : 0; for (let x = 116 + rl; x < 148; x += 8) R(x, TY + 4, 2, 3, "#6E7480"); [120, 132, 144].forEach((x) => { pxDisc(K, x, TY + 10, 2, OUTL); P(x, TY + 10, "#C9CFD6"); });
        /* the sheet, and who walks on it */
        const k = io(cl((t - SL) / (SE - SL))), dx = Math.round(k * 126); if (k < 1) { poly(K, [[20 + dx, TY - 10], [96 + dx, TY - 10], [104 + dx, TY + 5], [12 + dx, TY + 5]], "#FFFFFF"); for (let i = 0; i < 4; i++) { const y = TY - 7 + i * 3; [[24 - i * 1.5, 20], [48 - i, 26 - (i % 2) * 8], [78 + i * 0.5, 14]].forEach(([x, w]) => R(x + dx, y, w, 1, "#C9CFD6")); } const bw = cl((t - B0) / (B1 - B0)); if (t > B0) beetle(K, lerp(20, 88, bw) + dx, TY - 1 - (bw < 1 ? Math.round(Math.sin(t * 2) * 1.5) : 0), t, bw < 1); }
        R(194, 80, 6, 30, "#EFFAF4");
        /* the machine */
        const sh = t > HU && t < HE ? [0, 1, 0, -1][Math.floor(t * 12) % 4] : 0, X = MX + sh, run = t > HU && t < HE; R(MX - 2, 141, 54, 2, "rgba(38,34,46,0.2)"); box(X, 56, 50, 84, "#8FA9F8"); R(X + 1, 57, 48, 2, "#C9D7FF"); box(X - 2, 52, 54, 6, "#6C8EF5"); box(X - 2, 134, 54, 7, "#6C8EF5"); box(X - 1, TY - 14, 6, 20, OUTL); R(X + 5, 62, 42, 30, "#8FA9F8"); pxDisc(K, X + 26, 104, 10, OUTL); pxDisc(K, X + 26, 104, 9, "#E6EAF2"); pxDisc(K, X + 26, 104 + (t > HU && t < HU + 0.3 ? 1 : 0), 6, OUTL); pxDisc(K, X + 26, 104 + (t > HU && t < HU + 0.3 ? 1 : 0), 5, t > HU ? MNT : "#FFE08C"); poly(K, [[X + 24, 101], [X + 30, 104], [X + 24, 107]], OUTL, null); [0, 1, 2].forEach((i) => { rbox(X + 11 + i * 11, 120, 8, 7, run && Math.floor(t * 6) % 3 === i ? "#FFE08C" : gone ? MNT : "#E6EAF2"); });
        /* the bell and the jar */
        const rg = t > JP && t < JP + 1.1 ? [0, 1, 0, -1][Math.floor(t * 12) % 4] : 0; R(X + 7, 47, 3, 6, OUTL); pxDisc(K, X + 8 + rg, 43, 6, OUTL); pxDisc(K, X + 8 + rg, 43, 5, "#FFCA54"); R(X + 2 + rg, 45, 13, 5, OUTL); R(X + 3 + rg, 46, 11, 3, "#FFCA54"); R(X + 6 + rg, 39, 2, 2, "#FFF3CF"); if (rg || (t > JP && t < JP + 1.1)) [[-9, -4], [-9, 2], [-5, -9]].forEach(([a, b]) => R(X + 8 + a, 43 + b, 2, 2, "#3F8F5E"));
        const up = bk(cl((t - JP) / 0.45)); if (t > JP) { const y = Math.round(lerp(60, 24, up)), jx = X + 19; box(jx + 1, y + 26, 28, 3, "#83603F"); rbox(jx + 2, y, 26, 27, "#EAF7FF"); R(jx + 9, y - 4, 12, 5, OUTL); R(jx + 10, y - 3, 10, 3, "#EAF7FF"); beetle(K, jx + 13, y + 18, t, 1); R(jx + 5, y + 4, 2, 9, "#FFFFFF"); R(jx + 22, y + 3, 2, 5, "#FFFFFF"); if (y + 28 > 52) { box(X - 2, 52, 54, 6, "#6C8EF5"); R(X + 1, 58, 48, 22, "#8FA9F8"); } }
        /* hands: on the table, thumbs up, then the glasses come off */
        const tu = io(cl((t - TH) / 0.3)) * (1 - io(cl((t - SL + 0.35) / 0.3))); const hand = (n, a, base, th, gl, s) => { let h = [lerp(base[0], th[0], tu), lerp(base[1], th[1], tu)]; if (off > 0) { h = [lerp(base[0], gl[0], off), lerp(base[1], gl[1], off)]; const x = s > 0 ? AX : RX; shades(K, lerp(x + 4, x + (s > 0 ? 3 : 5), off), lerp(FY + 13, TY - 9, off)); } armW(K, n, a, h); if (tu > 0.8) rbox(Math.round(h[0]) - 2, Math.round(h[1]) - 9, 5, 7, tint(n, 8, 10)); };
        hand(AU, [AX + 31, FY + 47], [AX + 34, TY - 14], [AX + 43, FY + 40], [AX + 33, TY - 2], 1); hand(RV, [RX + 4, FY + 47], [RX + 2, TY - 14], [RX - 8, FY + 40], [RX + 3, TY - 2], -1);
      }, (g) => {
        pl(g, (AX + 18) * 4, 112, "author", { size: 20 }); pl(g, (RX + 18) * 4, 112, "reviewer", { size: 20 }); const M = mpl(g, "test run", { size: 20 }).g;
        return (t) => put(M, 684 + (t > HU && t < HE ? [0, 4, 0, -4][Math.floor(t * 12) % 4] : 0), 304);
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
