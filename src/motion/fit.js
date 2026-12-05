export function ajustarTextosFit() {
  document.querySelectorAll('[data-fit]').forEach((el) => {
    const pai = el.parentElement;
    if (!pai) return;
    el.style.fontSize = '100px';
    const larguraAlvo = pai.clientWidth * 0.94;
    const larguraAtual = el.scrollWidth || 1;
    const novoTamanho = Math.floor((larguraAlvo / larguraAtual) * 100);
    el.style.fontSize = `${Math.max(36, novoTamanho)}px`;
  });
}
