gsap.registerPlugin(ScrollTrigger);

function ajustarTextosFit() {
  document.querySelectorAll('[data-fit]').forEach((el) => {
    const pai = el.parentElement;
    if (!pai) return;
    el.style.fontSize = '100px';
    const larguraAlvo = pai.clientWidth * 0.92;
    const larguraAtual = el.scrollWidth || 1;
    const novoTamanho = Math.floor((larguraAlvo / larguraAtual) * 100);
    el.style.fontSize = `${Math.max(34, novoTamanho)}px`;
  });
}

function rodarLoader() {
  return new Promise((resolve) => {
    const loader = document.getElementById('loader');
    if (!loader) return resolve();

    const passos = loader.querySelectorAll('[data-passo]');
    const legendas = loader.querySelectorAll('.legenda span');
    const tl = gsap.timeline();

    passos.forEach((el, i) => {
      const jeito = el.dataset.jeito;
      const fromVars = { opacity: 0 };
      if (jeito === 'sobe') fromVars.y = 40;
      if (jeito === 'cai' || jeito === 'desce') fromVars.y = -45;
      if (jeito === 'estala') fromVars.scale = 0.3;

      tl.fromTo(
        el,
        fromVars,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: 'back.out(1.7)',
          onStart: () => {
            legendas.forEach((l, idx) => {
              l.style.display = idx === i ? 'inline' : 'none';
            });
          }
        },
        i * 0.48
      );
    });

    tl.to(loader, {
      yPercent: -105,
      duration: 0.7,
      ease: 'power3.inOut',
      delay: 0.35,
      onComplete: () => {
        loader.remove();
        resolve();
      }
    });
  });
}

function iniciarHero(imediato) {
  const letras = document.querySelectorAll('.hero-titulo span');
  const prato = document.querySelector('.recorte-prato');
  const etiqueta = document.querySelector('.etiqueta-inclinada');
  const selo = document.querySelector('.selo-giratorio');

  if (!imediato) {
    gsap.from(letras, {
      yPercent: 110,
      opacity: 0,
      stagger: 0.04,
      duration: 0.6,
      ease: 'back.out(1.5)'
    });

    if (prato) {
      gsap.from(prato, {
        y: -140,
        rotation: -35,
        opacity: 0,
        duration: 0.85,
        ease: 'elastic.out(1, 0.6)',
        delay: 0.18
      });
    }

    gsap.from([etiqueta, selo], {
      scale: 0,
      duration: 0.5,
      stagger: 0.12,
      ease: 'back.out(2)',
      delay: 0.4
    });
  }

  document.querySelectorAll('[data-speed]').forEach((item) => {
    const speed = parseFloat(item.dataset.speed || '0');
    gsap.to(item, {
      y: () => speed * 260,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  });

  document.querySelectorAll('[data-arrasta]').forEach((el) => {
    let arrastando = false, startX = 0, startY = 0, curX = 0, curY = 0, velX = 0, velY = 0, lastX = 0, lastY = 0;
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      arrastando = true;
      el.setPointerCapture(e.pointerId);
      startX = e.clientX - curX;
      startY = e.clientY - curY;
      lastX = e.clientX;
      lastY = e.clientY;
      gsap.to(el, { scale: 1.08, duration: 0.15 });
    });
    el.addEventListener('pointermove', (e) => {
      if (!arrastando) return;
      velX = e.clientX - lastX;
      velY = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      curX = e.clientX - startX;
      curY = e.clientY - startY;
      gsap.set(el, { x: curX, y: curY });
    });
    el.addEventListener('pointerup', () => {
      if (!arrastando) return;
      arrastando = false;
      curX += velX * 5;
      curY += velY * 5;
      gsap.to(el, { x: curX, y: curY, scale: 1, duration: 0.6, ease: 'power3.out' });
    });
  });
}

function iniciarPetalas() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const camadas = [
    { id: 'canvas-tras', qtd: 20, tam: 6, vel: 0.6, cor: '#D98CA6' },
    { id: 'canvas-meio', qtd: 14, tam: 9, vel: 1.1, cor: '#D99B52' },
    { id: 'canvas-frente', qtd: 8, tam: 12, vel: 1.8, cor: '#FFF7FA' }
  ];
  const isMobile = window.innerWidth < 768;

  camadas.forEach((cfg) => {
    const canvas = document.getElementById(cfg.id);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const total = isMobile ? Math.ceil(cfg.qtd / 2) : cfg.qtd;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particulas = Array.from({ length: total }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      ang: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.06,
      vy: cfg.vel + Math.random() * 0.7
    }));

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = cfg.cor;
      particulas.forEach((p) => {
        p.y += p.vy;
        p.ang += p.spin;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.ang);
        ctx.fillRect(-cfg.tam / 2, -cfg.tam / 4, cfg.tam, cfg.tam / 2);
        ctx.restore();
      });
      requestAnimationFrame(loop);
    }
    loop();
  });
}

function iniciarFaixas() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.faixa-trilho').forEach((trilho) => {
    const base = trilho.querySelector('.faixa-conteudo');
    if (!base) return;
    const dir = Number(trilho.dataset.dir || 1);
    for (let i = 0; i < 4; i++) trilho.appendChild(base.cloneNode(true));
    const largura = base.offsetWidth;
    gsap.fromTo(
      trilho.querySelectorAll('.faixa-conteudo'),
      { x: dir > 0 ? 0 : -largura },
      { x: dir > 0 ? -largura : 0, duration: 18, ease: 'none', repeat: -1 }
    );
  });
}

