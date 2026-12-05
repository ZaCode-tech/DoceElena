import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function iniciarMural() {
  const cards = document.querySelectorAll('.polaroid');
  let zTop = 10;

  gsap.from(cards, {
    y: -90,
    opacity: 0,
    stagger: 0.08,
    duration: 0.65,
    ease: 'back.out(1.4)',
    scrollTrigger: {
      trigger: '#mural',
      start: 'top 75%',
      once: true
    }
  });

  cards.forEach((card) => {
    let arrastando = false;
    let sx = 0, sy = 0, cx = 0, cy = 0;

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
      const novoGiro = (Math.random() - 0.5) * 12;
      gsap.to(card, { rotation: novoGiro, duration: 0.3 });
    });
  });
}
