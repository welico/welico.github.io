const hero = document.querySelector<HTMLElement>('.hero')!;
const canvas = hero.querySelector('canvas')!;
const motion = matchMedia('(min-width: 901px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function revealSections() {
  if (reduced.matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      target.classList.add('revealed');
    }
  });
  document.querySelectorAll('.featured, .featured .card').forEach(el => observer.observe(el));
  reduced.addEventListener('change', () => observer.disconnect(), { once: true });
}

function animateHero() {
  const context = canvas.getContext('2d');
  let visible = false;
  let frame = 0;
  let width = 0, height = 0;
  let pointer: { x: number; y: number } | null = null;
  let previous = 0, driftUntil = 0;
  let scrollDirty = true;
  let colors: string[];
  const dots = Array.from({ length: 80 }, () => ({
    x: Math.random(), y: Math.random(), radius: 1 + Math.random() * 1.6,
    dx: 0, dy: 0, speed: Math.random() * 5 + 3,
  }));

  function resize() {
    if (!visible || document.hidden || !motion.matches) return;
    width = hero.clientWidth;
    height = hero.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context?.setTransform(ratio, 0, 0, ratio, 0, 0);
    scrollDirty = true;
    requestFrame();
  }

  function readColors() {
    const styles = getComputedStyle(hero);
    colors = ['--color-blue-ink', '--color-accent'].map(key => styles.getPropertyValue(key));
    requestFrame();
  }

  function requestFrame() {
    if (!frame && visible && motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function draw(now: number) {
    frame = 0;
    if (scrollDirty) {
      const offset = Math.max(0, -hero.getBoundingClientRect().top);
      hero.style.setProperty('--offset', offset + 'px');
      hero.style.setProperty('--progress', String(Math.min(1, offset / height)));
      scrollDirty = false;
    }
    if (!context) return;
    const dt = Math.min(now - previous, 50) / 1000;
    previous = now;
    const easing = 1 - Math.exp(-7 * dt);
    let moving = now < driftUntil;
    context.clearRect(0, 0, width, height);
    context.globalAlpha = .35;
    dots.forEach((dot, i) => {
      if (now < driftUntil) dot.y = (dot.y + 1 - dot.speed * dt / height) % 1;
      const x = dot.x * width, y = dot.y * height;
      const vx = pointer ? x - pointer.x : 0;
      const vy = pointer ? y - pointer.y : 0;
      const distance = Math.max(1, Math.hypot(vx, vy));
      const force = Math.max(0, 1 - distance / 150) * 46 / distance;
      const dx = vx * force - dot.dx;
      const dy = vy * force - dot.dy;
      dot.dx += dx * easing;
      dot.dy += dy * easing;
      if (Math.abs(dx) + Math.abs(dy) > .1) moving = true;
      context.fillStyle = colors[i % 2];
      context.beginPath();
      context.arc(x + dot.dx, y + dot.dy, dot.radius, 0, Math.PI * 2);
      context.fill();
    });
    if (moving) requestFrame();
  }

  function resetPointer() {
    pointer = null;
    requestFrame();
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    canvas.hidden = !motion.matches;
    if (!motion.matches) {
      hero.style.removeProperty('--offset');
      hero.style.removeProperty('--progress');
    }
    if (!visible || document.hidden || !motion.matches) return;
    driftUntil = performance.now() + 4000;
    resize();
    resetPointer();
  }

  hero.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType !== 'mouse') return;
    const box = canvas.getBoundingClientRect();
    pointer = {
      x: document.documentElement.dir === 'rtl' ? box.right - event.clientX : event.clientX - box.left,
      y: event.clientY - box.top,
    };
    driftUntil = performance.now() + 1200;
    requestFrame();
  });
  hero.addEventListener('pointerleave', resetPointer);
  window.addEventListener('scroll', () => {
    scrollDirty = true;
    resetPointer();
  }, { passive: true });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(hero);
  new ResizeObserver(resize).observe(hero);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new MutationObserver(readColors).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readColors);
  readColors();
}

revealSections();
animateHero();
