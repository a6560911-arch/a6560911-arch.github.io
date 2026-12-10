/* شاشة الافتتاح: أنيميشن الفيديو على كولد ستارت بس، من غير صوت، وبيتعدى باللمس */
(function () {
  var sp = document.getElementById('splash');
  if (!sp) { return; }
  var fg = document.getElementById('spFg');
  var top = document.getElementById('spTop');
  var bot = document.getElementById('spBot');
  var intro = document.getElementById('intro');
  var done = false, started = false, timer = null;

  /* الافتتاحية القديمة متظهرش ورا الفيديو */
  if (intro && intro.parentNode) { intro.parentNode.removeChild(intro); }

  /* فوق وتحت بياخدوا أول صف وآخر صف من الفيديو نفسه — نفس اللون بالظبط عند الحد */
  var tc = top ? top.getContext('2d') : null;
  var bc = bot ? bot.getContext('2d') : null;
  var INSET = 0.06;
  /* لون الحد لازم يكون لون البكسل نفسه، مش تقدير: بناخد شريط من أول/آخر صف،
     ونستخرج الوسيط (مش المتوسط) عشان أوراق الشجر الفاتحة اللي على الحد ما تعملش شرايين */
  function medianColor(ctx, sx, sw, y0, hh, W) {
    ctx.drawImage(fg, sx, y0, sw, hh, 0, 0, W, 1);
    var p = ctx.getImageData(0, 0, W, 1).data;
    function band(a, b) {
      var out = [];
      for (var k = 0; k < 3; k++) {
        var v = [];
        for (var i = a; i < b; i++) { v.push(p[i * 4 + k]); }
        v.sort(function (x, y) { return x - y; });
        out.push(v[Math.floor(v.length / 2)]);
      }
      return 'rgb(' + out.join(',') + ')';
    }
    ctx.clearRect(0, 0, W, 1);   /* الكانفس للقراءة بس */
    var L = band(0, Math.round(W * 0.18));
    var M = band(Math.round(W * 0.35), Math.round(W * 0.65));
    var R = band(W - Math.round(W * 0.18), W);
    return 'linear-gradient(90deg,' + L + ' 0%,' + M + ' 50%,' + R + ' 100%)';
  }
  function sample() {
    if (!tc || !bc) { return; }
    /* لو الشاشة/الفيديو اتشالوا من الصفحة، الحلقة تقف بدل ما تفضل شغالة على الفاضي */
    if (!fg || fg.isConnected === false) { if (timer) { clearInterval(timer); timer = null; } return; }
    var w = fg.videoWidth, h = fg.videoHeight;
    if (!w || !h) { return; }
    var sx = Math.round(w * INSET), sw = Math.round(w * (1 - INSET * 2));
    try { top.style.background = medianColor(tc, sx, sw, 0, 1, top.width); } catch (e) {}
    try { bot.style.background = medianColor(bc, sx, sw, h - 1, 1, bot.width); } catch (e) {}
  }

  function startSample() {
    if (timer) { return; }
    timer = setInterval(sample, 80);
    sample();
  }

  function finish() {
    if (done) { return; }
    done = true;
    if (timer) { clearInterval(timer); timer = null; }
    try { fg.pause(); } catch (e) {}
    try {
      if (window.NafasApp && window.NafasApp.nav) { window.NafasApp.nav('S01'); }
      else { location.hash = '#S01'; }
    } catch (e) {}
    /* سيب ستارة التنقّل بتاعة التطبيق تخلص الأول، بعدها اذوّب شاشة الافتتاح */
    setTimeout(function () { sp.classList.add('gone'); }, 560);
    setTimeout(function () { if (sp.parentNode) { sp.parentNode.removeChild(sp); } }, 1240);
  }

  function start() {
    if (started) { return; }
    started = true;
    startSample();
    try {
      var p = fg.play();
      if (p && p.catch) { p.catch(function () { finish(); }); }
    } catch (e) { finish(); return; }
  }

  fg.addEventListener('loadeddata', startSample);
  fg.addEventListener('playing', startSample);
  fg.addEventListener('ended', finish);
  fg.addEventListener('error', finish);
  sp.addEventListener('click', function (e) { e.preventDefault(); finish(); });
  sp.addEventListener('touchstart', function (e) { e.preventDefault(); finish(); }, { passive: false });
  start();
  /* شبكة أمان: لو الفيديو ما اشتغلش أو ما بعتش ended */
  setTimeout(finish, 14000);
})();
