import gsap from 'gsap';

export function rodarLoader() {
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
          duration: 0.45,
          ease: 'back.out(1.7)',
          onStart: () => {
            legendas.forEach((l, idx) => {
              l.style.display = idx === i ? 'inline' : 'none';
            });
          }
        },
        i * 0.55
      );
    });

    tl.to(loader, {
      yPercent: -105,
      duration: 0.75,
      ease: 'power3.inOut',
      delay: 0.4,
      onComplete: () => {
        loader.remove();
        resolve();
      }
    });
  });
}
