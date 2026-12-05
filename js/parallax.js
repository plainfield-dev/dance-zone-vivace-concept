/**
 * Dance zone VIVACE — Smooth Mobile & Desktop Parallax + Tempo Progress Bar
 * Enabled on both mobile and desktop for unmistakably fluid scroll motion.
 */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.querySelector('.tempo-progress');
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));

  let ticking = false;

  function update() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // 1. Update 3px top tempo progress bar
    if (progressBar && docHeight > 0) {
      const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    // 2. Clearly perceptible, silky GPU parallax on BOTH mobile and desktop
    if (!prefersReduced) {
      const vh = window.innerHeight;
      const isMobile = window.innerWidth <= 768;
      const factor = isMobile ? 0.28 : 0.42;
      const maxShift = isMobile ? 34 : 58;

      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.12');
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -160 || rect.top > vh + 160) return;
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-maxShift, Math.min(maxShift, centerOffset * speed * -factor));
        el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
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
