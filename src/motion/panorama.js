import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function iniciarPanorama() {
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
