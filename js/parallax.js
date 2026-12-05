/**
 * Dance zone VIVACE — Gentle Parallax & Tempo Scroll Progress Hairline
 * Lightweight rAF loop; disabled automatically under prefers-reduced-motion.
 */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.querySelector('.tempo-progress');
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));

  let ticking = false;

  function update() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // 1. Update 2px vermilion tempo progress bar
    if (progressBar && docHeight > 0) {
      const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    // 2. Gentle vertical parallax on editorial photos (desktop / tablet)
    if (!prefersReduced && window.innerWidth > 768) {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.08');
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-42, Math.min(42, centerOffset * speed * -0.25));
        el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
      });
    } else if (parallaxEls.length) {
      parallaxEls.forEach((el) => {
        el.style.transform = '';
      });
    }

    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  document.addEventListener('DOMContentLoaded', update);
})();
