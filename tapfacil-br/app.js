// TapFácil BR: comportamento dos favoritos da biblioteca, em JS puro.
{
  const $ = id => document.getElementById(id);
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zap = msg => 'https://wa.me/5511922033094?text=' + encodeURIComponent(msg);
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  // roda o desenho só enquanto o elemento está na tela
  const visivel = (el, quadro) => {
    let on = false;
    const laco = t => { if (!on) return; quadro(t); if (parado) on = false; else requestAnimationFrame(laco); };
    new IntersectionObserver(es => { const v = es[es.length - 1].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(laco); } else if (!v) on = false; }).observe(el);
  };

  /* Hero fraturado: as peças montam o cartaz e se soltam com a rolagem */
  {
    const caixa = $('pecas'), hero = $('inicio');
    const C = innerWidth < 821 ? 6 : 10, L = innerWidth < 821 ? 9 : 6, pecas = [];
    caixa.style.gridTemplate = `repeat(${L},1fr)/repeat(${C},1fr)`;
    const r = () => Math.random() - .5;
    for (let l = 0; l < L; l++) for (let c = 0; c < C; c++) {
      const el = document.createElement('div'); el.className = 't';
      el.style.backgroundSize = `${C * 100}% ${L * 100}%`;
      el.style.backgroundPosition = `${c / (C - 1) * 100}% ${l / (L - 1) * 100}%`;
      const dx = c - (C - 1) / 2, dy = l - (L - 1) / 2;
      pecas.push({el, dx, dy, d: Math.hypot(dx / C, dy / L), ax: r() * 180, ay: r() * 180});
      caixa.appendChild(el);
    }
    if (!parado) {
      pecas.forEach(p => { p.el.style.transition = 'none'; p.el.style.opacity = 0; p.el.style.transform = `translate3d(${r() * 900}px,${r() * 700}px,${-400 - Math.random() * 900}px) rotateX(${p.ax}deg) rotateY(${p.ay}deg)`; });
      caixa.offsetWidth;
      pecas.forEach(p => { p.el.style.transition = ''; p.el.style.transitionDelay = 60 + p.d * 1100 + 'ms'; p.el.style.transform = 'none'; p.el.style.opacity = 1; });
      let ant = 0;
      addEventListener('scroll', () => {
        const k = lim((scrollY / hero.offsetHeight - .2) / .8, 0, 1);
        if (k === ant) return; ant = k;
        pecas.forEach(p => {
          const s = lim(k * 1.6 - p.d * .8, 0, 1);
          p.el.style.transitionDelay = '0ms';
          p.el.style.transform = s ? `translate3d(${p.dx * 80 * s}px,${p.dy * 90 * s - 120 * s}px,${300 * s}px) rotateX(${p.ax * s}deg) rotateY(${p.ay * s}deg)` : 'none';
          p.el.style.opacity = 1 - s;
        });
      }, {passive: true});
    }
  }

  /* Cover flow */
  const M = [
    ['google', 'Avaliação no Google', 'Abre a página para o cliente avaliar o seu comércio.', 'Quero a do Google', 'de avaliação no Google'],
    ['instagram', 'Instagram', 'Abre o perfil do seu comércio para o cliente seguir.', 'Quero a do Instagram', 'do Instagram'],
    ['whatsapp', 'WhatsApp', 'Abre a conversa com o seu comércio.', 'Quero a do WhatsApp', 'do WhatsApp'],
    ['pix', 'Pix', 'Leva o cliente direto para o Pix do seu comércio.', 'Quero a do Pix', 'do Pix'],
    ['wifi', 'Wi-Fi', 'Dá o acesso ao Wi-Fi sem ninguém ditar a senha.', 'Quero a do Wi-Fi', 'do Wi-Fi'],
    ['cardapio', 'Cardápio', 'Abre o cardápio no celular do cliente.', 'Quero a do cardápio', 'do cardápio']
  ];
  {
    const palco = $('palco'), caixa = $('capas');
    caixa.innerHTML = M.map(([a, n], i) => `<img class="cp" data-i="${i}" src="img/${a}.webp" width="640" height="640" alt="Plaquinha: ${n}" draggable="false">`).join('');
    const els = [...caixa.children]; let cur = 0;
    const vai = i => {
      cur = lim(i, 0, M.length - 1);
      const w = els[0].offsetWidth;
      els.forEach((el, i) => {
        const o = i - cur, a = Math.abs(o), s = Math.sign(o);
        el.style.transform = o ? `translateX(${s * (w * .79 + (a - 1) * w * .3)}px) translateZ(${-a * 40}px) rotateY(${-s * 58}deg)` : 'translateZ(60px)';
        el.style.zIndex = 40 - a;
        el.style.filter = `brightness(${o ? Math.max(.4, .85 - a * .1) : 1})`;
      });
      const m = M[cur];
      if ($('m-nome').textContent !== m[1]) { $('m-nome').textContent = m[1]; $('m-texto').textContent = m[2]; }
      $('m-zap').querySelector('span').textContent = m[3];
      $('m-zap').href = zap(`Olá! Quero uma plaquinha ${m[4]}.`);
      $('ant').disabled = cur === 0; $('prox').disabled = cur === M.length - 1;
    };
    let x0 = null, puxou = false, roda = 0;
    caixa.addEventListener('click', e => { const el = e.target.closest('.cp'); if (el && !puxou) vai(+el.dataset.i); });
    $('ant').addEventListener('click', () => vai(cur - 1));
    $('prox').addEventListener('click', () => vai(cur + 1));
    palco.addEventListener('keydown', e => { const d = {ArrowLeft: -1, ArrowRight: 1}[e.key]; if (d) { vai(cur + d); e.preventDefault(); } });
    palco.addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); const n = performance.now(); if (n - roda > 220) { roda = n; vai(cur + Math.sign(e.deltaX)); } }, {passive: false});
    palco.addEventListener('pointerdown', e => { x0 = e.clientX; puxou = false; palco.classList.add('puxa'); });
    addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 50) { vai(cur - Math.sign(d)); x0 = e.clientX; puxou = true; } });
    const solta = () => { x0 = null; palco.classList.remove('puxa'); setTimeout(() => puxou = false, 0); };
    addEventListener('pointerup', solta); addEventListener('pointercancel', solta);
    addEventListener('resize', () => vai(cur));
    vai(1);
  }

  /* Blocos: passos que trocam a foto e bilhete que vira */
  {
    const ps = [...$('passos').children], fs = [...$('fotos').children]; let i = 0, tempo;
    const vai = n => { i = n % ps.length; ps.forEach((p, j) => { p.classList.toggle('on', j === i); p.firstElementChild.setAttribute('aria-pressed', j === i); }); fs.forEach((f, j) => f.classList.toggle('on', j === i)); };
    ps.forEach((p, j) => p.addEventListener('click', () => { clearInterval(tempo); tempo = 0; vai(j); }));
    vai(0);
    // avança sozinho até alguém escolher um passo
    if (!parado) tempo = setInterval(() => vai(i + 1), 3800);
    $('nota').addEventListener('click', e => { const n = e.currentTarget; n.setAttribute('aria-pressed', n.classList.toggle('vira')); });
  }

  /* Cards com tilt: só com mouse */
  if (!parado) document.querySelectorAll('.card').forEach(c => {
    c.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.classList.add('vivo');
      for (const [k, v] of [['--ry', (x - .5) * 12 + 'deg'], ['--rx', (.5 - y) * 12 + 'deg'], ['--gx', x * 100 + '%'], ['--gy', y * 100 + '%']]) c.style.setProperty(k, v);
    });
    c.addEventListener('pointerleave', () => { c.classList.remove('vivo'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });

  /* Faixa de bolhas, com as ondas do NFC recortadas no meio */
  {
    const cv = $('bolhas'), g = cv.getContext('2d'), cor = ['#ffc917', '#f5226b', '#fff', '#8fa0ff', '#ff7a1a', '#0b1fb0'];
    let W, H, bs = [];
    const mede = () => {
      const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
      bs = [...Array(Math.min(2400, Math.round(W * H / 210)))].map(() => ({x: Math.random() * W, y: Math.random() * H, r: 8 + Math.random() ** 2 * 18, a: Math.random() * 6.28, s: .15 + Math.random() * .5, c: cor[Math.random() * 6 | 0], f: Math.random() * 6.28}));
      desenha(0);
    };
    function desenha(t) {
      g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H);
      for (const b of bs) {
        if (!parado) { b.a += (Math.random() - .5) * .08; b.x += Math.cos(b.a) * b.s; b.y += Math.sin(b.a) * b.s - .12; }
        if (b.x < -24) b.x = W + 24; if (b.x > W + 24) b.x = -24; if (b.y < -24) b.y = H + 24; if (b.y > H + 24) b.y = -24;
        const r = b.r * (1 + .12 * Math.sin(t / 700 + b.f));
        g.fillStyle = b.c; g.beginPath(); g.arc(b.x, b.y, r, 0, 7); g.fill();
      }
      g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round'; g.lineWidth = H * .125;
      const x = W / 2 - H * .42, y = H / 2;
      g.beginPath(); g.arc(x, y, H * .1, 0, 7); g.fill();
      for (let i = 1; i < 4; i++) { g.beginPath(); g.arc(x, y, H * .25 * i, -.62, .62); g.stroke(); }
    }
    new ResizeObserver(mede).observe(cv);
    visivel(cv, desenha);
    // números contam quando aparecem
    if (!parado) { const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; io.disconnect();
      document.querySelectorAll('[data-n]').forEach(el => {
        const n = +el.dataset.n, m = el.dataset.t, t0 = performance.now();
        const passo = t => { const k = lim((t - t0) / 1300, 0, 1), v = n * (1 - (1 - k) ** 3); el.textContent = m ? 'R$ ' + v.toFixed(2).replace('.', ',') : Math.round(v); if (k < 1) requestAnimationFrame(passo); };
        requestAnimationFrame(passo);
      });
    }, {threshold: .3}); io.observe($('numeros')); }
  }

  /* Rastro de ícones */
  {
    const c = $('rastro'), cv = $('tr'), g = cv.getContext('2d');
    const ic = ['M12 3l2.8 5.8 6.2.8-4.5 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.8z', 'M2 9a15 15 0 0 1 20 0M5.5 12.8a10 10 0 0 1 13 0M9 16.5a5 5 0 0 1 6 0M12 20h.01', 'M5 9.5a5 5 0 0 1 0 5M9 7a9.5 9.5 0 0 1 0 10M13 4.500a15 15 0 0 1 0 15', 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z', 'M4 5h16v11H10l-5 4v-4H4z', 'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-4 6-3 10h3'].map(d => new Path2D(d));
    const cor = ['#ffc917', '#ff4f8b', '#6f86ff', '#2fd06d', '#ff7a1a', '#a98bff'];
    let W, H, ps = [], ult = null, mexeu = -1e9, n = 0;
    const mede = () => { const d = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
    new ResizeObserver(mede).observe(c); mede();
    const solta = (x, y, v = 1) => {
      if (ult && Math.hypot(x - ult.x, y - ult.y) < 34) return; ult = {x, y};
      ps.push({x, y, i: n % 6, v, g: (Math.random() - .5) * .8}); n++; if (ps.length > 90) ps.shift();
    };
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); solta(e.clientX - r.left, e.clientY - r.top); mexeu = performance.now(); });
    c.addEventListener('pointerleave', () => ult = null);
    visivel(c, t => {
      if (parado) { for (let a = 0; a < 6.28; a += .35) solta(W / 2 + Math.cos(a) * W * .42, H / 2 + Math.sin(a) * H * .38); }
      else if (t - mexeu > 1500) { const a = t / 1100; solta(W / 2 + Math.cos(a) * W * .42, H / 2 + Math.sin(a) * H * .36); }
      g.clearRect(0, 0, W, H);
      ps = ps.filter(p => p.v > 0);
      ps.forEach(p => {
        const s = 12 + 14 * p.v;
        g.save(); g.translate(p.x, p.y); g.rotate(p.g * (1 - p.v)); g.globalAlpha = Math.min(1, p.v * 1.6);
        g.fillStyle = cor[p.i]; g.beginPath(); g.roundRect(-s, -s, s * 2, s * 2, s * .42); g.fill();
        g.scale(s / 18, s / 18); g.translate(-12, -12); g.strokeStyle = '#17120c'; g.lineWidth = 2.4; g.lineCap = g.lineJoin = 'round'; g.stroke(ic[p.i]);
        g.restore(); p.v -= .0075; p.y += .15;
      });
    });
  }

  /* Hélice ligada à rolagem */
  {
    const sec = $('fim'), hx = $('helice'), N = 18;
    hx.innerHTML = [...Array(N)].map((_, i) => `<img src="img/${M[i % 6][0]}.webp" alt="" loading="lazy" width="640" height="640">`).join('');
    const cs = [...hx.children];
    const gira = () => {
      const W = sec.clientWidth, H = innerHeight, r = sec.getBoundingClientRect();
      if (r.top > H || r.bottom < 0) return;
      const k = parado ? .5 : lim((H * .35 - r.top) / (r.height - H * .65), 0, 1), e = k * k * (3 - 2 * k);
      $('l1').style.transform = parado ? '' : `translateX(${-e * W * .5}px)`;
      $('l2').style.transform = parado ? '' : `translateX(${e * W * .5}px)`;
      const R = Math.min(W * .3, 340), v = Math.min(H / 15, 54), y0 = H * .72 - e * (H * .72 + N * v / 2);
      cs.forEach((el, i) => {
        const a = i * (W < 821 ? .85 : .62) + e * 7, z = Math.cos(a) * R;
        el.style.transform = `translate3d(${Math.sin(a) * R}px,${y0 + i * v}px,${z}px) rotateY(${a}rad) rotateZ(-8deg)`;
        el.style.filter = `brightness(${(.55 + .45 * (z / R + 1) / 2).toFixed(2)})`;
      });
    };
    if (parado) hx.parentElement.style.display = 'none';
    else { addEventListener('scroll', () => requestAnimationFrame(gira), {passive: true}); addEventListener('resize', gira); gira(); }
  }
}
