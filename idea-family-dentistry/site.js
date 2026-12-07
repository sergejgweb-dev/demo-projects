const menuButton = document.querySelector('.menu');
const navigation = document.querySelector('#nav');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menuButton.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
navigation.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
matchMedia('(min-width: 701px)').addEventListener('change', () => setMenu(false));

// A Lottie shape composition. Each path is drawn with an animated Trim Paths end value.
const fixed = value => ({ a: 0, k: value });
function shapeLayer(name, index, vertices, incoming, outgoing, closed, start, end) {
  return {
    ty: 4, ind: index, nm: name, sr: 1, ip: 0, op: 100, st: 0,
    ks: { o: fixed(100), r: fixed(0), p: fixed([0, 0]), a: fixed([0, 0]), s: fixed([100, 100]) },
    shapes: [
      { ty: 'sh', ks: fixed({ v: vertices, i: incoming, o: outgoing, c: closed }) },
      { ty: 'st', c: fixed([0.08, 0.25, 0.21, 1]), w: fixed(2.4), o: fixed(100), lc: 2, lj: 2 },
      { ty: 'tm', s: fixed(0), o: fixed(0), m: 1, e: { a: 1, k: [
        { t: start, s: [0], e: [100], i: { x: [1], y: [1] }, o: { x: [0], y: [0] } },
        { t: end, s: [100] }
      ] } }
    ]
  };
}
const tooth = shapeLayer('Tooth', 1,
  [[27,14],[13,12],[9,27],[17,50],[27,35],[37,50],[44,28],[42,13],[27,14]],
  [[0,0],[5,-4],[-3,-7],[-4,-2],[-5,0],[-4,3],[-2,6],[5,3],[5,0]],
  [[-5,0],[-6,4],[3,6],[4,2],[5,0],[4,-3],[2,-6],[-6,-3],[0,0]], false, 0, 55);
const starPoints = [[49,2],[51,8],[57,10],[51,12],[49,18],[47,12],[41,10],[47,8]];
const corners = starPoints.map(() => [0,0]);
const smileAnimation = { v: '5.12.2', fr: 30, ip: 0, op: 100, w: 60, h: 60, layers: [
  tooth, shapeLayer('Sparkle', 2, starPoints, corners, corners, true, 45, 72)
] };

const motion = document.querySelector('#motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
motion.replaceChildren();
const player = lottie.loadAnimation({
  container: motion,
  renderer: 'svg',
  loop: false,
  autoplay: false,
  animationData: smileAnimation
});
function playTooth() {
  if (reducedMotion.matches) {
    player.goToAndStop(85, true);
  } else {
    player.goToAndPlay(0, true);
  }
}
player.addEventListener('DOMLoaded', playTooth);
motion.parentElement.addEventListener('pointerenter', playTooth);
reducedMotion.addEventListener('change', playTooth);