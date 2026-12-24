// Timing in milliseconds
const FIRST_BUTTON = 1700;   // after the heading has faded in
const BUTTON_GAP   = 220;    // between one computer and the next

document.querySelectorAll('.rise').forEach((button, i) => {
  setTimeout(() => button.classList.add('play'), FIRST_BUTTON + i * BUTTON_GAP);
});

// Phones held upright: show the computers in a 2 x 2 grid so they are big enough to tap
const stage = document.querySelector('.stage');
const heading = document.querySelector('.heading');
const spots = document.querySelectorAll('.spot');

function fit() {
  const phone = window.matchMedia('(max-width: 700px) and (orientation: portrait)').matches;
  stage.setAttribute('viewBox', phone ? '0 0 700 1200' : '0 0 1920 1080');
  heading.setAttribute('transform', phone ? 'translate(-611 0)' : '');
  spots.forEach((spot, i) => {
    const x = (i % 2) * 340 + 48;                  // grid column
    const y = Math.floor(i / 2) * 330 + 580;       // grid row
    spot.setAttribute('transform', phone
      ? `translate(${x - spot.dataset.x} ${y - spot.dataset.y})` : '');
  });
}
fit();
window.addEventListener('resize', fit);
