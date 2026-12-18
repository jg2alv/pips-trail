import { createRenderer, WIDTH, HEIGHT } from './renderer.js';

// A câmera mantém Pip na primeira pedra, junto aos balões da atividade.
function frame(width, height) {
  const portrait = matchMedia('(max-aspect-ratio: 4/5)').matches;
  const zoom = portrait ? 1.15 : 1;
  const scale = Math.max(width / WIDTH, (zoom * height) / HEIGHT);
  const worldW = width / scale;
  const worldH = height / scale;
  return {
    worldW,
    worldH,
    ox: (WIDTH - worldW) * (portrait ? 0.12 : 0.216),
    oy: (HEIGHT - worldH) * (portrait ? 0.48 : 0.555)
  };
}

export function startCrossing(canvas) {
  const context = canvas.getContext('2d', { alpha: false });
  if (!context) return;
  const renderer = createRenderer(context);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let viewport,
    request,
    last,
    elapsed = 0;

  function animate(now) {
    request = requestAnimationFrame(animate);
    // 30 quadros por segundo bastam para as variações suaves da correnteza.
    const dt = now - last;
    if (dt < 1000 / 30 - 1) return;
    last = now;
    elapsed += Math.min(dt, 100) / 1000;
    renderer.draw(viewport, elapsed);
  }

  function refresh() {
    cancelAnimationFrame(request);
    if (document.hidden || !viewport) return;
    renderer.draw(viewport, reduced.matches ? 0 : elapsed);
    if (!reduced.matches) {
      last = performance.now();
      request = requestAnimationFrame(animate);
    }
  }

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2, 2160 / width, 1700 / height);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    viewport = frame(width, height);
    refresh();
  }

  reduced.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  new ResizeObserver(resize).observe(canvas);
}
