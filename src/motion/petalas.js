export function iniciarPetalas() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const camadas = [
    { id: 'canvas-tras', qtd: 24, tam: 6, vel: 0.6, cor: '#D98CA6' },
    { id: 'canvas-meio', qtd: 16, tam: 9, vel: 1.1, cor: '#D99B52' },
    { id: 'canvas-frente', qtd: 10, tam: 12, vel: 1.8, cor: '#FFF7FA' }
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
