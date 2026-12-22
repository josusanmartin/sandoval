const video = document.getElementById('hero-video');
const toggle = document.getElementById('hero-video-toggle');
const preference = window.matchMedia('(prefers-reduced-motion: reduce)');

if (video && toggle) {
  video.muted = true;
  toggle.hidden = false;

  function updateControl() {
    const playing = !video.paused && !video.ended;
    toggle.textContent = playing ? 'Pausar vídeo' : 'Reproducir vídeo';
    toggle.setAttribute('aria-label', playing ? 'Pausar vídeo de fondo' : 'Reproducir vídeo de fondo');
  }

  async function play() {
    if (!video.getAttribute('src')) {
      // Phones get a lighter encode of the same clip.
      const small = window.matchMedia('(max-width: 760px)').matches;
      video.src = small ? video.dataset.srcMobile : video.dataset.src;
      video.load();
    }
    try {
      await video.play();
    } catch {
      // Keep the poster visible and allow an explicit user play on browsers
      // that require a gesture, low-power mode or data-saving conditions.
      updateControl();
    }
  }

  video.addEventListener('play', updateControl);
  video.addEventListener('pause', updateControl);
  video.addEventListener('error', () => {
    video.hidden = true;
    toggle.hidden = true;
  });
  toggle.addEventListener('click', () => {
    if (video.paused || video.ended) void play();
    else video.pause();
  });
  preference.addEventListener('change', event => {
    if (event.matches) video.pause();
  });

  updateControl();
  // No source is loaded at all for a reduced-motion visitor, unless they
  // explicitly request playback using the adjacent control.
  if (!preference.matches && !navigator.connection?.saveData) void play();
}