function iniciarDia() {
  const sec = document.getElementById('dia');
  if (!sec) return;
  const blocos = [...sec.querySelectorAll('.dia-bloco')];
  const pilulas = [...sec.querySelectorAll('.pilula-hora')];
  const pares = [...sec.querySelectorAll('.dia-fotos-par')];
  const btnPedir = document.querySelector('.btn-pedir');
  let atual = 0;

  const mapaCores = {
    fria: 'var(--cor-fria)',
    papel: 'var(--cor-papel)',
    acento: 'var(--cor-acento)',
    tinta: 'var(--cor-tinta)'
  };

  function ativarHora(idx) {
    if (idx === atual || !blocos[idx]) return;
    const anterior = atual;
    atual = idx;
    const b = blocos[idx];
    sec.style.backgroundColor = mapaCores[b.dataset.cor] || 'var(--cor-fria)';
    sec.style.color = mapaCores[b.dataset.texto] || 'var(--cor-papel)';
    if (btnPedir) btnPedir.classList.toggle('contraste', b.dataset.cor === 'tinta');

    blocos.forEach((el, i) => el.classList.toggle('ativo', i === idx));
    pilulas.forEach((el, i) => el.classList.toggle('ativa', i === idx));
    gsap.fromTo(b, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });

    if (pares[anterior]) {
      gsap.to(pares[anterior], {
        opacity: 0,
        rotation: -12,
        duration: 0.35,
        onComplete: () => pares[anterior].classList.remove('ativo')
      });
    }
    if (pares[idx]) {
      pares[idx].classList.add('ativo');
      gsap.fromTo(pares[idx], { opacity: 0, rotation: 12 }, { opacity: 1, rotation: 0, duration: 0.45 });
    }
  }

  ScrollTrigger.create({
    trigger: sec,
    start: 'top top',
    end: `+=${blocos.length * 85}%`,
    pin: true,
    scrub: true,
    onUpdate: (self) => {
      const idx = Math.min(blocos.length - 1, Math.floor(self.progress * blocos.length));
      ativarHora(idx);
    }
  });

  pilulas.forEach((btn, i) => btn.addEventListener('click', () => ativarHora(i)));
}

function iniciarPanorama() {
  const sec = document.getElementById('panorama');
  const faixa = sec?.querySelector('.panorama-faixa');
  if (!sec || !faixa) return;
  const distancia = () => faixa.scrollWidth - window.innerWidth;
  gsap.to(faixa, {
    x: () => -distancia(),
    ease: 'none',
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: () => `+=${distancia()}`,
      pin: true,
      scrub: true,
      invalidateOnRefresh: true
    }
  });
}

function iniciarCardapio() {
  const sec = document.getElementById('cardapio');
  const trilho = sec?.querySelector('.cardapio-trilho');
  if (!sec || !trilho) return;
  const distancia = () => Math.max(0, trilho.scrollWidth - window.innerWidth + 60);
  gsap.to(trilho, {
    x: () => -distancia(),
    ease: 'none',
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: () => `+=${distancia() + 240}`,
      pin: true,
      scrub: true,
      invalidateOnRefresh: true
    }
  });
}

function iniciarMural() {
  const cards = document.querySelectorAll('.polaroid');
  let zTop = 10;
  gsap.from(cards, {
    y: -70,
    opacity: 0,
    stagger: 0.08,
    duration: 0.6,
    ease: 'back.out(1.4)',
    scrollTrigger: { trigger: '#mural', start: 'top 78%', once: true }
  });

  cards.forEach((card) => {
    let arrastando = false, sx = 0, sy = 0, cx = 0, cy = 0;
    card.addEventListener('pointerdown', (e) => {
      if (window.innerWidth <= 780) return;
      arrastando = true;
      card.setPointerCapture(e.pointerId);
      card.style.zIndex = ++zTop;
      sx = e.clientX - cx;
      sy = e.clientY - cy;
    });
    card.addEventListener('pointermove', (e) => {
      if (!arrastando) return;
      cx = e.clientX - sx;
      cy = e.clientY - sy;
      gsap.set(card, { x: cx, y: cy });
    });
    card.addEventListener('pointerup', () => {
      if (!arrastando) return;
      arrastando = false;
      gsap.to(card, { rotation: (Math.random() - 0.5) * 12, duration: 0.3 });
    });
  });
}

function iniciarFecho() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.from('.comanda-papel', {
    clipPath: 'inset(0 0 100% 0)',
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.comanda-wrapper', start: 'top 82%', once: true }
  });
}

function iniciarSeloCursor() {
  const selo = document.getElementById('selo-cursor');
  if (!selo) return;
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    selo.style.left = `${e.clientX}px`;
    selo.style.top = `${e.clientY}px`;
    selo.classList.toggle('visivel', Boolean(e.target.closest('[data-selo]')));
  });
}

window.addEventListener('DOMContentLoaded', async () => {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  ajustarTextosFit();
  window.addEventListener('resize', ajustarTextosFit);

  iniciarPetalas();
  iniciarFaixas();
  iniciarDia();
  iniciarPanorama();
  iniciarCardapio();
  iniciarMural();
  iniciarFecho();
  iniciarSeloCursor();

  const semLoader = document.documentElement.classList.contains('sem-loader') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (semLoader) {
    iniciarHero(true);
  } else {
    document.body.style.overflow = 'hidden';
    await rodarLoader();
    document.body.style.overflow = '';
    iniciarHero(false);
  }
});
