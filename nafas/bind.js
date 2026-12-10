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
        b._base = base;
        b.style.opacity = '0.42';
      });
      /* المنطقة اللي بتتقري: الكارت كله، وأقرب شريط للإصبع هو اللي بيتختار */
      var sevCard = bars[0].parentNode;
      while (sevCard && sevCard !== el && sevCard.getBoundingClientRect().height < 60) { sevCard = sevCard.parentNode; }
      if (sevCard && sevCard !== el) {
        sevCard.style.cursor = 'pointer';
        sevCard.setAttribute('data-sev-row', '1');
        /* السامع على الشاشة نفسها: أي حاجة فوق الكارت متغطّية أو لأ، الضغطة بتتحسب */
        el.addEventListener('click', safe(function (ev) {
          var box0 = sevCard.getBoundingClientRect();
          var px = ev.clientX, py = ev.clientY;
          if (!px && !py) { return; }
          if (px < box0.left || px > box0.right || py < box0.top || py > box0.bottom) { return; }
          ev.preventDefault(); ev.stopPropagation();
          var best = 0, bd = 1e9;
          bars.forEach(function (x, i) {
            var r = x.getBoundingClientRect();
            var d = Math.abs(px - (r.left + r.width / 2));
            if (d < bd) { bd = d; best = i; }
          });
          setSev(best);
        }), true);
      }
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
      /* المستوى الافتراضي: آخر مستوى اتسجل، ولو مفيش: متوسط */
      var _S = ST();
      var lastSev = (_S.log && _S.log.length) ? _S.log[_S.log.length - 1].sev : null;
      var _i = lastSev ? names.lastIndexOf(lastSev) : -1;
      setSev(_i >= 0 ? _i : Math.min(2, bars.length - 1));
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
      var rowEl = dots[0].parentNode;
      if (rowEl && !(rowEl.previousSibling && rowEl.previousSibling.getAttribute && rowEl.previousSibling.getAttribute('data-hourlbl'))) {
        var lbl = document.createElement('div');
        lbl.setAttribute('data-hourlbl', '1');
        lbl.textContent = isEN() ? 'Hour' : 'الساعة';
        lbl.style.cssText = 'font-size:26px;font-weight:600;color:#8A7439;letter-spacing:1px;margin:0 10px 10px;text-align:right';
        rowEl.parentNode.insertBefore(lbl, rowEl);
      }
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
    if (row) { row.__keep = 1; }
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
    var cards = qa('.body .cd', el);
    var picked = [];
    cards.forEach(function (c) { c.__keep = 1; });
    Q = cards.map(function (c, i) {
      var svg = c.querySelector('svg');
      return { t: txt(c), svg: svg ? svg.outerHTML : '', i: i };
    });
    qi = 0;
    cards.forEach(function (c, k) {
      freeze(c);
      c.style.cursor = 'pointer';
      c.style.transition = 'outline-color .18s ease, transform .15s ease';
      c.addEventListener('click', safe(function (e) {
        e.preventDefault(); e.stopPropagation();
        var at = picked.indexOf(k);
        if (at >= 0) {
          picked.splice(at, 1);
          c.style.outline = '0 solid transparent'; c.style.transform = 'none';
        } else {
          picked.push(k);
          c.style.outline = '5px solid #E6C97F'; c.style.outlineOffset = '-3px';
          c.style.transform = 'scale(1.03)';
          pop(c);
        }
        if (picked.length) {
          SET({ trigger: (Q[picked[0]] || {}).t, triggerI: picked[0], triggers: picked.slice() });
        } else {
          SET({ trigger: '', triggerI: -1, triggers: [] });
        }
      }), true);
    });
    setTimeout(function () {
      var mine = null;
      var others = [].filter.call(el.querySelectorAll('[data-btn],.btn,.cta'), function (b) { return !b.__c07; });
      var btn = others.pop();
      if (!btn) {
        btn = document.createElement('div');
        btn.className = 'btn gold';
        btn.__c07 = 1;
        btn.textContent = K('UI_NEXT') || (isEN() ? 'Continue' : 'كمّل');
        btn.style.cssText = 'position:absolute;left:88px;right:88px;bottom:150px;z-index:26;cursor:pointer';
        el.appendChild(btn);
      }
      if (btn.__trigGuard) { return; }
      btn.__trigGuard = 1;
      btn.addEventListener('click', function (e) {
        if (!picked.length) { e.preventDefault(); e.stopPropagation(); toast(K('C07_10')); return; }
        var first = picked[0];
        if (Q.length > 1) { Q = Q.slice(first).concat(Q.slice(0, first)); }
        qi = 0;
        if (btn.__c07) { e.preventDefault(); e.stopPropagation(); nav('C08'); }
      }, true);
    }, 120);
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


  /* ---------------- نَفّوس حيّ: تنفّس في الوقوف ---------------- */
  function bindMascot(el, code) {
    var reduce = false;
    try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
    /* eyes: any ellipse filled with a gradient whose id ends in -eye */
    qa('ellipse[fill$="-eye)"]', el).forEach(function (e) {
      if (!reduce && !e.classList.contains('nv-eye')) { e.classList.add('nv-eye'); }
    });
    var cand = qa('#mascot-holder,[id*="mascot"],[id*="hero-body"]', el);
    cand.forEach(function (n) {
      if (n.getAttribute('transform')) { return; }
      if (n.classList.contains('nv-idle') || n.classList.contains('nv-hop')) { return; }
      if (reduce) { return; }
      n.classList.add('nv-idle');
    });
  }

  /* ---------------- C01: المحطات ---------------- */
  /* المحطات زي ما دليل الواجهة بيقولها: ١ (الهوا بيدخل إزاي / سؤال سريع) ... ٨ (اختبر نفسك)
     C02 مقدمة مش محطة، وC18/C19/C20 شاشات زيادة بعد المحطات */
  var STATIONS = [['C03','C04'],['C05','C06'],['C07','C08'],['C09','C10'],['C11','C12'],['C13','C14'],['C15','C16'],['C17']];
  function arNum(n) {
    if (document.documentElement.getAttribute('lang') === 'en') { return String(n); }
    return String(n).replace(/[0-9]/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'[+x]; });
  }
  function stepsLabel(n) {
    if (document.documentElement.getAttribute('lang') === 'en') { return n + (n === 1 ? ' step' : ' steps'); }
    if (n === 1) { return 'خطوة واحدة'; }
    if (n === 2) { return 'خطوتين'; }
    return arNum(n) + ' خطوات';
  }
  function journeyState() {
    var S = ST(), done = [], i, j;
    for (i = 0; i < STATIONS.length; i++) {
      var all = true;
      for (j = 0; j < STATIONS[i].length; j++) { if (!S.done[STATIONS[i][j]]) { all = false; break; } }
      done.push(all);
    }
    var cur = 0;
    while (cur < STATIONS.length && done[cur]) { cur++; }
    return { done: done, cur: cur };
  }
  function bindJourney(el) {
    var NS = 'http://www.w3.org/2000/svg';
    var st = journeyState();
    var total = STATIONS.length;
    var doneCount = st.cur;

    /* header: the count comes from the same state as the ticks */
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), t;
    while ((t = w.nextNode())) {
      if (/من\s*٨\s*محطات/.test(t.nodeValue)) {
        t.nodeValue = t.nodeValue.replace(/([٠-٩0-9]+\s*)?من\s*٨\s*محطات/, arNum(doneCount) + ' من ٨ محطات');
      } else if (/of\s*8\s*stations/i.test(t.nodeValue)) {
        t.nodeValue = t.nodeValue.replace(/[0-9]+\s*of\s*8/i, doneCount + ' of 8');
      }
    }

    /* bottom sheet: name and step count of the station he is standing on */
    var curIdx = Math.min(st.cur, total - 1);
    var firstCode = STATIONS[curIdx][0];
    var nameKey = firstCode + '_2';
    var sheetName = K(nameKey) || '';
    var steps = STATIONS[curIdx].length;
    [].forEach.call(el.querySelectorAll('div,span,p,h2,h3'), function (n) {
      if (n.children.length) { return; }
      var v = (n.textContent || '').trim();
      if (v === K('C01_5') && sheetName) { n.textContent = sheetName; }
      else if (v === K('C01_6')) { n.textContent = stepsLabel(steps); }
    });

    /* the map's continue opens the station he is actually on */
    var cta = el.querySelector('.cta');
    if (cta) {
      cta.__fx = 1;
      freeze(cta);
      cta.style.cursor = 'pointer';
      cta.addEventListener('click', safe(function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        pop(cta);
        var dest = st.cur >= total ? 'C18' : STATIONS[st.cur][0];
        /* C02 مقدمة نَفَس: أول مرة بس قبل المحطة الأولى */
        if (st.cur === 0 && !((ST().done || {})['C02'])) { dest = 'C02'; }
        setTimeout(function () { nav(dest); }, 140);
      }), true);
    }

    /* نطّة فرح أول ما يرجعلها ومحطة جديدة خلصت */
    var seen = (ST().mapSeen || 0);
    if (doneCount > seen) {
      [].forEach.call(el.querySelectorAll('#mascot-holder,[id*="mascot"]'), function (m) {
        m.classList.remove('nv-hop');
        void m.offsetWidth;
        m.classList.add('nv-hop');
      });
      SET({ mapSeen: doneCount });
    }

    var g = el.querySelector('#stations');
    if (!g) { return; }
    /* the baked glow belongs to one fixed station: hide it, we draw our own */
    [].forEach.call(g.querySelectorAll('circle'), function (c) {
      if ((c.getAttribute('fill') || '').indexOf('goldGlow') >= 0) { c.style.display = 'none'; }
    });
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

    /* الماركات المحروقة في الرسم (صح / قفل / ورقة) بتتشال — بنرسم الحالة الحقيقية بدالها */
    [].forEach.call(g.querySelectorAll('circle,path,rect'), function (n) {
      if (n.tagName.toLowerCase() === 'circle') {
        if (parseFloat(n.getAttribute('r') || '0') >= 30) { n.style.display = 'none'; }
      } else { n.style.display = 'none'; }
    });

    groups.forEach(function (s, i) {
      var n = i + 1;
      var cx = +s.node.getAttribute('cx'), cy = +s.node.getAttribute('cy');
      var state = i < st.cur ? 'done' : (i === st.cur ? 'now' : 'lock');

      var mk = function (tag, attrs) {
        var e = document.createElementNS(NS, tag);
        for (var k in attrs) { e.setAttribute(k, attrs[k]); }
        g.appendChild(e);
        return e;
      };
      if (state === 'now') { mk('circle', { cx: cx, cy: cy, r: 168, fill: 'url(#goldGlow)', opacity: '0.95' }); }
      mk('circle', { cx: cx, cy: cy, r: 54, fill: state === 'lock' ? '#0B3B2E' : 'url(#discCream)', stroke: state === 'lock' ? '#E6C97F' : '#E6C97F', 'stroke-width': state === 'lock' ? 3 : 6, 'stroke-opacity': state === 'lock' ? 0.45 : 1 });
      mk('circle', { cx: cx, cy: cy, r: 41, fill: 'none', stroke: '#C8A24A', 'stroke-opacity': state === 'lock' ? 0.25 : 0.4, 'stroke-width': 2 });
      if (state === 'done') {
        mk('path', { d: 'M' + (cx - 18) + ' ' + (cy + 1) + ' l 13 14 l 24 -28', fill: 'none', stroke: '#0E5A48', 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      } else if (state === 'now') {
        mk('path', { d: 'M' + cx + ' ' + (cy - 26) + ' c 18 9 22 27 0 44 c -22 -17 -18 -35 0 -44 z', fill: '#2E8B62' });
        mk('path', { d: 'M' + cx + ' ' + (cy - 14) + ' l 0 30', fill: 'none', stroke: '#F3D99B', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-opacity': '0.75' });
      } else {
        mk('rect', { x: cx - 17, y: cy - 3, width: 34, height: 26, rx: 8, fill: 'none', stroke: '#E6C97F', 'stroke-width': 5, 'stroke-opacity': '0.85' });
        mk('path', { d: 'M' + (cx - 10) + ' ' + (cy - 3) + ' v -9 a 10 10 0 0 1 20 0 v 9', fill: 'none', stroke: '#E6C97F', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-opacity': '0.85' });
      }

      var hit = mk('circle', { cx: cx, cy: cy, r: Math.max(70, s.r / 2 + 22), fill: 'transparent', class: 'stHit' });
      hit.style.pointerEvents = 'all';
      hit.style.cursor = 'pointer';
      hit.addEventListener('click', safe(function (e) {
        e.preventDefault(); e.stopPropagation();
        if (state === 'lock') { toast(arNum(n) + ' · ' + K('C01_9')); return; }
        nav(STATIONS[i][0]);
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
    /* القرص المختار: تعبئة غامقة + إطار ذهبي زي الدليل، والباقي فاتح باهت،
       عشان مايبقاش فيه اتنين باينين كمختارين في نفس الوقت */
    function paintAge(sel) {
      grp.forEach(function (x) {
        var isSel = (x === sel);
        x.classList.toggle('on', isSel);
        x.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        x.setAttribute('style', (x._base || '') + (isSel
          ? ';background:linear-gradient(180deg,#145F4B,#0A3D30);background-image:linear-gradient(180deg,#145F4B,#0A3D30);color:#FBF3DE;opacity:1;box-shadow:0 0 0 3px #E6C97F'
          : ';background:#FFFCF4;background-image:none;color:#0B4C3D;opacity:.75;box-shadow:none'));
      });
    }
    grp.forEach(function (d) {
      var base = freeze(d);
      d._base = base;
      d.setAttribute('data-age', txt(d));
      d.setAttribute('role', 'button');
      d.setAttribute('aria-pressed', 'false');
      d.style.cursor = 'pointer';
      /* الكارت اللي حواليهم ممكن يكون pointer-events:none، فالتاتش ميوصلش للقرص */
      d.style.pointerEvents = 'auto';
      d.addEventListener('click', safe(function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        paintAge(d);
        SET({ age: txt(d) });
        pop(d);
      }));
    });
    /* السن المحفوظ يبان مختار لما يرجع للشاشة */
    var savedAge = null;
    try { var SV = window.NafasApp && window.NafasApp.get ? window.NafasApp.get('state') : null; if (SV && SV.age) { savedAge = SV.age; } } catch (e) { }
    if (savedAge) {
      var hitAge = null;
      grp.forEach(function (d) { if (!hitAge && txt(d) === savedAge) { hitAge = d; } });
      if (hitAge) { paintAge(hitAge); }
    }
  }



  /* الكروت اللي ملهاش شاشة حقيقية متبقاش قابلة للضغط ولا تودّي لمكان غلط */
  function bindDeadCards(el, code) {
    qa('[data-card]', el).forEach(function (c) {
      var i = +c.getAttribute('data-card');
      var dest = (window.NafasApp && window.NafasApp.route) ? window.NafasApp.route(code, i) : null;
      if (dest) { return; }
      if (c.__keep) { return; }
      c.removeAttribute('data-card');
      c.classList.remove('fx');
      /* كارت فيه إدخال أو عنصر تفاعلي مايتقفلش: كان بيبلع اللمس فالحقل ماياخدش فوكس
         والكيبورد مايفتحش، وتغيير السن والتبديل مايوصلهمش الضغط */
      if (c.querySelector('input,textarea,select,[contenteditable],[data-opt],[data-tf],[data-chk],[data-go],[data-btn],.chip,.pill,.btn,.seal,.sw')) {
        c.style.cursor = 'default';
        return;
      }
      c.classList.add('cd-static');
      c.style.cursor = 'default';
      c.style.pointerEvents = 'none';
    });
  }


  /* ---------------- A09: الوقائي والإنقاذ ---------------- */
  function bindTreatment(el) {
    var map = [[K('A09_5'), 'A09a'], [K('A09_8'), 'A09b']];
    qa('.cd', el).forEach(function (c) {
      var t = txt(c);
      for (var i = 0; i < map.length; i++) {
        if (map[i][0] && t.indexOf(map[i][0]) === 0 || (map[i][0] && t.indexOf(map[i][0]) >= 0 && t.length < 80)) {
          var dest = map[i][1];
          c.__keep = 1;
          freeze(c);
          c.style.cursor = 'pointer';
          c.classList.add('fx');
          c.addEventListener('click', safe(function (ev) {
            ev.preventDefault(); ev.stopPropagation();
            pop(c);
            setTimeout(function () { nav(dest); }, 140);
          }), true);
          return;
        }
      }
    });
  }


  /* ---------------- A05: اختبار التحكّم (٤ أسئلة) ---------------- */
  function bindControl(el) {
    var rows = qa('.row[data-card]', el);
    var ans = {};
    var savedAns = (ST().control) || {};
    var card = el.querySelector('.resultCard');
    var h = card && card.querySelector('h3'), pp = card && card.querySelector('p:last-of-type');
    function paint(pill, on) {
      if (on) {
        pill.style.background = 'linear-gradient(180deg,#145F4B,#0A3D30)';
        pill.style.color = '#FBF3DE';
        pill.style.borderColor = '#E6C97F';
        pill.style.transform = 'scale(1.04)';
      } else {
        pill.style.background = '#FFFCF4';
        pill.style.color = '#0B4C3D';
        pill.style.borderColor = 'rgba(200,162,74,.5)';
        pill.style.transform = 'none';
      }
    }
    /* the floating disclaimer bubble overlaps the CTA: fold its line into the result card */
    [].forEach.call(el.querySelectorAll('div'), function (n) {
      if (n.children.length === 0 && (n.textContent || '').trim() === K('A05_19')) {
        var box = n.parentNode;
        while (box && box !== el && box.getBoundingClientRect().height < 120) { box = box.parentNode; }
        if (box && box !== el) { box.style.display = 'none'; }
      }
    });
    if (h) { h.textContent = K('A05_23') || h.textContent; }
    if (pp) { pp.textContent = (K('A05_24') || '') + ' · ' + K('A05_19'); }
    rows.forEach(function (row, i) {
      var kids = [].slice.call(row.children).filter(function (n) { return n.tagName !== 'DIV' || n.textContent.trim().length < 12; });
      var pills = [].slice.call(row.children).slice(1);
      if (pills.length < 2) { return; }
      row.removeAttribute('data-card');
      row.classList.add('fx');
      pills.forEach(function (pill, k) {
        paint(pill, false);
        if (savedAns[i] !== undefined) { ans[i] = savedAns[i]; paint(pills[0], savedAns[i] === 0); paint(pills[1], savedAns[i] === 1); }
        pill.style.cursor = 'pointer';
        pill.style.transition = 'transform .16s ease, background .2s ease';
        pill.addEventListener('click', safe(function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          ans[i] = k === 1 ? 1 : 0;
          paint(pills[0], k === 0); paint(pills[1], k === 1);
          var keep = ST().control || {};
          keep[i] = ans[i];
          SET({ control: keep });
          var done = Object.keys(ans).length;
          if (done === rows.length) {
            var yes = Object.keys(ans).filter(function (x) { return ans[x] === 1; }).length;
            if (h) { h.textContent = yes ? K('A05_17') : K('A05_21'); }
            if (pp) { pp.textContent = (yes ? K('A05_18') : K('A05_22')) + ' · ' + K('A05_19'); }
            if (card) { card.classList.add('pop'); setTimeout(function () { card.classList.remove('pop'); }, 500); }
          }
        }), false);
      });
    });
    if (Object.keys(ans).length === rows.length && rows.length) {
      var yesSaved = Object.keys(ans).filter(function (x) { return ans[x] === 1; }).length;
      if (h) { h.textContent = yesSaved ? K('A05_17') : K('A05_21'); }
      if (pp) { pp.textContent = (yesSaved ? K('A05_18') : K('A05_22')) + ' · ' + K('A05_19'); }
    }
  }


  /* ---------------- C04: سؤال سريع - 3 مستويات × 3 أسئلة ---------------- */
  function bindQuickQuiz(el) {
    var code = el.getAttribute('data-code') || 'C04';
    var body = el.querySelector('.body');
    if (!body) { return; }
    var opts = qa('[data-opt]', el);
    if (!opts.length) {
      opts = [].filter.call(body.children, function (n) {
        return n.tagName === 'DIV' && !n.classList.contains('cd') && !n.classList.contains('dots') && !n.querySelector('[data-btn]') && (n.textContent || '').trim().length > 1;
      }).slice(0, 3);
    }
    if (!opts.length) { return; }
    var h3 = el.querySelector('.cd h3');
    var dots = el.querySelectorAll('.dots i');
    var praise = [].filter.call(el.querySelectorAll('div'), function (n) {
      return n.children.length === 0 && (n.textContent || '').trim() === (K(code + '_10') || K('C04_10'));
    })[0];
    if (praise) { praise.style.transition = 'opacity .2s ease'; praise.style.opacity = '0'; }
    function st() {
      var S = ST();
      if (!S.game) { S.game = {}; }
      if (!S.game[code]) { S.game[code] = { level: 1, round: 0 }; }
      return S.game[code];
    }
    function save() {
      var S = ST(), g = st();
      S.game[code] = g;
      SET({ game: S.game });
    }
    function paint() {
      var g = st(), n = (g.level - 1) * 3 + g.round + 1;
      var q = K(code + 'Q' + n + '_q');
      if (!q) { return false; }
      if (h3) { h3.textContent = q; }
      var ok = +K(code + 'Q' + n + '_ok');
      opts.forEach(function (o, i) {
        var label = K(code + 'Q' + n + '_' + (i + 1)) || '';
        o.innerHTML = '<span>' + label + '</span><span></span>';
        o.style.background = '#FFFCF4';
        o.style.color = '#0B4C3D';
        o.style.borderColor = 'rgba(200,162,74,.5)';
        o.setAttribute('data-opt', String(i));
        if (i + 1 === ok) { o.setAttribute('data-correct', '1'); } else { o.removeAttribute('data-correct'); }
        o.removeAttribute('data-locked');
        o.classList.remove('picked-wrong', 'picked-right');
      });
      if (praise) { praise.style.opacity = '0'; }
      for (var d = 0; d < dots.length; d++) {
        if (d < g.level) { dots[d].classList.add('on'); } else { dots[d].classList.remove('on'); }
      }
      return true;
    }
    if (!paint()) { return; }
    var hint = K('UI_QUIZ_HINT');
    if (hint) {
      [].forEach.call(el.querySelectorAll('div'), function (n) {
        if (n.children.length) { return; }
        var t = (n.textContent || '').trim();
        if (/^(\u063a\u0644\u0637|\u0635\u062d)[!\u060c]/.test(t) || /^(Wrong|Right|Correct)[!,.]/.test(t)) { n.textContent = hint; }
      });
    }
    opts.forEach(function (o) {
      o.addEventListener('click', function (e) {
        /* وقف الحدث دايمًا قبل أي رجوع: app.js عنده معالج عام لـ[data-opt] بينقّل لشاشة تانية */
        e.preventDefault(); e.stopPropagation();
        if (o.getAttribute('data-locked')) { return; }
        if (!o.hasAttribute('data-correct')) {
          if (!document.getElementById('qtry-css')) {
            var qs = document.createElement('style');
            qs.id = 'qtry-css';
            qs.textContent = '@keyframes qshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}.qshake{animation:qshake .3s ease-in-out 2}.qtry{margin:2px 0 8px;text-align:center;font-size:26px;line-height:1.4;color:#B4622E;font-weight:600;opacity:0;transition:opacity .18s}';
            document.head.appendChild(qs);
          }
          o.classList.remove('qshake');
          void o.offsetWidth;
          o.classList.add('qshake');
          var par = o.parentNode, tr = par.querySelector('.qtry');
          if (!tr) { tr = document.createElement('div'); tr.className = 'qtry'; par.insertBefore(tr, o.nextSibling); }
          tr.textContent = K('UI_QUIZ_TRY');
          tr.style.opacity = '1';
          return;
        }
        var g = st(), n = (g.level - 1) * 3 + g.round + 1;
        var last = (g.level === 3 && g.round === 2);
        if (last) {
          o.setAttribute('data-locked', '1');
          o.classList.add('picked-right');
          pop(o);
          if (praise) { praise.style.opacity = '1'; }
          setTimeout(function () {
            var nx = (window.NafasApp && window.NafasApp.next) ? window.NafasApp.next(code) : null;
            if (nx) { nav(nx); }
          }, 900);
          return;
        }
        o.setAttribute('data-locked', '1');
        o.classList.add('picked-right');
        pop(o);
        if (praise) { praise.style.opacity = '1'; }
        if (g.round < 2) { g.round += 1; } else { g.level += 1; g.round = 0; }
        save();
        setTimeout(function () { paint(); }, 320);
      }, true);
    });
  }


  /* ---------------- صح/غلط: 3 مستويات × 3 أسئلة ---------------- */
  function bindTrueFalse(el) {
    var code = el.getAttribute('data-code') || 'C06';
    var h3 = el.querySelector('.cd h3');
    var opts = qa('[data-tf]', el);
    if (!h3 || opts.length < 2) { return; }
    var tfPraise = [].filter.call(el.querySelectorAll('div'), function (n) {
      return n.children.length === 0 && (n.textContent || '').trim() === K(code + '_8');
    })[0];
    if (tfPraise) { tfPraise.style.transition = 'opacity .2s ease'; tfPraise.style.opacity = '0'; }
    if (tfPraise) {
      opts.forEach(function (o) {
        o.addEventListener('click', function () { if (o.hasAttribute('data-correct')) { tfPraise.style.opacity = '1'; } }, true);
      });
    }
    function st() {
      var S = ST();
      if (!S.game) { S.game = {}; }
      if (!S.game[code]) { S.game[code] = { level: 1, round: 0 }; }
      return S.game[code];
    }
    function paint() {
      var g = st(), n = (g.level - 1) * 3 + g.round + 1;
      var q = K(code + 'Q' + n + '_q');
      if (!q) { return false; }
      h3.textContent = q;
      var ok = +K(code + 'Q' + n + '_ok');
      opts.forEach(function (o, i) {
        o.removeAttribute('data-correct');
        o.removeAttribute('data-locked');
        o.classList.remove('picked-wrong', 'picked-right');
        o.style.background = '#FFFCF4';
        o.style.color = '#0B4C3D';
        o.style.borderColor = 'rgba(200,162,74,.5)';
        if (i + 1 === ok) { o.setAttribute('data-correct', '1'); }
      });
      return true;
    }
    if (!paint()) { return; }
    opts.forEach(function (o) {
      o.addEventListener('click', function (e) {
        /* لازم نوقف الحدث دايمًا: app.js عنده معالج عام لـ[data-tf] بيروح لشاشة تانية */
        e.preventDefault(); e.stopPropagation();
        if (!o.hasAttribute('data-correct') || o.getAttribute('data-locked')) { return; }
        var g = st();
        if (g.level === 3 && g.round === 2) {
          o.setAttribute('data-locked', '1');
          o.classList.add('picked-right');
          pop(o);
          setTimeout(function () {
            var nx = (window.NafasApp && window.NafasApp.next) ? window.NafasApp.next(code) : null;
            if (nx) { nav(nx); }
          }, 900);
          return;
        }
        o.setAttribute('data-locked', '1');
        o.classList.add('picked-right');
        pop(o);
        if (g.round < 2) { g.round += 1; } else { g.level += 1; g.round = 0; }
        var S = ST(); S.game[code] = g; SET({ game: S.game });
        setTimeout(paint, 320);
      }, true);
    });
  }

  /* ---------------- C14: رتّب الخطوات ---------------- */
  function bindOrder(el) {
    var rows = qa('.row[data-card]', el);
    var step = 0;
    var chk = el.querySelector('[data-btn]');
    if (chk) {
      chk.addEventListener('click', function (ev) {
        /* الزرار ده بتاعنا: بنوقف الحدث دايمًا عشان app.js ما ينقّلش كمان (كان بيحصل تنقّل مزدوج
           وبيرجّع الطفل لـ C14/C15 بعد ما يكون خلص) */
        ev.preventDefault(); ev.stopPropagation();
        if (step < rows.length) { toast(K('C14_14')); return; }
        var nx = (window.NafasApp && window.NafasApp.next) ? window.NafasApp.next(el.getAttribute('data-code') || 'C14') : null;
        if (nx) { nav(nx); }
      }, true);
    }
    rows.forEach(function (r, i) {
      r.removeAttribute('data-card');
      r.style.cursor = 'pointer';
      r.style.borderRadius = '36px';
      r.style.transition = 'background .2s ease, transform .15s ease';
      r.addEventListener('click', safe(function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        if (i === step) {
          r.style.background = 'linear-gradient(180deg,#3E9B6E,#1E6A4B)';
          r.style.transform = 'scale(1.02)';
          [].forEach.call(r.querySelectorAll('h3,div'), function (n) { n.style.color = '#FFF6E6'; });
          step++;
          if (step === rows.length) {
            toast(K('C14_12'));
          }
        } else {
          r.classList.add('shake');
          setTimeout(function () { r.classList.remove('shake'); }, 620);
        }
      }), false);
    });
  }


  /* ---------------- C20: خُد نفس (4s inhale / 6s exhale) ---------------- */
  function bindBreath(el) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var wrap = el.querySelector('.body > div');
    if (!wrap) { return; }
    var pills = [].filter.call(el.querySelectorAll('div'), function (n) {
      var t = (n.textContent || '').trim();
      return n.children.length === 0 && (t === K('C20_6') || t === K('C20_7'));
    });
    if (pills.length < 2) { return; }
    if (reduce) { return; }
    var startP = pills[0], stopP = pills[1];
    startP.textContent = K('C20_9');
    stopP.textContent = K('C20_10');
    startP.style.cursor = 'pointer';
    stopP.style.cursor = 'pointer';
    /* hide the static labels, put a breathing disc in their place */
    [].forEach.call(wrap.children, function (n) {
      var t = (n.textContent || '').trim();
      if (!n.tagName.match(/^(svg|SVG)$/) && (t === K('C20_4') || t === K('C20_5'))) { n.style.opacity = '0'; }
    });
    var ARD = '٠١٢٣٤٥٦٧٨٩';
    function fmt(n) {
      var d = String(n);
      if (document.documentElement.getAttribute('lang') === 'en') { return d; }
      return d.replace(/[0-9]/g, function (x) { return ARD[+x]; });
    }
    var disc = document.createElement('div');
    disc.style.cssText = 'position:absolute;left:50%;top:190px;width:560px;height:560px;margin-left:-280px;border-radius:50%;' +
      'background:linear-gradient(180deg,#145F4B,#0A3D30);border:3px solid #E6C97F;' +
      'box-shadow:0 30px 60px -34px rgba(10,61,48,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;' +
      'transform:scale(.55);will-change:transform;';
    var lab = document.createElement('div');
    lab.style.cssText = 'font-size:52px;color:#F3D99B;font-weight:600;margin-bottom:6px;';
    lab.textContent = K('C20_4');
    var cnt = document.createElement('div');
    cnt.style.cssText = 'font-size:104px;color:#FCF7EC;font-weight:700;line-height:1;';
    cnt.textContent = fmt(4);
    disc.appendChild(lab); disc.appendChild(cnt);
    wrap.appendChild(disc);
    var raf = 0, t0 = 0, running = false;
    function ease(p) { return p * p * (3 - 2 * p); }
    function frame(ts) {
      if (!t0) { t0 = ts; }
      var t = (ts - t0) / 1000, cyc = t % 10, inhale = cyc < 4;
      var p = inhale ? cyc / 4 : 1 - (cyc - 4) / 6;
      disc.style.transform = 'scale(' + (0.55 + 0.45 * ease(p)).toFixed(3) + ')';
      lab.textContent = inhale ? K('C20_4') : K('C20_7');
      cnt.textContent = fmt(inhale ? Math.max(1, Math.ceil(4 - cyc)) : Math.max(1, Math.ceil(10 - cyc)));
      if (running && el.isConnected) { raf = requestAnimationFrame(frame); } else { running = false; }
    }
    function start() {
      if (running) { return; }
      running = true; t0 = 0; raf = requestAnimationFrame(frame);
      startP.style.background = 'linear-gradient(180deg,#3E9B6E,#1E6A4B)';
      startP.style.color = '#FFF6E6';
      stopP.style.background = '#FFFCF4';
      stopP.style.color = '#0B4C3D';
    }
    function stop() {
      running = false;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      disc.style.transform = 'scale(.55)';
      lab.textContent = K('C20_4');
      cnt.textContent = fmt(4);
      startP.style.background = '#FFFCF4';
      startP.style.color = '#0B4C3D';
    }
    startP.addEventListener('click', safe(function (ev) { ev.preventDefault(); ev.stopPropagation(); start(); }), false);
    stopP.addEventListener('click', safe(function (ev) { ev.preventDefault(); ev.stopPropagation(); stop(); }), false);
    start();
  }

  /* أي زرار رئيسي مش مربوط بأي data-* يودّي للشاشة اللي بعدها */
  function bindPrimary(el, code) {
    var btn = el.querySelector('.cta,.btn');
    if (!btn || btn.__fx) { return; }
    if (btn.hasAttribute('data-btn') || btn.hasAttribute('data-go')) { return; }
    btn.__fx = 1;
    freeze(btn);
    btn.style.cursor = 'pointer';
    btn.addEventListener('click', safe(function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      pop(btn);
      var nx = (window.NafasApp && window.NafasApp.next) ? window.NafasApp.next(code) : null;
      if (nx) { setTimeout(function () { nav(nx); }, 130); }
    }), true);
  }


  /* ---------------- V01: فيديوهات نَفَس ---------------- */
  function bindVideos(el) {
    var v = el.querySelector('#nvid');
    if (!v) { return; }
    var line = el.querySelector('#vsrc');
    var data = [
      { src: 'videos/nafas-1.mp4', poster: 'videos/thumb-1.jpg', line: K('V01_5'), dur: K('V01_9') },
      { src: 'videos/nafas-2.mp4', poster: 'videos/thumb-2.jpg', line: K('V01_6'), dur: K('V01_10') }
    ];
    function pick(i) {
      var d = data[i] || data[0];
      v.setAttribute('poster', d.poster);
      if (v.getAttribute('src') !== d.src) { v.setAttribute('src', d.src); try { v.load(); } catch (e) { } }
      if (line) { line.textContent = d.line; }
      var du = el.querySelector('#vdur'); if (du) { du.textContent = d.dur; }
      qa('[data-vid]', el).forEach(function (x, j) {
        x.style.outline = (j === i) ? '5px solid #E6C97F' : 'none';
        x.style.outlineOffset = '-3px';
      });
    }
    var back = el.querySelector('.btn[data-go]');
    var from = window.__vidFrom || 'C13';
    if (back) {
      back.setAttribute('data-go', from);
      back.textContent = (from === 'C13') ? (K('V01_7') || '') : (K('V01_13') || '\u0631\u062C\u0648\u0639');
    }
    qa('[data-vid]', el).forEach(function (c) {
      c.addEventListener('click', safe(function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        pick(+c.getAttribute('data-vid'));
        pop(c);
      }), true);
    });
    pick(0);
  }

  /* لينك الفيديوهات: محطة البخاخ (C13) وبيت الكبير (S04) وبيت الأم (S05) */
  var VID_BTN = 'height:150px;border-radius:40px;display:flex;align-items:center;justify-content:center;gap:14px;' +
    'font-size:38px;font-weight:600;color:#F7EEDC;background:#0E5C46;border:0;cursor:pointer;' +
    'box-shadow:0 10px 20px -16px rgba(6,40,30,.7);';
  function vidBtn(label) {
    var b = document.createElement('div');
    b.setAttribute('data-vidlink', '1');
    b.setAttribute('data-go', 'V01');
    b.textContent = '\u25B6 ' + label;
    return b;
  }
  function bindVideoLink(el, code) {
    if (el.querySelector('[data-vidlink]')) { return; }
    if (code === 'C13') {
      var body = el.querySelector('.body') || el;
      var b = vidBtn(K('V01_8') || '');
      b.style.cssText = 'position:relative;margin:34px 0 0;width:100%;height:150px;min-height:150px;flex:0 0 150px;border-radius:75px;' +
        'display:flex;align-items:center;justify-content:center;gap:16px;font-size:46px;font-weight:600;' +
        'color:#F7EEDC;background:#0E5C46;border:1.5px solid rgba(230,201,127,.8);cursor:pointer;' +
        'box-shadow:0 10px 20px -12px rgba(6,40,30,.7)';
      body.appendChild(b);
      b.addEventListener('click', function () { window.__vidFrom = 'C13'; }, true);
      return;
    }
    if (code === 'S04') {
      var grid = el.querySelector('.sect.tools .grid');
      if (!grid) { return; }
      var g = vidBtn(K('V01_12') || '');
      g.style.cssText = VID_BTN + 'grid-column:1/-1';
      grid.appendChild(g);
      g.addEventListener('click', function () { window.__vidFrom = 'S04'; }, true);
      return;
    }
    if (code === 'S05') {
      var body2 = el.querySelector('.body');
      if (!body2) { return; }
      var wrap = document.createElement('div');
      wrap.style.cssText = 'margin-top:26px';
      var w = vidBtn(K('V01_12') || '');
      w.style.cssText = VID_BTN;
      wrap.appendChild(w); body2.appendChild(wrap);
      /* الزر لازم يقف كله على البيج فوق الموجة، بنفس المسافة اللي فوقه */
      [].forEach.call(body2.querySelectorAll('.gap'), function (g) { g.style.height = '2px'; g.style.minHeight = '2px'; });
      var off = 0;
      function fit() {
        var band = [].filter.call(el.querySelectorAll('svg'), function (n) {
          var r = n.getBoundingClientRect(); return r.width > 300 && r.top > 200;
        })[0];
        if (!band) { return; }
        var over = wrap.getBoundingClientRect().bottom - band.getBoundingClientRect().top + 12;
        if (over > 0) {
          off += Math.ceil(over);
          body2.style.transform = 'translateY(-' + off + 'px)';
        }
      }
      [80, 320, 800, 1400].forEach(function (t) { setTimeout(fit, t); });
      w.addEventListener('click', function () { window.__vidFrom = 'S05'; }, true);
      return;
    }
  }


  /* ---------------- A02: سؤال واحد وتصحيح فوري ---------------- */
  function a02Card(t) {
    var sc = t.closest && t.closest('.screen[data-code="A02"]');
    if (!sc) { return null; }
    var c = t.closest('.fx');
    if (!c || (c.className || '').trim() !== 'fx') { return null; }
    return { sc: sc, card: c };
  }
  function a02Bubble(sc) {
    return [].filter.call(sc.querySelectorAll('div'), function (n) {
      return n.children.length === 0 && /^\u0635\u062d/.test((n.textContent || '').trim());
    })[0];
  }
  function a02Paint(sc) {
    var b = a02Bubble(sc);
    if (!b) { return; }
    b.style.transition = 'opacity .25s ease';
    b.style.opacity = '0';
  }
  function a02Answer(card, sc) {
    var cards = [].filter.call(sc.querySelectorAll('.fx'), function (n) { return (n.className || '').trim() === 'fx'; });
    var i = cards.indexOf(card);
    var b = a02Bubble(sc);
    if (i === 1) {
      card.style.background = 'linear-gradient(180deg,#3E9B6E,#1E6A4B)';
      card.style.color = '#fff';
      if (b) { b.style.transition = 'opacity .25s ease'; b.style.opacity = '1'; }
      try { var S = ST(); S.done = S.done || {}; S.done.A02 = 1; SET({ done: S.done }); } catch (x) { }
      setTimeout(function () { nav('A03'); }, 1200);
    } else {
      card.classList.add('shake');
      setTimeout(function () { card.classList.remove('shake'); }, 620);
    }
  }
  if (!window.__a02) {
    window.__a02 = 1;
    document.addEventListener('click', function (e) {
      var hit = a02Card(e.target);
      if (!hit) { return; }
      e.stopPropagation();
      e.preventDefault();
      a02Answer(hit.card, hit.sc);
    }, true);
  }

  /* ---------------- A15: زرار الاتصال ١٢٣ ---------------- */
  function bindA15(el) {
    var want = (K('A15_14') || '').trim();
    var all = el.querySelectorAll('.cd,.row,div,a,button'), hit = null;
    for (var i = 0; i < all.length && !hit; i++) {
      var c = all[i], t = (c.textContent || '').trim();
      if (!t || t.length > 60) { continue; }
      if (t === want) { hit = c; }
    }
    if (!hit) {
      for (var j = 0; j < all.length && !hit; j++) {
        var d = all[j], u = (d.textContent || '').trim();
        if (u && u.length < 40 && /123|١٢٣/.test(u) && d.children.length <= 1) { hit = d; }
      }
    }
    if (!hit || hit.getAttribute('data-a15dial')) { return; }
    hit.setAttribute('data-a15dial', '1');
    hit.style.cursor = 'pointer';
    hit.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (window.Nafas && window.Nafas.dial) { window.Nafas.dial('123'); }
      else { window.location.href = 'tel:123'; }
    }, true);
  }
  var TARGETS = { C17: bindQuickQuiz, C10: bindQuickQuiz, C12: bindQuickQuiz, C06: bindTrueFalse, C16: bindTrueFalse, C20: bindBreath, C04: bindQuickQuiz, C14: bindOrder, A05: bindControl, S03: bindSetup, S09: bindLog, A15: bindA15, S10: bindRemind, C07: bindTriggers, C08: bindSort, C01: bindJourney, V01: bindVideos };
  function onScreen(el) {
    var code = el.getAttribute('data-code') || '';
    var f = TARGETS[code];
    if (f) { try { f(el, code); } catch (e) { err(e); } }
    try { bindMascot(el, code); } catch (e) { err(e); }
    try { if (code === 'A02') { a02Paint(el); } } catch (e) { err(e); }
    try { bindVideoLink(el, code); } catch (e) { err(e); }
    try { bindPrimary(el, code); } catch (e) { err(e); }
    try { bindDeadCards(el, code); } catch (e) { err(e); }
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
