import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function iniciarFecho() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.from('.comanda-papel', {
    clipPath: 'inset(0 0 100% 0)',
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.comanda-wrapper',
      start: 'top 80%',
      once: true
    }
  });

  gsap.from('.fecho-assinatura span', {
    yPercent: 60,
    scrollTrigger: {
      trigger: '#fecho',
      start: 'center bottom',
      end: 'bottom bottom',
      scrub: true
    }
  });
}
