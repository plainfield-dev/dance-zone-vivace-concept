/**
 * Dance zone VIVACE — Refined Synthesized Web Audio Tactile Feedback
 * Zero external audio files. Produces ultra-soft, crystalline harp-like tones on interaction.
 * 1-tap mute/unmute toggle in header (respects autoplay policy cleanly).
 */
(() => {
  let ctx = null;
  let enabled = false;

  // Pentatonic crystalline scale (E5, F#5, A5, B5, D6) — airy, modern, silver-like
  const NOTES = [659.25, 739.99, 880.0, 987.77, 1174.66];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.28, gainPeak = 0.042) {
    if (!enabled) return;
    const audio = ensureContext();
    if (!audio) return;

    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const overtone = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const overGain = audio.createGain();
    overGain.gain.setValueAtTime(0.22, now);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(audio.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.02);
    overtone.stop(now + duration + 0.02);
  }

  const api = {
    click() {
      playTone(NOTES[2], 0.16, 0.032);
    },
    chime(index = 0) {
      playTone(NOTES[index % NOTES.length], 0.36, 0.04);
    },
    chord() {
      playTone(NOTES[0], 0.48, 0.03);
      window.setTimeout(() => playTone(NOTES[2], 0.48, 0.028), 65);
      window.setTimeout(() => playTone(NOTES[4], 0.55, 0.024), 130);
    },
    isEnabled() {
      return enabled;
    },
  };

  window.vivaceSound = api;

  document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('sound-toggle');

    function syncButton() {
      if (!toggleBtn) return;
      toggleBtn.classList.toggle('is-on', enabled);
      toggleBtn.setAttribute('aria-pressed', String(enabled));
      const label = toggleBtn.querySelector('.sound-toggle__label');
      if (label) label.textContent = enabled ? 'SOUND ON' : 'SOUND OFF';
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        enabled = !enabled;
        syncButton();
        if (enabled) {
          ensureContext();
          api.chord();
        }
      });
      syncButton();
    }

    // Bind delicate tactile feedback to interactive controls
    document.querySelectorAll('.btn, .mobile-bar__btn, .site-nav__cta').forEach((el, idx) => {
      el.addEventListener('click', () => api.chime(idx));
    });

    document.querySelectorAll('.accordion__trigger').forEach((el, idx) => {
      el.addEventListener('click', () => api.chime(idx + 1));
    });
  });
})();
