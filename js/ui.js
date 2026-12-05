/**
 * Dance zone VIVACE — Header Scroll State, Mobile Drawer & FAQ Accordion
 */
(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerClose = document.getElementById('drawer-close');
    const drawerLinks = document.querySelectorAll('.mobile-drawer__link');

    // 1. Header scroll appearance
    function syncHeader() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 48);
    }
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();

    // 2. Accessible Mobile Drawer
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

    // 3. Smooth Hairline FAQ Accordion
    const triggers = document.querySelectorAll('.accordion__trigger');
    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        // Close siblings for calm visual focus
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
