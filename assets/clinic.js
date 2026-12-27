'use strict';

const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const setMenu = open => {
  nav.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
  if (open) nav.querySelector('a').focus({preventScroll:true});
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('expanded')));
document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('expanded')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!nav.contains(e.target) && !menu.contains(e.target)) setMenu(false);
});

// Same illustrative values and estimated contact frames as the five-shot demo.
const shots = [
  [43, [48, 62, 76], 'Unit turn', 'Start with the shoulders.',
    'Your racket went back before your shoulders turned. That left your arm doing most of the work.',
    'Start with both hands on the racket. Turn your chest to the side before letting your free hand go. Repeat for five easy feeds.'],
  [141, [53, 65, 80], 'Weight transfer', 'Stay balanced as you step in.',
    'You found more room in front of you, but your weight stayed on the back foot through the finish.',
    'Step into five short feeds. Pause at the finish and check whether you can hold it for two seconds.'],
  [239, [49, 68, 78], 'Unit turn', 'Turn before the bounce.',
    'Your shoulders started to turn after the bounce, leaving less time for the swing.',
    'Have a partner feed five balls. Say “turn” as you rotate your shoulders, then “bounce” when the ball lands.'],
  [341, [57, 70, 83], 'Forward drive', 'Repeat that swing path.',
    'Your racket travelled through the ball before wrapping around your shoulder. This was your strongest forward drive of the set.',
    'Pick a deep crosscourt target. Send five forehands towards it at an easy pace, keeping the same full finish.'],
  [451, [55, 72, 81], 'Weight transfer', 'Carry your momentum forward.',
    'You moved through the last shot and finished in balance. The next step is to recover quickly.',
    'Start just behind the baseline. Move in for a short forehand, then get back into position before the next feed.']
];
const picks = [...document.querySelectorAll('.picks button')];
const metrics = [...document.querySelectorAll('.metric')];
const write = (id, value) => { document.getElementById(id).textContent = value; };
function showShot(i) {
  const [frame, scores, focus, cue, observation, drill] = shots[i];
  picks.forEach((button, j) => button.setAttribute('aria-pressed', String(j === i)));
  metrics.forEach((metric, k) => {
    metric.querySelector('strong').textContent = scores[k] + '%';
    metric.querySelector('i').style.width = scores[k] + '%';
  });
  write('frame', frame);
  write('interval', i === 0 ? 'First shot' : ((frame - shots[i - 1][0]) / 30).toFixed(2) + ' s ago');
  write('focus', 'Shot 0' + (i + 1) + ' / ' + focus);
  write('cue', cue);
  write('observation', observation);
  write('drill', drill);
}
picks.forEach((button, index) => button.addEventListener('click', () => showShot(index)));
const report = document.querySelector('#shots');
document.querySelectorAll('[href="#check"]').forEach(a => a.addEventListener('click', () => {
  report.open = true;
}));
if (location.hash !== '#check') report.open = false;
window.addEventListener('hashchange', () => { if (location.hash === '#check') report.open = true; });
const hands = [...document.querySelectorAll('.switch button')];
hands.forEach((button, index) => button.addEventListener('click', () => {
  const hand = index ? 'left' : 'right';
  document.querySelector('.court').classList.toggle('left', !!index);
  document.querySelector('.phone-label').setAttribute('x', index ? 88 : 352);
  hands.forEach((other, i) => other.setAttribute('aria-pressed', String(i === index)));
  write('position', 'For a ' + hand + '-handed forehand, set your phone to your ' + hand + ', slightly closer to the net. Keep your feet and racket in view.');
}));
document.documentElement.classList.add('interactive');

