import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function iniciarHero(imediato = false) {
  const letras = document.querySelectorAll('.hero-titulo span');
  const prato = document.querySelector('.recorte-prato');
  const etiqueta = document.querySelector('.etiqueta-inclinada');
  const selo = document.querySelector('.selo-giratorio');

  if (!imediato) {
    gsap.from(letras, {
      yPercent: 110,
      opacity: 0,
      stagger: 0.04,
      duration: 0.65,
      ease: 'back.out(1.5)'
    });

    if (prato) {
      gsap.from(prato, {
        y: -160,
        rotation: -40,
        opacity: 0,
        duration: 0.9,
        ease: 'elastic.out(1, 0.6)',
        delay: 0.2
      });
    }

    gsap.from([etiqueta, selo], {
      scale: 0,
      duration: 0.5,
      stagger: 0.12,
      ease: 'back.out(2)',
      delay: 0.45
    });
  }

  document.querySelectorAll('[data-speed]').forEach((item) => {
    const speed = parseFloat(item.dataset.speed || '0');
    gsap.to(item, {
      y: () => speed * 320,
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
    let arrastando = false;
    let startX = 0, startY = 0;
    let curX = 0, curY = 0;
    let velX = 0, velY = 0;
    let lastX = 0, lastY = 0;

    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      arrastando = true;
      el.setPointerCapture(e.pointerId);
      startX = e.clientX - curX;
      startY = e.clientY - curY;
      lastX = e.clientX;
      lastY = e.clientY;
      el.style.cursor = 'grabbing';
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
      el.style.cursor = 'grab';
      curX += velX * 5;
      curY += velY * 5;
      gsap.to(el, {
        x: curX,
        y: curY,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out'
      });
    });
  });
}
