import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function iniciarCardapio() {
  const sec = document.getElementById('cardapio');
  const trilho = sec?.querySelector('.cardapio-trilho');
  if (!sec || !trilho) return;

  const distancia = () => Math.max(0, trilho.scrollWidth - window.innerWidth + 80);

  gsap.to(trilho, {
    x: () => -distancia(),
    ease: 'none',
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: () => `+=${distancia() + 300}`,
      pin: true,
      scrub: true,
      invalidateOnRefresh: true
    }
  });
}
