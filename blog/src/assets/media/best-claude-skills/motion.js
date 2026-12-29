/* Bright coded scenes for "Best Claude skills: taste before you trust". Vanilla JS, no library.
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
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * (to && to[1] < foot - 38 && Math.abs(to[0] - cx) < 24 ? 14 : 9), foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  /* a page with grey lines. x is its middle, y its top, k its width while it turns */
  const sheet = (K, x, y, w, h, k = 1, n = 5) => { const W = Math.max(2, Math.round(w * Math.abs(k))), x0 = Math.round(x - W / 2); y = Math.round(y); K.box(x0, y, W, h, "#FFFFFF"); if (W > 9) for (let i = 0; i < n && 9 + i * 4 < h; i++) K.R(x0 + 3, y + 7 + i * 4, i % 3 === 2 ? Math.round((W - 6) * 0.6) : W - 6, 1, "#A9B4C6"); };
  /* a chef's hat on the agent's head */
  const toque = (K, cx, foot) => { const y = foot - 48; [[-8, -5, 5], [8, -5, 5], [0, -8, 6]].forEach(([a, b, r]) => pxDisc(K, cx + a, y + b, r + 1, OUTL)); [[-8, -5, 5], [8, -5, 5], [0, -8, 6]].forEach(([a, b, r]) => pxDisc(K, cx + a, y + b, r, "#FFFFFF")); K.rbox(cx - 10, y - 2, 21, 9, "#FFFFFF"); K.R(cx - 9, y - 3, 19, 3, "#FFFFFF"); [-5, 0, 5].forEach((a) => K.R(cx + a, y - 7, 1, 7, "#DCE2EE")); K.R(cx - 9, y + 5, 19, 1, "#DCE2EE"); };
  const CHIP = "#A9C8F7", LIB = "#CBB8FF", GRY = "#A9B4C6";

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Best Claude skills: taste before you trust", (K, t) => {
        const { R, P, box, rbox } = K, TB = 112;
        hall(K, AW, AH, 124, "#EEF6FF", "#FBFDFF", "#DCE9F8"); pane(K, 124, 10, 44, 34); pane(K, 4, 12, 26, 34); pane(K, 290, 12, 26, 34);
        /* a silver dish cover as tall as a person */
        const dome = (cx) => {
          const H = 60, W = 40, B = TB - 3; pxDisc(K, cx, B - H - 5, 5, OUTL); pxDisc(K, cx, B - H - 5, 4, "#E4E9F2"); R(cx - 2, B - H - 8, 2, 2, "#FFFFFF"); R(cx - 4, B - H - 1, 9, 3, OUTL);
          for (let y = 0; y <= H; y++) { const w = Math.round(W * Math.sqrt(Math.max(0, 1 - Math.pow((y - 0.5) / (H + 0.5), 2)))), yy = B - y; const wo = y ? Math.round(W * Math.sqrt(Math.max(0, 1 - Math.pow((y - 1.5) / (H + 0.5), 2)))) : w; if (w < 1) continue; R(cx - Math.max(w, wo - 1) - 1, yy, Math.max(w, wo - 1) * 2 + 3, 1, OUTL); R(cx - w, yy, w * 2 + 1, 1, "#D5DCE8"); const a = Math.round(w * 0.52); R(cx + a, yy, w - a + 1, 1, "#B4BECF"); R(cx + Math.round(w * 0.82), yy, w - Math.round(w * 0.82) + 1, 1, "#9BA7BB"); if (y > 8 && y < H - 9) { R(cx - Math.round(w * 0.78), yy, Math.max(2, Math.round(w * 0.16)), 1, "#FFFFFF"); R(cx - Math.round(w * 0.52), yy, 2, 1, "#EEF2F8"); } }
          rbox(cx - W - 5, B - 1, W * 2 + 11, 5, "#C3CCDA"); R(cx - W - 3, B, W * 2 + 7, 1, "#F1F4F9");
        };
        /* the two chefs stand on boxes behind their covers */
        const bob = Math.floor(t * 2) % 2, chef = (cx, C, s) => { box(cx - 16, 70, 33, 44, "#DDB98D"); R(cx - 15, 71, 31, 1, "#F2DDBD"); [82, 94].forEach((y) => R(cx - 15, y, 31, 1, "#B9976F")); robo(K, cx, 71, C, { d: s * 2, happy: 1, [s > 0 ? "aR" : "aL"]: [cx + s * 21, 43], [s > 0 ? "aL" : "aR"]: [cx - s * 15, 55 - (s > 0 ? bob : 1 - bob)] }); toque(K, cx, 71); };
        chef(50, SK, 1); chef(270, LI, -1); dome(76); dome(244);
        [[50, SK, 1], [270, LI, -1]].forEach(([cx, C, s]) => { const x = cx + s * 21; pxDisc(K, x, 43, 3, OUTL); pxDisc(K, x, 43, 2, C.l); });
        /* the taster, eyes covered */
        const px = 140, py = 48; fig(K, "jim", px, py);
        rbox(px + 2, py + 14, 32, 11, "#9CC3F5"); R(px + 4, py + 15, 28, 2, "#C6DEFB"); R(px + 4, py + 21, 28, 1, "#7FA9E6"); poly(K, [[px + 32, py + 16], [px + 42, py + 12], [px + 41, py + 20]], "#9CC3F5"); poly(K, [[px + 32, py + 20], [px + 40, py + 25], [px + 35, py + 29]], "#7FA9E6");
        poly(K, [[px + 7, py + 35], [px + 29, py + 35], [px + 28, py + 46], [px + 18, py + 53], [px + 8, py + 46]], "#FFFFFF"); R(px + 10, py + 38, 17, 1, MNT); R(px + 10, py + 41, 17, 1, MNT); poly(K, [[px + 6, py + 34], [px + 1, py + 31], [px + 1, py + 38]], "#FFFFFF");
        /* the fork */
        const fx = (y) => 197 - (y - 40) * 0.13; [[OUTL, 7], ["#DDE3EC", 5]].forEach(([c, w]) => { for (let y = 40; y < 111; y++) R(Math.round(fx(y)) - (w >> 1), y, w, 1, c); }); R(Math.round(fx(110)) - 3, 111, 7, 1, OUTL); for (let y = 42; y < 108; y++) R(Math.round(fx(y)) - 1, y, 1, 1, "#FFFFFF");
        [0, 1, 2, 3].forEach((i) => { const x = 186 + i * 6; for (let y = 5; y < 28; y++) R(x + Math.round((28 - y) * 0.1), y, 5, 1, OUTL); for (let y = 6; y < 30; y++) R(x + 1 + Math.round((28 - y) * 0.1), y, 3, 1, "#DDE3EC"); });
        [[27, 23], [28, 23], [29, 23], [30, 23], [31, 23], [32, 23], [33, 21], [34, 19], [35, 17], [36, 14], [37, 12], [38, 10], [39, 9]].forEach(([y, w]) => { const c = 197.5; R(Math.round(c - w / 2), y, w, 1, OUTL); R(Math.round(c - w / 2) + 1, y, w - 2, 1, "#DDE3EC"); }); R(188, 29, 2, 5, "#FFFFFF"); [0, 1, 2].forEach((i) => R(191 + i * 6, 26, 1, 2, OUTL));
        armW(K, "jim", [px + 7, py + 50], [189, 106]); armW(K, "jim", [px + 31, py + 45], [191, 84]);
        /* the long white table */
        R(6, 158, 308, 6, SHD); box(8, TB, 304, 48, "#FFFFFF"); R(9, TB + 1, 302, 6, "#F4F8FF"); R(9, TB + 7, 302, 1, "#D6E0F2"); for (let i = 0; i < 16; i++) { const x = 20 + i * 19; R(x, TB + 9 + (i % 3) * 2, 1, 40, "#DDE6F5"); R(x + 1, TB + 9 + (i % 3) * 2, 2, 40, "#F1F5FC"); }
        /* a plain plate waits in the middle */
        rbox(138, TB + 2, 39, 5, "#DCEAFF"); R(141, TB + 3, 33, 1, "#FFFFFF");
      });
    },
  };

  SC.washing = {
    dur: 14, still: 13.4,
    build(svg, api) {
      const W = { on: "skill on", off: "skill off", a: "A", b: "B", pick: "picks without knowing" };
      const FIN = 3.2, HD = 3.4, TK = 3.9, UP = 4.7, S1 = 4.9, S2 = 5.5, S3 = 5.6, S4 = 6.2, PG = 6.8, HU = 7.1, DO = 7.3, CI = 7.6, CF = 8.5, TAP = 10.4, TR = 10.8, TR2 = 11.4;
      const AX = 64, BX = 136, HY = 43, ln0 = (x) => 30 + 10 * (1 - Math.pow((x - 100) / 100, 2)), side = [30, 170], pgx = [55, 145];
      const pos = (t, i) => { const d = [pgx[i], 98], m = [i ? 126 : 74, 50], o = [i ? 74 : 126, 50], h = [i ? BX : AX, HY];
        if (t < UP) return qb(d, [d[0], 40], m, mov(t, TK, UP)); if (t < S2) return qb(m, [100, i ? 74 : 30], o, mov(t, S1, S2)); if (t < S4) return qb(o, [100, i ? 34 : 74], m, mov(t, S3, S4)); return qb(m, [(m[0] + h[0]) / 2, 40], h, mov(t, S4 + 0.1, PG)); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 112, "#F1FAF5", "#FCFFFD", "#DDF0E5");
        /* the door to the other room */
        const op = mov(t, DO, DO + 0.4); box(78, 44, 44, 70, "#C29468"); if (op > 0) { K.vgrad(81, 47, 38, 66, "#FFF6DC", "#FFEDB8", 4); R(81, 100, 38, 13, "#EBD9BC"); } { const w = Math.round(lerp(38, 7, op)); box(81, 47, w, 67, "#C9D7FF"); if (w > 20) { box(86, 53, 28, 20, "#EAF6FF"); box(86, 80, 28, 26, "#B7C8FA"); } R(81 + w - 5, 82, 2, 4, OUTL); }
        for (let x = 0; x < SW; x++) R(x, Math.round(ln0(x)), 1, 1, OUTL); [0, 197].forEach((x) => rbox(x, 27, 3, 6, "#8E949E"));
        /* the colleague from the other room */
        const cin = mov(t, CI, CF), px = 82, py = Math.round(lerp(48, 71, cin)) - (t > CI && t < CF ? Math.floor(t * 8) % 2 : 0), who = "angela";
        const lk = t < 8.7 ? 0 : t < 9.3 ? -1 : t < 9.9 ? 1 : -1; if (t > DO + 0.1) { if (cin > 0) R(px + 2, py + 63, 34, 3, SHD); fig(op < 1 ? clip(K, 81 + Math.round(lerp(38, 7, op)), 47, 119, 113) : K, who, px, py, lk, t > 8.7 ? 1 : 0); }
        const ta = mov(t, TAP - 0.5, TAP) * (1 - mov(t, TR, TR + 0.5)), tapd = t > TAP && t < TAP + 0.2 ? 1 : 0;
        /* the two desks, the same but for the card and its lamp */
        side.forEach((cx, i) => {
          const F = 118, fin = t > FIN, win = i === 0 && t > TR2, wr = !fin ? (Math.floor(t * 6 + i) % 2) : 0, up = win ? 1 : 0, jig = win ? Math.floor(t * 5) % 2 : 0;
          robo(K, cx, F - jig, i ? LI : SK, { d: win ? 2 : t > CF ? (i ? -2 : 2) : fin ? 0 : i ? -1 : 1, happy: (fin && t < TK + 0.3) || win, up: t > UP && !win ? 1 : 0, aL: up ? [cx - 19, F - 46 - jig * 2] : [cx - 13, F - 11], aR: up ? [cx + 18, F - 46 - jig * 2] : [cx + 13, F - 11] });
          const x0 = i ? 138 : 0; R(x0, 139, 62, 3, SHD); box(x0, 103, 62, 9, "#DDB98D"); R(x0 + 1, 104, 60, 1, "#F2DDBD"); box(x0 + 1, 111, 60, 29, "#A37853"); R(x0 + 2, 112, 58, 1, "#C29468");
          /* the right desk is the mirror of the left one. A lamp, on only where the card lies */
          const mx = (x) => (i ? 199 - x : x), mr = (x, y, w, h, c) => R(i ? 200 - x - w : x, y, w, h, c), mp = (pts, c, l) => poly(K, pts.map(([x, y]) => [mx(x), y]), c, l);
          mr(4, 104, 8, 3, OUTL); mr(5, 105, 6, 1, i ? "#B8BEC6" : BLU); mr(7, 94, 1, 10, OUTL); if (!i) mp([[4, 92], [12, 92], [14, 106], [2, 106]], "rgba(255,226,130,0.45)", null); mp([[3, 92], [6, 87], [9, 87], [13, 92]], i ? "#B8BEC6" : "#8FA9F8"); if (!i) mr(5, 93, 6, 1, "#FFE08C");
          /* the recipe card, folded */
          if (!i) { poly(K, [[15, 110], [18, 101], [28, 101], [25, 110]], MNL); R(19, 103, 7, 1, MND); R(18, 105, 7, 1, MND); R(17, 107, 5, 1, MND); }
          /* the page they both write */
          if (t < TK) { mp([[41, 110], [44, 101], [61, 101], [58, 110]], "#FFFFFF"); const n = Math.min(4, Math.floor((t - 0.2) / 0.7)); for (let q = 0; q < n; q++) mr(46 - Math.floor(q * 0.7), 103 + q * 2 - (q > 2 ? 1 : 0), q % 3 === 2 ? 7 : 11, 1, GRY); if (!fin) { const hx = mx(48 + wr * 4), hy = 104 + (Math.floor(t * 1.4) % 3), z = i ? -1 : 1, a = [mx(39), 103]; seg1(K, a, [hx, hy], OUTL, 5); seg1(K, a, [hx, hy], (i ? LI : SK).c, 3); seg1(K, [hx, hy + 2], [hx + z * 5, hy - 6], OUTL, 3); seg1(K, [hx + z, hy + 1], [hx + z * 5, hy - 6], "#FFCA54"); pxDisc(K, hx, hy, 3, OUTL); pxDisc(K, hx, hy, 2, (i ? LI : SK).l); } }
          if (fin && t < TK) [[47, 96], [57, 98], [52, 91]].forEach(([a, y]) => { const x = mx(a); R(x, y - 1, 1, 3, "#E3B93E"); R(x - 1, y, 3, 1, "#E3B93E"); });
        });
        /* the pages, and the two arms that swap them */
        const brz = t > PG ? Math.sin(t * 2.2) * 1.2 : 0, ord = t < S2 ? [0, 1] : [1, 0];
        if (t >= TK) ord.forEach((i) => { const [x, y] = pos(t, i), k0 = lerp(0.45, 1, cl((t - TK) / 0.4)), k = i === 0 && t > TR ? Math.cos(mov(t, TR, TR2) * Math.PI) : 1, sx = x + (i ? brz * 0.6 : brz) + (i === 0 ? -tapd : 0);
          if (k > 0) sheet(K, sx, y, 26, Math.round(32 * k0), k); else { const w = Math.max(2, Math.round(26 * -k)), x0 = Math.round(sx - w / 2); box(x0, y, w, 32, "#F7F9FD"); if (w > 16) { rbox(Math.round(sx) - 9, y + 9, 18, 16, MNL); R(Math.round(sx) - 6, y + 13, 12, 1, MND); R(Math.round(sx) - 6, y + 16, 12, 1, MND); R(Math.round(sx) - 6, y + 19, 8, 1, MND); R(Math.round(sx) - 4, y + 8, 8, 3, "#FFE9A0"); } } });
        /* pegs */
        if (t > PG) [[AX, 0], [BX, 1]].forEach(([x, i]) => { const y = Math.round(ln0(x)); [x - 11, x + 9].forEach((q) => { box(q, y - 3, 3, 8, "#DDB98D"); }); });
        if (t > HD && t < HU + 0.6) { const inn = mov(t, HD, TK), out = mov(t, HU, HU + 0.5); ord.forEach((i) => { const p = t < TK ? [pgx[i], 98] : pos(t, i), y = lerp(lerp(-10, p[1], inn), -14, out), x = p[0]; seg1(K, [x, -6], [x, y - 1], OUTL, 11); seg1(K, [x, -6], [x, y - 1], tint("pam", 6, 21), 9); R(x + 2, 0, 2, Math.max(0, y - 6), "#D49AB0"); rbox(x - 5, y - 5, 11, 9, tint("pam", 8, 10)); R(x - 2, y + 1, 1, 2, tint("pam", 7, 12)); R(x + 1, y + 1, 1, 2, tint("pam", 7, 12)); }); }
        /* arms of the colleague: a coffee, and one tap */
        if (cin > 0.6) { armW(K, who, [px + 31, py + 45], [px + 41, py + 52]); { const x = px + 38, y = py + 36; rbox(x, y, 10, 13, "#FFFFFF"); R(x + 1, y + 5, 8, 4, BLU); R(x + 1, y, 8, 2, "#A37853"); hand(K, who, [px + 42, py + 50]); } armW(K, who, [px + 5, py + 45], [lerp(px + 0, AX + 11 - tapd * 2, ta), lerp(py + 55, HY + 30, ta)]); }
        if (t > TAP && t < TAP + 0.4) [[-16, 24], [-15, 34], [0, 37]].forEach(([a, b]) => R(AX + a, HY + b, 2, 2, "#5FC296"));
        if (t > TR2 && t < 13.2) for (let i = 0; i < 9; i++) { const k = (t - TR2) / 1.5, a = -Math.PI * (0.1 + i * 0.1), q = Math.min(1, k); if (k < 1) R(Math.round(30 + Math.cos(a) * (18 + 14 * q)), Math.round(76 + Math.sin(a) * (12 + 22 * q) + q * q * 12), 2, 2, i % 2 ? "#FFCA54" : MNT); }
      }, (g) => {
        const A = mpl(g, W.on, { size: 19, fill: MNL }).g, B = mpl(g, W.off, { size: 19 }).g, C = mpl(g, W.a, { size: 18, fill: PYL }).g, D = mpl(g, W.b, { size: 18, fill: PYL }).g, E = mpl(g, W.pick, { size: 20, fill: "#FFFFFF" }).g;
        return (t) => { popPut(A, t, 0.4, 124, 504); popPut(B, t, 0.9, 676, 504); popPut(C, t, HU + 0.35, AX * 4, 142); popPut(D, t, HU + 0.5, BX * 4, 142); popPut(E, t, TAP + 0.1, 400, 572); };
      });
    },
  };

  SC.pegs = {
    dur: 14.6, still: 14,
    build(svg, api) {
      const W = { all: "947 cases", up: "689 better", same: "171 no change", down: "87 worse" };
      /* 77 balls stand for the 947 cases: 56 mint, 14 pale blue, 7 lilac, so 8, 2 and 1 layers of 7 */
      const TL = 1.7, TL2 = 2.3, P0 = 2.4, P1 = 7.2, X0 = 34, CW = 41, FT = 139, PR = [46, 53, 60, 67, 74, 81], MX = 95, KN = 10.2, KN2 = 10.8, GR = 11.3, GR2 = 11.8, LF = 12.4;
      const COLS = [["#7FD8AE", "#5FC296", "#DDFBEB", "#48A97E"], ["#B9DCF9", "#8DBEE8", "#F2FAFF", "#7FAEDB"], ["#C3ACFF", "#9C82E6", "#F3EEFF", "#8A70D6"]], cnt = [0, 0, 0];
      const kind = (i) => { const q = (i * 4) % 11; return q === 5 ? 2 : q === 2 || q === 8 ? 1 : 0; };
      const balls = Array.from({ length: 77 }, (_, i) => {
        const c = kind(i), n = cnt[c]++, row = Math.floor(n / 7), col = [3, 1, 5, 0, 6, 2, 4][n % 7], x = X0 + c * CW + 2 + col * 5 + (row % 2), y = FT - 7 - row * 5, t0 = P0 + ((P1 - P0) * i) / 76;
        /* peg to peg: at every row the ball lands on the peg nearest to its way */
        const path = [[64 + (i % 3), 20], [76 + (i % 3), 27], [MX - 2 + ((i % 3) - 1) * 2, 38]]; let sw = i % 2 ? 1 : -1; PR.forEach((py, j) => { const want = lerp(MX, x + 2, (j + 1) / 6.6) + sw * (j < 5 ? 5 : 1); sw = (i * 7 + j * 5) % 3 ? -sw : sw; const o = MX + (j % 2 ? 6 : 0), px = Math.max(o === MX ? 47 : 53 - 12, Math.min(o === MX ? 143 : 137, o + Math.round((want - o) / 12) * 12)); path.push([px - 2, py - 5]); }); path.push([x, y]);
        const T = [0, 0.3, 0.45]; for (let j = 0; j < 6; j++) T.push(0.65 + j * 0.19); T.push(1.6 + 0.19 + (y - 81) * 0.006); return { c, n, row, x, y, t0, path, T };
      });
      const last = 76, end = balls[last].t0 + balls[last].T[9], seven = balls.filter((b) => b.c === 2)[5];
      const at1 = (b, t) => { const q = t - b.t0; if (q <= 0) return null; const T = b.T; for (let j = 0; j < T.length - 1; j++) if (q < T[j + 1]) { const k = (q - T[j]) / (T[j + 1] - T[j]), a = b.path[j], c = b.path[j + 1]; return [lerp(a[0], c[0], k), lerp(a[1], c[1], j === 9 - 1 ? k * k : k) - (j >= 2 && j < 8 ? Math.sin(k * Math.PI) * 4 : 0)]; } return [b.x, b.y]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 118, "#FFF9EA", "#FFFEF9", "#F8EDD0"); pane(K, 164, 8, 32, 30);
        const ball = (x, y, c) => { x = Math.round(x); y = Math.round(y); const C = COLS[c]; R(x + 1, y, 3, 5, C[0]); R(x, y + 1, 5, 3, C[0]); R(x + 1, y + 4, 3, 1, C[1]); P(x + 4, y + 3, C[1]); P(x + 3, y + 3, C[1]); P(x + 1, y + 1, C[2]); };
        /* the ladder and its small agent */
        [6, 28].forEach((x, i) => { const x1 = x + (i ? 1 : -3); seg1(K, [x, 53], [x1, 140], OUTL, 4); seg1(K, [x, 53], [x1, 140], "#DDB98D", 2); }); for (let y = 62; y < 138; y += 12) box(4, y, 26, 4, "#C29468"); box(2, 50, 31, 5, "#DDB98D");
        /* the wall with its wooden pegs, and the funnel on top */
        const wx = X0, ww = CW * 3 - 1; R(wx - 1, 139, ww + 2, 3, SHD); box(wx + 2, 41, ww - 4, 46, "#EAF4FF"); K.vgrad(wx + 3, 42, ww - 6, 44, "#E4F0FF", "#F8FBFF", 4); [wx, wx + ww - 5].forEach((x) => { box(x, 38, 5, 62, "#C29468"); R(x + 1, 39, 1, 60, "#E9CFA3"); }); box(wx, 37, ww, 5, "#DDB98D"); R(wx + 1, 38, ww - 2, 1, "#F2DDBD"); 
        PR.forEach((y, j) => { for (let x = MX + (j % 2 ? 6 : 0) - 60; x < wx + ww - 8; x += 12) if (x > wx + 7) { R(x - 1, y, 3, 3, OUTL); P(x, y + 1, "#FFE08C"); } });
        const tilt = mov(t, TL, TL2) * (1 - mov(t, P1 + 0.3, P1 + 0.9)), ang = tilt * 1.15, bx = 53, by = 16;
        /* balls on their way */
        balls.forEach((b) => { const p = at1(b, t); if (p && t < b.t0 + b.T[9]) ball(p[0], p[1], b.c); });
        poly(K, [[68, 27], [71, 26], [89, 35], [89, 41], [84, 41]], "#C29468"); poly(K, [[122, 27], [119, 26], [101, 35], [101, 41], [106, 41]], "#C29468");
        /* the crates */
        for (let c = 0; c < 3; c++) { const x = wx + c * CW; box(x, 92, 40, FT - 91, "#C29468"); R(x + 2, 93, 36, FT - 94, "#F3E0BC"); for (let y = 101; y < FT - 3; y += 9) R(x + 2, y, 36, 1, "#D9BD90"); R(x + 2, 93, 36, 2, "#DDB98D"); }
        const hold1 = t > GR2, hold = hold1 ? balls.indexOf(seven) : -1; balls.forEach((b, i) => { if (t >= b.t0 + b.T[9] && i !== hold) { const C = COLS[b.c]; R(b.x, b.y, 5, 5, C[3]); R(b.x + 1, b.y, 2, 4, C[0]); R(b.x, b.y + 1, 4, 2, C[0]); P(b.x + 1, b.y + 1, C[2]); } });
        for (let c = 0; c < 3; c++) { const x = wx + c * CW; R(x, FT - 2, 40, 1, "#C29468"); [x, x + 36].forEach((q) => { R(q, FT, 4, 2, OUTL); }); }
        /* the bucket: it tips over its right edge */
        const rot = (x, y) => [bx + x * Math.cos(ang) - y * Math.sin(ang), by + x * Math.sin(ang) + y * Math.cos(ang)], q4 = [[-13, -10], [13, -10], [10, 9], [-10, 9]].map(([x, y]) => rot(x, y)), left = 1 - cl((t - P0) / (P1 - P0));
        if (left > 0) for (let i = 0; i < 9; i++) { const p = rot(-11 + (i % 5) * 5, -11 + (i > 4 ? -3 : 0) + (1 - left) * 9); if (i < 5 || left > 0.4) ball(p[0] - 1, p[1] - 1, i % 4 === 1 ? 1 : i === 6 ? 2 : 0); }
        poly(K, q4, "#8FA9F8"); { const a = rot(-12, -8), b = rot(12, -8); seg1(K, a, b, "#C9D7FF", 2); }
        const h1 = rot(-3, 10), h2 = rot(6, 10); robo(K, 18, 51, SK, { d: 3, happy: t > P0 && t < P1 + 0.6, aL: h2, aR: h1 });
        /* the person who looks at what got worse */
        const kn = mov(t, KN, KN2), px = 160, py = Math.round(lerp(76, 88, kn)), who = "pam", b0 = [seven.x + 2, seven.y + 2], gr = mov(t, GR, GR2), lf = mov(t, GR2 + 0.05, LF), H0 = [px - 2, py + 54]; R(px + 2, 140, 38, 2, SHD);
        if (kn > 0.5) { rbox(px + 12, 131, 26, 10, "#34303F"); R(px + 14, 133, 20, 2, "#4E4A5E"); rbox(px + 34, 129, 6, 12, "#6E6A7E"); giant(K, who, px, py, 26); } else giant(K, who, px, py); look(K, px, py, -1, 2, t < P1 ? 1 : t > GR ? -1 : 0);
        const HL = [px - 2, py + 33]; let h = [lerp(H0[0], b0[0] + 4, gr), lerp(H0[1], b0[1] - 2, gr)]; if (lf > 0) h = [lerp(b0[0] + 4, HL[0], lf), lerp(b0[1] - 2, HL[1], lf)]; armW(K, who, [px + 31, py + 45], kn > 0.5 ? [px + 25, py + 50] : [px + 36, py + 54]); armW(K, who, [px + 5, py + 44], h);
        if (hold1) { const x = Math.round(h[0]) - 4, y = Math.round(h[1]) - 8; pxDisc(K, x, y, 4, OUTL); pxDisc(K, x, y, 3, COLS[2][0]); R(x - 1, y + 2, 3, 1, COLS[2][1]); R(x - 2, y - 2, 2, 2, COLS[2][2]); if (t > LF) [[-8, -4], [-6, -8], [-1, -9]].forEach(([a, b]) => R(x + a, y + b, 1, 1, "#9C82E6")); }
      }, (g) => {
        const A = mpl(g, W.all, { size: 17, fill: "#FFFFFF" }).g, B = [W.up, W.same, W.down].map((s, i) => mpl(g, s, { size: 17, fill: [MNL, "#DCEEFF", "#E6DEFF"][i] }).g);
        return (t) => { const tilt = mov(t, TL, TL2) * (1 - mov(t, P1 + 0.3, P1 + 0.9)), a = tilt * 1.15, x = 53, y = 16, k = pop(t, 0.3); see(A, k > 0 ? 1 : 0); put(A, x * 4 + 2, y * 4 + 4, k || 0.01, k || 0.01, (a * 180) / Math.PI); B.forEach((b, i) => popPut(b, t, end + 0.1 + i * 0.4, (34 + 41 * i + 20) * 4, 580)); };
      });
    },
  };

  SC.sandwich = {
    dur: 14.6, still: 14,
    build(svg, api) {
      const W = { who: "someone's skill", look: "look inside first", a: "instructions", b: "scripts", c: "outside links" };
      const S0 = 0.3, S1 = 1.8, CL = 0.35, CL2 = 0.95, UW = 3.1, UW2 = 3.8, GB = 4.2, LU = 4.5, LU2 = 5.3, LM = 5.6, LM2 = 6.1, IA = 6.7, IB = 7.3, CB = 7.9, CB2 = 8.7, FL = 9.2, FL2 = 10.1, UP = 10.4, UP2 = 10.7, TR = 11.3, TR2 = 12, DN = 12.4;
      const X0 = 36, X1 = 148, DT = 112, MIDX = 92, SO = [183, 66];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 122, "#F6F2FF", "#FEFDFF", "#E8E1FA"); pane(K, 164, 12, 34, 34);
        /* a socket under the window and a wall switch, off from start to end */
        rbox(176, 60, 14, 13, "#FFFFFF"); R(180, 64, 2, 4, OUTL); R(185, 64, 2, 4, OUTL); rbox(159, 80, 14, 20, "#FFFFFF"); rbox(162, 84, 8, 12, "#D9DCE4"); rbox(162, 90, 8, 7, "#FFFFFF"); 
        const sl = mov(t, S0, S1), dx = Math.round(lerp(-160, 0, sl)), up = mov(t, LU, LU2), un = mov(t, UW, UW2), lift = Math.round(mov(t, TR, TR + 0.25) * 6 - mov(t, TR2, DN) * 3), B = DT - lift;
        /* the person: climbs on a box to look over the sandwich */
        const px = 94, cm = mov(t, CL, CL2), py = Math.round(lerp(58, 6, cm)), who = "dwight"; if (cm > 0) { box(px - 1, py + 64, 38, Math.min(60, 126 - py - 64), "#DDB98D"); R(px, py + 65, 36, 1, "#F2DDBD"); [74, 84, 94].forEach((q) => { if (py + q > 108) return; R(px, py + q, 36, 1, "#B9976F"); R(px, py + q + 1, 36, 1, "#F2DDBD"); }); } const foll = t > FL && t < UP2 + 0.4; fig(K, who, px, py, t < S1 ? -1 : t > FL && t < TR + 0.3 ? 1 : t > LM ? -1 : 0, t > GB && t < FL ? -1 : 0);
        /* the light inside */
        const TOPC = 78, TY = Math.round(lerp(TOPC, 52, up)), lit = t > LM2;
        if (up > 0) { R(X0 + 3, TY + 12, X1 - X0 - 6, B - 20 - TY - 4, lit ? "#FFF3C4" : "#EFE6D2"); }
        const LPx = 80 + (t > IA && t < FL ? Math.round(Math.sin(t * 1.6) * 3) : 0); if (lit) poly(K, [[LPx - 3, TY + 24], [LPx + 4, TY + 24], [LPx + 26, B - 19], [LPx - 26, B - 19]], "#FFE79A", null);
        /* the desk */
        R(30, 143, 126, 3, SHD); box(30, DT, 124, 5, "#DDB98D"); R(31, DT + 1, 122, 1, "#F2DDBD"); box(33, DT + 4, 118, 28, "#A37853"); R(34, DT + 5, 116, 1, "#C29468");
        /* the tray that slides under at the end */
        const tr = mov(t, TR + 0.2, TR2); if (tr > 0) { const x = Math.round(lerp(210, 32, tr)); rbox(x, DT - 3, 120, 4, "#6C8EF5"); R(x + 1, DT - 2, 118, 1, "#C9D7FF"); [x - 3, x + 118].forEach((q) => rbox(q, DT - 6, 5, 6, "#6C8EF5")); }
        /* the colleague pushes it over the desk */
        const cx0 = Math.round(lerp(-160, -6, sl)), wkk = t > S0 && t < S1 - 0.1; const cy0 = 78 - (wkk ? Math.floor(t * 8) % 2 : 0); if (cx0 > -40) { R(cx0 + 2, 142, 34, 2, SHD); fig(K, "phyllis", cx0, cy0, 1, t > S1 ? 1 : 0); }
        /* the sandwich, from the bottom up */
        const x0 = X0 + dx, x1 = X1 + dx, w = x1 - x0;
        if (un > 0) {
          rbox(x0, B - 11, w, 11, "#F1D9A8"); R(x0 + 2, B - 10, w - 4, 2, "#FFF1D2"); R(x0 + 1, B - 3, w - 2, 2, "#DDB27A");
          for (let x = x0 - 1; x < x1 - 5; x += 6) { const j = ((x * 5) % 3 + 3) % 3; R(x, B - 16, 7, 5 + (j ? 1 : 0), OUTL); R(x + 1, B - 15, 5, 3 + (j ? 1 : 0), "#8FD08A"); R(x + 1, B - 15, 5, 1, "#C4ECB8"); } R(x0 + 2, B - 19, w - 4, 4, OUTL); R(x0 + 3, B - 18, w - 6, 2, "#FFE08C");
        }
        if (up > 0.2) {
          /* what lies between the layers: a page, a cog, a cable */
          const G = clip(K, 0, TY + 11, SW, B - 18), pop1 = (a) => cl(pop(t, a)); const on = (a) => (t > a ? 1 : 0);
          poly(G, [[42, B - 19], [48, B - 38], [73, B - 38], [67, B - 19]], on(IA) ? "#FFFFFF" : "#F3F0E6"); [0, 1, 2, 3].forEach((i) => G.R(51 - i, B - 34 + i * 4, i === 3 ? 10 : 16, 1, on(IA) ? "#7F8BA3" : "#C4C2BC"));
          const cg = (x, y, r, a, c) => { for (let i = 0; i < 8; i++) { const q = a + (i * Math.PI) / 4; const X = Math.round(x + Math.cos(q) * (r + 1)), Y = Math.round(y + Math.sin(q) * (r + 1)); G.R(X - 2, Y - 2, 5, 5, OUTL); } for (let i = 0; i < 8; i++) { const q = a + (i * Math.PI) / 4; const X = Math.round(x + Math.cos(q) * (r + 1)), Y = Math.round(y + Math.sin(q) * (r + 1)); G.R(X - 1, Y - 1, 3, 3, c); } pxDisc(G, x, y, r, OUTL); pxDisc(G, x, y, r - 1, c); pxDisc(G, x, y, 3, OUTL); pxDisc(G, x, y, 2, "#FFF3C4"); }; cg(93, B - 28, 7, on(IB) ? t * 1.2 : 0.2, on(IB) ? "#B69CFF" : "#CFC8DC");
          [0, 1, 2].forEach((i) => { ell(G, 128, B - 21 - i * 4, 11, 3, OUTL); ell(G, 128, B - 21 - i * 4, 10, 2, on(CB) ? "#6C8EF5" : "#C3C9DA"); ell(G, 128, B - 21 - i * 4, 6, 0, OUTL); });
        }
        /* the cable creeps out, over the desk edge and up to the socket by the window */
        const pts = [[136, B - 24], [150, B - 22], [156, B - 10], [159, 124], [168, 129], [178, 124], [SO[0], 108], [SO[0], 76]], cl2 = mov(t, CB, CB2), un2 = mov(t, UP, UP2); const path = (P0) => { const seg = []; let L = 0; for (let i = 1; i < P0.length; i++) { const d = Math.hypot(P0[i][0] - P0[i - 1][0], P0[i][1] - P0[i - 1][1]); seg.push(d); L += d; } return { L, at: (s) => { for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const u = Math.min(1, s / seg[i]); return [lerp(P0[i][0], P0[i + 1][0], u), lerp(P0[i][1], P0[i + 1][1], u)]; } s -= seg[i]; } } }; };
        if (cl2 > 0) { const q = un2 > 0 ? pts.slice(0, 6).concat([[lerp(SO[0], 180, un2), lerp(108, 126, un2)], [lerp(SO[0], 176, un2), lerp(76, 118, un2)]]) : pts, c = path(q), n = c.L * cl2; for (let s = 0; s <= n; s++) { const p = c.at(s); R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, OUTL); } for (let s = 0; s <= n; s++) { const p = c.at(s); P(Math.round(p[0]), Math.round(p[1]), "#8FA9F8"); } if (cl2 >= 1 && t < UP) for (let i = 0; i < 5; i++) { const p = c.at(((t * 34 + (i * c.L) / 5) % c.L)); R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, "#FFE08C"); } const e = c.at(n), ex = Math.round(e[0]), ey = Math.round(e[1]); rbox(ex - 4, ey - 6, 9, 8, "#FFFFFF"); if (cl2 < 1 || un2 > 0) { R(ex - 2, ey - 9, 1, 3, OUTL); R(ex + 2, ey - 9, 1, 3, OUTL); } }
        /* two wooden sticks keep the top slice up */
        if (un > 0) [X0 + 8, X1 - 9].forEach((x) => { R(x + dx - 1, TY - 5, 3, B - 18 - TY + 5, OUTL); R(x + dx, TY - 4, 1, B - 18 - TY + 4, "#EBD0A4"); });
        if (un > 0) { const y = TY; R(x0 + 4, y, w - 8, 12, OUTL); R(x0 + 1, y + 3, w - 2, 9, OUTL); R(x0, y + 5, w, 6, OUTL); R(x0 + 5, y + 1, w - 10, 3, "#EBC48C"); R(x0 + 2, y + 4, w - 4, 4, "#EBC48C"); R(x0 + 1, y + 6, w - 2, 4, "#EBC48C"); R(x0 + 8, y + 2, w - 40, 1, "#FBE3B8"); R(x0 + 2, y + 9, w - 4, 2, "#FFF1D2"); for (let i = 0; i < 13; i++) R(x0 + 10 + i * 8, y + 3 + (i % 3), 2, 1, "#FFF6E0"); [X0 + 8, X1 - 9].forEach((x) => { R(x + dx - 1, y - 5, 3, 6, OUTL); R(x + dx, y - 4, 1, 5, "#EBD0A4"); pxDisc(K, x + dx, y - 6, 3, OUTL); pxDisc(K, x + dx, y - 6, 2, MNT); }); }
        /* the wrapper: a parcel of paper first, then a cloth over the edge of the desk */
        if (un < 1) { const y0 = Math.round(lerp(TOPC - 1, DT, un)), H = DT - y0; if (H > 2) { rbox(x0 - 1, y0, w + 2, H + 1, "#FFFFFF"); for (let y = y0 + 1; y < DT; y++) for (let x = x0 + ((Math.floor((y - y0) / 4) % 2) * 4); x < x1; x += 8) if (H > 6) R(x, y, 4, 1, "#EDE6FF"); if (un <= 0) { [[x0 - 1, -1], [x1, 1]].forEach(([x, s]) => { poly(K, [[x, y0 + 12], [x + s * 4, y0 + 8], [x + s * 4, y0 + 26], [x, y0 + 22]], "#E6DEFF"); }); R(x0, y0 + 1, w, 1, "#FFFFFF"); [[0, 6], [1, 3], [2, 2], [3, 1]].forEach(([j, q]) => { [[x0 - 1, 1], [x1 + 1, -1]].forEach(([x, z]) => { R(z > 0 ? x : x - q, y0 + j, q, 1, "#FAF8FF"); P(z > 0 ? x + q : x - q - 1, y0 + j, OUTL); }); }); [X0 + 8, X1 - 9].forEach((x) => { R(x + dx - 1, y0 - 5, 3, 6, OUTL); R(x + dx, y0 - 4, 1, 4, "#EBD0A4"); pxDisc(K, x + dx, y0 - 6, 3, OUTL); pxDisc(K, x + dx, y0 - 6, 2, MNT); }); } } }
        if (un > 0) { const H = Math.round(un * 24); poly(K, [[40, DT + 1], [144, DT + 1], [142, DT + H], [42, DT + H]], "#FFFFFF"); for (let y = 0; y < H - 2; y++) for (let x = 44 + (Math.floor(y / 4) % 2) * 4; x < 138; x += 8) R(x, DT + 2 + y, 4, 1, "#EDE6FF"); }
        /* the colleague's hands on the parcel, then at rest */
        const rs = mov(t, S1 + 0.1, S1 + 0.6); if (cx0 > -40) { const hx = lerp(cx0 + 41, cx0 + 37, rs), hy = lerp(cy0 + 22, cy0 + 54, rs); armW(K, "phyllis", [cx0 + 31, cy0 + 45], rs < 1 ? [hx, hy] : [cx0 + 36, cy0 + 54]); }
        /* the person's hands: lift, lamp, cable */
        if (cm > 0.9) {
          const g1 = mov(t, GB, LU), SL = [px + 5, py + 45], SR = [px + 31, py + 45], onL = [px - 14, TY + 3], onR = [px + 45, TY + 3]; let hl = [lerp(px, onL[0], g1), lerp(py + 54, onL[1], g1)], hr = [lerp(px + 36, onR[0], g1), lerp(py + 54, onR[1], g1)];
          const lm = mov(t, LM, LM2), LP = [LPx, TY + 17]; if (lm > 0) hl = [lerp(onL[0], LP[0], lm), lerp(onL[1], LP[1], lm)];
          if (t > FL) { const k = mov(t, FL, FL2 - 0.3), k2 = mov(t, FL2 - 0.3, UP - 0.05), k3 = mov(t, UP2 + 0.2, UP2 + 0.7); hr = [lerp(onR[0], 153, k), lerp(onR[1], B - 20, k)]; if (k2 > 0) hr = [lerp(153, SO[0] - 7, k2), lerp(B - 20, 74, k2)]; if (un2 > 0) hr = [lerp(SO[0] - 7, 171, un2), lerp(74, 86, un2)]; if (k3 > 0) hr = [lerp(171, onR[0], k3), lerp(86, onR[1], k3)]; }
          if (t > GB - 0.1) { armW(K, who, SR, hr); armW(K, who, SL, hl); if (lm > 0) { const x = Math.round(hl[0]), y = Math.round(hl[1]); rbox(x - 5, y + 1, 11, 7, "#6C8EF5"); R(x - 4, y + 2, 9, 1, "#C9D7FF"); R(x - 3, y + 8, 7, 2, lit ? "#FFFFFF" : "#8E949E"); hand(K, who, [x, y - 1]); } }
        }
      }, (g) => {
        const A = mpl(g, W.who, { size: 19, fill: "#FFFFFF" }).g, B = mpl(g, W.look, { size: 20, fill: PYL }).g, C = [[W.a, 57], [W.b, 94], [W.c, 128]].map(([s, x]) => [mpl(g, s, { size: 16, fill: "#FFFFFF" }).g, x]);
        return (t) => { const sl = mov(t, S0, S1), x = 92 + lerp(-160, 0, sl), un = mov(t, UW, UW2); see(A, x > 26 ? 1 : 0); put(A, x * 4, lerp(94, 126, un) * 4); popPut(B, t, LM2 + 0.1, 172, 136); C.forEach(([n, x0], i) => popPut(n, t, [IA, IB, CB][i], x0 * 4, (DT - 5.5 - mov(t, TR, TR + 0.25) * 6 + mov(t, TR2, DN) * 3) * 4)); };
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
