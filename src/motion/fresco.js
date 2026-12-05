export function iniciarSeloCursor() {
  const selo = document.getElementById('selo-cursor');
  if (!selo) return;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    selo.style.left = `${e.clientX}px`;
    selo.style.top = `${e.clientY}px`;
    const sobreAlvo = e.target.closest('[data-selo]');
    selo.classList.toggle('visivel', Boolean(sobreAlvo));
  });
}
