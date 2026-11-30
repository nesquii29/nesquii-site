const hero = document.querySelector('.hero');
const pointerMotion = window.matchMedia(
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
);

let frameId;

hero.addEventListener('pointermove', (event) => {
  if (!pointerMotion.matches || event.pointerType === 'touch') return;

  cancelAnimationFrame(frameId);
  frameId = requestAnimationFrame(() => {
    const bounds = hero.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));

    hero.style.setProperty('--planet-x', `${(0.5 - x) * 32}px`);
    hero.style.setProperty('--planet-y', `${(0.5 - y) * 24}px`);
    hero.style.setProperty('--light-x', `${x * 100}%`);
    hero.style.setProperty('--light-y', `${y * 100}%`);
    hero.classList.add('is-tracking');
  });
});

function resetScene() {
  cancelAnimationFrame(frameId);
  hero.classList.remove('is-tracking');
}

hero.addEventListener('pointerleave', resetScene);
hero.addEventListener('pointercancel', resetScene);
pointerMotion.addEventListener('change', resetScene);
