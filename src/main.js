import '@fontsource/dela-gothic-one';
import '@fontsource/zen-kaku-gothic-new/400.css';
import '@fontsource/zen-kaku-gothic-new/500.css';
import '@fontsource/zen-kaku-gothic-new/700.css';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { ajustarTextosFit } from './motion/fit.js';
import { rodarLoader } from './motion/loader.js';
import { iniciarHero } from './motion/hero.js';
import { iniciarPetalas } from './motion/petalas.js';
import { iniciarFaixas } from './motion/faixas.js';
import { iniciarDia } from './motion/dia.js';
import { iniciarPanorama } from './motion/panorama.js';
import { iniciarCardapio } from './motion/cardapio.js';
import { iniciarMural } from './motion/mural.js';
import { iniciarFecho } from './motion/fecho.js';
import { iniciarSeloCursor } from './motion/fresco.js';

gsap.registerPlugin(ScrollTrigger);

async function boot() {
  await document.fonts.ready;

  ajustarTextosFit();
  window.addEventListener('resize', ajustarTextosFit);

  const lenis = new Lenis({ smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  iniciarPetalas();
  iniciarFaixas();
  iniciarDia(lenis);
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
    lenis.stop();
    await rodarLoader();
    lenis.start();
    iniciarHero(false);
  }
}

boot();
