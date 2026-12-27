/* Bright coded scenes for "ChatGPT Sound Generation". Vanilla JS, no library.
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

  /* ---- this page: ChatGPT makes sound. The official mark, a tile, sound as bars and waves ---- */
  const GPT24 = ["........#####...........", ".......########.........", "......##.....######.....", ".....##.....#########...", "....###...####.....###..", "..####...###........##..", ".###.#..##....###....#..", ".##..#..#...###.###..##.", "##...#..#..###...######.", "##...#..###..##....###..", "##...#..##....###....##.", "##...#..#......####...#.", ".#...####......#..#...##", ".##....###....##..#...##", "..###....##..###..#...##", ".######...###..#..#...##", ".##..###.###...#..#..##.", "..#....###....##..#.###.", "..##........###...####..", "..###......###...###....", "...#########.....##.....", ".....######.....##......", ".........########.......", "...........#####........"];
  const GPT34 = ["............######................", "..........##########..............", ".........#####...####.............", "........###........########.......", "........##........###########.....", ".......###......#####.....####....", ".....####.....#####.........###...", "....#####....####...........###...", "...######...###......##......###..", "..###..##...##......#####....###..", ".###...##...#.....###.####....##..", ".##....##...#...###.....####..##..", "###....##...#.######.....#######..", "###....##...####..###......#####..", "###....##...##......###......###..", "###....##...#........####.....###.", "###....##...#........#.####....##.", ".##....####.#........#...##....###", ".###.....####........#...##....###", "..###......###......##...##....###", "..#####......###..####...##....###", "..#######.....######.#...##....###", "..##..####.....###...#...##....##.", "..##....####.###.....#...##...###.", "..###....######.....##...##..###..", "..###......##......###...######...", "...##............####....#####....", "...###.........#####.....####.....", "....####.....#####......###.......", ".....###########........##........", ".......########........###........", ".............####....####.........", "..............##########..........", "................######............"];
  const NIGHT = "#1B1A22", SND = ["#6C8EF5", "#FFCA54", "#7FD8AE", "#B69CFF"], SNDL = ["#A9BDFA", "#FFE39A", "#B9EFD3", "#D9CBFF"];
  /* the ChatGPT tile; cx cy is its centre */
  const gTile = (K, cx, cy, s) => { const m = s >= 42 ? GPT34 : GPT24, w = m.length; K.rbox(cx - s / 2, cy - s / 2, s, s, NIGHT); K.rows(cx - w / 2, cy - w / 2, m, "#FFFFFF"); };
  /* an arm in the shirt colour with a hand on the end */
  const arm = (K, pts, shirt, skin) => { pxLine(K, pts, shirt); const [x, y] = pts[pts.length - 1].map(Math.round); K.R(x - 2, y - 2, 5, 5, OUTL); K.R(x - 1, y - 1, 3, 3, skin); };
  /* a sheet of paper in the air, slanted by whole pixels */
  const flySheet = (K, x, y, lean, w = 18, h = 13) => {
    const { R } = K, off = (j) => Math.round(((h - 1 - j) * lean) / h);
    for (let j = 0; j < h; j++) { const o = x + off(j); R(o, y + j, w, 1, OUTL); if (j && j < h - 1) R(o + 1, y + j, w - 2, 1, "#FFFFFF"); if (j === 3) R(o + 4, y + j, 7, 1, "#6C8EF5"); if (j > 4 && j < h - 2 && j % 2) R(o + 4, y + j, w - 8, 1, "#B8BEC6"); }
    for (let j = 1; j < h; j++) { const a = x + off(j), b = x + off(j - 1); if (a !== b) { const d = Math.min(a, b); R(d, y + j, Math.abs(a - b) + 1, 1, OUTL); R(d + w - 1, y + j - (a < b ? 0 : 0), Math.abs(a - b) + 1, 1, OUTL); } }
  };
  /* a mug held out to the side (dir 1 right, -1 left), one hand on it and one under it, coffee drops hopping over it */
  const mugHands = (K, x, y, shirt, skin, hop, dir) => {
    const { R, box } = K, mx = dir > 0 ? x + 23 : x - 17, my = y + 14, sx = dir > 0 ? x + 14 : x + 2, near = dir > 0 ? mx : mx + 11, h = dir > 0 ? mx + 11 : mx - 4;
    arm(K, [[sx - dir, y + 23], [sx + dir * 5, y + 28], [mx + 5, my + 13]], shirt, skin);
    R(h, my + 3, 5, 7, OUTL); R(h + (dir > 0 ? 1 : 2), my + 5, 2, 3, "#FFFFFF"); box(mx, my, 12, 12, "#FFFFFF"); R(mx + 1, my + 1, 10, 2, "#7A5638"); R(mx + 1, my + 7, 10, 2, "#FFCA54");
    arm(K, [[sx, y + 20], [near, my + 6]], shirt, skin);
    [[3, hop], [8, 1 - hop]].forEach(([d, k]) => { R(mx + d - 1, my - 6 - k * 3, 4, 4, OUTL); R(mx + d, my - 5 - k * 3, 2, 2, "#A37853"); });
  };
  const clapper = (K, x, foot, open = 1) => {
    const { R, box } = K; box(x, foot - 20, 32, 20, "#3A3843"); [14, 8].forEach((d) => R(x + 3, foot - d, 26, 1, "#A9AEBB")); R(x + 12, foot - 13, 1, 5, "#A9AEBB"); R(x + 21, foot - 13, 1, 5, "#A9AEBB");
    const bar = (yy) => { for (let i = 0; i < 32; i++) { const y = yy(i); R(x + i, y, 1, 8, OUTL); if (i && i < 31) for (let j = 1; j < 7; j++) R(x + i, y + j, 1, 1, Math.floor((i + j) / 5) % 2 ? "#FFFFFF" : "#3A3843"); } };
    bar(() => foot - 26); bar((i) => foot - 33 - Math.round(i * 0.42 * open));
  };
  const studioMic = (K, cx, foot) => {
    const { R, rbox } = K; rbox(cx - 9, foot - 4, 18, 4, "#4B4F5E"); R(cx - 2, foot - 14, 4, 11, OUTL); R(cx - 1, foot - 14, 2, 10, "#8E949E");
    [[cx - 10, 0], [cx + 8, 1]].forEach(([a]) => R(a, foot - 32, 2, 17, OUTL)); R(cx - 10, foot - 16, 20, 2, OUTL);
    rbox(cx - 6, foot - 40, 12, 24, "#B8BEC6"); R(cx - 5, foot - 39, 10, 11, "#E9EEF2"); for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) R(cx - 5 + i * 2 + (j % 2), foot - 38 + j * 2, 1, 1, "#8E949E");
    R(cx - 5, foot - 27, 10, 1, OUTL); R(cx - 1, foot - 23, 2, 2, "#FFCA54");
  };

  /* ---- hero: the ChatGPT tile is the front of a radio, and its sound fills the room ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 2.5,
    build(svg) {
      return pxHero16(svg, "ChatGPT now makes sound", (K, t) => {
        const { R, P, box, rbox, agent } = K, D = 113, W = (Math.PI * 2) / 3;
        pxRoomAt(K, AW, AH, 127);
        /* four thick waves out of each speaker, wider and taller as they go */
        for (const side of [-1, 1]) for (let i = 0; i < 4; i++) {
          const at4 = (d) => { const k = Math.min(1, d / 105); return [76 + (i - 1.5) * lerp(9, 31, k) + lerp(2, 9, k) * Math.sin(d * 0.15 - t * W * 2 + i * 0.7), lerp(6, 14, k)]; };
          for (const pass of [0, 1]) for (let d = 0; d <= 112; d++) { const [y, h] = at4(d), X = side < 0 ? 108 - d : 211 + d, a = Math.round(y - h / 2), n = Math.round(h); if (!pass) R(X, a - 1, 1, n + 2, OUTL), d && R(X + side, a - 1, 1, n + 2, OUTL); else { R(X, a, 1, n, SND[i]); R(X, a + 1, 1, Math.max(1, Math.round(n / 5)), SNDL[i]); } }
        }
        /* the desk */
        pxDesk(K, 62, D, 196, 156);
        /* the radio */
        const x = 101, y = 45, w = 118, h = 68;
        for (let j = 0; j < 27; j++) { R(x + 92 + Math.round(j * 0.55), y - j, 3, 1, OUTL); R(x + 93 + Math.round(j * 0.55), y - j, 1, 1, "#B8BEC6"); } rbox(x + 105, y - 31, 6, 6, "#FFCA54");
        box(x + 26, y - 9, 60, 4, "#83603F"); box(x + 26, y - 9, 5, 11, "#83603F"); box(x + 81, y - 9, 5, 11, "#83603F");
        rbox(x, y, w, h, "#A37853"); R(x + 2, y + 1, w - 4, 2, "#C29468"); R(x + 1, y + h - 4, w - 2, 3, "#83603F");
        [x + 6, x + w - 31].forEach((a) => { box(a, y + 9, 25, 36, "#3A2C22"); for (let j = 0; j < 8; j++) R(a + 2, y + 12 + j * 4, 21, 2, "#C9A57A"); [a + 3, a + 14].forEach((k) => { rbox(k, y + 50, 8, 8, "#E9EEF2"); R(k + 3, y + 52, 2, 3, OUTL); }); });
        R(x + 34, y + 7, 50, 54, "#83603F"); gTile(K, x + w / 2, y + 34, 48);
        box(x + 8, y + h - 1, 10, 2, OUTL); box(x + w - 18, y + h - 1, 10, 2, OUTL);
        /* props on the desk */
        clapper(K, 66, D + 1, 1); studioMic(K, 238, D + 1);
        /* papers in the air */
        const fl = (p) => Math.round(2.4 * Math.sin(t * W * 2 + p));
        flySheet(K, 72, 40 + fl(0), 6); flySheet(K, 42, 76 + fl(2), -5); flySheet(K, 232, 40 + fl(4), -6); flySheet(K, 262, 78 + fl(1), 5);
        /* two people keep their coffee level */
        const hop = Math.floor(t * 6) % 2;
        agent("kevin", 12, 111, 32); mugHands(K, 12, 111, "#6E8CB4", "#FFDDBD", hop, 1);
        agent("kelly", 290, 111, 32); mugHands(K, 290, 111, "#D45A9E", "#E8B688", 1 - hop, -1);
      });
    },
  };

  /* height of bar j in each kind of sound: effects, ambience, music, speech */
  const barH = (kind, j, t) => {
    if (kind === 0) { const d = j - 10; return d >= 0 && d < 9 ? 11 - d * 1.1 + Math.sin(t * 14 + j) * 0.8 : 2 + ((j * 5) % 7 === 3 ? 2 : 0); }
    if (kind === 1) return 4 + ((j * 7) % 3) + Math.sin(t * 5 + j * 1.9) * 1.1;
    if (kind === 2) return 6.5 + 4 * Math.sin(j * 0.55 - t * 4);
    return j < 19 ? 1 : (j - 19) % 7 === 6 ? 1 : 3 + Math.abs(Math.sin(j * 1.7 + t * 5)) * 8;
  };
  const strip = (K, x, y, w, h, i, t, kind = i) => {
    const { R, rbox } = K; if (w < 4) return; rbox(x, y, w, h, SND[i]); R(x + 1, y + 1, w - 2, 1, SNDL[i]);
    for (let j = 0; 4 + j * 3 < w - 3; j++) { const b = Math.max(1, Math.min(h - 4, Math.round(barH(kind, j, t)))); R(x + 3 + j * 3, y + Math.round((h - b) / 2), 2, b, OUTL); }
  };
  const bubble = (K, x, y, w, h, side, i, t) => { /* a speech bubble with moving bars; side is where the tail is, 0 below left, 1 below right, 2 on the left edge */
    const { R, rbox } = K, a = side ? x + w - 8 : x + 5; rbox(x, y, w, h, "#FFFFFF");
    if (side === 2) { R(x - 3, y + h - 8, 4, 5, OUTL); R(x - 2, y + h - 7, 3, 3, "#FFFFFF"); } else { R(a - 1, y + h - 1, 5, 3, OUTL); R(a, y + h - 1, 3, 2, "#FFFFFF"); R(a, y + h + 2, 2, 1, OUTL); }
    for (let j = 0; 4 + j * 3 < w - 4; j++) { const b = Math.round(2 + Math.abs(Math.sin(j * 1.7 + t * 7)) * (h - 7)); R(x + 4 + j * 3, y + Math.round((h - b) / 2), 2, b, SND[i]); }
  };
  const stand = (K, cx, from, foot) => { K.R(cx - 2, from, 4, foot - from - 2, "#4B4F5E"); K.rbox(cx - 9, foot - 3, 18, 3, "#4B4F5E"); };

  /* ---- scene 1: a silent clip gets four layers of sound, one at a time, then plays with all four ---- */
  SC.tracks = {
    dur: 9.2, still: 8.6,
    build(svg, api) {
      const IN = [1.2, 2.5, 3.6, 4.7], PLAY = 6.0, END = 8.3, LX = 63, LW = 127, ly = (i) => 80 + i * 16;
      const spike = PLAY + (END - PLAY) * 0.25, talk = PLAY + (END - PLAY) * 0.47;
      const door = (t) => (t < 5.6 ? io(seg(t, 1.7, 2.1)) : t < spike ? 1 - io(seg(t, 5.6, 5.85)) : io(seg(t, spike, spike + 0.3)));
      const says = (t) => (t > IN[3] + 0.5 && t < 5.6) || t > talk;
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox, vgrad, agent } = K;
        pxRoomAt(K, SW, SH, 112);
        /* the monitor and its tiny clip: a shop in the rain, a hand opens the door */
        stand(K, 95, 70, 77); rbox(38, 4, 114, 66, "#3A3843");
        const X = 41, Y = 7, W = 108, G = Y + 51, k = door(t);
        vgrad(X, Y, W, 60, "#7F93B4", "#B4C3D8", 6); R(X, G, W, 9, "#8E94A6"); R(X, G, W, 1, "#C6CCDA"); [[8, 3, 18], [70, 5, 24]].forEach(([a, b, c]) => R(X + a, G + b, c, 1, "#C6CCDA"));
        for (let i = 0; i < 46; i++) { const a = (i * 37) % (W - 2), b = Math.floor(((i * 23) % 56) + t * 60) % 56; R(X + a, Y + b, 1, 4, "#E6EEF8"); }
        box(X + 30, Y + 8, 70, 44, "#EBCB9C"); for (let y = Y + 26; y < G; y += 5) R(X + 31, y, 68, 1, "#DDB886"); R(X + 28, Y + 6, 74, 4, OUTL); R(X + 29, Y + 7, 72, 2, "#A37853");
        for (let i = 0; i < 74; i++) { const c = Math.floor(i / 8) % 2; R(X + 28 + i, Y + 10, 1, c ? 10 : 11, OUTL); R(X + 28 + i, Y + 11, 1, 8, i === 0 || i === 73 ? OUTL : c ? "#FFFFFF" : "#7FD8AE"); }
        box(X + 68, Y + 25, 26, 19, "#7A5638"); R(X + 70, Y + 27, 22, 15, "#FFF1D2"); R(X + 70, Y + 36, 22, 1, "#A37853"); R(X + 73, Y + 31, 5, 5, "#6C8EF5"); R(X + 82, Y + 29, 6, 7, "#B69CFF"); R(X + 75, Y + 38, 14, 4, "#FFCA54");
        box(X + 38, Y + 22, 24, 30, "#7A5638"); vgrad(X + 40, Y + 24, 20, 27, "#FFF1D2", "#FFD98A", 4);
        if (k > 0.05) { agent("jim", X + 41, Y + 26, 25); R(X + 38, Y + 51, 24, 1, OUTL); }
        const dw = Math.round(lerp(20, 5, k)); R(X + 60 - dw, Y + 24, dw, 27, "#A37853"); R(X + 60 - dw, Y + 24, 1, 27, OUTL); if (dw > 12) box(X + 64 - dw, Y + 28, dw - 8, 9, "#BFDDF2"); R(X + 62 - dw, Y + 39, 2, 3, "#FFC94F");
        /* the hand comes in from the left and pulls the handle */
        const out = t < 5.6 ? io(seg(t, 0.5, 1.1)) * (1 - io(seg(t, 1.8, 2.2))) : io(seg(t, 5.7, spike - 0.1)) * (1 - io(seg(t, spike + 0.1, spike + 0.5)));
        if (out > 0.02) { const hx = Math.round(X + 4 + out * 36); arm(K, [[X - 1, Y + 48], [Math.max(X + 1, hx - 9), Y + 42], [hx, Y + 40]], "#6E8CB4", "#FFDDBD"); }
        if (says(t)) bubble(K, X + 64, Y + 25, 35, 17, 2, 3, t);
        R(38, 6, 3, 62, "#3A3843"); R(38, 6, 1, 62, OUTL); R(X, 67, W, 2, "#3A3843");
        /* one of us listens in at the console; the ChatGPT tile feeds it */
        agent("oscar", 11, 53, 24); R(13, 51, 14, 4, OUTL); R(13, 52, 14, 2, "#6C8EF5"); R(11, 53, 3, 7, OUTL); R(26, 53, 3, 7, OUTL); box(8, 59, 5, 9, "#6C8EF5"); box(27, 59, 5, 9, "#6C8EF5");
        stand(K, 176, 66, 77); gTile(K, 176, 48, 36);
        box(4, 76, 192, 71, "#3A3843"); R(5, 77, 190, 1, "#5A5866"); R(7, 79, 186, 65, "#24212E");
        for (let i = 0; i < 4; i++) {
          R(LX, ly(i), LW, 14, "#35313F"); const c = IN[i]; if (t < c) continue;
          const a = seg(t, c, c + 0.25), b = io(seg(t, c + 0.25, c + 0.65));
          if (a < 1) strip(K, 169, Math.round(lerp(58, ly(i), a)), 14, 14, i, t); else { const w = Math.round(lerp(14, LW, b)); strip(K, LX + LW - w, ly(i), w, 14, i, t); }
        }
        if (t >= PLAY) { const p = LX + 2 + Math.round((LW - 5) * seg(t, PLAY, END)); R(p - 1, 78, 4, 67, OUTL); R(p, 78, 2, 67, "#FFFFFF"); }
      }, (g) => {
        const L = ["sound effects", "ambience", "instrumental music", "speech"].map((s, i) => pl(g, 34, (ly(i) + 7) * 4, s, { an: "s", fill: SND[i], size: 18 }));
        return (t) => L.forEach((l, i) => see(l.g, seg(t, IN[i] + 0.4, IN[i] + 0.6)));
      });
    },
  };

  /* ---- scene 2: four requests come to the counter, each is stamped and joins the row on the wall ---- */
  SC.limits = {
    dur: 9.8, still: 9.2,
    build(svg, api) {
      const T0 = 0.3, GAP = 1.9, WHO = [["ryan", 66, "#3A3A44", "#FFDDBD"], ["phyllis", 46, "#CAA0C0", "#FFDDBD"], ["oscar", 26, "#7A3C4A", "#E8B688"], ["pam", 6, "#ECAEC0", "#FFDDBD"]];
      const TXT = [["singing"], ["voice cloning"], ["editing your", "recording"], ["an artist's", "style"]], CW = 46, CH = 39, HX = 100;
      const u = (t, i) => t - T0 - i * GAP;
      const card = (t, i) => { const v = u(t, i); if (v < 0.4) return null; const o = oc(seg(v, 0.4, 0.65)), f = io(seg(v, 1.55, 1.95)); return { o, x: Math.round(lerp(HX + 9 - CW / 2, 5 + i * 48, f)), y: Math.round(lerp(73, 6, f) - 10 * Math.sin(Math.PI * f) * 0.4) , hit: v >= 1.15 }; };
      const icon = (K, i, x, y) => {
        const { R } = K;
        if (i === 0) { R(x + 2, y, 9, 2, "#7E63D6"); R(x + 2, y, 2, 8, "#7E63D6"); R(x + 9, y, 2, 7, "#7E63D6"); R(x, y + 7, 4, 3, "#7E63D6"); R(x + 7, y + 6, 4, 3, "#7E63D6"); }
        if (i === 1) [[0, "#6C8EF5"], [9, "#A9BDFA"]].forEach(([a, c]) => { pxDisc(K, x - 3 + a, y + 2, 2, c); R(x - 6 + a, y + 6, 7, 4, c); });
        if (i === 2) { [3, 7, 4, 9, 5].forEach((h, j) => R(x - 6 + j * 3, y + 5 - Math.floor(h / 2), 2, h, "#3F8F5E")); R(x + 9, y, 1, 10, OUTL); [8, 4, 6].forEach((h, j) => R(x + 11 + j * 3, y + 5 - Math.floor(h / 2), 2, h, "#A9AEBB")); }
        if (i === 3) { const S = [".....#.....", "....###....", "....###....", "###########", ".#########.", "..#######..", "..#######..", ".####.####.", ".##.....##."]; S.forEach((l, j) => { for (let q = 0; q < 11; q++) if (l[q] === "#") R(x - 2 + q, y - 1 + j, 3, 3, OUTL); }); K.rows(x - 1, y, S, "#FFCA54"); }
      };
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox, agent } = K;
        pxRoomAt(K, SW, SH, 118);
        box(1, 1, 198, 49, "#7A5638"); R(2, 2, 196, 1, "#A37853"); R(4, 4, 192, 43, "#C9955E"); for (let y = 5; y < 46; y += 3) for (let x = 5 + ((y * 7) % 5); x < 195; x += 6) R(x, y, 1, 1, "#B98450");
        /* a window, and the rope the queue stands at */
        box(14, 59, 56, 40, "#7A5638"); K.vgrad(16, 61, 52, 35, "#9AD8FF", "#E4F4FF", 6); pxDisc(K, 56, 70, 4, "#FFC94F"); R(23, 82, 15, 4, "#FFFFFF"); R(27, 79, 8, 3, "#FFFFFF"); R(41, 61, 2, 36, "#7A5638"); box(12, 98, 60, 4, "#DDB98D");
        /* the counter with the ChatGPT tile behind it */
        stand(K, 172, 98, 107); gTile(K, 172, 80, 38);
        box(140, 109, 56, 37, "#A37853"); [156, 172].forEach((x) => R(x, 114, 1, 27, "#83603F")); box(137, 105, 62, 5, "#DDB98D"); R(138, 106, 60, 1, "#EED3AC"); R(141, 146, 56, 2, "rgba(38,34,46,0.2)");
        const drawCard = (c, i) => { const w = Math.max(6, Math.round(CW * c.o)), h = Math.max(4, Math.round(CH * c.o)), x = c.x + Math.round((CW - w) / 2), y = c.y + CH - h; R(x + 1, y + h, w, 1, "rgba(38,34,46,0.2)"); rbox(x, y, w, h, "#FFFFFF"); if (c.o >= 1) icon(K, i, c.x + 18, c.y + 4); };
        const act = [0, 1, 2, 3].filter((i) => { const v = u(t, i); return v > 0 && v < 2; });
        const body = ([n, q, sh, sk], i) => {
          const v = u(t, i), out = io(seg(v, 0, 0.4)) * (1 - io(seg(v, 1.6, 2))), x = Math.round(lerp(q, HX, out)), b = out > 0.02 && out < 0.98 && Math.floor(t * 10) % 2 ? 1 : 0;
          if (act.includes(i)) R(x + 3, 146, 12, 1, "rgba(38,34,46,0.25)");
          agent(n, x, 114 - b, 32);
          if (v > 0.4 && v < 1.6) { const y = Math.round(lerp(130, 111, oc(seg(v, 0.4, 0.65)))); arm(K, [[x + 1, 134], [x - 2, 126], [x - 3, y]], sh, sk); arm(K, [[x + 15, 134], [x + 18, 126], [x + 19, y]], sh, sk); }
        };
        [3, 2, 1, 0].filter((i) => !act.includes(i)).forEach((i) => body(WHO[i], i));
        [0, 1, 2, 3].forEach((i) => { const c = card(t, i); if (c) drawCard(c, i); });
        act.forEach((i) => body(WHO[i], i));
        /* the rubber stamp: waits on the counter, hops over, lands, goes back */
        let sx = 147, sy = 105; act.forEach((i) => { const v = u(t, i), a = seg(v, 0.9, 1.15), z = seg(v, 1.3, 1.55); if (a > 0 && z < 1) [sx, sy] = z > 0 ? qb([109, 109], [130, 62], [147, 105], io(z)) : qb([147, 105], [126, 50], [109, 109], a * a); });
        sx = Math.round(sx); sy = Math.round(sy); rbox(sx - 4, sy - 12, 8, 6, "#83603F"); R(sx - 2, sy - 7, 4, 3, OUTL); R(sx - 1, sy - 7, 2, 3, "#A37853"); box(sx - 7, sy - 5, 14, 5, "#8E949E"); R(sx - 6, sy - 4, 12, 1, "#B8BEC6");
      }, (g) => {
        const C = TXT.map((L, i) => {
          const gg = el("g", {}, g); L.forEach((s, j) => txt(gg, CW * 2, (L.length > 1 ? 75 : 88) + j * 20, s, { "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: OUTL }));
          const st = el("g", { transform: `translate(${CW * 2} 129) rotate(-3)` }, gg); pl(st, 0, 0, "not supported", { fill: "#C6CAD3", size: 17 }); return { gg, st };
        });
        return (t) => C.forEach((c, i) => { const k = card(t, i); see(c.gg, k && k.o >= 1 ? 1 : 0); if (k) { put(c.gg, k.x * 4, k.y * 4); see(c.st, k.hit ? 1 : 0); } });
      });
    },
  };

  /* ---- scene 3: two features speak. One gives sound you own; the other may not go in the shop window ---- */
  SC.voices = {
    dur: 9.4, still: 8.8,
    build(svg, api) {
      const S1 = 0.6, S2 = 1.4, OWN = 2.4, TALK = 3.4, REC = 4.5, TRY = 5.3, WALL = 5.5, LOW = 6.4;
      const wallY = (t) => { const k = seg(t, WALL, WALL + 0.25); return Math.round(lerp(-30, 48, k * k)) - (t > WALL + 0.25 && t < WALL + 0.4 ? 2 : 0); };
      const recorder = (K, x, y) => { const { R, rbox } = K; rbox(x, y + 4, 8, 13, "#55516A"); rbox(x + 1, y, 6, 6, "#B8BEC6"); R(x + 2, y + 2, 4, 1, "#8E949E"); R(x + 2, y + 8, 4, 3, "#9AD8FF"); R(x + 3, y + 13, 2, 2, "#7FD8AE"); };
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox, vgrad, agent } = K;
        pxRoomAt(K, SW, SH, 118);
        /* the shop window in the middle; its screen plays an ad */
        const X = 54, on = t > S2 + 0.7;
        box(X, 30, 47, 92, "#EBCB9C"); for (let y = 84; y < 120; y += 5) R(X + 1, y, 45, 1, "#DDB886"); R(X - 2, 27, 51, 5, OUTL); R(X - 1, 28, 49, 3, "#A37853"); R(X - 2, 122, 51, 2, "#B9976F");
        for (let i = 0; i < 51; i++) { const c = Math.floor((i + 3) / 8) % 2; R(X - 2 + i, 32, 1, c ? 10 : 12, OUTL); R(X - 2 + i, 32, 1, c ? 9 : 11, i === 0 || i === 50 ? OUTL : c ? "#FFFFFF" : "#6C8EF5"); }
        box(X + 3, 46, 41, 34, "#7A5638"); R(X + 5, 48, 37, 30, "#24212E"); vgrad(X + 6, 49, 35, 28, on ? "#FFF3C4" : "#C9CDD8", on ? "#FFE08C" : "#B4B9C6", 5); box(X + 1, 80, 45, 4, "#DDB98D");
        { const hop = Math.round(Math.abs(Math.sin(t * 3)) * 3), a = X + 16, b = 56 - hop; R(a + 1, 71, 14, 1, "rgba(38,34,46,0.25)"); box(a, b + 3, 16, 12, on ? "#7FD8AE" : "#E9EEF2"); R(a + 7, b + 4, 2, 10, on ? "#B69CFF" : "#8E949E"); box(a - 1, b, 18, 5, on ? "#B9EFD3" : "#FFFFFF"); R(a + 7, b + 1, 2, 3, on ? "#B69CFF" : "#8E949E"); }
        if (on) [[X + 8, 0], [X + 11, 1], [X + 35, 2], [X + 38, 3]].forEach(([a, j]) => { const h = 4 + Math.round(Math.abs(Math.sin(t * 7 + j * 1.4)) * 9); R(a, 63 - Math.floor(h / 2), 2, h, "#4C6AC8"); });
        /* left: a script goes into the ChatGPT tile, a sound strip comes out and flies to the window */
        agent("pam", 3, 79, 25); pxDesk(K, 1, 104, 50, 144); stand(K, 36, 101, 105); gTile(K, 36, 86, 30);
        const q = io(seg(t, S1, S1 + 0.5)), px = Math.round(lerp(18, 27, q)), ph = Math.round(lerp(16, 6, q));
        if (q < 1) { box(px, 84 + Math.round((16 - ph) / 2), Math.round(lerp(13, 5, q)), ph, "#FFFFFF"); if (q < 0.4) { R(px + 3, 87, 5, 2, "#6C8EF5"); [91, 94].forEach((y) => R(px + 3, y, 7, 1, "#A9AEBB")); } }
        if (t < S1 + 0.7) arm(K, [[17, 100], [19, 102], [Math.min(px + 2, 24), 98]], "#ECAEC0", "#FFDDBD");
        const f = seg(t, S2, S2 + 0.75); if (f > 0 && f < 1) { const [a, b] = qb([36, 74], [42, 40], [X + 23, 62], io(f)); strip(K, Math.round(a) - 13, Math.round(b) - 6, 26, 12, 0, t, 2); }
        /* right: a talk with ChatGPT Voice at the desk */
        agent("jim", 180, 79, 25); pxDesk(K, 143, 104, 56, 144); stand(K, 161, 101, 105); gTile(K, 161, 86, 30);
        const turn = Math.floor((t - TALK) / 0.55); if (t > TALK) { const done = t > LOW + 0.6; if (done || turn % 2 === 0) bubble(K, 173, 53, 24, 15, 1, 1, t); if (done || turn % 2 === 1) bubble(K, 146, 53, 24, 15, 0, 3, t); }
        /* a second person holds a recorder up; the sound cannot pass the grey card */
        const up = io(seg(t, REC, REC + 0.4)) * (1 - io(seg(t, LOW, LOW + 0.4))), hx = Math.round(lerp(134, 138, up)), hy = Math.round(lerp(139, 114, up));
        agent("ryan", 116, 114, 32); R(119, 146, 12, 1, "rgba(38,34,46,0.25)"); recorder(K, hx - 3, hy - 13); arm(K, [[130, 134], [132, 135], [hx, hy]], "#3A3A44", "#FFDDBD");
        const g1 = seg(t, TRY, TRY + 0.4), g2 = seg(t, TRY + 0.45, TRY + 0.85); if (g1 > 0 && g2 < 1) { const k = g2 > 0 ? 1 - io(g2) : oc(g1); strip(K, Math.round(lerp(131, 112, k)), Math.round(lerp(93, 74, k)), 17, 11, 3, t, 2); }
        const wy = wallY(t); if (t > WALL) { [108, 136].forEach((x) => R(x, 0, 1, Math.max(0, wy), OUTL)); rbox(102, wy, 41, 24, "#C6CAD3"); R(103, wy + 1, 39, 1, "#E3E6EC"); }
      }, (g) => {
        pl(g, 108, 42, "sound generation", { fill: "#A9BDFA", size: 18 }); pl(g, 676, 42, "ChatGPT Voice", { fill: "#D9CBFF", size: 18 });
        const own = mpl(g, "you own the output", { fill: MINT, size: 17 }), no = el("g", {}, g);
        [["non commercial", 42], ["use only", 63]].forEach(([s, y]) => txt(no, 490, y, s, { "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: OUTL }));
        return (t) => { const k = bk(seg(t, OWN, OWN + 0.35)); see(own.g, seg(t, OWN, OWN + 0.1)); put(own.g, 77.5 * 4, 97 * 4, Math.max(0.01, k), Math.max(0.01, k)); see(no, t > WALL ? 1 : 0); put(no, 0, wallY(t) * 4); };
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
