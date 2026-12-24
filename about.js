// Fade / slide in each piece as it scrolls into view.
// It starts when the piece is just inside the bottom of the screen, so it is
// fully visible by the time it reaches the middle.
const pieces = document.querySelectorAll('.fade, .slide');
const reveal = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
    reveal.unobserve(entry.target);
  });
}, { rootMargin: '0px 0px -8% 0px' });
pieces.forEach(piece => reveal.observe(piece));

// Business card: click to flip, click again to flip back
const card = document.querySelector('.flip');
card.addEventListener('click', () => {
  const flipped = card.classList.toggle('flipped');
  card.setAttribute('aria-pressed', flipped);
});

// Logo video: always playing, always looping
const video = document.querySelector('.logo video');
video.muted = true;
const playVideo = () => { if (video.paused && !document.hidden) video.play().catch(() => {}); };
playVideo();
video.addEventListener('pause', playVideo);
video.addEventListener('canplay', playVideo);
window.addEventListener('pageshow', playVideo);
document.addEventListener('visibilitychange', playVideo);
['touchstart', 'touchend', 'click'].forEach(e => document.addEventListener(e, playVideo, { passive: true }));
