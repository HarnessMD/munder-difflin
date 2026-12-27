// Interactive illustrations for the 0.6.4 field guides. The kit owns playback and focus.
(window.MGQ = window.MGQ || []).push((MG) => {
  const { el, set, txt, actor, hit, ring, p, io, lerp, C } = MG;
  const box = (g, x, y, width, height, fill, rx = 12) =>
    el("rect", { x, y, width, height, fill, rx }, g);
  const label = (g, x, y, s, size, fill = C.paper, anchor = "middle") =>
    txt(g, x, y, s, size, fill, { "font-weight": 700, "text-anchor": anchor });
  const group = (g, x, y) => el("g", { transform: 'translate(' + x + ' ' + y + ')' }, g);
  const mint = "#89E8C4";
  function backdrop(g, theme, w, h) {
    const frame = el("svg", {width:w, height:h, overflow:"hidden"}, g);
    el("image", { href: "/demo/themes/" + theme + "-poster.webp", width: theme === "open-seas" ? w*2.5 : w, height: h,
      preserveAspectRatio: "xMinYMin slice", style: "image-rendering:auto" }, frame);
    set(box(g, 0, 0, w, h, C.ink, 0), { opacity: .52 });
    box(g, 0, h - 32, w, 32, C.ink3, 0);
    box(g, 0, h - 32, w, 3, C.faint, 0);
  }

  function rooms(svg, L, temp) {
    const w = L.tall ? 484 : 442, h = L.tall ? 222 : 304;
    const panels = [0, 1].map(i => {
      const g = group(svg, 28 + (L.tall ? 0 : i * 462), 86 + (L.tall ? i * 239 : 0));
      const scene = group(g, 0, 0);
      backdrop(scene, i ? "starhike" : "open-seas", w, h);
      const crew = (temp ? [i ? "ryan" : "dwight"] : i ? ["pam", "oscar"] : ["jim", "michael"])
        .map(name => actor(scene, name, L.tall ? 3 : 4));
      const shutter = box(g, 0, 0, w, h, C.ink2, 0);
      const status = label(g, w/2, h*.65, temp ? "Waiting for approval" : "Closed", 30, C.soft);
      box(g, 0, 0, w, 52, C.paper, 0);
      label(g, 18, 35, (temp ? ["Inbox", "New folder"] : ["Office A", "Office B"])[i], 25, C.ink, "start");
      const state = label(g, w-18, 34, "", 21, C.ink, "end");
      const meter = box(g, 0, h-6, w, 6, mint, 0);
      return (t, k) => {
        const shut = temp ? (i ? 1-k : 0) : (i ? 0 : k);
        set(shutter, { height: h * shut });
        set(status, { opacity: p(shut,.72,1) });
        set(meter, { width: w * (1-shut) * (.32 + .68 * ((t/5+i*.37)%1)) });
        state.textContent = temp ? (i ? k>.5 ? "Started" : "On hold" : k>.5 ? "Approved" : "Request") :
          shut>.5 ? "Closed" : "Working";
        crew.forEach((a,j) => {
          const u = (1-Math.cos(t*1.35+j))/2;
          a.draw({x: temp ? (i ? 70+150*k : 120+80*u) : 68+j*185+116*u,
            y:h-18, step:t, arm:temp && !i ? "right" : u>.9 ? "raise" : "",
            opacity: temp && i ? k : 1});
        });
      };
    });
    return (t, phase) => panels.forEach(draw => draw(t,phase));
  }

  function guide(svg, L, recovery) {
    const { W, tall } = L, h = tall ? 478 : 304;
    const g = group(svg, 28, 86), w = W-56;
    backdrop(g, "starhike", w, h);
    const host = actor(g, recovery ? "dwight" : "jim", tall ? 4 : 5);
    const card = group(g, tall ? 16 : 252, 18), cw = tall ? w-32 : 632;
    box(card, 0, 0, cw, 250, C.paper, 16);
    label(card, 24, 40, recovery ? "Do it in one step" : "Your AI engine", 25, C.ink, "start");
    box(card, 24, 58, cw-48, 2, "#DCD6CB");
    const line = label(card, cw/2, 112, "", tall ? 26 : 32, C.ink);
    const button = box(card, 34, 141, cw-68, 70, C.y);
    const action = label(card, cw/2, 185, "", 24, C.ink);
    box(card, 34, 220, cw-68, 7, "#DCD6CB");
    const progress = box(card, 34, 220, 0, 7, C.sky);
    const pointer = el("path", { d:"M0 0 L8 35 L16 25 L26 40 L34 34 L23 20 L36 17 Z", fill:C.ink, stroke:C.paper, "stroke-width":3 }, card);
    const steps = recovery ? [
      ["Copy the command", "Copy"], ["Open a terminal", "Paste and press Enter"], ["Return to the app", "Wait for the engine"]
    ] : [
      ["Claude Code", "Install Claude Code"], ["Download", "Show details"], ["Install", "Show details"],
      ["Check", "Show details"], ["Sign in", "Continue in your browser"]
    ];
    return (t, phase, i, fraction) => {
      const done = i === steps.length-1;
      line.textContent = steps[i][0];
      action.textContent = steps[i][1];
      set(button, { fill: done ? mint : C.y });
      set(progress, { width: (cw-68)*Math.min(1,(i+fraction)/(steps.length-1)) });
      set(pointer, { transform: 'translate('+(cw-65-35*io(fraction))+' '+(208-34*io(fraction))+')',
        opacity: i===0 ? 1 : 0 });
      host.draw({ x: (tall ? 90 : 68) + phase*(tall ? 300 : 106), y:h-16,
        step: t, arm:done ? "raise" : tall ? "up-right" : "right" });
    };
  }

  function board(svg, L) {
    const g = group(svg,28,86), w = L.W-56, h = L.tall ? 478 : 304;
    backdrop(g,"open-seas",w,h);
    const pam = actor(g,"pam",4);
    const folder = group(g, w-336, 24);
    box(folder,0,0,148,62,C.y);
    box(folder,0,36,310,196,C.y);
    label(folder,20,35,"Launch",24,C.ink,"start");
    const cards = ["Draft", "Review", "Publish"].map((s,i)=>{
      const card = group(g,0,0);
      box(card,0,0,270,48,C.paper,7);
      label(card,14,32,s,22,C.ink,"start");
      const due = label(card,255,32,i===1 ? "Late" : i ? "23 Dec" : "Done",21,C.ink,"end");
      return phase => {
        const k = io(p(phase,i*.09,.4+i*.09));
        const x = lerp(L.tall ? 18 : 188,w-316,k);
        const y = lerp(30+76*i,78+55*i,k);
        set(card,{transform:'translate('+x+' '+y+') rotate('+((i-1)*6*(1-k))+')'});
        set(due,{opacity:p(phase,.61,.9)});
      };
    });
    return (t, phase) => {
      cards.forEach(draw=>draw(phase));
      pam.draw({x:64+60*phase,y:h-18,arm:"up-right",step:t});
    };
  }

  // Each button holds one meaningful frame. The kit supplies replay and reduced motion.
  function story(name, title, tabs, captions, build) {
    MG.scene(name, { tall:true, build(svg, data, api) {
      const { W, H, tall } = api.L;
      box(svg,0,0,W,H,C.ink,0);
      label(svg,28,53,title,tall ? 26 : 32,C.y,"start");
      const drawScene = build(svg,api.L);
      const note = label(svg,W/2,H-101,"",tall ? 21 : 25);
      const n = tabs.length;
      // Give the longest phone label enough room without shrinking every step.
      const edges = tall && n === 5 ? [0, 74, 202, 296, 390, 492] :
        Array.from({length:n+1}, (_,i) => i*(W-48)/n);
      let choice = null;
      const controls = tabs.map((s,i)=>{
        const x = 28+edges[i], width = edges[i+1]-edges[i];
        const g = hit(svg,s,key=>{
          if(key==="hover") return;
          const next = key ? (i+(["ArrowLeft","ArrowUp"].includes(key) ? n-1 : 1))%n : i;
          controls[next].g.focus({preventScroll:true});
          api.poke(()=>{ choice=next; });
        });
        const bg = box(g,x,H-78,width-8,56,C.ink3);
        const text = label(g,x+(width-8)/2,H-42,s,tall ? (n>3 ? 20 : 22) : 23);
        ring(g,x-2,H-80,width-4,60);
        return {g,bg,text};
      });
      const seconds = n===2 ? 4 : 2.7;
      return { dur:n*seconds, still:(n-.3)*seconds, draw(t) {
        const time = choice===null ? t/seconds : choice+.86;
        const i = Math.min(n-1,Math.floor(time));
        const phase = n===2 ? io(p(time,1,1.48)) :
          n===3 ? .59*io(p(time,1,1.45))+.41*io(p(time,2,2.45)) : io(p(time,.62,n-.55));
        drawScene(time*seconds,phase,i,time-i);
        note.textContent = captions[i];
        controls.forEach(({g,bg,text},j)=>{
          set(bg,{fill:i===j ? C.y : C.ink3});
          set(text,{fill:i===j ? C.ink : C.paper});
          set(g,{"aria-pressed":i===j});
        });
      }};
    }});
  }
  story("two-offices","Two office windows",["Open both","Close A"],
    ["Both teams are working.","Office B keeps working."],(s,l)=>rooms(s,l,false));
  story("temp-request","A temp needs access",["Request","Approve"],
    ["The temp waits for you.","Approval lets the temp start."],(s,l)=>rooms(s,l,true));
  story("project-cards","One project, three cards",["Loose cards","Group","Add dates"],
    ["Pam has three tasks.","They belong to one launch.","Review is past its due date."],board);
  story("engine-tour","Install Claude Code",["Pick","Download","Install","Check","Sign in"],
    ["You choose the engine.","The app gets the installer.","The app runs the installer.","The app checks the engine.","You sign in with your account."],(s,l)=>guide(s,l,false));
  story("engine-retry","If setup fails",["Copy","Run","Return"],
    ["Use the command the app shows.","Run it in Terminal or PowerShell.","The guide finds the engine."],(s,l)=>guide(s,l,true));
});
