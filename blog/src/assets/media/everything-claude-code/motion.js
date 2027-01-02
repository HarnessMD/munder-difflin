/* Bright coded scenes for "Everything Claude Code: what to install first". Vanilla JS, no library.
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
  const turn2 = (c, a) => (x, y) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)];
  const rr = (K, c, w, h, a, r, fill, line = OUTL) => { const q = turn2(c, a), P0 = []; [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([i, j, d]) => { for (let k = 0; k <= 4; k++) { const z = ((d + k * 22.5) * Math.PI) / 180; P0.push(q(i * (w / 2 - r) + Math.cos(z) * r, j * (h / 2 - r) + Math.sin(z) * r)); } }); poly(K, P0, fill, line); };
  const tube = (K, pts, w, c, l) => { [[OUTL, w + 2], [c, w]].forEach(([k, q]) => { for (let i = 0; i + 1 < pts.length; i++) { seg1(K, pts[i], pts[i + 1], k, q); } }); if (l) for (let i = 0; i + 1 < pts.length; i++) seg1(K, [pts[i][0] - 1, pts[i][1] - Math.floor(w / 4)], [pts[i + 1][0] - 1, pts[i + 1][1] - Math.floor(w / 4)], l, Math.max(1, Math.floor(w / 5))); };
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* a small picture made of rows, cx its middle, foot its last row, sx and sy its size */
  const spr = (K, rs, pal, cx, foot, sx = 1, sy = 1) => { const n = rs[0].length, w = Math.max(1, Math.round(n * Math.abs(sx))), h = Math.max(1, Math.round(rs.length * sy)), x0 = Math.round(cx - w / 2), y0 = Math.round(foot) - h + 1; for (let j = 0; j < h; j++) { const r = rs[Math.min(rs.length - 1, Math.floor((j + 0.5) / sy))]; for (let i = 0; i < w; i++) { let q = Math.min(n - 1, Math.floor((i + 0.5) / Math.abs(sx))); if (sx < 0) q = n - 1 - q; const c = pal[r[q]]; if (c) K.P(x0 + i, y0 + j, c); } } };
  /* a painter that bends what it paints: k the lean to the side, f the ground, so a figure can bow from the hips */
  const bowP = (K, f, k) => (Math.abs(k) < 0.02 ? K : pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) { const u = Math.max(0, f - 12 - (y + j)); K.R(x + Math.round(u * k), y + j + Math.round(u * Math.abs(k) * 0.35), w, 1, this.fillStyle); } } }));
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, ["Everything Claude Code:", "what to install first"], (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), GY = 116;
        K.vgrad(0, 0, AW, GY, "#BFE6FB", "#F7FDFF", 9);
        const cloud = (x, y, s, c = "#FFFFFF") => { [[-13, 3, 6], [-4, -2, 9], [8, 0, 8], [18, 4, 5]].forEach(([a, b, r]) => pxDisc(K, Math.round(x + a * s), Math.round(y + b * s), Math.round(r * s), c)); R(Math.round(x - 16 * s), Math.round(y + 4 * s), Math.round(37 * s), Math.round(6 * s), c); R(Math.round(x - 14 * s), Math.round(y + 10 * s), Math.round(33 * s), 1, "#D6E8F6"); };
        cloud(94 + br, 14, 0.7);
        /* the lawn, a hedge far off */
        R(0, GY - 5, AW, 6, "#A5DDB4"); for (let x = 2; x < AW; x += 9) pxDisc(K, x, GY - 5, 4, "#A5DDB4"); R(0, GY, AW, AH - GY, "#C9F0C6"); for (let y = GY + 5, k = 0; y < AH; y += 7, k++) for (let x = (k * 11) % 19; x < AW; x += 19) { R(x, y, 1, 3, "#93D69B"); R(x + 2, y + 1, 1, 2, "#93D69B"); }
        /* the pile of containers: columns of the deck, up into the clouds */
        const CC = { w: ["#FFFFFF", "#DCE3EE"], m: ["#8FE0BA", "#5FC296"], y: ["#FFDD85", "#E0B84A"], b: ["#8FB4F9", "#6C8EF5"] }, DK = 53, crate = (x, y, c) => { box(x, y, 39, 16, CC[c][0]); R(x + 1, y + 1, 37, 1, "#FFFFFF"); for (let i = 5; i < 36; i += 5) R(x + i, y + 4, 2, 9, CC[c][1]); };
        [[143, "my"], [181, "wbm"], [219, "ymwb"], [257, "wybm"], [295, "mbyb"]].forEach(([x, s]) => [...s].forEach((c, i) => crate(x, DK - 15 - i * 15, c)));
        cloud(212 - br, 6, 0.9); cloud(290 + br, 12, 1.1);
        /* the agent at the bow, its body behind the rail */
        const sx = 93 + Math.round(br * 0.8), hx = 95, hy = 37; ell(K, 124, 53, 14, 1, SHD); robo(K, 122, 57, SK, { d: -3, up: -2, aR: [137, 46] });
        /* the hull: far too long for the picture */
        const HL = [[101, 43], [112, 45], [142, 50], [322, 50], [322, 128], [130, 128], [121, 124], [119, 117], [124, 110], [122, 96], [116, 76], [108, 58]]; poly(K, HL, BLU); poly(K, [[102, 44], [112, 46], [142, 51], [321, 51], [321, 56], [141, 56], [112, 51], [104, 49]], "#FFFFFF", null); R(142, 57, 180, 1, OUTL); seg1(K, [105, 51], [142, 57], OUTL);
        poly(K, [[125, 104], [322, 104], [322, 127], [130, 127], [122, 124], [120, 117], [125, 110]], "#B69CFF"); R(124, 103, 198, 1, OUTL); R(126, 105, 196, 1, "#E6DEFF"); R(120, 72, 202, 2, "#8FA9F8"); seg1(K, [116, 72], [121, 72], "#8FA9F8", 2);
        /* an anchor in its place, three round windows */
        pxDisc(K, 131, 66, 3, OUTL); pxDisc(K, 131, 66, 2, "#EAF4FF"); R(130, 68, 3, 12, OUTL); R(131, 68, 1, 11, "#C9CFDC"); [[126, 77], [127, 79], [129, 80], [131, 81], [133, 80], [135, 79], [136, 77]].forEach(([x, y]) => { R(x - 1, y - 1, 3, 3, OUTL); }); [[126, 77], [127, 79], [129, 80], [131, 81], [133, 80], [135, 79], [136, 77]].forEach(([x, y]) => P(x, y, "#C9CFDC"));
        [168, 196, 224, 252, 280, 308].forEach((x) => { pxDisc(K, x, 86, 6, OUTL); pxDisc(K, x, 86, 5, "#DCEEFF"); pxDisc(K, x, 86, 3, "#FFE9A0"); });
        /* where it lies: flattened grass and a flower bed, a fence that gave way */
        R(124, 128, 196, 2, "rgba(38,34,46,0.18)"); poly(K, [[92, 126], [118, 122], [132, 130], [96, 133]], "#A5DDB4", null);
        [[276, 0], [286, 0], [296, 0], [306, 0], [315, 0]].forEach(([x]) => { poly(K, [[x, 136], [x + 3, 131], [x + 6, 136], [x + 6, 160], [x, 160]], "#FFFFFF"); }); [141, 151].forEach((y) => { R(272, y, 48, 4, OUTL); R(272, y + 1, 48, 2, "#FFFFFF"); });
        /* the small house */
        R(0, 40, 73, 82, "#FFF1C9"); for (let y = 46; y < 120; y += 7) R(0, y, 73, 1, "#F6E0A6"); R(72, 40, 2, 82, OUTL); R(0, 119, 73, 3, "#DDB98D"); box(54, 2, 11, 24, "#EBCFA3"); R(52, 1, 15, 4, OUTL); R(53, 2, 13, 2, "#DDB98D"); poly(K, [[-24, 44], [28, 5], [80, 44]], "#FFF1C9", null); poly(K, [[-32, 44], [28, 1], [84, 43], [82, 49], [28, 9], [-32, 52]], "#B69CFF"); pxDisc(K, 28, 27, 7, OUTL); pxDisc(K, 28, 27, 6, "#FFFFFF"); pxDisc(K, 28, 27, 4, "#BFE6FB"); R(28, 22, 1, 10, "#FFFFFF"); R(23, 27, 11, 1, "#FFFFFF");
        /* the open door and its step */
        box(19, 50, 50, 72, "#FFFFFF"); box(22, 53, 44, 69, "#FFE9A0"); K.vgrad(23, 54, 42, 66, "#FFF6D8", "#FFE08C", 5); R(27, 60, 9, 12, "#DDB98D"); R(28, 61, 7, 10, "#EAF6FF"); poly(K, [[22, 53], [9, 49], [9, 125], [22, 121]], MNT); pxDisc(K, 12, 88, 1, "#FFFFFF"); box(4, 121, 72, 6, "#EBCFA3"); R(5, 122, 70, 1, "#F8E6C8");
        /* flowers that are still standing */
        [[4, 142, "#FFCA54"], [13, 137, "#B69CFF"], [22, 144, "#FFFFFF"], [31, 138, "#FFCA54"], [40, 144, "#8FB4F9"], [8, 152, "#8FB4F9"], [28, 153, "#B69CFF"], [44, 135, "#B69CFF"], [84, 125, "#B69CFF"], [92, 121, "#FFCA54"], [101, 126, "#8FB4F9"], [110, 121, "#FFFFFF"]].forEach(([x, y, c], i) => { const s = Math.round(Math.sin(w4 + i)); R(x, y + 3, 1, 7, "#3F8F5E"); [[-2, 0], [2, 0], [0, -2], [0, 2]].forEach(([a, b]) => R(x + s + a - 1, y + b - 1, 3, 3, OUTL)); [[-2, 0], [2, 0], [0, -2], [0, 2]].forEach(([a, b]) => R(x + s + a, y + b, 1, 1, c)); R(x + s - 1, y - 1, 3, 3, c); P(x + s, y, "#FFFFFF"); });
        /* the person in slippers, one hand held out */
        const n = "jim", px = 31, py = 60; ell(K, px + 18, 126, 18, 1, SHD); fig(K, n, px, py, 1, 1); [[px + 9, 0], [px + 26, 1]].forEach(([x]) => { ell(K, x, py + 63, 8, 4, OUTL); ell(K, x, py + 63, 7, 3, "#B69CFF"); R(x - 5, py + 61, 6, 1, "#E6DEFF"); pxDisc(K, x + 4, py + 61, 3, OUTL); pxDisc(K, x + 4, py + 61, 2, "#FFFFFF"); }); armW(K, n, [px + 5, py + 45], [px + 2, py + 55]);
        { const a = [px + 31, py + 45], b = [88, 96]; seg1(K, a, [80, 103], OUTL, 7); seg1(K, [80, 103], b, OUTL, 7); seg1(K, a, [80, 103], tint(n, 6, 21), 5); seg1(K, [80, 103], b, tint(n, 6, 21), 5); rbox(86, 93, 14, 6, tint(n, 8, 10)); rbox(86, 90, 4, 5, tint(n, 8, 10)); R(87, 93, 2, 3, tint(n, 8, 10)); }
        /* the string and the one teaspoon */
        const st = 63 + Math.round((br + 1) * 0.8); seg1(K, [hx, hy], [sx, st], "#5B6478", 1); { const x = sx, y = st; rbox(x - 2, y, 5, 5, "#FFFFFF"); rbox(x - 1, y + 3, 3, 12, "#C9CFDC"); ell(K, x, y + 19, 5, 6, OUTL); ell(K, x, y + 19, 4, 5, "#DDE3EE"); ell(K, x, y + 19, 2, 3, "#FFFFFF"); R(x, y + 5, 1, 8, "#FFFFFF"); }
        /* its arm over the rail */
        seg1(K, [112, 43], [hx + 1, hy], OUTL, 5); seg1(K, [112, 43], [hx + 1, hy], SK.c, 3); pxDisc(K, hx, hy, 3, OUTL); pxDisc(K, hx, hy, 2, SK.l);
      });
    },
  };
  /* one front hall, always the same in every detail: X where its left edge is, o how far the door stands open (0 to 1), who stands outside, ring the bell */
  const HD = 100, porch = (K, X, o, out, ring, t) => {
    const { R, box, rbox } = K, C = clip(K, X + 82, 46, X + 118, 112), x = X + HD; pane(K, X + 4, 24, 31, 40); R(X + 1, 64, 37, 3, "#DDB98D");
    box(x - 21, 43, 42, 70, "#FFFFFF"); box(x - 19, 45, 38, 68, "#BFE6FB"); if (o > 0) { C.vgrad(x - 18, 46, 36, 50, "#BFE6FB", "#F7FDFF", 5); C.R(x - 18, 92, 36, 21, "#C9F0C6"); for (let i = 0; i < 6; i++) pxDisc(C, x - 18 + i * 7, 92, 4, "#A5DDB4"); if (out) out(C); }
    if (o < 1) { const w = Math.max(3, Math.round(36 * (1 - o))); C.R(x - 18, 46, w, 67, MNT); C.R(x - 18, 46, w, 1, "#D3F6E5"); C.R(x - 18 + w, 46, o > 0 ? 1 : 0, 67, OUTL); if (o < 0.25) { const D = clip(C, x - 18, 46, x - 18 + w, 113); [[-14, 72, 12, 14], [3, 72, 12, 14], [-14, 92, 12, 15], [3, 92, 12, 15]].forEach(([a, y, w2, h]) => { D.R(x + a, y, w2, h, MND); D.R(x + a + 1, y + 1, w2 - 1, h - 1, "#A5E8C8"); }); pxDisc(D, x, 58, 9, MND); pxDisc(D, x, 58, 7, "#EAF6FF"); D.R(x - 7, 58, 15, 1, MND); D.R(x, 51, 1, 15, MND); pxDisc(D, x, 90, 3, OUTL); pxDisc(D, x, 90, 2, "#FFCA54"); } }
    if (o > 0.4) { const w = Math.round(13 * (o - 0.3) / 0.7); poly(K, [[x - 19, 45], [x - 19 - w, 41], [x - 19 - w, 118], [x - 19, 112]], "#A5E8C8"); if (w > 8) { R(x - 19 - w + 3, 54, w - 6, 12, "#EAF6FF"); R(x - 19 - w + 3, 78, w - 6, 28, MND); } }
    /* the bell on the wall, a mat, a coat stand */
    { const b = ring ? Math.round(Math.sin(t * 40) * 2) : 0, bx = X + 135; rbox(bx - 4, 38, 9, 4, "#DDB98D"); poly(K, [[bx - 3 + b, 43], [bx + 3 + b, 43], [bx + 6 + b, 52], [bx - 6 + b, 52]], "#FFCA54"); R(bx - 1 + b * 1.5, 53, 3, 2, OUTL); if (ring) [[-11, 44], [-12, 49], [11, 44], [12, 49]].forEach(([a, y], i) => { if (Math.floor(t * 10 + i) % 2) R(bx + a - 1, y, 3, 1, OUTL); }); }
    rbox(x - 22, 116, 44, 8, "#E6DEFF"); R(x - 19, 118, 38, 1, "#B69CFF"); R(x - 19, 121, 38, 1, "#B69CFF");
    { const c = X + 181; R(c, 62, 3, 62, OUTL); R(c + 1, 63, 1, 60, "#DDB98D"); rbox(c - 7, 122, 17, 4, "#C29468"); seg1(K, [c - 7, 66], [c + 9, 66], OUTL, 3); seg1(K, [c - 7, 66], [c + 9, 66], "#DDB98D", 1); poly(K, [[c - 10, 69], [c - 4, 69], [c - 2, 96], [c - 13, 96]], BLU); poly(K, [[c + 5, 69], [c + 10, 69], [c + 13, 88], [c + 3, 88]], "#FFE08C"); }
  };
  const bowtie = (K, x, y) => { x = Math.round(x); y = Math.round(y); poly(K, [[x - 6, y - 3], [x, y], [x - 6, y + 3]], "#6C8EF5"); poly(K, [[x + 6, y - 3], [x, y], [x + 6, y + 3]], "#6C8EF5"); K.rbox(x - 1, y - 1, 3, 3, "#FFFFFF"); };
  const parcel = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.box(x - 10, y - 7, 21, 15, "#EBCFA3"); K.R(x - 9, y - 6, 19, 1, "#F8E6C8"); K.R(x - 1, y - 6, 3, 13, "#B69CFF"); K.R(x - 9, y, 19, 2, "#B69CFF"); };
  SC.butlers = {
    dur: 16.4, still: 15.4,
    build(svg, api) {
      const L = { one: "installed once", two: "installed twice" };
      const S1 = 5.7, S2 = 6.7, Z1 = 13, Z2 = 14, WL = 72;
      /* where the partition wall stands, and with it the left edge of each hall */
      const at3 = (t) => { if (t < S2 + 0.01) { const w = lerp(200, -6, mov(t, S1, S2)); return [w, w - 200, w + 6]; } const k = mov(t, Z1, Z2); return [lerp(-6, WL, k), lerp(-206, -52, k), lerp(0, 38, k)]; };
      const SW2 = [[9.9, 1], [10.45, 0], [11, 1], [11.55, 0], [12.1, 1]], swing = (t) => { let o = 0; for (const [a, e] of SW2) if (t >= a) o = lerp(e ? 0 : 1, e, cl((t - a) / 0.3)); return o; };
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K, [W, XA, XB] = at3(t); hall(K, SW, SH, 112, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        /* the first hall: one bell, one agent, one bow */
        if (W > 0) {
          const Q = clip(K, 0, 0, Math.max(0, Math.round(W)), SH), o = mov(t, 2.7, 3.1) * (1 - mov(t, 5.1, 5.5)), tk = mov(t, 3.4, 4), X = Math.round(XA); hall(Q, SW, SH, 112, "#FFF6DE", "#FFFDF6", "#F6E8C6");
          porch(Q, X, o, (C) => { const n = "pam", x = X + 82, y = 50; giant(C, n, x, y); smile(C, n, x, y); look(C, x, y, t > 3.2 ? -1 : 1, 2); if (tk <= 0) { parcel(C, X + 100, 100); [-12, 12].forEach((a) => hand(C, n, [X + 100 + a, 101])); } }, t > 0.6 && t < 1.6, t);
          const gx = t < 1.2 ? 26 : lerp(26, 68, mov(t, 1.3, 2.3)), wk = t > 1.35 && t < 2.25, x = X + gx, f = 130, bow = Math.sin(run1(t, 4.2, 5) * Math.PI) * 0.45, B = bowP(Q, f, bow), g = t > 2.35 && t < 2.8; ell(Q, Math.round(x), f, 14, 2, SHD);
          const pp = [lerp(X + 100, x + 1, tk), lerp(100, f - 9, tk)], has = tk > 0.98;
          robo(B, x, f, SK, { d: t < 0.6 ? 0 : 3, up: t < 2.4 ? 1 : 0, step: ft(t, wk), happy: t > 4 && t < 5.2 ? 1 : 0, aR: g ? [X + 98, 91] : tk > 0 ? [pp[0] + (has ? 11 : -9), pp[1] + 2] : undefined, aL: has ? [pp[0] - 11, pp[1] + 2] : undefined });
          bowtie(B, x, f - 18); if (tk > 0) { parcel(has ? B : Q, pp[0], pp[1]); (has ? [-11, 11] : [-9]).forEach((a) => { const q = has ? B : Q; pxDisc(q, Math.round(pp[0] + a), Math.round(pp[1] + 2), 3, OUTL); pxDisc(q, Math.round(pp[0] + a), Math.round(pp[1] + 2), 2, SK.l); }); }
        }
        /* the hall next door: everything twice */
        if (W < 199) {
          const x0 = Math.max(0, Math.round(W + 5)), Q = clip(K, x0, 0, SW, SH), X = Math.round(XB), o = swing(t), f = 130; Q.R(x0, 0, SW, SH, "#FFFDF6"); hall(Q, SW, SH, 112, "#FFF6DE", "#FFFDF6", "#F6E8C6");
          porch(Q, X, o, (C) => { const n = "kevin", x = X + 82, y = 50, d = t < 12.3 ? 0 : Math.floor((t - 12.3) / 0.75) % 2 ? 1 : -1; giant(C, n, x, y); if (d) look(C, x, y, d, 2); parcel(C, X + 100, 101); [-12, 12].forEach((a) => hand(C, n, [X + 100 + a, 102])); }, t > 6.8 && t < 7.7, t);
          const inn = mov(t, 7.1, 8.1), back = mov(t, 9.35, 9.75), bump = Math.sin(run1(t, 8.6, 9.3) * Math.PI) * 0.5, um = pop(t, 12.05), tr = mov(t, 12.35, 12.8), run = t > 7.1 && t < 8.05;
          [-1, 1].forEach((s) => {
            const d0 = lerp(lerp(122, 20, inn), 38, back), x = X + HD + s * d0, hold = t > 8.05 && t < 8.55, B = bowP(Q, f, -s * bump), out = [x + s * 15, f - 24], inn2 = [x - s * 18, f - 17]; if (um > 0) { const cx = Math.round(x + s * 3), cy = 74, w = Math.round(16 * Math.min(1, um)); seg1(Q, [out[0], out[1] + 6], [cx, cy - 10], OUTL, 3); seg1(Q, [out[0], out[1] + 6], [cx, cy - 10], "#DDB98D", 1);
              for (let j = -13; j <= 0; j++) { const v = Math.round(w * Math.sqrt(Math.max(0, 1 - (j * j) / 182))); Q.R(cx - v - 1, cy + j - 1, v * 2 + 3, 3, OUTL); } for (let j = -13; j <= 0; j++) { const v = Math.round(w * Math.sqrt(Math.max(0, 1 - (j * j) / 182))), u = Math.round(v * 0.4); Q.R(cx - v, cy + j, v * 2 + 1, 1, "#FFFFFF"); Q.R(cx - v, cy + j, Math.max(1, v - u), 1, BLU); Q.R(cx + u + 1, cy + j, Math.max(1, v - u), 1, BLU); } Q.R(cx, cy - 16, 1, 3, OUTL); }
            ell(Q, Math.round(x), f, 14, 2, SHD);
            robo(B, x, f, SK, { d: -s * 3, up: hold ? 1 : 0, step: ft(t, run, 9), unsure: t > 9 && t < 10 ? 1 : 0, happy: t > 12.8 ? 1 : 0, [s < 0 ? "aR" : "aL"]: hold ? [X + HD + s * 2, 91] : tr > 0 ? [lerp(x - s * 13, inn2[0], tr), lerp(f - 8, inn2[1], tr)] : undefined, [s < 0 ? "aL" : "aR"]: um > 0 ? out : t > 9.3 && t < 10.4 ? [x + s * 15, f - 36] : undefined }); bowtie(B, x, f - 18);
            if (tr > 0.05) { const w = Math.max(3, Math.round(9 * tr)), tx = Math.round(inn2[0]), ty = Math.round(lerp(f - 6, inn2[1] - 3, tr)); Q.rbox(tx - w, ty, w * 2 + 1, 3, "#C9CFDC"); if (tr > 0.6) { Q.rbox(tx - 4, ty - 7, 8, 7, "#FFFFFF"); Q.R(tx - 3, ty - 6, 6, 1, "#C98F4E"); Q.R(tx + (s < 0 ? 4 : -6), ty - 5, 2, 3, OUTL); [0, 1].forEach((i) => { const q = (t * 0.6 + i * 0.5) % 1; Q.R(tx - 2 + i * 3, Math.round(ty - 9 - q * 5), 1, 2, "#B7C4D8"); }); } }
          });
          /* the bump */
          if (t > 8.85 && t < 9.7) [[-7, -9], [0, -14], [7, -9], [-12, -2], [12, -2]].forEach(([a, b], i) => { if (Math.floor(t * 8 + i) % 2) { const cx = X + HD + a, cy = 88 + b; Q.R(cx - 1, cy - 2, 3, 5, "#FFCA54"); Q.R(cx - 2, cy - 1, 5, 3, "#FFCA54"); Q.R(cx, cy - 1, 1, 3, "#FFFFFF"); } });
        }
        if (W > -5 && W < 200) { const w = Math.round(W); R(w, 0, 6, SH, OUTL); R(w + 1, 0, 4, SH, "#DDB98D"); R(w + 1, 0, 1, SH, "#F2DDBD"); }
      }, (g) => {
        const A = mpl(g, L.one, { size: 19, fill: "#D9F7E8" }).g, B = mpl(g, L.two, { size: 19, fill: "#FFE9A0" }).g;
        return (t) => { const [, XA, XB] = at3(t); popPut(A, t, 2.3, (XA + HD) * 4, 134); popPut(B, t, 9.95, (XB + HD) * 4, 134); };
      });
    },
  };
  /* what the tins hold, as small pictures */
  const TK = {
    fish: { bg: "#CFE6FD", p: { o: OUTL, b: "#6C8EF5", w: "#FFFFFF", l: "#A9BEFB" }, r: ["...oooo....o", "..obllboo.oo", ".owbbbbbobbo", "obobbbbbbbbo", ".obbbbbbobbo", "..obbbboo.oo", "...oooo....o"] },
    pear: { bg: "#D9F7E8", p: { o: OUTL, b: "#8FD46A", l: "#C9F0A8", s: "#83603F" }, r: ["....so...", "...soo...", "...obo...", "..oblbo..", "..oblbo..", ".oblbbbo.", "oblbbbbbo", "oblbbbbbo", ".obbbbbo.", "..ooooo.."] },
    bone: { bg: "#E6DEFF", p: { o: OUTL, w: "#FFFFFF" }, r: [".oo.......oo.", "owwo.....owwo", "owwwooooowwwo", ".owwwwwwwwwo.", "owwwooooowwwo", "owwo.....owwo", ".oo.......oo."] },
    soup: { bg: "#FFF0BF", p: { o: OUTL, w: "#FFFFFF", y: "#FFCA54", s: "#B7A27C", b: "#6C8EF5" }, r: ["..s..s..s..", "...s..s..s.", "..s..s..s..", ".ooooooooo.", "oyyyyyyyyyo", "owwwwwwwwwo", "obbbbbbbbbo", ".owwwwwwwo.", "..ooooooo.."] },
  };
  const BONEV = [...TK.bone.r[0]].map((_, i) => TK.bone.r.map((q) => q[i]).join(""));
  const paper = (K, cx, cy, kind, sx = 1, h = 16) => { cx = Math.round(cx); cy = Math.round(cy); const w = Math.max(2, Math.round(20 * Math.abs(sx))), T = TK[kind], y = cy - Math.floor(h / 2); K.box(cx - Math.floor(w / 2), y, w, h, T.bg); if (w > 6) spr(K, T.r, T.p, cx, cy + Math.ceil((T.r.length * h) / 32) - 1, sx, h / 16); };
  /* a tin: x its middle, f its foot. lab the picture round the belly, tag always on the lid, open for a tin with no lid */
  const tin = (K, x, f, kind, lab, open = 0) => {
    const { R, rbox } = K; x = Math.round(x); f = Math.round(f); rbox(x - 11, f - 25, 22, 26, "#D9E0EC"); R(x - 10, f - 22, 3, 21, "#F6F9FD"); R(x + 7, f - 22, 3, 21, "#BCC7D8"); if (!lab) [f - 17, f - 13, f - 9, f - 5].forEach((y) => { R(x - 10, y, 20, 1, "#AEBACD"); R(x - 10, y + 1, 20, 1, "#F6F9FD"); }); else { R(x - 11, f - 20, 22, 17, OUTL); R(x - 10, f - 19, 20, 15, TK[kind].bg); spr(K, TK[kind].r, TK[kind].p, x, f - 12 + Math.ceil(TK[kind].r.length / 2) - 1); }
    ell(K, x, f - 25, 10, 3, OUTL); if (open) { ell(K, x, f - 25, 9, 2, "#6E7F9C"); return; } ell(K, x, f - 25, 9, 2, "#F3F6FB"); tagOn(K, x, f - 26);
  };
  const tagOn = (K, x, y) => { K.rbox(x - 8, y - 6, 16, 8, "#FFE08C"); K.R(x - 6, y - 4, 11, 1, "#5B6478"); K.R(x - 6, y - 2, 7, 1, "#5B6478"); };
  SC.tins = {
    dur: 16.6, still: 15.6,
    build(svg, api) {
      const L = { names: "names stay", out: "some descriptions drop out" };
      const BK = ["fish", "soup", "pear", "soup", "bone"], FR = ["pear", "fish", "soup", "pear", "fish"], BY = 80, FY = 106, CR = [144, 122];
      const TT = [0.5, 1.15, 1.8, 2.45, 3, 3.5, 3.95, 4.4, 4.8, 5.2], PL = [6.3, 6.75, 7.2, 7.65, 8.1], PF = [[98, 128], [119, 129], [87, 140], [108, 141], [128, 139]], TK0 = 11, OP = 12.2;
      const slot = (i, t) => { if (i > 4) return [25 + (i - 5) * 23, FY]; const k = mov(t, TT[3] - 0.1, TT[3] + 0.4); return [i < 3 ? lerp([18, 58, 98][i], 14 + i * 23, k) : 14 + i * 23, BY]; };
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; hall(K, SW, SH, 118, "#FFF6DE", "#FFFDF6", "#F6E8C6"); pane(K, 98, 6, 38, 34); R(95, 40, 44, 3, "#DDB98D");
        const f = 112, ax = 169, hg = [143, 108], jit = t > 5.5 && t < 6.2 ? (Math.floor(t * 14) % 2 ? 1 : 0) : 0;
        /* the long shelf: a step at the back, a board in front */
        const tn = (i) => { const [x, y] = slot(i, t), k = (t - TT[i]) / 0.5; if (k <= 0) return; const kind = i < 5 ? BK[i] : FR[i - 5], lab = i > 4 || t < PL[i]; if (k < 1) { const u = k; tin(K, lerp(CR[0], x, io(u)), lerp(CR[1], y, u) - Math.sin(u * Math.PI) * 34, kind, 1); } else if (!(i === 4 && t > TK0)) tin(K, x + (i % 2 ? jit : -jit), y - (t - TT[i] < 0.62 ? 1 : 0), kind, lab); };
        box(1, 80, 131, 28, "#EBCFA3"); R(2, 81, 129, 3, "#F8E6C8"); [0, 1, 2, 3, 4].forEach((i) => { if (t > TT[i] + 0.5) tn(i); });
        box(-1, 106, 134, 6, "#DDB98D"); R(0, 107, 132, 1, "#F2DDBD"); box(3, 111, 126, 14, "#EBCFA3"); [6, 48, 90].forEach((x) => { box(x, 113, 36, 10, "#F6E2C2"); R(x + 15, 117, 6, 2, "#C29468"); }); [5, 6, 7, 8, 9].forEach((i) => { if (t > TT[i] + 0.5) tn(i); });
        /* the crate the tins come from */
        ell(K, 144, 144, 15, 2, SHD); { const left = TT.filter((a) => t < a + 0.05).length; if (left > 0) tin(K, 144, 140, left > 5 ? BK[10 - left] : FR[10 - left] || "pear", 1); } box(130, 128, 29, 16, "#DDB98D"); R(131, 129, 27, 1, "#F2DDBD"); R(131, 135, 27, 1, "#C29468"); 
        /* the agent on its stool */
        { const s = f; [-1, 1].forEach((k) => { for (let i = 0; i < 2; i++) seg1(K, [ax + k * 9, s + 3], [ax + k * 12, 143], i ? "#C29468" : OUTL, i ? 2 : 4); }); R(ax - 11, 128, 23, 4, OUTL); R(ax - 11, 129, 23, 2, "#DDB98D"); rbox(ax - 14, s, 29, 5, "#EBCFA3"); R(ax - 13, s + 1, 27, 1, "#F8E6C8"); }
        const ti = TT.findIndex((a) => t >= a - 0.35 && t < a + 0.3), take = mov(t, TK0 - 0.5, TK0), hold = t > TK0, tq = mov(t, TK0, TK0 + 0.8), s4 = slot(4, t), tp = [lerp(s4[0], 142, tq), lerp(s4[1], f, tq) - Math.sin(tq * Math.PI) * 24], bone = mov(t, OP + 0.45, OP + 0.95);
        let aL, aR, d = -3, up = 0, un = 0, hap = 0; if (ti >= 0) { const k = (t - TT[ti] + 0.35) / 0.65; aL = k < 0.54 ? [150, lerp(104, 118, Math.sin((k / 0.54) * Math.PI))] : [148, 92]; } else if (t > TK0 - 0.5 && !hold) aL = [lerp(152, s4[0] + 12, take), lerp(100, s4[1] - 12, take)]; else if (hold) aL = [tp[0] + 11, tp[1] - 9]; if (t > 9.7 && t < TK0 - 0.5) { aR = [ax + 5 + Math.round(Math.sin(t * 9) * 2), f - 10]; d = 0; up = 1; } if (t > 6.2 && t < 9.7) { up = -1; un = t > 6.6 ? 1 : 0; } if (t > 14) { up = -3; un = 1; } else if (t > OP + 0.7) { un = 1; } else if (t > TK0 && t < OP + 0.5) { hap = 1; } const lid = mov(t, OP, OP + 0.35); if (hold && t > OP) aR = [ax + 16, f - 16];
        robo(K, ax, f, SK, { d, up, unsure: un, happy: hap, aL, aR });
        if (hold) { const op = t > OP ? 1 : 0;  tin(K, tp[0], tp[1], "bone", 0, op); if (bone > 0) { const q = Math.round(tp[1] - 24), bx = Math.round(tp[0]); spr(clip(K, 0, 0, SW, q), BONEV, TK.bone.p, bx, lerp(q + 20, q + 3, bone), 1.4, 1.5); R(bx - 6, q, 13, 1, "#6E7F9C"); R(bx - 7, q + 1, 15, 1, OUTL); } pxDisc(K, Math.round(tp[0] + 11), Math.round(tp[1] - 9), 3, OUTL); pxDisc(K, Math.round(tp[0] + 11), Math.round(tp[1] - 9), 2, SK.l); if (op) { const lx = Math.round(lerp(tp[0], ax + 20, lid)), ly = Math.round(lerp(f - 26, f - 18, lid) - Math.sin(lid * Math.PI) * 0); if (lid >= 1) { ell(K, lx, ly, 9, 3, OUTL); ell(K, lx, ly, 8, 2, "#F3F6FB"); tagOn(K, lx, ly - 1); } } }
        /* tins on their way */
        TT.forEach((a, i) => { if (t > a && t <= a + 0.5) tn(i); });
        /* the pictures that came off: they float down to the floor */
        PL.forEach((a, i) => { if (t < a) return; const q = cl((t - a) / 1.7), [x, y] = slot(i, 9), e = PF[i], fl = Math.sin(q * 9) * (1 - q), px = lerp(x, e[0], q * q * 0.4 + q * 0.6) + fl * 7, py = lerp(y - 11, e[1], q < 0.12 ? 0 : (q - 0.12) / 0.88); if (q >= 1) R(Math.round(e[0]) - 9, e[1] + 7, 20, 1, SHD); paper(K, px, py, BK[i], q < 1 ? 1 - Math.abs(fl) * 0.45 : 1, q < 1 ? 16 : 14); });
        /* what it would like to eat */
        const th = pop(t, 9.8) * (1 - mov(t, OP, OP + 0.25)); if (th > 0.3) {   if (th > 0.6) { pxDisc(K, 171, 58, 2, OUTL); pxDisc(K, 171, 58, 1, "#FFFFFF"); rbox(154, 26, 38, 27, "#FFFFFF"); spr(K, TK.soup.r, TK.soup.p, 173, 48, 1.7, 1.7); } }
      }, (g) => {
        const A = mpl(g, L.names, { size: 20, fill: "#FFE9A0" }).g, B = mpl(g, L.out, { size: 17, fill: "#E6DEFF" }).g;
        return (t) => { popPut(A, t, 7.4, 236, 154); popPut(B, t, 9.2, 162, 552); };
      });
    },
  };
  /* a white goose: x its middle, f the ground, s the side it looks to, nk how far the neck is stretched, wg how far the wings are open */
  const goose = (K, x, f, s, o = {}) => {
    const { nk = 0, wg = 0, step = 0, blink = 0 } = o; x = Math.round(x); f = Math.round(f); const X = (a) => x + a * s, { R } = K, W = "#FFFFFF", S = "#DDE6F3", Y = "#FFDF45";
    ell(K, x, f, 11, 1, SHD); [[-1, 1], [5, 2]].forEach(([a, i]) => { const l = step === i ? 2 : 0, c = X(-a); R(c - 1, f - 7 - l, 3, 7, OUTL); R(c, f - 7 - l, 1, 6, Y); K.rbox(s < 0 ? c - 4 : c - 1, f - 2 - l, 6, 3, Y); });
    const wing = (pts, c) => { const q = pts.map(([a, b]) => { const z = [lerp(-4, a, wg), lerp(-13, b, wg)]; return [X(z[0]), f + z[1]]; }); poly(K, q, c); };
    if (wg > 0.05) wing([[4, -13], [5, -28], [2, -38], [-3, -44], [-5, -38], [-9, -40], [-10, -32], [-6, -14]], S);
    /* the tail, the body */
    poly(K, [[X(-9), f - 15], [X(-17), f - 19], [X(-15), f - 13], [X(-17), f - 11], [X(-9), f - 8]], W); ell(K, X(-1), f - 11, 12, 7, OUTL); 
    /* the neck and the head */
    const hd = [X(lerp(9, 17, nk)), f - Math.round(lerp(31, 33, nk))], N = spline([[X(6), f - 12], [X(lerp(10, 11, nk)), f - lerp(17, 18, nk)], [X(lerp(7, 13, nk)), f - lerp(24, 25, nk)], hd]); N.forEach((p) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, OUTL)); pxDisc(K, hd[0], hd[1], 5, OUTL); poly(K, [[hd[0] + 3 * s, hd[1] - 2], [hd[0] + 11 * s, hd[1] + 1], [hd[0] + 3 * s, hd[1] + 3]], Y); ell(K, X(-1), f - 11, 11, 6, W); N.forEach((p) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, W)); pxDisc(K, hd[0], hd[1], 4, W); R(X(-9), f - 7, 0, 1, S); ell(K, X(-2), f - 6, 8, 1, S);
    if (blink) R(hd[0] + s - 1, hd[1] - 1, 2, 1, OUTL); else R(hd[0] + s - (s < 0 ? 1 : 0), hd[1] - 2, 2, 3, OUTL); if (nk > 0.5) R(hd[0] + s - 2, hd[1] - 4, 4, 1, OUTL);
    /* the near wing: folded on the back, or up */
    if (wg > 0.05) wing([[-1, -15], [-3, -30], [-8, -38], [-14, -40], [-14, -34], [-19, -34], [-17, -28], [-20, -26], [-16, -21], [-17, -18], [-9, -11]], W); else { poly(K, [[X(3), f - 14], [X(-4), f - 16], [X(-13), f - 14], [X(-15), f - 11], [X(-5), f - 8], [X(2), f - 9]], S); }
  };
  /* a filled sheet: three lines, the first k of them written */
  const sheet3 = (K, cx, cy, k) => { cx = Math.round(cx); cy = Math.round(cy); K.box(cx - 9, cy - 11, 19, 23, "#FFFFFF"); [0, 1, 2].forEach((i) => { const y = cy - 6 + i * 6, w = Math.round(13 * cl(k - i)); K.R(cx - 6, y, 13, 2, "#E4EAF4"); if (w > 0) K.R(cx - 6, y, w, 2, "#5FC296"); }); };
  const pencil = (K, x, y, a = -1.05) => { const p = [x + Math.cos(a) * 11, y + Math.sin(a) * 11], q = [x - Math.cos(a) * 6, y - Math.sin(a) * 6], n = turn2([x, y], a + Math.PI / 2); poly(K, [n(-2, -11), n(2, -11), n(2, 3), n(0, 7), n(-2, 3)], "#FFCA54"); K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 2, 2, "#B69CFF"); K.R(Math.round(q[0]), Math.round(q[1]), 1, 1, OUTL); };
  SC.goose = {
    dur: 16.6, still: 15.6,
    build(svg, api) {
      const L = { first: "first edit of a file", ans: "answers first" };
      const CX = [56, 110, 164], GF = 131, AF = 126, UP = 8.6, AS = 8.65;
      const ax = (t) => { let x = lerp(-18, 26, run1(t, 0.1, 1.3)); if (t > 1.9) x = lerp(26, 23, mov(t, 1.8, 2.1)); if (t > 4.4) x = lerp(23, 17, mov(t, 4.4, 4.9)); if (t > 7.8) x = lerp(17, 27, mov(t, 7.8, 8.3)); if (t > 10.1) x = lerp(27, 43, mov(t, 10.1, 10.7)); if (t > 12.8) x = lerp(43, 74, mov(t, 12.8, 13.7)); return x; };
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; hall(K, SW, SH, 114, "#F1EDFF", "#FCFBFF", "#E4DDF8"); pane(K, 128, 6, 46, 32); R(125, 38, 52, 3, "#DDB98D");
        /* the shelf with the books */
        const bk = t > 5.2 && t < 6.45; box(2, 58, 36, 4, "#DDB98D"); R(3, 59, 34, 1, "#F2DDBD"); [[4, 20, BLU], [10, 17, MNT], [16, 21, "#B69CFF"], [22, 18, "#FFE08C"], [28, 20, "#8FC3F7"]].forEach(([x, h, c], i) => { if (i === 2 && bk) return; rbox(x, 58 - h, 6, h, c); R(x + 2, 58 - h + 4, 2, 4, "#FFFFFF"); });
        /* three filing cabinets; the first one is opened once */
        const dr = mov(t, 10.7, 11) * (1 - mov(t, 12.4, 12.7)); CX.forEach((x, i) => { ell(K, x + 16, 117, 18, 2, SHD); box(x, 50, 33, 67, BLU); R(x + 1, 51, 31, 1, "#A9BEFB"); [54, 75, 96].forEach((y, j) => { const o = i === 0 && j === 1 ? dr : 0; if (o > 0.05) { box(x + 3, y, 27, 18, "#4C62B8"); [[5, "#FFFFFF"], [10, "#FFE08C"], [15, "#FFFFFF"], [20, MNT]].forEach(([a, c], q) => box(x + 3 + a, y + 1 - Math.round(o * (q === 1 ? 5 : 2)), 6, 14, c)); } const d = Math.round(o * 9), e = Math.round(o * 2); box(x + 3 - e, y + d, 27 + e * 2, 18, "#8FC3F7"); R(x + 4 - e, y + 1 + d, 25 + e * 2, 1, "#DCEEFF"); rbox(x + 12, y + 4 + d, 10, 5, "#FFFFFF"); rbox(x + 11, y + 11 + d, 12, 3, "#C9CFDC"); }); });
        const x = Math.round(ax(t)), wk = t < 1.3 || (t > 4.4 && t < 4.9) || (t > 7.8 && t < 8.3) || (t > 10.1 && t < 10.7) || (t > 12.8 && t < 13.7);
        /* the second and the third goose */
        const g2 = mov(t, 13.6, 14), g3 = 0; goose(K, CX[2] + 15, GF, -1, { nk: g3, wg: 0, blink: Math.floor(t * 2) % 9 === 0 ? 1 : 0 }); goose(K, CX[1] + 17, GF, -1, { nk: g2 * (0.85 + Math.sin(t * 5) * 0.15), wg: g2, blink: 0 });
        /* the first goose: up at once, and at once out of the way */
        const u1 = mov(t, 1.35, 1.75) * (1 - mov(t, AS, AS + 0.35)), w1 = run1(t, AS + 0.15, AS + 1.75), away = t > AS + 1.75, gx = lerp(CX[0] + 17, 20, w1), gf = GF + Math.round(Math.min(1, w1 * 3) * 15) , g1 = () => goose(K, gx, gf, t > 13.3 ? 1 : -1, { nk: u1 * (0.85 + Math.sin(t * 5) * 0.15), wg: u1, step: w1 > 0 && w1 < 1 ? 1 + (Math.floor(t * 6) % 2) : 0, blink: away && Math.floor(t * 2) % 7 === 0 ? 1 : 0 });
        if (w1 <= 0) g1();
        /* the sheet left on top of the first cabinet */
        const laid = t > 10.75; if (laid) { box(CX[0] + 8, 46, 19, 5, "#FFFFFF"); R(CX[0] + 10, 48, 13, 1, "#5FC296"); }
        ell(K, x, AF, 14, 2, SHD);
        let aL, aR, d = 3, up = 0, un = 0, hap = 0, pen = [x + 15, AF - 13], pn = 1, sh = null, bookAt = null, k = 3;
        if (t < 1.4) { aR = pen; } else if (t < 3.4) { aR = [x + 13, AF - 11]; pen = aR; un = 1; } else if (t < 4.4) { aR = [x + 13, AF - 11]; pen = aR; aL = [x - 13 + Math.round(Math.sin(t * 14)), AF - 38]; un = 1; up = 1; d = 0; }
        else if (t < 5.2) { d = -3; up = 2; pn = 0; const q = mov(t, 4.8, 5.15); aR = [lerp(x + 13, 27, q), lerp(AF - 8, 53, q)]; if (t < 4.8) aR = undefined; }
        else if (t < 6.45) { pn = 0; d = 0; const q = mov(t, 5.2, 5.6) * (1 - mov(t, 6.15, 6.45)); bookAt = [lerp(19, x + 1, q), lerp(48, AF - 11, q), q > 0.95 ? 1 : 0]; if (bookAt[2]) { aL = [x - 13, AF - 9]; aR = [x + 15, AF - 9]; up = -2; d = Math.floor(t * 4) % 2 ? 2 : -2; } else { aR = [bookAt[0] + 7, bookAt[1]]; up = 1; } }
        else if (t < 7.8) { d = 0; up = -2; k = run1(t, 6.6, 7.7) * 3; sh = [x, AF - 10]; aL = [x - 11, AF - 8]; const ln = Math.min(2, Math.floor(k)); pen = [x - 4 + (k - ln) * 12, AF - 12 + ln * 6]; aR = [pen[0] + 5, pen[1] - 4]; }
        else if (t < 10.1) { const q = mov(t, 8.15, UP), c = [lerp(x, x + 19, Math.min(1, q * 2)), lerp(AF - 10, 65, Math.max(0, (q - 0.4) / 0.6))]; sh = c; aR = [c[0] - (q > 0.5 ? 2 : -9), c[1] + (q > 0.5 ? 12 : 2)]; aL = [x - 14, AF - 11]; pen = aL; hap = t > 9.1 ? 1 : 0; }
        else if (t < 10.75) { const q = mov(t, 10.4, 10.75); sh = [lerp(x + 19, CX[0] + 17, q), lerp(65, 42, q)]; aR = [sh[0] - 4, sh[1] + 10]; aL = [x - 14, AF - 11]; pen = aL; }
        else if (t < 12.4) { const w = t > 11.1 && t < 12.2; pen = [70 + (w ? Math.round(Math.sin(t * 13) * 3) : 0), 73 + (w ? Math.floor((t - 11.1) * 2) % 3 : 0)]; aR = [pen[0] + 1, pen[1] - 1]; if (t < 11.05) { const q = mov(t, 10.75, 11.05); aR = [lerp(x + 15, aR[0], q), lerp(AF - 14, aR[1], q)]; pen = aR; } up = 1; }
        else if (t < 12.8) { aR = [CX[0] + 10, lerp(95, 88, run1(t, 12.4, 12.7))]; aL = [x - 14, AF - 11]; pen = aL; up = 1; hap = 1; }
        else { const q = mov(t, 13, 13.6), c = [lerp(x + 3, x + 24, Math.min(1, q * 1.6)), lerp(AF - 18, 66, q)]; sh = c; aR = [c[0] - 2, c[1] + 12]; aL = [x - 14, AF - 11]; pen = aL; hap = t > 14.4 ? 1 : 0; if (q < 0.2) aR = undefined; }
        const inHand = pn && !(t >= 6.45 && t < 7.8); if (inHand && pen === aL) pencil(K, pen[0], pen[1], -1.9);
        const back1 = sh && (sh[1] < AF - 30 || t > 12.8); if (back1) sheet3(K, sh[0], sh[1], k);
        if (bookAt && !bookAt[2]) { const X = Math.round(bookAt[0]), Y = Math.round(bookAt[1]); rbox(X - 3, Y - 10, 7, 20, "#B69CFF"); R(X - 1, Y - 6, 2, 4, "#FFFFFF"); }
        robo(K, x, AF, SK, { d, up, unsure: un, happy: hap, step: ft(t, wk, 8), aL, aR });
        if (inHand && pen !== aL) { pencil(K, pen[0], pen[1], t > 11.05 && t < 12.4 ? -0.8 : -1.05); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 2, SK.l); }
        if (sh && !back1) { sheet3(K, sh[0], sh[1], k); [aL, aR].forEach((h, i) => { if (i === 1 && t < 7.8) pencil(K, h[0], h[1], -0.9 + Math.PI * 0); if (h !== undefined && !(i === 0 && t >= 7.8)) { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); } }); } else if (sh && sh[0] > x + 17) { pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 2, SK.l); }
        if (bookAt) { const X = Math.round(bookAt[0]), Y = Math.round(bookAt[1]); if (bookAt[2]) { poly(K, [[X - 12, Y - 6], [X, Y - 4], [X, Y + 7], [X - 12, Y + 5]], "#FFFFFF"); poly(K, [[X, Y - 4], [X + 12, Y - 6], [X + 12, Y + 5], [X, Y + 7]], "#FFFFFF"); [0, 3, 6].forEach((a) => { R(X - 10, Y - 3 + a, 8, 1, "#A7AEBB"); R(X + 3, Y - 3 + a, 7, 1, "#A7AEBB"); }); R(X - 12, Y + 7, 25, 2, "#B69CFF"); [aL, aR].forEach((h) => { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); }); } }
        if (w1 > 0) g1();
      }, (g) => {
        const A = mpl(g, L.first, { size: 18, fill: "#FFE9A0" }).g, B = mpl(g, L.ans, { size: 18, fill: "#D9F7E8" }).g;
        return (t) => { if (t < 12) { popPut(A, t, 1.9, 300, 562); if (t > AS + 0.1) see(A, 0); popPut(B, t, UP - 0.1, 218, 178); if (t > 10.1) see(B, 0); } else { popPut(A, t, 14.1, 512, 562); popPut(B, t, 13.7, 412, 178); } };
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
