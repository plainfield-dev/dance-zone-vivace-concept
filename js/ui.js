/**
 * Dance zone VIVACE — Opening Sequence, Page-Transition Veil,
 * Header Scroll State, Mobile Drawer & FAQ Accordion
 */
(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const header = document.querySelector('.site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerClose = document.getElementById('drawer-close');
    const drawerLinks = document.querySelectorAll('.mobile-drawer__link');

    // ------------------------------------------------------------------
    // 1. Theatrical Opening Curtain Sequence (~1.8s, skippable)
    // ------------------------------------------------------------------
    const opening = document.getElementById('opening-curtain');
    const openingCount = document.getElementById('opening-bpm');
    const openingSkip = document.getElementById('opening-skip');

    function dismissOpening() {
      if (!opening || opening.classList.contains('is-done')) return;
      opening.classList.add('is-leaving');
      window.setTimeout(() => {
        opening.classList.add('is-done');
        opening.setAttribute('aria-hidden', 'true');
      }, 850);
    }

    if (opening) {
      if (prefersReduced) {
        opening.classList.add('is-done');
        opening.setAttribute('aria-hidden', 'true');
      } else {
        const duration = 1450;
        const start = performance.now();

        function animateCounter(now) {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          if (openingCount) {
            openingCount.textContent = String(Math.round(eased * 128)).padStart(3, '0');
          }
          if (t < 1 && !opening.classList.contains('is-leaving')) {
            window.requestAnimationFrame(animateCounter);
          } else {
            window.setTimeout(dismissOpening, 260);
          }
        }
        window.requestAnimationFrame(animateCounter);

        if (openingSkip) {
          openingSkip.addEventListener('click', dismissOpening);
        }
        // Failsafe dismiss so opening never blocks
        window.setTimeout(dismissOpening, 2400);
      }
    }

    // ------------------------------------------------------------------
    // 2. Smooth Mortex-Silver Page-Transition Veil on Anchor Navigation
    // ------------------------------------------------------------------
    const veil = document.getElementById('transition-veil');

    function navigateWithVeil(hash) {
      const target = document.querySelector(hash);
      if (!target) return;

      if (prefersReduced || !veil) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      if (window.vivaceSound) window.vivaceSound.click();
      veil.classList.add('is-active');
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'instant' });
        veil.classList.remove('is-active');
      }, 320);
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || href === '#main-content') return;
      link.addEventListener('click', (e) => {
        if (!document.querySelector(href)) return;
        e.preventDefault();
        setDrawer(false);
        navigateWithVeil(href);
      });
    });

    // ------------------------------------------------------------------
    // 3. Header Scroll Appearance
    // ------------------------------------------------------------------
    function syncHeader() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 48);
    }
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();

    // ------------------------------------------------------------------
    // 4. Accessible Mobile Drawer
    // ------------------------------------------------------------------
    function setDrawer(open) {
      if (!drawer || !menuToggle) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      menuToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        const isOpen = drawer && drawer.classList.contains('is-open');
        setDrawer(!isOpen);
        if (window.vivaceSound) window.vivaceSound.click();
      });
    }

    if (drawerClose) {
      drawerClose.addEventListener('click', () => setDrawer(false));
    }

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });

    // ------------------------------------------------------------------
    // 5. Smooth Hairline FAQ Accordion
    // ------------------------------------------------------------------
    const triggers = document.querySelectorAll('.accordion__trigger');
    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        triggers.forEach((other) => {
          if (other !== trigger) {
            other.setAttribute('aria-expanded', 'false');
            const otherId = other.getAttribute('aria-controls');
            const otherPanel = otherId ? document.getElementById(otherId) : null;
            if (otherPanel) otherPanel.classList.remove('is-open');
          }
        });

        trigger.setAttribute('aria-expanded', String(!expanded));
        panel.classList.toggle('is-open', !expanded);
      });
    });
  });
})();
