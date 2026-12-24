// Animation timing in milliseconds: change these to make things faster or slower
const TYPING_STARTS = 900;   // after "Zahra's" starts fading in
const TYPING_SPEED  = 140;   // per letter
const BUTTON_GAP    = 220;   // between one button and the next

const video   = document.querySelector('.bg-video');
const stage   = document.querySelector('.stage');
const zahras  = document.querySelector('.zahras');
const word    = document.querySelector('.portfolio');
const letters = word.querySelectorAll('tspan');
const caret   = document.querySelector('.caret');
const buttons = document.querySelectorAll('.rise');

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

// Autoplay and loop. Phones only allow this for muted, inline video
video.muted = true;
const playVideo = () => { if (video.paused) video.play().catch(() => {}); };
playVideo();
video.addEventListener('canplay', playVideo);
window.addEventListener('pageshow', playVideo);
document.addEventListener('visibilitychange', playVideo);
// If the phone still blocks it (e.g. Low Power Mode), start on the first touch
['touchstart', 'touchend', 'click'].forEach(e => document.addEventListener(e, playVideo, { passive: true }));

// On tall phone screens, trim the empty sides so the design isn't tiny
function fitStage() {
  const portrait = window.innerWidth < window.innerHeight;
  stage.setAttribute('viewBox', portrait ? '320 0 1280 1080' : '0 0 1920 1080');
}
fitStage();
window.addEventListener('resize', fitStage);

// Place the cursor after the last typed letter (count 0 = before the "P")
function moveCaret(count) {
  const last = word.getNumberOfChars() - 1;
  const fullEnd = word.getEndPositionOfChar(last).x;
  const here = count ? word.getEndPositionOfChar(count - 1).x
                     : word.getStartPositionOfChar(0).x;
  caret.setAttribute('transform', `translate(${here - fullEnd} 0)`);
}

async function intro() {
  // Wait for the Google Fonts (2.5s at most) so nothing jumps mid-animation
  const fonts = Promise.all([
    document.fonts.load("italic 111px 'Instrument Serif'"),
    document.fonts.load("400 195px 'Geist'"),
    document.fonts.load("italic 400 50px 'Geist'")
  ]).catch(() => {});
  await Promise.race([fonts, wait(2500)]);

  zahras.classList.add('play');
  await wait(TYPING_STARTS);

  moveCaret(0);
  caret.classList.add('on');
  await wait(400);

  for (let i = 0; i < letters.length; i++) {
    letters[i].classList.add('typed');
    moveCaret(i + 1);
    await wait(TYPING_SPEED);
  }
  caret.classList.add('blink');

  for (const button of buttons) {
    button.classList.add('play');
    await wait(BUTTON_GAP);
  }
}
intro();
