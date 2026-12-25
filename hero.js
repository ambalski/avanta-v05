(() => {
  'use strict';
  const hero = document.querySelector('.home-hero');
  const stage = hero.querySelector('#avanta-diagram-stage');
  const waves = hero.querySelector('#avanta-waves');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0;

  function reset() {
    cancelAnimationFrame(frame);
    frame = x = y = targetX = targetY = 0;
    stage.style.removeProperty('transform');
    waves.style.removeProperty('transform');
  }

  function tick() {
    frame = 0;
    x += (targetX - x) * 0.065;
    y += (targetY - y) * 0.065;
    const settled = Math.max(Math.abs(targetX - x), Math.abs(targetY - y)) < 0.001;
    if (settled && !targetX && !targetY) return reset();
    stage.style.transform = `translate3d(${x * 9}px,${y * 7}px,0) rotateX(${-y * 2}deg) rotateY(${x * 2.4}deg)`;
    waves.style.transform = `translate3d(${-x * 9 * .45}px,${-y * 7 * .45}px,0)`;
    if (!settled) frame = requestAnimationFrame(tick);
  }

  function moveTo(px, py) {
    if (reduced.matches) return;
    targetX = px;
    targetY = py;
    if (!frame) frame = requestAnimationFrame(tick);
  }

  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reduced.matches) return;
    const rect = hero.getBoundingClientRect();
    moveTo(2 * (event.clientX - rect.left) / rect.width - 1,
           2 * (event.clientY - rect.top) / rect.height - 1);
  }, {passive: true});
  hero.addEventListener('pointerleave', () => moveTo(0, 0));
  hero.addEventListener('pointercancel', reset);
  reduced.addEventListener('change', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('pagehide', reset);
})();
