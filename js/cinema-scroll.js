/**
 * Dance zone VIVACE — Apple-Style Sticky Scroll-Driven Cinema & Horizontal Kinetic Filmstrip
 * Smoothly interpolates scroll progress (0 -> 1) across a pinned 4-Act cinematic story
 * and drives horizontal kinetic gallery motion with velocity skew.
 */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(v, min = 0, max = 1) {
    return Math.min(max, Math.max(min, v));
  }

  function rangeProgress(p, start, end) {
    return clamp((p - start) / Math.max(0.0001, end - start), 0, 1);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const cinemaSection = document.getElementById('cinema-story');
    const acts = cinemaSection ? Array.from(cinemaSection.querySelectorAll('.cinema-act')) : [];
    const dots = cinemaSection ? Array.from(cinemaSection.querySelectorAll('.cinema-nav__dot')) : [];
    const progressFill = cinemaSection ? cinemaSection.querySelector('.cinema-progress__fill') : null;
    const bpmReadout = cinemaSection ? cinemaSection.querySelector('[data-cinema-bpm]') : null;
    const kineticWord = cinemaSection ? cinemaSection.querySelector('.cinema-kinetic-word') : null;

    // Horizontal Kinetic Filmstrip (Desktop scroll-driven track)
    const filmstripSection = document.getElementById('filmstrip-gallery');
    const filmstripTrack = filmstripSection ? filmstripSection.querySelector('.filmstrip__track') : null;
    const filmstripBgType = filmstripSection ? filmstripSection.querySelector('.filmstrip__bg-type') : null;

    if (prefersReduced) {
      if (acts[0]) acts[0].classList.add('is-active');
      return;
    }

    let currentP = 0;
    let targetP = 0;
    let currentFilmP = 0;
    let targetFilmP = 0;
    let lastActIndex = -1;
    let rafId = null;

    function computeTargets() {
      if (cinemaSection) {
        const rect = cinemaSection.getBoundingClientRect();
        const total = Math.max(1, cinemaSection.offsetHeight - window.innerHeight);
        targetP = clamp(-rect.top / total, 0, 1);
      }

      if (filmstripSection && filmstripTrack && window.innerWidth > 768) {
        const rect = filmstripSection.getBoundingClientRect();
        const total = Math.max(1, filmstripSection.offsetHeight - window.innerHeight);
        targetFilmP = clamp(-rect.top / total, 0, 1);
      }
    }

    function applyCinema(p) {
      if (!cinemaSection || acts.length < 4) return;

      // Update vertical progress bar & live tempo counter (88 -> 128 vivace)
      if (progressFill) {
        progressFill.style.transform = `scaleY(${p.toFixed(4)})`;
      }
      if (bpmReadout) {
        const bpm = Math.round(88 + p * 40);
        bpmReadout.textContent = String(bpm);
      }
      if (kineticWord) {
        const shiftX = (0.5 - p) * 28;
        kineticWord.style.transform = `translate3d(${shiftX.toFixed(2)}%, -50%, 0)`;
      }

      // Determine active act (0..3)
      const actIndex = Math.min(3, Math.floor(p * 4));
      if (actIndex !== lastActIndex) {
        lastActIndex = actIndex;
        dots.forEach((dot, idx) => {
          dot.classList.toggle('is-active', idx === actIndex);
        });
      }

      // Continuous per-act 3D zoom, rotation & iris choreography (Apple-style)
      const bounds = [
        [0.0, 0.25],
        [0.25, 0.50],
        [0.50, 0.75],
        [0.75, 1.0],
      ];

      acts.forEach((act, idx) => {
        const [s, e] = bounds[idx];
        const local = rangeProgress(p, s, e);

        // Smooth fade-in and fade-out overlap between acts
        const enter = idx === 0 ? 1 : rangeProgress(p, s - 0.05, s + 0.07);
        const exit = idx === 3 ? 1 : 1 - rangeProgress(p, e - 0.05, e + 0.05);
        const opacity = clamp(Math.min(enter, exit), 0, 1);

        act.style.opacity = opacity.toFixed(3);
        act.style.pointerEvents = opacity > 0.35 ? 'auto' : 'none';

        const frame = act.querySelector('.cinema-act__frame');
        const text = act.querySelector('.cinema-act__copy');

        if (frame) {
          if (idx === 0) {
            // Act I: Botanical Mortex approaches gently in 3D space
            const scale = 0.88 + local * 0.16;
            const rotY = -6 + local * 8;
            frame.style.transform = `perspective(1200px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg)`;
          } else if (idx === 1) {
            // Act II: Dance shoes step into focus with subtle twist & zoom-out settle
            const scale = 1.24 - local * 0.2;
            const rot = -3.5 + local * 3.5;
            frame.style.transform = `perspective(1200px) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
          } else if (idx === 2) {
            // Act III: Dual-frame 3D depth orbit
            const scale = 0.92 + local * 0.14;
            const rotY = 7 - local * 12;
            frame.style.transform = `perspective(1200px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg)`;
          } else if (idx === 3) {
            // Act IV: Framed 3D window expands to full-bleed studio panorama
            const scale = 0.76 + local * 0.26;
            const radius = Math.max(0, Math.round((1 - local * 1.25) * 28));
            frame.style.transform = `scale(${scale.toFixed(3)})`;
            frame.style.borderRadius = `${radius}px`;
          }
        }

        if (text) {
          const ty = (1 - enter) * 34 - (1 - exit) * 28;
          text.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        }
      });
    }

    function applyFilmstrip(fp) {
      if (!filmstripTrack) return;
      if (window.innerWidth <= 768) {
        filmstripTrack.style.transform = '';
        return;
      }
      const maxX = Math.max(0, filmstripTrack.scrollWidth - window.innerWidth + 120);
      const tx = -fp * maxX;
      const velocity = (targetFilmP - currentFilmP) * 18;
      const skew = clamp(velocity, -4.5, 4.5);
      filmstripTrack.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;

      if (filmstripBgType) {
        const bgShift = (fp - 0.5) * 24;
        filmstripBgType.style.transform = `translate3d(${bgShift.toFixed(2)}%, -50%, 0)`;
      }
    }

    function tick() {
      computeTargets();
      currentP += (targetP - currentP) * 0.12;
      currentFilmP += (targetFilmP - currentFilmP) * 0.11;

      applyCinema(currentP);
      applyFilmstrip(currentFilmP);

      rafId = window.requestAnimationFrame(tick);
    }

    // Allow clicking chapter dots to glide straight to that act
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        if (!cinemaSection) return;
        const total = Math.max(1, cinemaSection.offsetHeight - window.innerHeight);
        const top = cinemaSection.offsetTop + (idx * 0.25 + 0.06) * total;
        window.scrollTo({ top, behavior: 'smooth' });
        if (window.vivaceSound) window.vivaceSound.chime(idx);
      });
    });

    rafId = window.requestAnimationFrame(tick);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    });
  });
})();
