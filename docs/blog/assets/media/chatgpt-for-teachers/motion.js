/* Bright coded scenes for "ChatGPT for teachers". Vanilla JS, no library.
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
  wear("tea", "phyllis", { 8: "#7A66D6", 13: "#8FC3F7", 14: "#DCEEFF", 15: "#5E93D6" });
  wear("poet", "kelly", { 14: "#6C8EF5", 15: "#BFD3FB", 16: "#4E6FD0" });
  const sunny = (K, x, y, w, h) => { K.rbox(x, y, w, h, "#FFFFFF"); K.vgrad(x + 3, y + 3, w - 6, h - 6, "#BFE3FA", "#F4FBFF", 5); const D = clip(K, x + 3, y + 3, x + w - 3, y + h - 3); pxDisc(D, x + 15, y + 14, 7, YLL); pxDisc(D, x + 15, y + 14, 5, YLW); ell(D, x + Math.round(w * 0.62), y + h, Math.round(w * 0.4), 9, "#BFEBCB"); K.R(x + Math.round(w / 2) - 1, y + 2, 2, h - 4, "#FFFFFF"); };
  /* the same painter, every row moved by g(y) */
  const warp = (K, g) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round(g(y + j)), y + j, w, 1, this.fillStyle); } });
  /* a cheerful child, 35 high. legs 2 sits on somebody's shoulders */
  const kid = (K, cx, f, C, o = {}) => { cx = Math.round(cx); f = Math.round(f); const { R, P, rbox } = K, { d = 0, up = 0, happy = 0, step = 0, aL, aR, puffed = 0, legs = 1, hat = 0, gl = 0, ah = 0 } = o;
    const L = legs === 2 ? [cx - 14, cx + 10] : [cx - 6, cx + 2]; if (legs === 2) rbox(cx - 14, f - 14, 29, 7, C.p); L.forEach((x, i) => { const u = step === i + 1 ? 2 : 0; rbox(x, f - 9 - u, 5, 8, C.p); rbox(x - 1, f - 3 - u, 7, 3, C.k || "#FFFFFF"); });
    const arm = (k, to) => { const a = [cx + k * 6, f - 16], b = to || [cx + k * 10, f - 9]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.t, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 1, C.s); }; arm(-1, aL); arm(1, aR); rbox(cx - 6, f - 19, 13, 11, C.t); R(cx - 5, f - 18, 11, 1, "rgba(255,255,255,0.55)");
    const hy = f - 27; if (C.h2 === 1) [-1, 1].forEach((k) => lump(K, [[cx + k * 10, hy + 1, 3, 4]], C.h)); lump(K, [[cx, hy, 8, 8]], C.s); if (puffed) [-9, 9].forEach((a) => { pxDisc(K, cx + a, hy + 3, 2, OUTL); }); if (puffed) [-7, 7].forEach((a) => pxDisc(K, cx + a, hy + 3, 2, "#F7BFC9")); ell(clip(K, 0, 0, 400, hy - 3), cx, hy, 8, 8, C.h); R(cx - 8, hy - 3, 3, 3, C.h); R(cx + 6, hy - 3, 3, 3, C.h); if (C.h2 === 2) { [-6, -2, 3, 7].forEach((a, i) => { pxDisc(K, cx + a, hy - 7 + (i % 3 ? 0 : 3), 3, OUTL); }); [-6, -2, 3, 7].forEach((a, i) => pxDisc(K, cx + a, hy - 7 + (i % 3 ? 0 : 3), 2, C.h)); } else R(cx - 3, hy - 3, 5, 1, C.h);
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, hy, OUTL); R(x, hy - 1, 2, 1, OUTL); P(x + 2, hy, OUTL); } else R(x, hy - 1 - up, 2, 3, OUTL); }); [cx - 7, cx + 6].forEach((x) => R(x, hy + 3, 2, 1, "#F2AFC0")); if (puffed) R(cx - 1 + d, hy + 4, 3, 2, "#9E5650"); else if (ah) rbox(cx - 1 + d, hy + 3, 4, 3, "#9E5650", "#9E5650"); else { R(cx - 2 + d, hy + 5, 5, 1, "#9E5650"); P(cx - 3 + d, hy + 4, "#9E5650"); P(cx + 3 + d, hy + 4, "#9E5650"); }
    if (gl) { [cx - 5, cx + 5].forEach((x) => { [[5, OUTL], [4, "#EAF6FF"]].forEach(([r, c]) => pxDisc(K, x, hy, r, c)); R(x + d - 1, hy - 1, 2, 3, OUTL); }); R(cx - 1, hy - 1, 3, 1, OUTL); } if (hat) fedora(K, cx, hy - 5); };
  const fedora = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 8, y - 9, 17, 9, "#9AA8D8"); K.R(x - 2, y - 9, 5, 1, "#7C8BC0"); K.R(x - 7, y - 3, 15, 2, "#6C7BB5"); K.rbox(x - 14, y - 1, 29, 3, "#9AA8D8"); };
  const KA = { s: "#F7C9AA", h: "#7A5236", t: "#FFDF45", p: "#6C8EF5" }, KB = { s: "#C98F63", h: "#2A2230", h2: 1, t: "#CDB8FF", p: "#5E93D6" }, KC = { s: "#FFDDBD", h: "#D9B45B", h2: 2, t: "#7FD8AE", p: "#8E74E8" };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "ChatGPT for teachers", (K, t) => {
        const { R, P, rbox } = K, w4 = (Math.PI * 2 * t) / 4, F = 142; hall(K, AW, AH, 112, "#FFF6DA", "#FFFDF5", "#F9EDC4"); sunny(K, 6, 8, 48, 52); sunny(K, 268, 8, 48, 52); poly(K, [[8, 113], [56, 113], [34, 150], [0, 150]], "rgba(255,236,150,0.4)", null); poly(K, [[270, 113], [314, 113], [296, 150], [246, 150]], "rgba(255,236,150,0.35)", null);
        /* a clean board */
        rbox(72, 8, 176, 66, "#EBCFA3"); rbox(77, 13, 166, 56, "#A6E6C8"); R(79, 15, 162, 1, "#D6F6E5"); poly(K, [[96, 16], [118, 16], [88, 66], [79, 66], [79, 46]], "rgba(255,255,255,0.28)", null); rbox(84, 72, 152, 4, "#EBCFA3"); [[96, "#FFFFFF"], [106, "#FFF0A8"], [116, "#BFDDFB"]].forEach(([x, c]) => R(x, 70, 7, 2, c)); rbox(216, 68, 14, 5, "#8FC3F7");
        /* the other desks, with the chairs still up on them */
        const desk = (x, f, c) => { ell(K, x + 18, f, 22, 2, SHD); [x + 3, x + 31].forEach((a) => rbox(a, f - 24, 3, 24, "#A9B4C8")); rbox(x, f - 28, 37, 5, "#F4DDB6"); rbox(x + 8, f - 32, 22, 4, c); rbox(x + 26, f - 50, 4, 22, c); [x + 9, x + 20].forEach((a) => rbox(a, f - 50, 2, 18, "#A9B4C8")); }; [[134, 121, "#CDB8FF"], [244, 121, "#8FC3F7"], [284, 121, "#CDB8FF"]].forEach(([x, f, c]) => desk(x, f, c)); desk(272, 144, "#7FD8AE");
        /* the teacher sits on the edge of the big desk */
        ell(K, 56, F, 56, 3, SHD); rbox(6, 100, 100, 6, "#F4DDB6"); rbox(10, 106, 92, F - 106, "#EBCFA3"); R(11, 107, 90, 2, "#D9BC8C"); [16, 60].forEach((x) => { rbox(x, 112, 34, 12, "#F4DDB6"); rbox(x + 14, 117, 7, 3, "#FFFFFF"); }); [[14, "#8FC3F7", 24], [16, "#FFE08C", 21], [13, "#CDB8FF", 25]].forEach(([x, c, w], i) => { rbox(x, 95 - i * 5, w, 5, c); R(x + 3, 97 - i * 5, w - 8, 1, "#FFFFFF"); }); K.rbox(47, 91, 8, 9, "#CDB8FF"); [[48, 82, "#6C8EF5"], [51, 80, YLW], [53, 84, "#5FC296"]].forEach(([x, y, c]) => R(x, y, 1, 91 - y, c));
        const n = "tea", X = 70, Y = 38; [[X + 8, 0], [X + 20, 1]].forEach(([x, i]) => { const sw = i ? Math.round(Math.sin(w4) * 2) : 0; rbox(x + sw * 0.5, 98, 10, 28, "#363846"); rbox(x - 1 + sw, 125, 13, 5, "#6C8EF5"); }); fig(K, n, X, Y); look(K, X, Y, 1, 2, 0); smile(K, n, X, Y); { seg1(K, [X + 29, Y + 21], [X + 35, Y + 15], OUTL, 4); seg1(K, [X + 29, Y + 21], [X + 35, Y + 15], "#FFFFFF", 2); }
        armW(K, n, [X + 5, Y + 45], [X - 5, 97]); { const h = [X + 42, Y + 49]; mugE(K, h[0] + 3, h[1] + 4, "#7FD8AE"); [0, 1].forEach((i) => R(h[0] + 1 + i * 3, h[1] - 10 - (Math.floor(t * 2 + i) % 2), 1, 2, "#C9CFDC")); armW(K, n, [X + 31, Y + 45], h); }
        /* the most eager one in the class */
        const cx = 208, f = 118, b = Math.round(Math.abs(Math.sin(w4 * 2)) * 2), wv = Math.round(Math.sin(w4 * 2) * 1); ell(K, cx, F + 1, 28, 2, SHD); rbox(cx + 14, 92, 4, 26, "#8FC3F7"); rbox(cx - 14, f, 32, 4, "#8FC3F7"); [cx - 12, cx + 13].forEach((x) => rbox(x, f + 4, 3, F - f - 4, "#A9B4C8"));
        robo(K, cx, f - b, SK, { na: 1, d: -2, up: 1 }); { const q = [cx + 9, f - b - 15], h = [cx + 22 + wv, f - b - 74]; [[OUTL, 5], [SK.c, 3]].forEach(([c, w]) => { seg1(K, q, [cx + 18, f - b - 22], c, w); seg1(K, [cx + 18, f - b - 22], h, c, w); }); rbox(h[0] - 1, h[1] - 8, 3, 7, SK.l); limb1(K, h); const g = [cx + 18, f - b - 18]; [[OUTL, 5], [SK.c, 3]].forEach(([c, w]) => seg1(K, [cx - 9, f - b - 13], g, c, w)); limb1(K, g); }
        rbox(cx - 24, 123, 42, 5, "#F4DDB6"); R(cx - 23, 124, 40, 1, "#FFF3DA"); [cx - 21, cx + 12].forEach((x) => rbox(x, 128, 3, F - 128, "#A9B4C8")); rbox(cx - 18, 120, 13, 3, "#FFFFFF"); pencil(K, [cx + 1, 121], [cx + 12, 121]);
      });
    },
  };
  SC.trenchcoat = {
    dur: 19.6, still: 18.4,
    build(svg, api) {
      const F = 142, AX = 68, TX = 126, L0 = 0.4, T0 = 0.6, T1 = 1.9, B0 = 2.1, B1 = 3.2, T2 = 3.4, T3 = 4.7, T4 = 5.4, C0 = 5.6, C1 = 8, BW = 8.5, HT = 8.9, OP = 10, OE = 10.6, LF = 11.7, PN = 12.2, L1 = 12.3, J0 = 13.6, J1 = 14.4, M0 = 14.3, M1 = 15, CD = 15.1, W1 = 16.8;
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K; hall(K, SW, SH, 122, "#EAF3FE", "#FBFDFF", "#D3E5F8"); 
        const door = (x, w, inner) => { rbox(x - 3, 43, w + 6, 79, "#FFFFFF"); inner(clip(K, x, 46, x + w, 122)); R(x - 1, 46, 1, 76, OUTL); R(x + w, 46, 1, 76, OUTL); R(x - 1, 45, w + 2, 1, OUTL); };
        /* the staff room */
        door(6, 40, (D) => { D.vgrad(6, 46, 40, 60, "#FFF0C2", "#FFFBEB", 5); D.R(6, 104, 40, 18, "#EBD9BC"); D.rbox(12, 56, 18, 3, "#C29468"); [[14, "#8FC3F7"], [20, "#FFE08C"], [25, "#CDB8FF"]].forEach(([x, c]) => D.rbox(x, 49, 4, 7, c)); D.rbox(28, 92, 30, 4, "#C29468"); D.rbox(32, 96, 3, 16, "#C29468"); mugE(D, 36, 92, "#7FD8AE"); }); rbox(44, 47, 5, 74, "#A6E6C8"); R(45, 48, 1, 72, "#D6F6E5"); rbox(45, 84, 3, 4, YLW);
        /* the classroom next door */
        door(154, 40, (D) => { D.vgrad(154, 46, 40, 58, "#FFF6CF", "#FFFDF2", 5); sunny(D, 158, 50, 32, 28); D.R(154, 104, 40, 18, "#EBD9BC"); poly(D, [[160, 104], [184, 104], [178, 122], [150, 122]], "rgba(255,225,110,0.45)", null); [[156, 96], [178, 96]].forEach(([x, y]) => { D.rbox(x, y, 15, 3, "#C29468"); D.rbox(x + 2, y + 3, 2, 10, "#A9B4C8"); D.rbox(x + 11, y + 3, 2, 10, "#A9B4C8"); }); }); rbox(151, 47, 4, 74, "#CDB8FF"); rbox(163, 28, 22, 12, "#FFFFFF"); pencil(K, [167, 37], [180, 31]);
        rbox(92, 6, 40, 30, "#FFFFFF"); [[95, 9, 16, 11, "#FFF0A8"], [113, 9, 16, 11, "#D6F6E5"], [95, 22, 16, 11, "#CFE4FB"], [113, 22, 16, 11, "#E6DEFF"]].forEach(([x, y, w, h, c], i) => { R(x, y, w, h, c); if (i === 0) pxDisc(K, x + 8, y + 6, 3, YLW); else if (i === 1) { ell(K, x + 8, y + 5, 4, 3, "#7FD8AE"); R(x + 8, y + 7, 1, 3, "#8A6A4A"); } else if (i === 2) poly(K, [[x + 3, y + 8], [x + 8, y + 3], [x + 13, y + 8]], "#6FA3DC", null); else ell(K, x + 8, y + 6, 4, 3, "#A58BEF"); });
        /* the teacher with the books */
        const n = "tea"; if (t > T0 && t < T4) { const u1 = mov(t, T0, T1), u2 = mov(t, T2, T3), u3 = mov(t, T3, T4), X = lerp(lerp(206, 101, u1), 8, u2) - u3 * 44, foot = lerp(F, 121, mov(t, T2 + 0.3, T3)), wk = (t < T1 || t > T2) ? 1 : 0, Y = foot - 64 - (wk ? Math.round(Math.abs(Math.sin(t * 10)) * 2) : 0), D = t > T3 ? clip(K, 6, 40, 46, 124) : K, bd = mov(t, B0, B0 + 0.3) * (1 - mov(t, B1 - 0.3, B1)); if (t < T3) ell(D, X + 18, foot + 1, 18, 2, SHD); fig(D, n, X, Y); look(D, X, Y, -1, 2, 0); if (t > B0) smile(D, n, X, Y);
          [["#8FC3F7", 24], ["#FFE08C", 21], ["#CDB8FF", 25], ["#A6E6C8", 20]].forEach(([c, w], i) => { D.rbox(X + 19 - w / 2, Y + 57 - i * 5, w, 5, c); D.R(X + 22 - w / 2, Y + 59 - i * 5, w - 8, 1, "#FFFFFF"); }); armW(D, n, [X + 31, Y + 45], [X + 29, Y + 61]); if (bd < 0.05) armW(D, n, [X + 5, Y + 45], [X + 8, Y + 61]); else { const h = [lerp(X + 8, X - 3, bd), lerp(Y + 61, Y + 36, bd)]; armW(D, n, [X + 5, Y + 46], h); D.rbox(h[0] - 8, h[1] - 14, 13, 16, "#FFFFFF"); D.R(h[0] - 7, h[1] - 13, 11, 3, "#7FD8AE"); pxDisc(D, Math.round(h[0]) - 2, Math.round(h[1]) - 7, 2, "#C9A27C"); D.R(h[0] - 5, h[1] - 3, 7, 1, "#A9AFBF"); hand(D, n, [h[0] + 1, h[1] + 3]); } }
        if (t > T3 && t < T4 + 0.1) { rbox(44, 47, 5, 74, "#A6E6C8"); R(45, 48, 1, 72, "#D6F6E5"); rbox(45, 84, 3, 4, YLW); }
        /* a very tall somebody */
        const o = mov(t, OP, OE), bow = mov(t, BW, BW + 0.5) * (1 - mov(t, HT + 0.8, HT + 1.3)), wk = t > C0 && t < C1, giggle = t > OE + 0.6 && t < J0 ? Math.round(Math.abs(Math.sin(t * 13))) : 0;
        if (t > C0 && t < CD) { const cx = lerp(232, TX, mov(t, C0, C1)), sway = wk ? Math.sin(t * 5) * 7 : 0, G = (y) => sway * cl((112 - y) / 40) - bow * 15 * cl((104 - y) / 40), W = warp(K, G), CO = "#EFDCB4", CS = "#D8C08F"; ell(K, Math.round(cx), F + 1, 22, 2, SHD);
          const coat = (Q) => { [-1, 1].forEach((k) => { const a = [cx + k * 15, 82], b = [cx + k * 21, 110]; seg1(Q, a, b, OUTL, 9); seg1(Q, a, b, CO, 7); Q.R(Math.round(b[0]) - 3, 109, 7, 3, CS); }); poly(Q, [[cx - 9, 76], [cx + 9, 76], [cx + 17, 81], [cx + 15, 104], [cx + 20, 133], [cx - 20, 133], [cx - 15, 104], [cx - 17, 81]], CO); poly(Q, [[cx - 9, 75], [cx, 88], [cx - 12, 90]], CS); poly(Q, [[cx + 9, 75], [cx, 88], [cx + 12, 90]], CS); Q.rbox(cx - 16, 102, 33, 5, "#B08D5B"); Q.rbox(cx - 4, 101, 8, 7, YLW); Q.R(cx - 2, 103, 4, 3, "#B08D5B"); [94, 114, 124].forEach((y) => { pxDisc(Q, Math.round(cx) + 5, y, 1, "#8A6A4A"); pxDisc(Q, Math.round(cx) - 5, y, 1, "#8A6A4A"); }); };
          if (o > 0) poly(W, [[cx - 9 - o * 13, 77], [cx + 9 + o * 13, 77], [cx + 18 + o * 13, 133], [cx - 18 - o * 13, 133]], "#FFF4D6");
          const gz = giggle, wav = t > OE && t < M0 ? Math.sin(t * 9) * 4 : 0; if (o > 0 && t < M0) { if (t < J0) kid(W, cx, 93 - gz * 2, KA, { legs: 2, d: -1, happy: t > OE + 0.4 ? 1 : 0, gl: t < OP ? 1 : 0 }); kid(W, cx, 118 - gz, KB, { legs: 2, d: -1, happy: t > OE + 0.4 ? 1 : 0, aL: [cx - 17 + wav, 93], aR: t < J0 ? [cx + 12, 93] : [cx + 12, 110] }); } else if (o === 0) kid(W, cx, 93 + bow * 4, KA, { legs: 2, d: -1, gl: 1, hat: t < HT ? 1 : 0, happy: 0 }); kid(W, cx, F, KC, { d: -1, puffed: t < J0 ? 1 : 0, step: ft(t, wk, 8), aL: t < M0 ? [cx - 12, 119] : undefined, aR: t < M0 ? [cx + 12, 119] : undefined, happy: t > OE + 0.6 ? 1 : 0 });
          if (t < OP + 0.01) { coat(W); const q = Math.round(cx + G(100)); rbox(q + 2, 91, 6, 8, "#6C8EF5"); rbox(q + 1, 98, 14, 7, "#FFFFFF"); R(q + 10, 99, 4, 3, "#7FD8AE"); R(q + 2, 103, 12, 1, "#7FD8AE"); [4, 7].forEach((a) => R(q + a, 99, 1, 2, "#6C8EF5")); } else if (t < M1) { const z = Math.round(o * 18); [-1, 1].forEach((k) => { const D = k < 0 ? clip(W, 0, 0, Math.round(cx) - z, SH) : clip(W, Math.round(cx) + z, 0, SW, SH); coat(slide(D, k * z)); W.R(Math.round(cx) + k * z - (k > 0 ? 0 : 1), 78, 1, 55, OUTL); }); if (t > OE && t < M0) { const h = [cx - 17 + wav, 92 - gz]; seg1(W, [cx - 6, 102], h, OUTL, 5); seg1(W, [cx - 6, 102], h, KB.t, 3); pxDisc(W, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(W, Math.round(h[0]), Math.round(h[1]), 2, KB.s); } } }
        /* the hat falls, and is picked up again */
        if (t > HT && t < J1) { const u = run1(t, HT, HT + 0.7), p = u < 1 ? qb([TX - 14, 60], [TX - 34, 40], [TX - 26, F - 1], u) : [TX - 26, F - 1]; fedora(K, p[0], p[1]); }
        /* down they come and off they go */
        const go = mov(t, CD + 0.3, W1), w2 = t > CD + 0.3 && t < W1; if (t >= J0) { const u = run1(t, J0, J1), p = u < 1 ? qb([TX, 93], [108, 86], [TX - 17, F], u) : [lerp(lerp(TX - 17, 178, mov(t, J1 + 0.1, W1 - 0.6)), 178, 0), F]; const wa = t > J1 + 0.1 && t < W1 - 0.6; if (u >= 1) kid(K, p[0], p[1], KA, { d: 1, happy: t > W1 - 0.6 ? 1 : 0, hat: 1, step: ft(t, wa, 7) }); else kid(K, p[0], p[1], KA, { happy: 1 }); }
        if (t >= M0) { const u = run1(t, M0, M1), p = u < 1 ? qb([TX, 118], [150, 74], [TX + 30, F], u) : [lerp(TX + 30, 155, go), F]; kid(K, p[0], p[1], KB, { d: u < 1 ? 0 : t < W1 ? 1 : 0, happy: 1, step: ft(t, w2, 7), aR: t > W1 ? [p[0] + 12, F - 28 + Math.sin(t * 8) * 2] : undefined }); }
        if (t >= CD) { const cx = lerp(TX, 126, go), dn = mov(t, CD, CD + 0.3), ty = lerp(100, F - 19, dn), bo = w2 || t > W1 ? Math.round(Math.abs(Math.sin(t * 7)) * 1) : 0, f = F - bo; ell(K, Math.round(cx), F + 1, 22, 2, SHD); kid(K, cx, f, KC, { d: 1, happy: 1, step: ft(t, w2, 7), aL: [cx - 10, f - 12], aR: [cx + 10, f - 12] }); [-1, 1].forEach((k) => { const a = [cx + k * 9, f - 16], b = [cx + k * 16, f - 4]; seg1(K, a, b, OUTL, 8); seg1(K, a, b, "#EFDCB4", 6); R(Math.round(b[0]) - 3, f - 5, 6, 3, "#D8C08F"); }); poly(K, [[cx - 8, f - 20], [cx + 8, f - 20], [cx + 11, f - 12], [cx + 14, f - 2], [cx - 14, f - 2], [cx - 11, f - 12]], "#EFDCB4"); poly(K, [[cx - 8, f - 21], [cx, f - 13], [cx - 10, f - 12]], "#D8C08F"); poly(K, [[cx + 8, f - 21], [cx, f - 13], [cx + 10, f - 12]], "#D8C08F"); R(Math.round(cx), f - 13, 1, 11, "#B08D5B"); [f - 10, f - 6].forEach((y) => pxDisc(K, Math.round(cx) + 5, y, 1, "#8A6A4A")); [cx - 7, cx + 1].forEach((x, i) => rbox(x, F - 3 - (ft(t, w2, 7) === i + 1 ? 1 : 0), 7, 3, "#FFFFFF")); void ty; }
        /* the small agent at the door, with a clipboard and a hat */
        const nod = t > B0 + 0.4 && t < B1 ? Math.round(Math.abs(Math.sin((t - B0 - 0.4) * 7)) * 2) : 0, lh = mov(t, LF, LF + 0.4), pt = mov(t, PN, PN + 0.4), f = F; ell(K, AX, F + 1, 14, 2, SHD); robo(clip(K, 0, F - 21, SW, SH), AX, f, SK, { na: 1 }); robo(slide(clip(K, 0, 0, SW, F - 19 + nod), 0, nod), AX, f, SK, { na: 1, d: t > T2 + 0.6 && t < T4 ? -3 : 3, up: t > C0 + 0.8 && t < OP ? 2 : 0, happy: t > LF || nod ? 1 : 0 });
        const hx = lerp(AX, AX - 21, lh), hy = lerp(F - 43 + nod, F - 38, lh) - Math.sin(lh * Math.PI) * 10; rbox(hx - 6, hy - 9, 13, 8, "#CDB8FF"); R(hx - 5, hy - 4, 11, 2, "#8E74E8"); rbox(hx - 10, hy - 2, 21, 3, "#CDB8FF"); rArm(K, AX, f, -1, lh > 0.02 ? [lerp(AX - 14, hx + 2, lh), lerp(F - 8, hy + 3, lh)] : [AX - 14, F - 8], SK);
        { const h = [lerp(AX + 9, AX + 23, pt), lerp(F - 11, F - 23, pt)], c = [lerp(h[0] - 2, h[0] + 6, pt), lerp(h[1] - 3, h[1] - 3, pt)]; rbox(c[0] - 7, c[1] - 8, 14, 17, "#C29468"); rbox(c[0] - 6, c[1] - 6, 12, 14, "#FFFFFF"); rbox(c[0] - 3, c[1] - 10, 6, 3, "#A9B4C8"); [0, 4, 8].forEach((y) => waves(K, c[0] - 4, c[1] - 4 + y, 8, "#A9AFBF")); rArm(K, AX, f, 1, h, SK); }
      }, (g) => {
        const A = mpl(g, "for school staff", { size: 17, fill: "#D6F6E5" }).g, B = mpl(g, "not for students", { size: 17, fill: "#FFF0A8" }).g;
        return (t) => { popPut(A, t, L0, 26.5 * 4, 36 * 4); const u = mov(t, M1, M1 + 0.7); popPut(B, t, L1, lerp(TX, 152, u) * 4, lerp(47, 94, u) * 4); };
      });
    },
  };
  SC.cradle = {
    dur: 19.4, still: 18.2,
    build(svg, api) {
      const n = "tea", F = 142, X0 = 50, Y = 70, TT = 119, IT = [0.4, 1.8, 3.2], L0 = 4.7, S0 = 5.5, L1 = 5.9, TU = 7.2, HG = 8, BL = 8.6, BE = 9.3, RK = 9.8, UN = 11, FG = 12.2, UP = 13, W1 = 14.6, ZZ = 14.4;
      const bk = (t) => { const u = mov(t, TU, HG), r = t > RK ? Math.sin((t - RK) * 2.3) * 3 : 0; return [lerp(25, 66, u) + r, lerp(118, 117, u) - Math.sin(u * Math.PI) * 4 + (t > RK ? Math.abs(Math.sin((t - RK) * 2.3)) * -1.5 : 0)]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K; hall(K, SW, SH, 116, "#F1ECFF", "#FEFCFF", "#E0D6FA"); sunny(K, 10, 10, 62, 44);
        /* pigeonholes and a shelf with mugs */
        rbox(92, 12, 58, 40, "#EBCFA3"); [0, 1, 2].forEach((i) => [0, 1].forEach((j) => { const x = 95 + i * 18, y = 15 + j * 18; rbox(x, y, 16, 15, "#FFF8E8"); R(x + 2, y + 10, 12, 3, ["#8FC3F7", "#FFE08C", "#7FD8AE", "#CDB8FF", "#FFFFFF", "#8FC3F7"][i + j * 3]); R(x + 3, y + 7, 9, 2, "#E3E7EE"); })); rbox(160, 44, 34, 4, "#C29468"); [[166, "#7FD8AE"], [177, "#FFE08C"], [188, "#8FC3F7"]].forEach(([x, c]) => mugE(K, x, 44, c));
        const hug = mov(t, TU, HG), rk = t > RK ? Math.sin((t - RK) * 2.3) : 0, X = X0 - 2 * hug + Math.round(rk * 1.4), [bx, by] = bk(t), sL = [X + 5, Y + 45], sR = [X + 31, Y + 45]; ell(K, X + 18, F + 1, 20, 2, SHD);
        const book = (D) => { const x = Math.round(bx), y = Math.round(by); D.rbox(x - 24, y - 10, 48, 21, "#FFE08C"); D.R(x - 23, y - 9, 4, 19, "#E3BE55"); D.R(x - 18, y - 9, 40, 1, "#FFF6D0"); D.R(x - 23, y + 8, 46, 2, "#FFFFFF"); D.R(x + 19, y - 9, 2, 19, "#C9A646"); };
        if (hug < 0.35) { book(K); }
        [X + 7, X + 19].forEach((x) => { rbox(x, Y + 57, 10, 13, "#363846"); rbox(x - 1, F - 4, 12, 5, "#6C8EF5"); }); fig(clip(K, 0, 0, SW, Y + 59), n, X, Y); const it = IT.findIndex((a) => t > a && t < a + 1.35), dn = t > RK - 0.6 ? 1 : 0; look(K, X, Y, t < S0 + 0.6 ? 1 : t < RK ? (hug > 0.3 && t < BL ? -1 : 0.0001) : 0.0001, 2, 0); if (t < S0 || t > BE) smile(K, n, X, Y); if (dn && t > UN) { [5, 10].forEach((c) => { R(X + c * 2, Y + 18, 4, 2, tint(n, 8, 11)); R(X + c * 2, Y + 20, 4, 1, OUTL); }); }
        if (hug < 0.35) { armW(K, n, sL, [46, 129]); } else { const x = Math.round(bx), y = Math.round(by), bl = mov(t, BL, BE), tuck = t > BL && t < BE ? Math.abs(Math.sin(t * 9)) * 5 : 0, eL = [lerp(X, X - 7, hug), 124], eR = [lerp(X + 33, X + 43, hug), 123], hL = [x + 14, y + 9], hR = [x + 20 - tuck, y - 9]; arm2(K, n, sL, eL, hL); arm2(K, n, sR, eR, hR); if (bl > 0) lump(K, [[x, y + 4, 30, 14], [x - 21, y - 4, 9, 8]], "#BFF0D8"); book(K); if (bl > 0) { const g = 6 - Math.round(bl * 6); poly(K, [[x - 29, y + 3 + g], [x - 15, y + 5 + g], [x, y + 4 + g], [x + 15, y + 5 + g], [x + 29, y + 3 + g], [x + 22, y + 18], [x - 22, y + 18]], "#D6F6E5"); [-18, -9, 0, 9, 18].forEach((a) => R(x + a, y + 14, 2, 2, "#7FD8AE")); } armW(K, n, eL, hL); armW(K, n, eR, hR); }
        const rest = [X + 35, Y + 57];
        /* the table */
        ell(K, 122, F + 1, 32, 2, SHD); [98, 142].forEach((x) => rbox(x, TT + 6, 4, F - TT - 6, "#C29468")); rbox(94, TT, 56, 6, "#EBCFA3"); R(95, TT + 1, 54, 1, "#F8E6C6");
        /* a sheet, a textbook and a pointer change hands */
        const thing = (i, x, y) => { x = Math.round(x); y = Math.round(y); if (i === 0) paper(K, x - 8, y - 18, 16, 19); else if (i === 1) { rbox(x - 11, y - 14, 22, 15, "#CDB8FF"); R(x - 10, y - 13, 3, 13, "#8E74E8"); rbox(x - 3, y - 10, 10, 5, "#FFFFFF"); } else { seg1(K, [x - 16, y - 12], [x + 14, y], OUTL, 4); seg1(K, [x - 16, y - 12], [x + 14, y], "#C29468", 2); pxDisc(K, x - 16, y - 12, 2, OUTL); pxDisc(K, x - 16, y - 12, 1, "#FFFFFF"); } };
        const flat = (i) => { if (i === 1) { rbox(108, TT - 7, 28, 7, "#CDB8FF"); R(109, TT - 3, 26, 2, "#FFFFFF"); } else if (i === 0) { if (t < UP) { rbox(104, TT - 3 + 0, 24, 3, "#FFFFFF"); } } else { seg1(K, [102, TT - 9], [144, TT - 11], OUTL, 4); seg1(K, [102, TT - 9], [144, TT - 11], "#C29468", 2); pxDisc(K, 102, TT - 9, 2, OUTL); pxDisc(K, 102, TT - 9, 1, "#FFFFFF"); } };
        IT.forEach((a, i) => { if (t > a + 1.35) flat(i); });
        /* the small agent on its chair, later on tiptoe */
        const stand = mov(t, UP, UP + 0.4), cx = 174 - 4 * stand + (t > W1 ? Math.sin((t - W1) * 1.2) * 3 : 0), tip = stand > 0.5, bob = tip ? Math.round(Math.abs(Math.sin(t * 2.4)) * 1) : 0, f = Math.round(lerp(134, 137, stand)) - bob, fing = mov(t, FG, FG + 0.4); rbox(188, 106, 4, 26, "#8FC3F7"); rbox(162, 130, 30, 4, "#8FC3F7"); [164, 187].forEach((x) => rbox(x, 134, 3, F - 134, "#A9B4C8")); ell(K, 176, F + 1, 18, 2, SHD);
        if (tip) [Math.round(cx) - 6, Math.round(cx) + 4].forEach((x, i) => rbox(x, f - 1, 4, F - f + 1 - (ft(t, 1, 2.4) === i + 1 ? 2 : 0), SK.c)); const nodA = IT.some((a) => t > a + 0.75 && t < a + 1.4); robo(K, cx, f, SK, { na: 1, sit: stand < 0.5 ? 1 : 0, d: t > UP + 0.4 && t > W1 ? -2 : -3, up: nodA ? -1 : t > S0 && t < UN ? 1 : 0, happy: nodA || t > W1 ? 1 : 0 });
        const st = t < 4.4 ? mov(t, 0, 0.3) : mov(t, S0, S0 + 0.4) * (1 - mov(t, UN, UN + 0.6)), ho = [[cx - 26, f - 15], [cx - 24, f - 8]], rs = [[cx - 13, f - 8], [cx + 13, f - 8]];
        let L = [lerp(rs[0][0], ho[0][0], st), lerp(rs[0][1], ho[0][1], st)], Q = [lerp(rs[1][0], ho[1][0], st), lerp(rs[1][1], ho[1][1], st)]; if (it >= 0) { const a = IT[it], u1 = mov(t, a, a + 0.45), u2 = mov(t, a + 0.45, a + 0.8), u3 = mov(t, a + 0.9, a + 1.3), p = [lerp(lerp(lerp(90, 112, u1), 140, u2), 122, u3), lerp(lerp(lerp(126, 116, u1), 118, u2), TT - 3, u3)]; if (u1 < 1 || u2 < 0.5) { armW(K, n, sR, [p[0] - (it === 2 ? 12 : 9), p[1] - 5]); thing(it, p[0], p[1]); hand(K, n, [p[0] - (it === 2 ? 12 : 9), p[1] - 5]); } else { const bkk = mov(t, a + 0.7, a + 1.2); armW(K, n, sR, [lerp(110, rest[0], bkk), lerp(114, rest[1], bkk)]); L = [p[0] + 8, p[1] - 9]; Q = [p[0] + 10, p[1] - 1]; thing(it, p[0], p[1]); } } else if (hug < 0.35) armW(K, n, sR, rest);
        if (tip) { const h = [cx - 20, f - 13]; paper(K, h[0] - 14, h[1] - 14, 16, 19); rArm(K, cx, f, -1, h, SK); } else rArm(K, cx, f, -1, L, SK); if (fing > 0) { const h = [lerp(rs[1][0], cx + 2, fing), lerp(rs[1][1], f - 18, fing)]; [[OUTL, 5], [SK.c, 3]].forEach(([c, w]) => { seg1(K, [cx + 9, f - 15], [cx + 12, f - 11], c, w); seg1(K, [cx + 12, f - 11], h, c, w); }); if (fing > 0.8) rbox(h[0] - 1, h[1] - 7, 3, 6, SK.l); limb1(K, h); } else rArm(K, cx, f, 1, Q, SK);
        /* the class book sleeps */
        if (t > ZZ) { const u = mov(t, ZZ, ZZ + 1.2), y = lerp(104, 82, u) + Math.sin(t * 1.8) * 1, x = lerp(94, 106, u), r = Math.round(lerp(2, 10, u)); [[95, 104, 2], [98, 97, 3]].forEach(([a, b, q], i) => { if (u > 0.4 + i * 0.3) { pxDisc(K, a, b, q, OUTL); pxDisc(K, a, b, q - 1, "#FFFFFF"); } }); pxDisc(K, Math.round(x), Math.round(y), r + 1, OUTL); pxDisc(K, Math.round(x), Math.round(y), r, "#FFFFFF"); if (r > 8) { const a = Math.round(x), b = Math.round(y); [a - 6, a + 2].forEach((q) => { P(q, b - 2, OUTL); R(q + 1, b - 1, 3, 1, OUTL); P(q + 4, b - 2, OUTL); }); R(a - 1, b + 3, 3, 1, OUTL); P(a - 2, b + 2, OUTL); P(a + 2, b + 2, OUTL); [a - 8, a + 6].forEach((q) => R(q, b + 1, 2, 1, "#F2AFC0")); } }
      }, (g) => {
        const A = mpl(g, "your lesson plan", { size: 17, fill: "#D6F6E5" }).g, B = mpl(g, "names and grades", { size: 15, fill: "#FFFFFF" }).g;
        return (t) => { popPut(A, t, L0, 122 * 4, 130 * 4); const [x, y] = bk(t); popPut(B, t, L1, x * 4, (y - 2) * 4); };
      });
    },
  };
  SC.quill = {
    dur: 19.8, still: 18.6,
    build(svg, api) {
      const n = "poet", F = 143, T = 106, X = 38, Y = 46, HX = X + 18, L0 = 0.6, M0 = 2.6, M1 = 4, S1 = 6.1, FL = 6.3, L1 = 6.6, ST = 7.2, TN = 8.2, EA = 9.2, EE = 10.6, IK = 10.9, IE = 12.2, TE = 12, TA = 13.2, KI = 13.5, KE = 14.4, GO = 14.5, SI = 15.4, L2 = 15.8, EX = 16.2;
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K; hall(K, SW, SH, 118, "#FFF6DA", "#FFFDF5", "#F9EDC4"); sunny(K, 72, 8, 56, 38);
        [[2, 62], [138, 60]].forEach(([x, w], s) => { rbox(x, 4, w, 56, "#EBCFA3"); [0, 1, 2].forEach((r) => { const y = 7 + r * 18; R(x + 3, y, w - 6, 14, "#FFF8E8"); R(x + 2, y + 14, w - 4, 1, "#C29468"); let q = x + 4; for (let i = 0; q < x + w - 8; i++) { const bw = 3 + ((i * 7 + r * 3 + s) % 3), h = 9 + ((i * 5 + r) % 4), c = ["#8FC3F7", "#CDB8FF", "#7FD8AE", "#FFE08C", "#BFDDFB", "#E6DEFF"][(i * 5 + r * 2 + s) % 6]; rbox(q, y + 14 - h, bw, h, c); q += bw + ((i + r) % 5 === 3 ? 4 : 0); } }); });
        /* the teacher comes in from the right, with a chair later */
        const tn = "tea", u1 = mov(t, TE, TA), u2 = mov(t, GO, SI), TX = lerp(lerp(206, 116, u1), 108, u2), sit = mov(t, SI - 0.2, SI + 0.1), wk = (t > TE && t < TA) || (t > GO && t < SI - 0.2), TY = lerp(58, 48, u2) + sit * 0 - (wk ? Math.round(Math.abs(Math.sin(t * 9)) * 2) : 0);
        const chair = (x) => { rbox(x, 78, 40, 34, "#7FD8AE"); R(x + 2, 80, 36, 2, "#BFF0D8"); }; if (t > TE) { const cxx = lerp(214, 106, mov(t, GO + 0.1, SI)); if (t > GO) chair(cxx); ell(K, TX + 18, TY + 66, 18, 2, SHD); fig(K, tn, TX, TY); look(K, TX, TY, t > KI - 0.2 && t < KE ? 1 : -1, 2, t > SI ? 0 : 0); if (t > KE) smile(K, tn, TX, TY); }
        /* the poet from another century */
        const lk = mov(t, IK, IK + 0.4) * (1 - mov(t, IE, IE + 0.4)), wr = t < M1 + 0.2, bm = t > EX; bust(K, n, X, Y, { dy: lk * 6 + (bm ? bump((t - EX) % 1.6, 0.2, 2, 0.3) : 0), dx: -lk * 5, d: wr || (t > M1 && t < S1) ? 1 : t < EA ? 1 : t < EE ? 0 : lk > 0.3 ? -1 : 1, up: wr ? -1 : t < TN + 0.8 && t > ST ? 1 : 0, smile: bm || t < 2.4 ? 1 : 0, wide: (t > FL + 0.2 && t < TN) || (lk > 0.5) ? 1 : 0, ah: bm && Math.sin(t * 7) > 0.2 ? 1 : 0 });
        { const hx = HX - lk * 5, hy = Y + lk * 6 + (bm ? bump((t - EX) % 1.6, 0.2, 2, 0.3) : 0); lump(K, [[hx - 3, hy + 2, 20, 6], [hx + 10, hy + 1, 10, 5]], "#A58BEF"); R(hx - 15, hy + 7, 32, 2, "#7E63D6"); R(hx - 14, hy - 1, 10, 1, "#D8CBFF"); }
        /* the desk, the sheet and the inkpot */
        rbox(18, T, 128, 7, "#F4DDB6"); R(19, T + 1, 126, 1, "#FFF3DA"); rbox(22, T + 7, 120, F - T - 5, "#EBCFA3"); R(23, T + 8, 118, 2, "#D9BC8C"); poly(K, [[76, T - 3], [112, T - 3], [116, T + 13], [72, T + 13]], "#FFFFFF"); const ln = cl((t + 0.6) / 3); [0, 1, 2].forEach((i) => { const w = Math.round((i === 2 ? 20 : 32) * cl(ln * 3 - i)); waves(K, 78 - i, T + i * 4, w, "#5E77C8"); });
        const ink = [Math.round(lerp(26, 27, lk)), Math.round(T - lk * 7)]; rbox(ink[0] - 7, ink[1] - 10, 15, 10, "#EAF2FF"); R(ink[0] - 6, ink[1] - 6, 13, 5, "#4E6FD0"); rbox(ink[0] - 4, ink[1] - 13, 9, 4, "#CDB8FF");
        /* a machine with a long nose that is very sure of itself */
        if (t > M0) { const mx = lerp(lerp(226, 166, mov(t, M0, M1)), 179, mov(t, KI + 0.2, KE)), rl = Math.floor(mx / 3) % 2, sn = t > M1 && t < S1, by = 112 - (sn ? Math.round(Math.abs(Math.sin(t * 8))) : 0); ell(K, mx, F + 1, 20, 2, SHD); const up = mov(t, FL, FL + 0.35);
          if (up > 0) { const py = lerp(98, 40, up); poly(K, [[mx - 9, py], [mx + 18, py], [mx + 13, py + 9], [mx + 18, py + 18], [mx - 9, py + 18]], YLW); rbox(mx - 11, py - 2, 3, 104 - py, "#A9B4C8"); }
          rbox(mx - 14, by - 12, 29, 32, "#B9C8EE"); R(mx - 12, by - 10, 25, 1, "#E6EDFC"); [mx - 9, mx + 9].forEach((x) => { pxDisc(K, Math.round(x), F - 5, 6, OUTL); pxDisc(K, Math.round(x), F - 5, 5, "#8E74E8"); pxDisc(K, Math.round(x), F - 5, 2, "#E6DEFF"); R(Math.round(x) + (rl ? 2 : -3), F - 6, 2, 2, "#FFFFFF"); }); rbox(mx - 3, by + 9, 14, 6, "#FFFFFF"); [0, 4, 8].forEach((a, i) => R(mx - 1 + a, by + 11, 2, 2, ["#7FD8AE", YLW, "#8FC3F7"][i]));
          const s = t < S1 ? (t < M1 ? 0 : (t - M1) / (S1 - M1)) : 1, tipX = t < M1 ? mx - 50 : t < S1 ? 100 - Math.abs(Math.sin(s * Math.PI * 1.5)) * 20 : lerp(80, mx - 19, mov(t, S1, FL + 0.4)), tipY = t < M1 ? 98 : t < S1 ? T - 1 + s * 7 : lerp(T + 6, by - 2, mov(t, S1, FL + 0.4)), N = spline([[mx - 14, by - 3], [lerp(mx - 14, tipX, 0.35), Math.min(by - 14, tipY - 10)], [lerp(mx - 14, tipX, 0.75), Math.min(by - 14, tipY - 11)], [tipX, tipY]]); N.forEach((p) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), 4, OUTL)); N.forEach((p) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, "#B9C8EE")); N.forEach((p, i) => { if (i % 7 === 3) R(p[0] - 1, p[1] - 2, 1, 5, "#8FA3D6"); }); pxDisc(K, Math.round(tipX), Math.round(tipY), 4 + (sn && Math.sin(t * 16) > 0 ? 1 : 0), OUTL); pxDisc(K, Math.round(tipX), Math.round(tipY), 3 + (sn && Math.sin(t * 16) > 0 ? 1 : 0), "#F2C6D6");
          [mx - 5, mx + 6].forEach((x) => { x = Math.round(x); pxDisc(K, x, by - 6, 5, OUTL); pxDisc(K, x, by - 6, 4, "#FFFFFF"); const dx = sn || t > KE ? -2 : t > FL ? -1 : -1; R(x + dx, by - 7, 3, 3, OUTL); if (t > FL + 0.2 && t < KI) { R(x - 4, by - 11, 9, 4, "#9DB0E2"); R(x - 4, by - 7, 9, 1, OUTL); } }); }
        { const push = mov(t, KI, KI + 0.25) * (1 - mov(t, KE, KE + 0.3)); if (push > 0) { const D = clip(K, 146, 0, SW, SH), mx = lerp(166, 179, mov(t, KI + 0.2, KE)), e = [lerp(134, mx - 20, push), 130]; seg1(D, [128, 118], e, OUTL, 9); seg1(D, [128, 118], e, "#363846", 7); D.rbox(e[0] - 4, 129, 11, 6, "#6C8EF5"); D.R(e[0] - 3, 133, 9, 1, "#FFFFFF"); } }
        /* the feather and the hands of the poet, with ink on every finger */
        const feather = (h, a, fl = 1) => { const q = turn2(h, a), S = spline([[0, 5], [0, -6], [3 * fl, -18], [9 * fl, -30]].map(([x, y]) => q(x, y))); S.forEach((p, i) => { const u = i / S.length; if (u > 0.3) { const r = Math.round(Math.sin(Math.min(1, (u - 0.3) / 0.6) * Math.PI * 0.85) * 5) + 1; pxDisc(K, Math.round(p[0]), Math.round(p[1]), r + 1, OUTL); } }); S.forEach((p, i) => { const u = i / S.length; if (u > 0.3) { const r = Math.round(Math.sin(Math.min(1, (u - 0.3) / 0.6) * Math.PI * 0.85) * 5) + 1; pxDisc(K, Math.round(p[0]), Math.round(p[1]), r, "#FFFFFF"); } }); S.forEach((p, i) => R(Math.round(p[0]), Math.round(p[1]), 1, 1, i / S.length < 0.3 ? OUTL : "#8FA3D6")); };
        const inky = (h) => { hand(K, n, h); const x = Math.round(h[0]), y = Math.round(h[1]); [-3, -1, 1, 3].forEach((a) => R(x + a - 1, y + 2, 1, 2, "#3B57B5")); }, sL = [X + 5, Y + 47], sR = [X + 31, Y + 47], rL = [X - 3, T - 1], rR = [X + 34, T - 2];
        let hR, fa = 0.25, ff = 1; if (wr) { const z = (t * 1.1) % 1; hR = [82 + z * 22, T - 2 + Math.sin(t * 15) * 1]; } else if (t < ST) hR = [lerp(88, 86, mov(t, M1, M1 + 0.4)), lerp(T - 2, 92, mov(t, M1, M1 + 0.4))]; else if (t < EA) { hR = [88, lerp(92, 88, mov(t, ST, ST + 0.4))]; const u = mov(t, TN, TN + 0.7); fa = 0.25 + u * Math.PI; } else if (t < EE) { const u = mov(t, EA, EA + 0.4); hR = [lerp(88, 83, u), lerp(88, 74, u) + (t > EA + 0.4 ? Math.round(Math.sin(t * 24) * 2) : 0)]; fa = lerp(0.25 + Math.PI, 0.3, u); } else { const u = mov(t, EE, EE + 0.4); hR = [lerp(83, 80, u), lerp(74, T - 3, u)]; fa = lerp(lerp(0.3, 0.5, u), -0.1, mov(t, TE, TA)); }
        const ex = mov(t, EX, EX + 0.4), hz = bm ? Math.sin(t * 6) * 3 : 0; if (ex > 0) hR = [lerp(80, 86, ex), lerp(T - 3, 88, ex) + hz]; const LH = [lerp(lerp(46, 36, lk), 35, ex), lerp(lerp(T - 1, 100, lk), 81, ex) - hz]; arm2(K, n, sL, [lerp(lerp(36, 33, lk), 30, ex), lerp(101, 98, ex)], LH); inky(LH); if (ex < 0.5) feather([hR[0], hR[1]], fa, ff); arm2(K, n, sR, [X + 38, 100], hR); inky(hR); if (ex >= 0.5) { seg1(K, [ink[0] + 1, ink[1] - 11], [ink[0] - 3, ink[1] - 16], OUTL, 1); feather([ink[0] - 1, ink[1] - 14], -0.35, -1); }
        { const y = Y + 44, E = [-15, -10, -5, 0, 5, 10, 15]; E.forEach((a) => { pxDisc(K, HX + a, y + Math.round(Math.cos(a / 12) * 2), 5, OUTL); }); E.forEach((a) => { pxDisc(K, HX + a, y + Math.round(Math.cos(a / 12) * 2), 4, "#FFFFFF"); }); E.forEach((a) => R(HX + a, y - 1, 1, 5, "#C9D5E6")); }
        /* the hands of the teacher */
        if (t > TE) { const a = [TX + 5, TY + 45], b = [TX + 31, TY + 45]; const pt = mov(t, SI, SI + 0.4), pl = mov(t, GO, GO + 0.3) * (1 - mov(t, SI - 0.2, SI)); if (t < SI) { armW(K, tn, a, [TX + 1, Math.min(TY + 57, TX < 140 ? 100 : 200)]); armW(K, tn, b, [lerp(TX + 35, TX + 40, pl), TY + 57 - pl * 8]); } else { const h = [lerp(TX + 1, 112, pt), lerp(102, 101, pt)]; armW(K, tn, a, h); seg1(K, [h[0] - 4, h[1] + 1], [h[0] - 9, h[1] + 4], OUTL, 4); seg1(K, [h[0] - 4, h[1] + 1], [h[0] - 9, h[1] + 4], tint(tn, 8, 10), 2); armW(K, tn, b, [TX + 34, 104]); } }
      }, (g) => {
        const A = mpl(g, "written by a human", { size: 17, fill: "#FFFFFF" }).g, B = mpl(g, "AI", { size: 19, fill: "#FFF6BF" }).g, C = mpl(g, "ask them", { size: 17, fill: "#D6F6E5" }).g;
        return (t) => { popPut(A, t, L0, 94 * 4, 126 * 4); const mx = lerp(166, 179, mov(t, KI + 0.2, KE)); popPut(B, t, L1, (mx + 2) * 4, 49.5 * 4); popPut(C, t, L2, 94 * 4, 64 * 4); };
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
