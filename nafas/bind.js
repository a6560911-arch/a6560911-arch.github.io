/* نَفَس — طبقة التفاعل والحركة: كل عنصر ليه فعل حقيقي */
(function () {
  'use strict';
  var W = document.getElementById('wrap');
  var Q = [], qi = 0, pickHour = 20, snooze = 0;

  function err(e) { try { (window.__nafasErrors = window.__nafasErrors || []).push(String((e && e.stack) || e)); if (window.console && window.console.error) { window.console.error('[nafas]', e); } } catch (_) { } }
  function safe(f) { return function () { try { return f.apply(this, arguments); } catch (e) { err(e); } }; }
  function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function txt(n) { return (n && n.textContent || '').replace(/\s+/g, ' ').trim(); }
  function isEN() { return document.documentElement.getAttribute('lang') === 'en'; }
  function K(k) { var C = isEN() ? (window.CONTENT_EN || {}) : (window.CONTENT_AR || window.CONTENT || {}); return C[k] || ''; }
  function ST() { try { return window.NafasApp ? window.NafasApp.get() : JSON.parse(localStorage.getItem('nafas') || '{}'); } catch (e) { return {}; } }
  function SET(o) { try { if (window.NafasApp) { window.NafasApp.set(o); } } catch (e) { err(e); } }
  function nav(c) { try { if (window.NafasApp) { window.NafasApp.nav(c); } else { location.hash = '#' + c; } } catch (e) { err(e); } }
  function toast(m) { var t = document.getElementById('toast'); if (!t) { return; } t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, 1900); }
  function curCode() { var a = qa('.screen', W); var s = a[a.length - 1]; return s ? s.getAttribute('data-code') : ''; }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }
  function num(n) { return isEN() ? String(n) : ar(n); }
  function box(n) { var b = n.getBoundingClientRect(); return { w: b.width, h: b.height, x: b.left, y: b.top }; }
  function rad(n) { return parseFloat(getComputedStyle(n).borderTopLeftRadius) || 0; }
  function pill(n) { var b = box(n); return rad(n) >= Math.min(b.w, b.h) / 2 - 1.5; }

  /* يجمّد الشكل الحالي inline، فأي كلاس بنضيفه بعد كده مبيغيّرش الشكل */
  function freeze(n) {
    var cs = getComputedStyle(n), s = n.getAttribute('style') || '';
    ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'padding', 'border-radius',
      'color', 'background', 'background-image', 'border', 'box-shadow', 'display', 'align-items',
      'justify-content', 'width', 'height', 'flex', 'text-align', 'opacity'].forEach(function (k) {
        s += ';' + k + ':' + cs.getPropertyValue(k);
      });
    n.setAttribute('style', s);
    return s;
  }
  function pop(n) { try { n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); } catch (e) { } }

  /* ---------------- S09: سجل الحالات ---------------- */
  function bindLog(el) {
    var chips = qa('div', el).filter(function (d) {
      if (d.children.length) { return false; }
      if (d.closest('[data-btn],[data-go],[data-card],[data-nav],.btn,.cta')) { return false; }
      var t = txt(d); if (!t || t.length > 26) { return false; }
      var b = box(d); if (b.h < 22 || b.h > 62 || b.w < 30 || b.w > 372) { return false; }
      return pill(d);
    });
    var byP = {}, grp = null;
    chips.forEach(function (d) { var k = d.parentNode; byP[k] = (byP[k] || []).concat([d]); });
    for (var pk in byP) { if (!grp || byP[pk].length > grp.length) { grp = byP[pk]; } }
    chips = (grp && grp.length >= 3) ? grp : chips;
    chips.forEach(function (c) {
      var base = freeze(c);
      c.setAttribute('data-pick', '1');
      c.setAttribute('role', 'button');
      c.setAttribute('aria-pressed', 'false');
      c.addEventListener('click', safe(function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        var on = c.classList.toggle('on');
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
        c.setAttribute('style', base + (on ? ';background:linear-gradient(180deg,#3E9B6E,#1E6A4B);color:#fff;box-shadow:0 8px 16px -10px rgba(10,60,44,.9)' : ''));
        if (on) { pop(c); }
      }));
    });

    /* وقت الحفظ: نسلّم الاختيار لـ app.js بالكلاسات اللي بيدوّر عليها */
    var save0 = el.querySelector('[data-btn]');
    if (save0) {
      save0.addEventListener('click', safe(function () {
        qa('[data-pick]', el).forEach(function (x) {
          if (x.classList.contains('on')) { x.classList.add('chip', 'picked'); }
          else { x.classList.remove('chip', 'picked'); }
        });
      }), true);
    }

    /* ٥ شرائط للشدة */
    var bars = qa('div', el).filter(function (d) {
      if (d.children.length) { return false; }
      var b = box(d);
      return b.h > 4 && b.h < 20 && b.w > 18 && b.w < 120 && !txt(d);
    });
    if (bars.length >= 3) {
      var names = [K('S09_26'), K('S09_26'), K('S09_19'), K('S09_19'), K('S09_27')];
      var label = qa('p', el).filter(function (p) { return names.indexOf(txt(p)) >= 0; })[0] || null;
      bars.forEach(function (b, i) {
        var base = freeze(b);
        b.setAttribute('data-sev-bar', String(i));
        b.style.cursor = 'pointer';
        b.addEventListener('click', safe(function (ev) {
          ev.preventDefault(); ev.stopPropagation(); setSev(i);
        }));
        b._base = base;
        b.style.opacity = '0.42';
      });
      function setSev(i) {
        var b = bars[i];
        bars.forEach(function (x) { x.removeAttribute('data-sev'); });
        bars.forEach(function (x) {
            x.classList.remove('on');
            x.setAttribute('style', x._base || '');
            x.style.opacity = '0.42';
            x.style.transform = 'scaleY(1)';
          });
        b.classList.add('on');
        b.style.opacity = '1';
        b.style.transform = 'scaleY(1.35)';
        b.setAttribute('data-sev', names[Math.min(i, names.length - 1)]);
        b.innerHTML = '<span style="display:none">' + names[Math.min(i, names.length - 1)] + '</span>';
        if (label) { label.textContent = names[Math.min(i, names.length - 1)]; }
        pop(b);
      }
      /* المستوى الافتراضي: متوسط */
      setSev(Math.min(2, bars.length - 1));
    }
  }

  /* ---------------- S10: التذكير ---------------- */
  function bindRemind(el) {
    var S = ST();
    pickHour = (S.remind && typeof S.remind.h === 'number') ? S.remind.h : 20;

    var big = qa('div', el).filter(function (d) {
      return !d.children.length && parseFloat(getComputedStyle(d).fontSize) > 46 && /[:٠-٩0-9]/.test(txt(d));
    })[0];
    var ap = big ? (big.parentNode.querySelector('p') || null) : null;

    function paint() {
      var hh = pickHour % 12; if (hh === 0) { hh = 12; }
      if (big) { big.textContent = num(hh) + (isEN() ? ':00' : ':٠٠'); }
      if (ap) { ap.textContent = (pickHour >= 12) ? (isEN() ? 'PM' : 'مساءً') : (isEN() ? 'AM' : 'صباحاً'); }
    }

    var cand = qa('div', el).filter(function (d) {
      if (d.children.length || d.closest('[data-card]')) { return false; }
      var b = box(d);
      return Math.abs(b.w - b.h) < 3 && b.w > 18 && b.w < 40 && pill(d) && txt(d).length <= 2;
    });
    var byParent = {}, best = null;
    cand.forEach(function (d) { var k = d.parentNode; byParent[k] = (byParent[k] || []).concat([d]); });
    for (var pk in byParent) { if (!best || byParent[pk].length > best.length) { best = byParent[pk]; } }
    var dots = best || [];
    if (dots.length >= 5) {
      dots.forEach(function (d, i) {
        var base = freeze(d);
        d.style.cursor = 'pointer';
        d.addEventListener('click', safe(function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          pickHour = (19 + i) % 24;
          dots.forEach(function (x) { x.setAttribute('style', (x._base || '') + ';background:#F0E4C8;color:#8A7439;box-shadow:none'); });
          d.setAttribute('style', (d._base || '') + ';background:linear-gradient(180deg,#145F4B,#0A3D30);color:#FBF3DE;box-shadow:0 0 0 2px #E6C97F');
          pop(d); paint();
        }));
        d._base = base;
        d.setAttribute('style', base + (i === (pickHour + 5) % 24 % 7 ? '' : ';background:#F0E4C8;color:#8A7439;box-shadow:none'));
      });
      paint();
    }

    /* مفتاح «فكّرني تاني بعد ١٠ دقايق» */
    var row = el.querySelector('[data-card="1"]');
    if (row) {
      freeze(row);
      var track = qa('div', row).filter(function (d) { var b = box(d); return b.w > 34 && b.h > 16 && b.h < 34 && rad(d) >= b.h / 2 - 2; })[0];
      var knob = track ? qa('div', track)[0] : null;
      function paintToggle() {
        if (!track) { return; }
        track.style.background = snooze ? 'linear-gradient(180deg,#3E9B6E,#1E6A4B)' : 'linear-gradient(180deg,#C9BEA4,#A99A7C)';
        if (knob) { knob.style.transform = 'translateX(' + (snooze ? (isEN() ? '56px' : '-56px') : '0') + ')'; }
      }
      if (knob) { knob.style.transition = 'transform .22s cubic-bezier(.2,.8,.2,1)'; }
      if (track) { track.style.transition = 'background .22s ease'; }
      row.addEventListener('click', safe(function (e) {
        e.preventDefault(); e.stopPropagation();
        snooze = snooze ? 0 : 10;
        paintToggle(); pop(track || row);
        toast(snooze ? K('S10_20') : K('S10_21'));
      }), true);
      paintToggle();
    }

    /* إلغاء التذكير: بيظهر بس لو فيه تذكير محفوظ */
    var btn = el.querySelector('[data-btn],.btn,.cta');
    if (btn && S.remind) {
      var del = document.createElement('div');
      del.id = 'remindCancel';
      del.textContent = K('S10_21');
      del.setAttribute('role', 'button');
      del.addEventListener('click', safe(function (e) {
        e.preventDefault(); e.stopPropagation();
        SET({ remind: null });
        try { if (window.Nafas && window.Nafas.cancelRemind) { window.Nafas.cancelRemind(); } } catch (_) { }
        toast(K('S10_19'));
        del.remove();
        if (window.NafasApp && window.NafasApp.reload) { setTimeout(function () { window.NafasApp.reload(); }, 700); }
      }));
      btn.parentNode.insertBefore(del, btn.nextSibling);
    }

    /* الحفظ: الميعاد اللي اختاره، مش ٢٠:٠٠ ثابت */
    var save = el.querySelector('[data-btn],.btn,.cta');
    if (save) {
      save.addEventListener('click', safe(function (e) {
        e.preventDefault(); e.stopPropagation();
        SET({ remind: { h: pickHour, m: 0 } });
        try {
          if (window.Nafas && window.Nafas.remind) { window.Nafas.remind(pickHour, 0, 'نَفَس', K('S10_14')); }
        } catch (_) { }
        var hh = pickHour % 12; if (hh === 0) { hh = 12; }
        toast((isEN() ? 'Saved: ' : 'التذكير اتحفظ: ') + num(hh) + ':00 ' + ((pickHour >= 12) ? (isEN() ? 'PM' : 'مساءً') : (isEN() ? 'AM' : 'صباحاً')));
        pop(save);
        setTimeout(function () { nav('S11'); }, 1100);
      }), true);
    }
  }

  /* ---------------- C07: اختيار المزعّل ---------------- */
  function bindTriggers(el) {
    Q = qa('.cd[data-card]', el).map(function (c, i) {
      var svg = c.querySelector('svg');
      return { t: txt(c), svg: svg ? svg.outerHTML : '', i: i };
    });
    qi = 0;
    qa('.cd[data-card]', el).forEach(function (c) {
      freeze(c);
      c.style.cursor = 'pointer';
      c.addEventListener('click', safe(function (e) {
        e.preventDefault(); e.stopPropagation();
        var k = +c.getAttribute('data-card');
        var it = Q[k] || { t: txt(c), svg: '' };
        SET({ trigger: it.t, triggerI: k });
        if (Q.length > 1) { Q = Q.slice(k).concat(Q.slice(0, k)); }
        qi = 0;
        pop(c);
        setTimeout(function () { nav('C08'); }, 180);
      }), true);
    });
  }

  /* ---------------- C08: لعبة الفرز ---------------- */
  function bindSort(el) {
    var S = ST();
    var card = el.querySelector('.cd');
    var item = Q.length ? Q[Math.min(qi, Q.length - 1)] : null;
    var name = item ? item.t : (S.trigger || txt(card && card.querySelector('h3')));
    if (card) {
      var h3 = card.querySelector('h3');
      if (h3 && name) { h3.textContent = name; }
      var holder = card.querySelector('.tx > div');
      if (holder && item && item.svg) { holder.innerHTML = item.svg; }
    }
    if (Q.length) {
      var prog = document.createElement('div');
      prog.id = 'sortProg';
      prog.textContent = num(qi + 1) + ' ' + K('C08_13') + ' ' + num(Q.length);
      var ttl = el.querySelector('.ttl');
      (ttl || el).appendChild(prog);
    }

    var answers = qa('div', el).filter(function (d) {
      if (d.children.length) { return false; }
      var t = txt(d);
      return t === K('C08_6') || t === K('C08_7');
    });
    if (!answers.length) {
      var leaves = qa('div', el).filter(function (d) { return !d.children.length && txt(d) && box(d).h > 20 && box(d).w > 60; });
      answers = leaves.slice(-2);
    }
    answers.forEach(function (a) {
      var base = freeze(a);
      a.classList.add('ansbtn');
      a.setAttribute('style', base);
      a.setAttribute('role', 'button');
      a.addEventListener('click', safe(function (e) {
        e.preventDefault(); e.stopPropagation();
        var right = txt(a) === K('C08_6');
        a.setAttribute('style', base + (right ? ';background:linear-gradient(180deg,#3E9B6E,#1E6A4B);color:#fff;border-color:#3E9B6E' : ';background:#F3E2D6;color:#8A4A2B;border-color:#D8452B'));
        pop(a);
        toast(right ? K('C08_9') : K('C08_10'));
        if (card) { card.classList.add(right ? 'fly-r' : 'fly-l'); }
        setTimeout(function () {
          qi++;
          if (qi < Q.length && window.NafasApp && window.NafasApp.go) { window.NafasApp.go('C08'); }
          else {
            var d = S.done || {}; d.C08 = 1; SET({ done: d });
            toast(K('C08_12'));
            setTimeout(function () { nav('C01'); }, 800);
          }
        }, 620);
      }), true);
    });
  }

  /* ---------------- C01: المحطات ---------------- */
  function bindJourney(el) {
    var cta = el.querySelector('.cta');
    if (cta && !cta.hasAttribute('data-btn') && !cta.hasAttribute('data-go')) {
      freeze(cta);
      cta.style.cursor = 'pointer';
      cta.addEventListener('click', safe(function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        pop(cta);
        var nx = (window.NafasApp && window.NafasApp.next) ? window.NafasApp.next('C01') : 'C02';
        setTimeout(function () { nav(nx); }, 140);
      }), true);
    }
    var g = el.querySelector('#stations');
    if (!g) { return; }
    var cs = qa('circle', g).filter(function (c) { return box(c).w > 18; });
    var groups = [];
    cs.forEach(function (c) {
      var b = box(c), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      for (var i = 0; i < groups.length; i++) {
        var g0 = groups[i];
        if (Math.abs(g0.cx - cx) < 14 && Math.abs(g0.cy - cy) < 14) {
          if (b.w > g0.r) { g0.r = b.w; g0.node = c; }
          return;
        }
      }
      groups.push({ cx: cx, cy: cy, r: b.w, node: c });
    });
    groups.sort(function (a, b) { return b.cy - a.cy; });
    groups.forEach(function (s, i) {
      var n = i + 1;
      var ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ring.setAttribute('cx', s.node.getAttribute('cx'));
      ring.setAttribute('cy', s.node.getAttribute('cy'));
      ring.setAttribute('r', String(s.r / 2 + 9));
      ring.setAttribute('fill', 'none');
      ring.setAttribute('stroke', '#E6C97F');
      ring.setAttribute('stroke-width', '4');
      ring.setAttribute('opacity', '0');
      ring.setAttribute('class', 'stRing');
      g.appendChild(ring);

      var hit = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      hit.setAttribute('cx', s.node.getAttribute('cx'));
      hit.setAttribute('cy', s.node.getAttribute('cy'));
      hit.setAttribute('r', String(Math.max(70, s.r / 2 + 22)));
      hit.setAttribute('fill', 'transparent');
      hit.setAttribute('class', 'stHit');
      hit.style.pointerEvents = 'all';
      hit.style.cursor = 'pointer';
      g.appendChild(hit);
      hit.addEventListener('click', safe(function (e) {
        e.preventDefault(); e.stopPropagation();
        qa('.stRing', g).forEach(function (r) { r.setAttribute('opacity', '0'); });
        ring.setAttribute('opacity', '1');
        toast(K('C01_9') + ' ' + num(n));
      }));
    });
  }

  /* ---------------- ربط عام + حركة الضغط ---------------- */
  var SEL = '[data-btn],[data-card],[data-go],[data-seal],[data-nav],[data-log],[data-opt],[data-tf],[data-chk],.btn,.cta,.chip,.pill,.cd,.it,.seal,.back';
  function pressables(el) {
    qa(SEL, el).forEach(function (n) {
      if (!n.classList.contains('fx')) { n.classList.add('fx'); }
    });
  }


  /* ---------------- S03: اختيار السن ---------------- */
  function bindSetup(el) {
    var cand = qa('div,span', el).filter(function (d) {
      if (d.children.length || d.closest('[data-btn],[data-go],[data-card],[data-nav],.btn,.cta,.nav,[data-log]')) { return false; }
      var t = txt(d); if (!t || t.length > 8) { return false; }
      var b = box(d); if (b.w < 24 || b.h < 18 || b.h > 60) { return false; }
      return pill(d);
    });
    var byP = {}, grp = null;
    cand.forEach(function (d) { var k = d.parentNode; byP[k] = (byP[k] || []).concat([d]); });
    for (var pk in byP) { if (!grp || byP[pk].length > grp.length) { grp = byP[pk]; } }
    if (!grp || grp.length < 2) { return; }
    grp.forEach(function (d) {
      var base = freeze(d);
      d.setAttribute('role', 'button');
      d.setAttribute('aria-pressed', 'false');
      d.style.cursor = 'pointer';
      d.addEventListener('click', safe(function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        grp.forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); x.setAttribute('style', (x._base || '') + ';opacity:.75'); });
        d.classList.add('on');
        d.setAttribute('aria-pressed', 'true');
        d.setAttribute('style', (d._base || '') + ';opacity:1;box-shadow:0 0 0 3px #E6C97F');
        SET({ age: txt(d) });
        pop(d);
      }));
      d._base = base;
    });
  }

  var TARGETS = { S03: bindSetup, S09: bindLog, S10: bindRemind, C07: bindTriggers, C08: bindSort, C01: bindJourney };
  function onScreen(el) {
    var code = el.getAttribute('data-code') || '';
    var f = TARGETS[code];
    if (f) { try { f(el, code); } catch (e) { err(e); } }
    try { pressables(el); } catch (e) { err(e); }
  }

  function boot() {
    var mo = new MutationObserver(function (recs) {
      for (var i = 0; i < recs.length; i++) {
        var add = recs[i].addedNodes;
        for (var j = 0; j < add.length; j++) {
          var n = add[j];
          if (n.nodeType === 1 && n.classList && n.classList.contains('screen')) { onScreen(n); }
        }
      }
    });
    mo.observe(W, { childList: true });
    qa('.screen', W).forEach(onScreen);
  }

  /* الحركة: افتتاحية + دخول الشاشة */
  function intro() {
    var d = document.getElementById('intro');
    if (!d) { return; }
    var reduce = false;
    try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) { }
    if (reduce) { d.remove(); return; }
    var gone = false;
    function out() {
      if (gone) { return; } gone = true;
      d.classList.add('out');
      setTimeout(function () { if (d.parentNode) { d.parentNode.removeChild(d); } }, 320);
    }
    setTimeout(out, 980);
    d.addEventListener('click', out);
  }

  try { boot(); } catch (e) { err(e); }
  try { intro(); } catch (e) { err(e); }
})();
