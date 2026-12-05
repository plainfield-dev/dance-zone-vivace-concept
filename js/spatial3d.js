/**
 * Dance zone VIVACE — 3D Spatial Tilt Cards, Magnetic Tactile Buttons & Custom Silver Cursor
 */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  document.addEventListener('DOMContentLoaded', () => {
    // 1. 3D Perspective Tilt with Specular Silver Glare (Desktop fine pointer)
    if (!prefersReduced && isFinePointer) {
      const tiltCards = document.querySelectorAll('[data-tilt]');
      tiltCards.forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          const rx = (e.clientX - rect.left) / rect.width - 0.5;
          const ry = (e.clientY - rect.top) / rect.height - 0.5;
          const rotY = (rx * 11).toFixed(2);
          const rotX = (-ry * 10).toFixed(2);
          card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
          card.style.setProperty('--glare-x', `${((rx + 0.5) * 100).toFixed(1)}%`);
          card.style.setProperty('--glare-y', `${((ry + 0.5) * 100).toFixed(1)}%`);
        });

        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
        });
      });

      // 2. Magnetic Tactile Buttons
      const magnets = document.querySelectorAll('.btn, .site-nav__cta, .sound-toggle');
      magnets.forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        btn.addEventListener('pointerleave', () => {
          btn.style.transform = '';
        });
      });

      // 3. Delicate Silver Ring Custom Cursor
      const cursor = document.getElementById('silver-cursor');
      if (cursor) {
        let cx = -100;
        let cy = -100;
        let tx = -100;
        let ty = -100;

        window.addEventListener(
          'pointermove',
          (e) => {
            tx = e.clientX;
            ty = e.clientY;
            cursor.classList.add('is-active');
          },
          { passive: true }
        );

        document.addEventListener('pointerleave', () => {
          cursor.classList.remove('is-active');
        });

        document.querySelectorAll('a, button, [data-tilt]').forEach((el) => {
          el.addEventListener('pointerenter', () => cursor.classList.add('is-hover'));
          el.addEventListener('pointerleave', () => cursor.classList.remove('is-hover'));
        });

        function renderCursor() {
          cx += (tx - cx) * 0.18;
          cy += (ty - cy) * 0.18;
          cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
          window.requestAnimationFrame(renderCursor);
        }
        window.requestAnimationFrame(renderCursor);
      }
    }

    // 4. Tactile Press Ripple on All Interactive Buttons (Mobile & Desktop)
    document.querySelectorAll('.btn, .mobile-bar__btn, .accordion__trigger').forEach((el) => {
      el.addEventListener('pointerdown', (e) => {
        const rect = el.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'tactile-ripple';
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        el.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 650);
      });
    });
  });
})();
