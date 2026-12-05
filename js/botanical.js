/**
 * Dance zone VIVACE — Ambient Floating Botanical Petals & Leaves
 * Lightweight 60fps Canvas rendering translucent white petals, cool silver mist blossoms,
 * and eucalyptus sage leaves drifting gracefully with gentle breeze & scroll response.
 */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const canvas = document.getElementById('botanical-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let rafId = null;
  let lastScrollY = window.scrollY;
  let scrollBoost = 0;

  // Palette: crisp white petals, cool silver mist, soft botanical eucalyptus (Zero Gold)
  const PALETTE = [
    { fill: 'rgba(255, 255, 255, 0.62)', stroke: 'rgba(210, 218, 220, 0.45)', type: 'petal' },
    { fill: 'rgba(225, 231, 233, 0.56)', stroke: 'rgba(162, 170, 172, 0.4)', type: 'petal' },
    { fill: 'rgba(140, 179, 157, 0.46)', stroke: 'rgba(59, 91, 74, 0.35)', type: 'leaf' },
    { fill: 'rgba(84, 120, 100, 0.36)', stroke: 'rgba(59, 91, 74, 0.3)', type: 'leaf' },
  ];

  function createParticle(randomY = true) {
    const style = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    const isMobile = width <= 768;
    const baseSize = isMobile ? 6 + Math.random() * 7 : 7 + Math.random() * 10;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -24 - Math.random() * 60,
      size: baseSize,
      vx: -0.18 + Math.random() * 0.48,
      vy: 0.32 + Math.random() * 0.58,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.016,
      swayAmp: 0.35 + Math.random() * 0.65,
      swayFreq: 0.006 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      tilt: Math.random() * Math.PI,
      tiltSpeed: 0.012 + Math.random() * 0.018,
      style,
    };
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = width <= 768 ? 16 : 24;
    if (particles.length !== targetCount) {
      particles = Array.from({ length: targetCount }, () => createParticle(true));
    }
  }

  function drawPetal(p) {
    const s = p.size;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.7);
    ctx.bezierCurveTo(s * 0.65, -s * 0.5, s * 0.72, s * 0.45, 0, s * 0.85);
    ctx.bezierCurveTo(-s * 0.72, s * 0.45, -s * 0.65, -s * 0.5, 0, -s * 0.7);
    ctx.closePath();
    ctx.fillStyle = p.style.fill;
    ctx.fill();
    ctx.strokeStyle = p.style.stroke;
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  function drawLeaf(p) {
    const s = p.size;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.quadraticCurveTo(s * 0.58, -s * 0.2, 0, s);
    ctx.quadraticCurveTo(-s * 0.58, -s * 0.2, 0, -s);
    ctx.closePath();
    ctx.fillStyle = p.style.fill;
    ctx.fill();
    ctx.strokeStyle = p.style.stroke;
    ctx.lineWidth = 0.75;
    ctx.stroke();

    // Fine central vein
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.78);
    ctx.lineTo(0, s * 0.78);
    ctx.stroke();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Decay scroll breeze smoothly
    scrollBoost *= 0.92;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += p.swayFreq;
      p.angle += p.spin;
      p.tilt += p.tiltSpeed;

      p.x += p.vx + Math.sin(p.phase) * p.swayAmp;
      p.y += p.vy + scrollBoost * 0.22;

      if (p.y > height + 36) {
        particles[i] = createParticle(false);
        continue;
      }
      if (p.x > width + 36) p.x = -24;
      if (p.x < -36) p.x = width + 24;

      const scaleY = 0.55 + Math.abs(Math.cos(p.tilt)) * 0.45;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(1, scaleY);

      if (p.style.type === 'leaf') {
        drawLeaf(p);
      } else {
        drawPetal(p);
      }
      ctx.restore();
    }

    rafId = window.requestAnimationFrame(render);
  }

  window.addEventListener(
    'scroll',
    () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(10, scrollBoost + dy * 0.045);
    },
    { passive: true }
  );

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = window.requestAnimationFrame(render);
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    resize();
    rafId = window.requestAnimationFrame(render);
  });
})();
