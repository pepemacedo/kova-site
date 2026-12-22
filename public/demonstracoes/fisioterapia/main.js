/* Demonstração da Kova: estúdio fictício. Sem backend, sem dependências. */
(() => {
  'use strict';

  /* ---------- Revelar ao rolar ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll('.reveal, .reveal-words, .hero-fig, .hl').forEach((el, i) => {
    if (el.classList.contains('reveal-words')) el.querySelectorAll('.w').forEach((w, j) => { w.style.transitionDelay = (j * 70) + 'ms'; });
    io.observe(el);
  });
  document.querySelectorAll('.passos .reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + 'ms'; });
  // destaque dentro do título revela junto do h1
  const h1 = document.querySelector('.hero h1');
  new MutationObserver(() => { if (h1.classList.contains('is-in')) h1.querySelector('.hl').classList.add('is-in'); })
    .observe(h1, { attributes: true, attributeFilter: ['class'] });

  /* ---------- Figura rabiscada em 3D (canvas) ----------
     Versão leve: em celular/toque ou "reduzir movimento" a figura é desenhada
     uma vez, estática, com menos traços. No desktop gira suavemente com o cursor. */
  const coarse = matchMedia('(pointer: coarse)').matches || innerWidth < 900;
  const STATIC = reduce || coarse;
  const DENSITY = STATIC ? 0.65 : 1;

  // gerador pseudoaleatório com semente (mesma figura a cada desenho)
  const rng = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  const C = (a, b, r, k = 1) => ({ a, b, r, k });
  function pose(type) {
    const P = [];
    for (const s of [-1, 1]) {
      if (type === 'mat') {
        P.push(C([2, 10, s * 9], [40, 9, s * 9], 8), C([41, 8, s * 9], [80, 6, s * 8], 6), C([81, 6, s * 8], [84, 16, s * 8], 3.8),
               C([2, 46, s * 17], [22, 42, s * 16], 4.8), C([23, 42, s * 16], [46, 40, s * 13], 4), C([47, 40, s * 13], [54, 40, s * 12], 3));
      } else {
        const g = type === 'talkR' ? 1 : 0; // pequena variação de gesto
        P.push(C([2, 68, s * 9], [40, 68, s * 10], 8), C([41, 64, s * 10], [44, 24, s * 10], 6), C([44, 21, s * 10], [56, 19, s * 11], 3.8),
               C([0, 104, s * 17], [6 - g * 2, 82, s * 19], 4.8), C([7 - g * 2, 80, s * 19], [28, 86 + g * 4 * s, s * 12], 4), C([29, 86 + g * 4 * s, s * 12], [36, 88 + g * 4 * s, s * 10], 3));
      }
    }
    if (type === 'mat') {
      P.push(C([-2, 12, 0], [0, 32, 0], 12, 1.25), C([0, 32, 0], [3, 47, 0], 13, 1.3), C([4, 52, 0], [5, 58, 0], 4.5), C([6, 63, 0], [7, 72, 0], 10.5, .92));
    } else {
      P.push(C([-2, 72, 0], [-1, 92, 0], 12, 1.25), C([-1, 92, 0], [0, 105, 0], 13, 1.3), C([0, 111, 0], [1, 118, 0], 4.5), C([1, 125, 0], [2, 134, 0], 10.5, .92));
    }
    return P;
  }
  function props(type) { // cadeira ou colchonete, linhas finas
    const L = [];
    if (type === 'mat') {
      const y = 0, x0 = -22, x1 = 98, z = 22;
      L.push([[x0, y, -z], [x1, y, -z]], [[x1, y, -z], [x1, y, z]], [[x1, y, z], [x0, y, z]], [[x0, y, z], [x0, y, -z]],
             [[x0, 2, -z], [x1, 2, -z]], [[x0, 2, z], [x1, 2, z]]);
    } else {
      const y = 61, x0 = -14, x1 = 38, z = 20;
      L.push([[x0, y, -z], [x1, y, -z]], [[x1, y, -z], [x1, y, z]], [[x1, y, z], [x0, y, z]], [[x0, y, z], [x0, y, -z]]);
      for (const [x, zz] of [[x0, -z], [x0, z], [x1, -z], [x1, z]]) L.push([[x, y, zz], [x + (x > 0 ? 3 : -2), 0, zz * 1.05]]);
      L.push([[x0, y, -z], [x0 - 3, 118, -z]], [[x0, y, z], [x0 - 3, 118, z]], [[x0 - 3, 118, -z], [x0 - 3, 118, z]], [[x0 - 2, 95, -z], [x0 - 2, 95, z]]);
    }
    return L;
  }

  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const len = v => Math.hypot(v[0], v[1], v[2]);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = v => { const l = len(v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };

  // rabisco: passeio aleatório pela superfície de cada cápsula
  function scribble(parts, seed) {
    const R = rng(seed), strokes = [];
    for (const p of parts) {
      const ax = sub(p.b, p.a), L = len(ax), d = norm(ax);
      const ref = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0];
      const u = norm(cross(d, ref)), v = cross(d, u);
      // nº de pontos proporcional à área da superfície
      const n = Math.round((L + 1.3 * p.r) * 6.283 * p.r * .3 * DENSITY) + 30;
      // passeio em (s ao longo do eixo, θ em volta) com direção φ que muda devagar: traço de "novelo"
      let s = R() * L, th = R() * 6.28, phi = R() * 6.28, pts = [];
      for (let i = 0; i < n; i++) {
        phi += (R() - .5) * 1.5;
        const step = p.r * (.35 + R() * .45);
        s += Math.cos(phi) * step;
        if (s < -p.r * .95) { s = -p.r * .95; phi = Math.PI - phi; }
        if (s > L + p.r * .95) { s = L + p.r * .95; phi = Math.PI - phi; }
        th += Math.sin(phi) * step / p.r;
        const t = s / Math.max(L, 1);
        let rr = p.r * (.88 + R() * .2);
        const over = s < 0 ? -s : s > L ? s - L : 0;
        if (over) rr *= Math.sqrt(Math.max(0, 1 - (over / p.r) ** 2));
        const c = [p.a[0] + ax[0] * t, p.a[1] + ax[1] * t, p.a[2] + ax[2] * t];
        const cs = Math.cos(th) * rr, sn = Math.sin(th) * rr * p.k;
        pts.push([c[0] + u[0] * cs + v[0] * sn, c[1] + u[1] * cs + v[1] * sn, c[2] + u[2] * cs + v[2] * sn]);
        if (pts.length > 90) { strokes.push(pts); pts = [pts[pts.length - 1]]; }
      }
      strokes.push(pts);
    }
    return strokes;
  }

  function makeFigure({ type, x = 0, mirror = false, seed }) {
    const m = mirror ? -1 : 1;
    const tf = q => [q[0] * m + x, q[1], q[2] * m];
    const strokes = scribble(pose(type), seed).map(s => s.map(tf));
    const lines = props(type).map(l => l.map(tf));
    const nPts = strokes.reduce((a, s) => a + s.length, 0);
    return { strokes, lines, nPts };
  }

  function Scene(canvas, opts) {
    const ctx = canvas.getContext('2d');
    let figs = [], W = 0, H = 0, dpr = 1;
    const st = { yaw: opts.yaw, pitch: .08, ty: opts.yaw, tp: .08, progress: 1, t0: 0 };
    const ink = '30,42,74';

    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, STATIC ? 1.5 : 2);
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      draw();
    }
    function project(p, cy, sy, cp, sp, s, ox, oy) {
      const x = p[0] - opts.cx, y = p[1] - opts.cy, z = p[2];
      const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      const f = 700 / (700 + z2);
      return [ox + x1 * s * f, oy - y2 * s * f, z2];
    }
    function draw() {
      if (!W) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const s = Math.min(W / opts.w, H / opts.h), ox = W / 2, oy = H / 2;
      const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
      // sombra no chão
      if (opts.shadow) {
        const g = project([opts.cx, 0, 0], cy, sy, cp, sp, s, ox, oy);
        ctx.fillStyle = opts.shadow;
        ctx.beginPath(); ctx.ellipse(g[0], g[1], opts.shadowW * s, opts.shadowW * s * .09, 0, 0, 6.283); ctx.fill();
      }
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const f of figs) {
        ctx.strokeStyle = `rgba(${ink},.55)`; ctx.lineWidth = .7;
        ctx.beginPath();
        for (const l of f.lines) {
          const a = project(l[0], cy, sy, cp, sp, s, ox, oy), b = project(l[1], cy, sy, cp, sp, s, ox, oy);
          ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
        }
        ctx.stroke();
        let budget = Math.floor(f.nPts * st.progress);
        for (const str of f.strokes) {
          if (budget <= 1) break;
          const n = Math.min(str.length, budget); budget -= n;
          const mid = project(str[n >> 1], cy, sy, cp, sp, s, ox, oy);
          const depth = Math.max(0, Math.min(1, .5 - mid[2] / 40));
          ctx.strokeStyle = `rgba(${ink},${(.18 + depth * .5).toFixed(2)})`;
          ctx.lineWidth = .45 + depth * .4;
          ctx.beginPath();
          for (let i = 0; i < n; i++) {
            const q = project(str[i], cy, sy, cp, sp, s, ox, oy);
            i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]);
          }
          ctx.stroke();
        }
      }
    }
    let raf = 0, visible = true;
    function loop(now) {
      raf = 0;
      if (!st.t0) st.t0 = now;
      if (st.progress < 1) st.progress = Math.min(1, (now - st.t0) / 1100);
      const sway = Math.sin(now / 2200) * .035;
      st.yaw += (st.ty + sway - st.yaw) * .06;
      st.pitch += (st.tp - st.pitch) * .06;
      draw();
      if (visible) raf = requestAnimationFrame(loop);
    }
    const api = {
      set(list, animate) {
        figs = list;
        if (animate && !STATIC) { st.progress = 0; st.t0 = 0; } else st.progress = 1;
        STATIC ? draw() : (!raf && visible && (raf = requestAnimationFrame(loop)));
      },
      aim(nx, ny) { st.nx = nx; st.ny = ny; st.ty = opts.yaw + nx * .55; st.tp = .08 + ny * .12; },
      view(v) { Object.assign(opts, v); st.ty = opts.yaw + (st.nx || 0) * .55; if (STATIC) st.yaw = st.ty; },
    };
    new ResizeObserver(resize).observe(canvas);
    if (!STATIC) {
      new IntersectionObserver(es => {
        visible = es[0].isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(loop);
      }).observe(canvas);
    }
    return api;
  }

  const shadowCol = 'rgba(239,179,155,.42)';
  const hero = Scene(document.getElementById('heroCanvas'), { w: 250, h: 165, cx: 0, cy: 68, yaw: -.18, shadow: shadowCol, shadowW: 100 });
  hero.set([
    makeFigure({ type: 'talk', x: -78, seed: 11 }),
    makeFigure({ type: 'talkR', x: 78, mirror: true, seed: 29 }),
  ], true);

  const svcCanvas = document.getElementById('svcCanvas');
  const SVC_VIEW = {
    fisio:   { w: 150, h: 175, cx: 14, cy: 62, yaw: -.42 },
    pilates: { w: 200, h: 155, cx: 34, cy: 36, yaw: -.5 },
  };
  let svcKey = 'fisio';
  const svcScene = Scene(svcCanvas, { ...SVC_VIEW.fisio, shadow: 'rgba(30,42,74,.09)', shadowW: 62 });
  const svcFigs = {};
  function showSvc(key, animate) {
    svcFigs[key] = svcFigs[key] || (key === 'pilates' ? makeFigure({ type: 'mat', seed: 47 }) : makeFigure({ type: 'talk', seed: 5 }));
    svcScene.view(SVC_VIEW[key]);
    svcScene.set([svcFigs[key]], animate);
  }
  showSvc('fisio', false);

  /* cursor: gira as figuras suavemente (desktop) */
  if (!STATIC) {
    addEventListener('pointermove', e => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      hero.aim(nx, ny); svcScene.aim(nx, ny);
    }, { passive: true });
  }

  /* ---------- Abas de atendimento ---------- */
  const SVC = {
    fisio: { title: 'Fisioterapia', text: 'Atendimento individual, a partir do seu histórico e da sua rotina.', cta: 'Falar sobre fisioterapia', lista: ['Dores nas costas e articulações', 'Cuidados depois de cirurgia', 'Retorno à atividade física'], aria: 'Desenho em traços de uma pessoa sentada' },
    pilates: { title: 'Pilates', text: 'Aulas acompanhadas de perto, com exercícios adaptados para você.', cta: 'Falar sobre pilates', lista: ['Aulas no solo e nos aparelhos', 'Até três pessoas por horário', 'Avaliação antes de começar'], aria: 'Desenho em traços de uma pessoa sentada sobre um colchonete' },
  };
  function escrever(d) {
    for (const k of ['title', 'text', 'cta']) field(k).forEach(el => { el.textContent = d[k]; });
    field('lista').forEach(el => el.replaceChildren(...d.lista.map(t => { const li = document.createElement('li'); li.textContent = t; return li; })));
    document.getElementById('svc-cta').dataset.zap = `Olá! Vi o site e quero saber sobre ${d.title.toLowerCase()}.`;
  }
  const tabs = [...document.querySelectorAll('.svc-tab')];
  const panel = document.getElementById('svc-panel');
  const swap = panel.querySelector('.svc-swap');
  const field = n => document.querySelectorAll(`[data-field="${n}"]`);
  escrever(SVC.fisio);
  function select(tab, focus) {
    const key = tab.dataset.svc;
    if (key === svcKey) return;
    svcKey = key;
    tabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    if (focus) tab.focus();
    const d = SVC[key];
    swap.classList.add('is-out');
    setTimeout(() => {
      escrever(d);
      svcCanvas.setAttribute('aria-label', d.aria);
      swap.classList.remove('is-out');
    }, reduce ? 0 : 220);
    showSvc(key, true);
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    if (!coarse) t.addEventListener('mouseenter', () => select(t));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select(tabs[(i + 1) % tabs.length], true); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select(tabs[(i - 1 + tabs.length) % tabs.length], true); }
    });
  });
})();
