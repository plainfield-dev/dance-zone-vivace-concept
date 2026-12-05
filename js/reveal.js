/**
 * Dance zone VIVACE — Scroll Reveal & Character-by-Character Heading Motion
 * Accessible: preserves original heading text in aria-label and wraps spans with aria-hidden.
 */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function splitHeadingChars() {
    const headings = document.querySelectorAll('.split-chars');
    headings.forEach((el) => {
      if (el.dataset.splitDone) return;
      const rawText = el.textContent.trim();
      el.setAttribute('aria-label', rawText);

      // Walk child nodes so <br> tags are preserved cleanly
      const fragment = document.createDocumentFragment();
      let charIndex = 0;

      Array.from(el.childNodes).forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'BR') {
          fragment.appendChild(document.createElement('br'));
        } else if (node.nodeType === Node.TEXT_NODE) {
          const cleaned = node.textContent.replace(/\s+/g, ' ').trim();
          if (!cleaned) return;
          const chars = Array.from(cleaned);
          chars.forEach((ch) => {
            const wrap = document.createElement('span');
            wrap.className = 'char-wrap';
            wrap.setAttribute('aria-hidden', 'true');

            const span = document.createElement('span');
            span.className = 'char';
            span.style.setProperty('--char-index', String(charIndex++));
            span.textContent = ch === ' ' ? '\u00A0' : ch;

            wrap.appendChild(span);
            fragment.appendChild(wrap);
          });
        }
      });

      el.textContent = '';
      el.appendChild(fragment);
      el.dataset.splitDone = 'true';
    });
  }

  function initReveal() {
    const targets = Array.from(
      document.querySelectorAll('.photo-mask, [data-reveal="fade"], .split-chars, [data-line]')
    );

    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealIfInOrAboveView = () => {
      const vh = window.innerHeight;
      targets.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.96) {
          el.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px 40px 0px',
      }
    );

    targets.forEach((el) => observer.observe(el));
    revealIfInOrAboveView();
    window.addEventListener('scroll', revealIfInOrAboveView, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    splitHeadingChars();
    // Trigger above-the-fold hero headings immediately on next frame
    requestAnimationFrame(() => {
      initReveal();
    });
  });
})();
