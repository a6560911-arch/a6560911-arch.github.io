/* نفَس — تصدير تقرير PDF حقيقي.
   بيرسم التقرير على canvas (عشان العربي يتشكّل صح) وبعدين يلفّ الصورة في ملف PDF
   ويحمّلها. مفيش مكتبات خارجية. */
(function () {
  'use strict';

  /* خطوط التقرير: عائلة عربية محمّلة جوه التطبيق (مفيش CDN، مفيش خط النظام) */
  var F_BODY = '"NafasReport", "Alexandria", sans-serif';
  var F_TITLE = '"NafasReportTitle", "Aref Ruqaa", serif';
  var fontsPromise = null;
  function loadFonts() {
    if (fontsPromise) { return fontsPromise; }
    var d = document.fonts;
    if (!d || !d.load) { fontsPromise = Promise.resolve(); return fontsPromise; }
    var sample = 'نَفَس تقرير أسئلة ١٢٣٤٥٦٧٨٩٠';
    fontsPromise = Promise.all([
      d.load('400 30px "NafasReport"', sample),
      d.load('700 40px "NafasReport"', sample),
      d.load('700 56px "NafasReportTitle"', 'نَفَس')
    ]).then(function () { return d.ready; }).catch(function () { fontsPromise = null; });
    return fontsPromise;
  }
  loadFonts();

  function st() {
    try {
      var A = window.NafasApp;
      if (!A) { return {}; }
      if (typeof A.getState === 'function') { return A.getState() || {}; }
      if (typeof A.get === 'function') { return A.get() || {}; }
      return {};
    } catch (e) { return {}; }
  }
  function C0() { try { return window.CONTENT || {}; } catch (e) { return {}; } }
  /* أرقام عربية-هندية في التقرير العربي، عشان الشكل يبقى واحد */
  function num(n, en) {
    n = String(n);
    if (en) { return n; }
    return n.replace(/[0-9]/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'[+x]; });
  }

  function reportLines() {
    var S = st() || {};
    var en = S.lang === 'en';
    var log = S.log || [];
    var out = [];
    out.push({ t: en ? 'Nafas report' : 'تقرير نَفَس', size: 58, weight: 700, gap: 34 });
    out.push({ t: (en ? 'Date: ' : 'التاريخ: ') + new Date().toLocaleDateString(en ? 'en-GB' : 'ar-EG'), size: 30, gap: 14 });
    if (S.name) { out.push({ t: (en ? 'Name: ' : 'الاسم: ') + S.name, size: 30, gap: 14 }); }
    out.push({ t: (en ? 'Log entries: ' : 'عدد السجلات: ') + num(log.length, en), size: 30, gap: 30 });
    var ctl = (S.control || {});
    var ctlKeys = Object.keys(ctl);
    if (ctlKeys.length >= 4) {
      var yes = ctlKeys.filter(function (k) { return ctl[k] === 1; }).length;
      var C = C0();
      out.push({ t: (en ? 'Control questions: ' : 'أسئلة المتابعة: ') + (yes ? (C.A05_17 || '') : (C.A05_21 || '')), size: 30, gap: 26 });
    }
    if (!log.length) {
      out.push({ t: en ? 'Nothing logged yet.' : 'لسه مفيش تسجيل.', size: 30, gap: 18 });
    }
    log.slice(-14).forEach(function (e) {
      var sym = (e.sym && e.sym.length) ? e.sym.join('، ') : (en ? 'no symptoms' : 'من غير أعراض');
      var sep = en ? '  ·  ' : '، ';
      out.push({ t: e.d + sep + sym + (e.sev ? (sep + e.sev) : ''), size: 29, gap: 16 });
    });
    out.push({ t: '', size: 12, gap: 40 });
    out.push({ t: en ? 'This app is educational only, not a diagnosis. Treatment exactly as your doctor wrote it.' : 'التطبيق توعوي بس، ومش تشخيص. والعلاج زي ما الدكتور كاتبه.', size: 26, gap: 12, dim: true });
    return { lines: out, en: en };
  }

  function drawReport() {
    var W = 1240, H = 1754; // A4 عند 150dpi
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var x = cv.getContext('2d');
    var en = (st() || {}).lang === 'en';
    x.fillStyle = '#FFFDF7'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#0B4C3D'; x.fillRect(0, 0, W, 168);
    x.fillStyle = '#E6C97F'; x.fillRect(0, 168, W, 3);
    x.direction = en ? 'ltr' : 'rtl';
    x.textAlign = en ? 'left' : 'right';
    x.textBaseline = 'top';
    var px = en ? 90 : W - 90;
    x.fillStyle = '#F3D99B';
    x.font = '700 56px ' + F_TITLE;
    x.fillText(en ? 'Nafas' : 'نَفَس', px, 46);

    var d = reportLines();
    var y = 300;
    d.lines.forEach(function (l) {
      if (l.t === '') { y += l.gap; return; }
      x.fillStyle = l.dim ? '#6B7A72' : '#123';
      x.font = (l.weight ? '700 ' : '') + (l.size || 24) + 'px ' + F_BODY;
      wrap(x, l.t, px, y, W - 180, (l.size || 24) * 1.6, l.size || 24);
      var n = wrapCount(x, l.t, W - 180);
      y += n * (l.size || 24) * 1.6 + l.gap;
    });
    return cv;
  }

  function wrapCount(ctx, text, maxW) {
    var words = String(text).split(' ');
    var line = '', n = 1;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) { n++; line = words[i]; } else { line = test; }
    }
    return n;
  }

  function wrap(ctx, text, x, y, maxW, lh, size) {
    var words = String(text).split(' ');
    var line = '';
    var yy = y;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, yy); yy += lh; line = words[i];
      } else { line = test; }
    }
    if (line) { ctx.fillText(line, x, yy); }
  }

  function b64ToBytes(b64) {
    var bin = atob(b64), n = bin.length, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) { out[i] = bin.charCodeAt(i); }
    return out;
  }
  function strBytes(s) {
    var out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) { out[i] = s.charCodeAt(i) & 0xff; }
    return out;
  }

  function buildPdf(jpegB64, w, h) {
    var img = b64ToBytes(jpegB64);
    var chunks = [], offs = [], pos = 0;
    function push(u8) { chunks.push(u8); pos += u8.length; }
    function pushStr(s) { push(strBytes(s)); }
    var PW = 595.28, PH = 841.89;
    pushStr('%PDF-1.4\n');
    var objs = [];
    function obj(n, body, stream) {
      offs[n] = pos;
      pushStr(n + ' 0 obj\n' + body + '\n');
      if (stream) { pushStr('stream\n'); push(stream); pushStr('\nendstream\n'); }
      pushStr('endobj\n');
    }
    obj(1, '<</Type/Catalog/Pages 2 0 R>>');
    obj(2, '<</Type/Pages/Kids[3 0 R]/Count 1>>');
    obj(3, '<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + PW + ' ' + PH + ']/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>');
    obj(4, '<</Type/XObject/Subtype/Image/Width ' + w + '/Height ' + h + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + img.length + '>>', img);
    var content = 'q ' + PW + ' 0 0 ' + PH + ' 0 0 cm /Im0 Do Q';
    obj(5, '<</Length ' + content.length + '>>', strBytes(content));
    var xref = pos;
    pushStr('xref\n0 6\n0000000000 65535 f \n');
    for (var i = 1; i <= 5; i++) {
      var o = ('0000000000' + offs[i]).slice(-10);
      pushStr(o + ' 00000 n \n');
    }
    pushStr('trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n' + xref + '\n%%EOF\n');
    var total = 0; chunks.forEach(function (c) { total += c.length; });
    var out = new Uint8Array(total), p = 0;
    chunks.forEach(function (c) { out.set(c, p); p += c.length; });
    return out;
  }

  var lastB64 = '', busy = false;
  function exportPdf() {
    if (busy) { return ''; }
    busy = true;
    loadFonts().then(function () { busy = false; render(); }, function () { busy = false; render(); });
    return '';
  }
  function render() {
    var cv = drawReport();
    var jpeg = cv.toDataURL('image/jpeg', 0.92).split(',')[1];
    var bytes = buildPdf(jpeg, cv.width, cv.height);
    var b = '';
    for (var i = 0; i < bytes.length; i++) { b += String.fromCharCode(bytes[i]); }
    lastB64 = btoa(b);
    var blob = new Blob([bytes], { type: 'application/pdf' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = 'nafas-report.pdf';
    document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); }, 400);
    if (window.Nafas && window.Nafas.shareFile) { try { window.Nafas.shareFile('nafas-report.pdf', lastB64); } catch (e) { } }
    return lastB64;
  }

  window.NafasPDF = { export: exportPdf, __bytes: function () { return lastB64; } };
})();
