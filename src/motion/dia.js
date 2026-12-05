import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function iniciarDia(lenis) {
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

    if (btnPedir) {
      btnPedir.classList.toggle('contraste', b.dataset.cor === 'tinta');
    }

    blocos.forEach((el, i) => el.classList.toggle('ativo', i === idx));
    pilulas.forEach((el, i) => el.classList.toggle('ativa', i === idx));

    gsap.fromTo(b, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 });

    if (pares[anterior]) {
      gsap.to(pares[anterior], {
        opacity: 0,
        rotation: -14,
        filter: 'blur(6px)',
        duration: 0.4,
        onComplete: () => pares[anterior].classList.remove('ativo')
      });
    }

    if (pares[idx]) {
      pares[idx].classList.add('ativo');
      gsap.fromTo(
        pares[idx],
        { opacity: 0, rotation: 14, filter: 'blur(6px)' },
        { opacity: 1, rotation: 0, filter: 'blur(0px)', duration: 0.5 }
      );
    }
  }

  ScrollTrigger.create({
    trigger: sec,
    start: 'top top',
    end: `+=${blocos.length * 90}%`,
    pin: true,
    scrub: true,
    onUpdate: (self) => {
      const idx = Math.min(blocos.length - 1, Math.floor(self.progress * blocos.length));
      ativarHora(idx);
    }
  });

  pilulas.forEach((btn, i) => {
    btn.addEventListener('click', () => ativarHora(i));
  });
}
