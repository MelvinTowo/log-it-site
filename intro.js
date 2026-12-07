// The Log it launch animation, ported from the app (Features/Splash/SplashTimeline.swift):
// two white rings and the LOG IT wordmark flicker on like a neon sign, hold, then lift away.
// Plays once per browser session; skipped with Reduce Motion; click or tap to skip.
(function () {
  var root = document.documentElement;
  var intro = document.getElementById('intro');
  if (!intro || !root.classList.contains('intro')) { if (intro) intro.remove(); return; }

  var STEADY = 0.5, HAND_OFF = 0.9, EXIT_DURATION = 0.21, RISE = 0.12, BLUR = 0.012;
  var EXIT_START = { outer: 0.7, inner: 0.77, wordmark: 0.84 };
  // Opacity steps of the flicker-on (30 fps Canva frames); each row holds until the next.
  var FLICKER = [
    [0.00, 0, 0, 0], [0.03, 0.6, 0, 0], [0.07, 0.7, 0, 0], [0.10, 1, 0, 0],
    [0.13, 0, 0.5, 0], [0.17, 0, 1, 0], [0.23, 0, 0, 0], [0.27, 1, 0, 1],
    [0.30, 1, 0, 0], [0.33, 1, 0.15, 1], [0.40, 1, 0.6, 0], [0.43, 1, 1, 0.15],
    [0.47, 1, 1, 0.25], [STEADY, 1, 1, 1]
  ];
  var parts = {
    outer: intro.querySelector('.intro-outer'),
    inner: intro.querySelector('.intro-inner'),
    wordmark: intro.querySelector('.intro-wordmark')
  };
  var columns = { outer: 1, inner: 2, wordmark: 3 };
  var start = null, finished = false;

  function size() { return intro.querySelector('.intro-mark').getBoundingClientRect().width; }

  function apply(name, t, s) {
    var opacity = 0, offset = 0, blur = 0;
    if (t < STEADY) {
      var row = FLICKER[0];
      for (var i = 0; i < FLICKER.length; i++) if (FLICKER[i][0] <= t) row = FLICKER[i];
      opacity = row[columns[name]];
    } else {
      var p = Math.min(Math.max((t - EXIT_START[name]) / EXIT_DURATION, 0), 1);
      var eased = p * p;
      opacity = 1 - eased; offset = -RISE * eased * s; blur = BLUR * eased * s;
    }
    var el = parts[name];
    el.style.opacity = opacity;
    el.style.transform = 'translate(-50%, -50%) translateY(' + offset + 'px)';
    el.style.filter = blur ? 'blur(' + blur + 'px)' : 'none';
  }

  function frame(now) {
    if (finished) return;
    if (start === null) start = now;
    var t = (now - start) / 1000, s = size();
    apply('outer', t, s); apply('inner', t, s); apply('wordmark', t, s);
    if (t >= HAND_OFF) return finish();
    requestAnimationFrame(frame);
  }

  function finish() {
    if (finished) return;
    finished = true;
    try { sessionStorage.setItem('logit-intro', '1'); } catch (e) {}
    intro.classList.add('intro-out');
    setTimeout(function () { intro.remove(); root.classList.remove('intro'); }, 260);
  }

  intro.addEventListener('click', finish);
  // Wait for the wordmark font (briefly), so LOG IT never flashes in a fallback face.
  var go = function () { requestAnimationFrame(frame); };
  var fontReady = document.fonts && document.fonts.load ? document.fonts.load('100px "Bebas Neue"') : Promise.resolve();
  Promise.race([fontReady, new Promise(function (r) { setTimeout(r, 700); })]).then(go, go);
})();
