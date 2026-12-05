import gsap from 'gsap';

export function iniciarFaixas() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.faixa-trilho').forEach((trilho) => {
    const base = trilho.querySelector('.faixa-conteudo');
    if (!base) return;

    const dir = Number(trilho.dataset.dir || 1);
    for (let i = 0; i < 4; i++) {
      trilho.appendChild(base.cloneNode(true));
    }

    const largura = base.offsetWidth;
    gsap.fromTo(
      trilho.querySelectorAll('.faixa-conteudo'),
      { x: dir > 0 ? 0 : -largura },
      {
        x: dir > 0 ? -largura : 0,
        duration: 18,
        ease: 'none',
        repeat: -1
      }
    );
  });
}
