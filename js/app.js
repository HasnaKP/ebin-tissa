/* James & Amelia – wedding invitation. Plain JS, no dependencies. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var IMG = 'https://imagedelivery.net/pXU-KzWtO2cgM-XrR20TQg/';
  var WEDDING_AT = '2026-12-30T11:00:00+05:30';
  var KEY = 'james-amelia:';
  var params = new URLSearchParams(location.search);
  var GUEST = (params.get('guest') || '').trim().slice(0, 60);
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- data ---------- */
  /* free-licence stock photos from Unsplash (demo only) */
  var GALLERY = ['1779475501433-69a3a0b310f8', '1591604466107-ec97de577aff', '1606216794079-73f85bbd57d5',
    '1607190074257-dd4b7af0309f', '1606216794074-735e91aa2c92', '1460978812857-470ed1c77af0',
    '1465495976277-4387d4b0b4c6', '1519741196428-6a2175fa2557', '1615164825769-b9bbba2906e9',
    '1720535874037-baa991defb3b', '1614618586684-7afae48a15d3', '1550180390-11f5e76784c8',
    '1529635004337-98bdc35214a7', '1474867985807-96ca17098cc9', '1758810411894-3c0f092f305f'];
  var PARTY = [
    { side: 'The Groom\u2019s Side', people: [
      ['Sophia William', 'Sister'], ['Daniel William', 'Brother'], ['Michael Turner', 'Brother-in-law'],
      ['Ethan Turner', 'Nephew'], ['Emma Turner', 'Niece'], ['Lily Turner', 'Niece']] },
    { side: 'The Bride\u2019s Side', people: [
      ['Olivia Grace', 'Sister'], ['Henry Grace', 'Brother']] }
  ];
  var TICKER = ['James', 'Amelia', 'Holy Matrimony · 30 December 2026', 'St. Dominic’s Cathedral', 'Kanjirappally'];

  /* ---------- storage (swap this object for a real backend to share across guests) ---------- */
  var Store = {
    get: function (k, d) { try { var v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { toast('Could not save on this device', true); } }
  };

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2800);
  }

  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }
  function initials(n) { return String(n || '?').trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }

  /* ---------- guest personalisation ---------- */
  if (GUEST) {
    $('#dear').textContent = 'Dear ' + GUEST;
    $('#greet').textContent = GUEST + ', we’d love to have you with us';
    $('#nameField').style.display = 'none';
    $('#wName').value = GUEST.slice(0, 40);
  }

  /* ---------- events filter (?events=abc) ---------- */
  var EV = (function () {
    var raw = (params.get('events') || '').toLowerCase(), out = '';
    'abc'.split('').forEach(function (l) { if (raw.indexOf(l) >= 0) out += l; });
    return out === 'abc' ? '' : out;
  })();
  if (EV) {
    $$('.event[data-ev], .pick[data-ev]').forEach(function (el) { if (EV.indexOf(el.dataset.ev) < 0) el.remove(); });
    if (EV.indexOf('b') < 0) {
      var rc = $('.event[data-ev="c"]');
      if (rc) { $('.event-desc', rc).textContent = 'Join us as we celebrate our marriage'; $('.info-row', rc).style.display = 'none'; $('.info-sep', rc).style.display = 'none'; }
    }
  }

  /* ---------- static builds ---------- */
  (function buildTicker() {
    var html = '';
    for (var r = 0; r < 2; r++) TICKER.forEach(function (t) { html += '<span>' + esc(t) + ' <i>✦</i></span>'; });
    $('#ticker').innerHTML = html;
  })();

  (function buildParty() {
    var html = '';
    PARTY.forEach(function (g) {
      html += '<div class="side">' + esc(g.side) + '</div><div class="people">';
      g.people.forEach(function (p) {
        html += '<div class="person"><div class="avatar">' + esc(p[0][0]) + '</div>' +
          '<div class="person-name">' + esc(p[0]) + '</div><div class="person-role">' + esc(p[1]) + '</div></div>';
      });
      html += '</div>';
    });
    $('#party-list').innerHTML = html;
  })();

  (function buildGallery() {
    var strip = $('#strip'), dots = $('#dots');
    GALLERY.forEach(function (id, i) {
      var f = document.createElement('figure'); f.className = 'polaroid';
      f.innerHTML = '<div class="pic"><img loading="lazy" alt="James &amp; Amelia" src="https://images.unsplash.com/photo-' + id + '?w=700&q=80"></div><figcaption>James &amp; Amelia ♡</figcaption>';
      strip.appendChild(f);
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Photo ' + (i + 1));
      b.onclick = function () { strip.scrollTo({ left: f.offsetLeft - (strip.clientWidth - f.offsetWidth) / 2, behavior: 'smooth' }); };
      dots.appendChild(b);
    });
    function mark() {
      var mid = strip.scrollLeft + strip.clientWidth / 2, best = 0, bd = Infinity;
      $$('.polaroid', strip).forEach(function (f, i) {
        var d = Math.abs(f.offsetLeft + f.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; }
      });
      $$('button', dots).forEach(function (b, i) { b.classList.toggle('on', i === best); });
    }
    var raf = 0;
    strip.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(mark); }, { passive: true });
    window.addEventListener('resize', mark);
    mark();
  })();

  /* ---------- calendar links ---------- */
  $$('.cal').forEach(function (a) {
    a.href = 'https://www.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent(a.dataset.title) +
      '&dates=' + a.dataset.start + '/' + a.dataset.end +
      '&location=' + encodeURIComponent(a.dataset.where) +
      '&details=' + encodeURIComponent(a.dataset.note);
  });

  /* ---------- music ---------- */
  var music = $('#music'), musicBtn = $('#musicBtn'), musicWanted = false;
  function paintMusic() { musicBtn.innerHTML = music.paused ? '&#9834;' : '&#9835;'; }
  function playMusic() {
    musicBtn.classList.add('on');
    var p = music.play();
    if (p && p.catch) p.catch(function () {
      var retry = function () { document.removeEventListener('click', retry, true); document.removeEventListener('touchend', retry, true); if (musicWanted) playMusic(); };
      document.addEventListener('click', retry, true); document.addEventListener('touchend', retry, true);
    });
  }
  music.addEventListener('play', paintMusic); music.addEventListener('pause', paintMusic);
  musicBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (music.paused) { musicWanted = true; playMusic(); } else { musicWanted = false; music.pause(); }
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (!music.paused) { music.pause(); music._resume = true; } }
    else if (music._resume) { music._resume = false; playMusic(); }
  });

  /* ---------- petals ---------- */
  function rainPetals() {
    if (reduceMotion) return;
    var cfg = [['2%', 17, 0, 15, 4.5], ['10%', 21, -3, 12, 5.5], ['20%', 25, -7, 18, 6, .5], ['32%', 19, -12, 13, 4],
      ['45%', 23, -2, 16, 5, .55], ['58%', 27, -15, 11, 6.5], ['68%', 20, -9, 15, 4.8, .6], ['78%', 22, -5, 19, 5.2],
      ['88%', 18, -18, 12, 6, .5], ['95%', 24, -11, 15, 4.6], ['15%', 29, -20, 10, 7, .45], ['50%', 16, -6, 14, 4.2],
      ['72%', 26, -14, 17, 5.8, .58], ['38%', 21, -8, 12, 5]];
    var tones = ['light', 'mid', 'deep'], host = $('#petals');
    cfg.forEach(function (c, i) {
      var d = document.createElement('div'); d.className = 'petal-drop';
      d.style.left = c[0]; d.style.setProperty('--dur', c[1] + 's'); d.style.setProperty('--delay', c[2] + 's');
      var p = document.createElement('div'); p.className = 'petal ' + tones[i % 3];
      p.style.setProperty('--w', c[3] + 'px'); p.style.setProperty('--sway', c[4] + 's'); p.style.setProperty('--delay', c[2] + 's');
      if (c[5]) p.style.setProperty('--op', c[5]);
      d.appendChild(p); host.appendChild(d);
    });
  }

  /* ---------- hero film ---------- */
  var titled = false, titleT;
  function titleHero() { if (titled) return; titled = true; clearTimeout(titleT); $('#home').classList.add('titled'); }
  function startFilm() {
    var v = $('#film-hero');
    v.loop = false; v.muted = true;
    v.addEventListener('ended', titleHero); v.addEventListener('error', titleHero);
    v.src = v.dataset.src;
    var p = v.play(); if (p && p.catch) p.catch(titleHero);
    titleT = setTimeout(titleHero, 15000);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (!v.paused && !v.ended) v.pause(); }
      else if (v.paused && !v.ended && !titled) v.play().catch(function () {});
    });
  }

  /* ---------- scroll UI ---------- */
  function revealVisible() {
    $$('.reveal:not(.in)').forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight * .92) el.classList.add('in'); });
  }
  function bindScroll() {
    var bar = $('#progress');
    window.addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
      document.body.classList.toggle('nav-visible', scrollY > innerHeight * .72);
      revealVisible();
    }, { passive: true });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: .1 });
      $$('.reveal').forEach(function (el) { io.observe(el); });
    } else $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- auto-scroll: drifts down, rests at each section, stops at RSVP ---------- */
  var AutoScroll = (function () {
    var SPEED = 45, PAUSE = 2600, IDLE = 10000, DELAY = 3000, RETRY = 500;
    var running = false, done = false, armed = false, raf = 0, last = 0, acc = 0, pauseUntil = 0, idleT = 0, startT = 0, touchedAt = 0, panels = [], panelsAt = 0;
    var sc = document.scrollingElement || document.documentElement;
    function topOf(el) { return Math.round(el.getBoundingClientRect().top + sc.scrollTop); }
    function stopY() {
      var max = sc.scrollHeight - sc.clientHeight, el = $('#rsvp') || $('#wishes') || $('footer');
      return el ? Math.min(topOf(el), max) : max;
    }
    function playingVideo() {
      return $$('video').some(function (v) {
        if (v.paused || v.ended || !v.offsetHeight) return false;
        var r = v.getBoundingClientRect(), seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
        if (seen < Math.min(r.height, innerHeight) * .3) return false;
        if (!v._watched) { v._watched = true; v.addEventListener('ended', resumeAfterVideo); v.addEventListener('pause', resumeAfterVideo); }
        return true;
      });
    }
    function resumeAfterVideo() { if (armed && !done && !running && Date.now() - touchedAt >= IDLE) { clearTimeout(startT); start(); } }
    function blocked() {
      var a = document.activeElement;
      return playingVideo() || $('#viewer.on') || document.body.classList.contains('locked') || !!(a && a.matches && a.matches('input,select,textarea'));
    }
    function step(t) {
      if (!running) return;
      if (!last) last = t;
      var dt = Math.min(100, t - last); last = t;
      if (t < pauseUntil) { raf = requestAnimationFrame(step); return; }
      var pos = sc.scrollTop, end = stopY();
      if (pos >= end - 1) { done = true; stop(); return; }
      acc += SPEED * dt / 1000;
      var move = Math.floor(acc);
      if (move >= 1) {
        acc -= move;
        var y = Math.min(end, pos + move), hit = null;
        if (t - panelsAt > 1000) {
          panelsAt = t;
          if (playingVideo()) { stop(); startT = setTimeout(start, RETRY); return; }
          panels = $$('section').filter(function (s) { return s.offsetHeight > 0; });
        }
        for (var i = 0; i < panels.length; i++) {
          var p = panels[i]; if (p._rested) continue;
          var top = topOf(p);
          if (top > pos && top <= y) { hit = p; y = top; break; }
        }
        sc.scrollTop = y;
        if (hit) { hit._rested = true; pauseUntil = t + PAUSE; }
      }
      raf = requestAnimationFrame(step);
    }
    function start() {
      if (done || running) return;
      if (blocked()) { clearTimeout(startT); startT = setTimeout(start, RETRY); return; }
      sc.style.scrollBehavior = 'auto'; running = true; last = 0; panelsAt = 0;
      raf = requestAnimationFrame(step);
    }
    function stop() { clearTimeout(startT); if (!running) return; running = false; cancelAnimationFrame(raf); sc.style.scrollBehavior = ''; }
    function took() { touchedAt = Date.now(); stop(); clearTimeout(idleT); if (!done) idleT = setTimeout(start, IDLE); }
    return {
      arm: function () {
        if (armed || reduceMotion) return; armed = true;
        ['touchstart', 'touchmove', 'wheel', 'mousedown', 'keydown'].forEach(function (ev) { addEventListener(ev, took, { passive: true }); });
        startT = setTimeout(start, DELAY);
      }
    };
  })();

  /* ---------- gate ---------- */
  var opened = false;
  $('#openBtn').addEventListener('click', function () {
    if (opened) return; opened = true;
    var gate = $('#gate');
    $('.gate-foot').style.opacity = 0; $('.gate-head').style.opacity = 0; $('.gate-scrim').style.opacity = 0;
    musicWanted = true; playMusic();
    setTimeout(function () {
      gate.classList.add('fading');
      setTimeout(function () { gate.classList.add('removed'); }, 1100);
      document.body.classList.remove('locked');
      document.body.classList.add('inside');
      $('#main').classList.add('shown');
      rainPetals(); startFilm(); bindScroll();
      window.scrollTo(0, 0);
      setTimeout(revealVisible, 50);
    }, 340);
    AutoScroll.arm();
  });

  /* ---------- countdown ---------- */
  (function countdown() {
    var head = $('#cdHead'), flipped = false;
    function pad(n) { return String(n).padStart(2, '0'); }
    function tick() {
      var diff = new Date(WEDDING_AT) - new Date(), d = Math.abs(diff);
      $('#cdD').textContent = pad(Math.floor(d / 864e5));
      $('#cdH').textContent = pad(Math.floor(d % 864e5 / 36e5));
      $('#cdM').textContent = pad(Math.floor(d % 36e5 / 6e4));
      $('#cdS').textContent = pad(Math.floor(d % 6e4 / 1e3));
      if (diff <= 0 && !flipped) { flipped = true; head.textContent = 'Together For'; }
    }
    tick(); setInterval(tick, 1000);
  })();

  /* ---------- film like ---------- */
  (function filmLike() {
    var b = $('#filmLike'), n = $('span', b);
    function paint() { var on = Store.get('filmLiked', false); b.classList.toggle('on', on); n.textContent = on ? '1' : ''; }
    b.addEventListener('click', function () { Store.set('filmLiked', !Store.get('filmLiked', false)); paint(); });
    paint();
  })();

  /* ---------- RSVP ---------- */
  (function rsvp() {
    var attending = true;
    var form = $('#rsvpForm'), thanks = $('#thanks'), summary = $('#summary'), evField = $('#eventsField');
    function renumber() {
      var n = GUEST ? 1 : 2;
      $$('.field').forEach(function (f) {
        if (f.style.display === 'none' || f.id === 'nameField') return;
        var num = $('.num', f); if (num) num.textContent = n++;
      });
    }
    function setAttend(yes) {
      attending = yes;
      $('#yes').classList.toggle('on', yes); $('#no').classList.toggle('on', !yes);
      evField.style.display = yes ? '' : 'none';
      renumber();
    }
    $('#yes').onclick = function () { setAttend(true); };
    $('#no').onclick = function () { setAttend(false); };
    $$('.pick').forEach(function (p) {
      var cb = $('input', p), out = $('output', p);
      cb.addEventListener('change', function () { p.classList.toggle('on', cb.checked); });
      $$('.stepper button', p).forEach(function (b) {
        b.onclick = function () { out.textContent = Math.max(1, Math.min(20, (+out.textContent || 1) + (+b.dataset.d))); };
      });
    });
    renumber();

    function showSummary(r) {
      form.style.display = 'none'; thanks.classList.remove('on'); summary.classList.add('on');
      $('#sumSub').textContent = r.attending ? 'We’re so glad you’re coming, ' + r.name + '!' : 'Thank you for letting us know, ' + r.name + '.';
      $('#sumResp').textContent = r.attending ? 'Joyfully accepts' : 'Regretfully declines';
      $('#sumEvRow').style.display = r.attending ? '' : 'none';
      $('#sumEv').innerHTML = r.events.map(function (e) { return '<span>' + esc(e.name) + ' · ' + e.count + '</span>'; }).join('');
      $('#sumNoteRow').style.display = r.note ? '' : 'none';
      $('#sumNote').textContent = r.note;
      $('#sumTime').textContent = r.time;
    }
    $('#confirm').onclick = function () {
      var name = GUEST || $('#rName').value.trim();
      if (!name) { toast('Please enter your name'); return; }
      var events = [];
      if (attending) {
        $$('.pick').forEach(function (p) { if ($('input', p).checked) events.push({ name: p.dataset.name, count: +$('output', p).textContent || 1 }); });
        if (!events.length) { toast('Please select at least one event'); return; }
      }
      var r = { name: name, attending: attending, events: events, note: $('#rNote').value.trim(),
        time: new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }), ts: Date.now() };
      Store.set('rsvp', r);
      form.style.display = 'none'; summary.classList.remove('on'); thanks.classList.add('on');
      $('#thanksMsg').textContent = attending ? 'Thank you, ' + name + '! We can’t wait to celebrate with you.'
        : 'Thank you, ' + name + '. You’ll be missed, but your blessings mean the world.';
    };
    $('#editRsvp').onclick = function () {
      var r = Store.get('rsvp', null);
      summary.classList.remove('on'); thanks.classList.remove('on'); form.style.display = '';
      if (!r) return;
      if (!GUEST) $('#rName').value = r.name;
      setAttend(r.attending);
      $$('.pick').forEach(function (p) {
        var hit = r.events.filter(function (e) { return e.name === p.dataset.name; })[0];
        $('input', p).checked = !!hit; p.classList.toggle('on', !!hit); $('output', p).textContent = hit ? hit.count : 1;
      });
      $('#rNote').value = r.note || '';
    };
    var saved = Store.get('rsvp', null);
    if (saved) showSummary(saved);
  })();

  /* ---------- wishes ---------- */
  (function wishes() {
    var PAGE = 6, shown = PAGE, photo = '', lastTs = 0;
    var grid = $('#wishGrid');
    var heart = function (on) { return '<svg viewBox="0 0 24 24" fill="' + (on ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8"><use href="#i-heart"/></svg>'; };
    function render() {
      var liked = Store.get('liked', {}), all = Store.get('wishes', []);
      $('#wishCountRow').hidden = !all.length;
      $('#wishCount').textContent = all.length;
      grid.innerHTML = '';
      if (!all.length) { grid.innerHTML = '<div class="empty">Be the first to send your blessings ♡</div>'; $('#moreWrap').hidden = true; return; }
      all.slice(0, shown).forEach(function (w) {
        var on = !!liked[w.id], c = document.createElement('div'); c.className = 'wish';
        c.innerHTML = '<div class="wish-top"><div class="initials">' + esc(initials(w.name)) + (w.photo ? '<img alt="" src="' + w.photo + '">' : '') + '</div>' +
          '<div><div class="wish-name">' + esc(w.name) + '</div><div class="wish-time">' + esc(w.time) + '</div></div></div>' +
          '<p class="wish-msg">' + esc(w.msg) + '</p>' +
          '<div class="wish-foot"><button type="button" class="like' + (on ? ' on' : '') + '">' + heart(on) + '<span>' + (w.likes || '') + '</span></button></div>';
        $('.like', c).onclick = function () {
          var list = Store.get('wishes', []), lk = Store.get('liked', {}), item = list.filter(function (x) { return x.id === w.id; })[0];
          if (!item) return;
          if (lk[w.id]) delete lk[w.id]; else lk[w.id] = 1;
          item.likes = Math.max(0, (item.likes || 0) + (lk[w.id] ? 1 : -1));
          var count = item.likes;
          Store.set('wishes', list); Store.set('liked', lk);
          var btn = this, nowOn = !!lk[w.id];
          btn.classList.toggle('on', nowOn); btn.innerHTML = heart(nowOn) + '<span>' + (count || '') + '</span>';
        };
        grid.appendChild(c);
      });
      $('#moreWrap').hidden = all.length <= shown;
    }
    $('#more').onclick = function () { shown += PAGE; render(); };

    function resizePhoto(file, cb) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var s = 160, c = document.createElement('canvas'); c.width = c.height = s;
        var m = Math.min(img.width, img.height);
        c.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s);
        URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', .82));
      };
      img.onerror = function () { toast('That photo could not be read'); };
      img.src = url;
    }
    function pickFile(accept, cb) {
      var i = document.createElement('input'); i.type = 'file'; i.accept = accept;
      i.onchange = function () { if (i.files[0]) cb(i.files[0]); }; i.click();
    }
    var pick = $('#photoPick');
    function choosePhoto() {
      pickFile('image/*', function (f) {
        resizePhoto(f, function (data) {
          photo = data;
          var ring = $('#photoRing'), old = $('img', ring); if (old) old.remove();
          var im = document.createElement('img'); im.src = data; ring.appendChild(im);
        });
      });
    }
    pick.onclick = choosePhoto;
    pick.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choosePhoto(); } };

    $('#sendWish').onclick = function () {
      var name = $('#wName').value.trim(), msg = $('#wMsg').value.trim();
      if (!name || !msg) { toast('Please add your name and a message'); return; }
      var now = new Date(); if (now - lastTs < 4000) return; lastTs = +now;
      var time = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' + now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      var list = Store.get('wishes', []);
      list.unshift({ id: 'w' + now.getTime(), name: name, msg: msg, time: time, photo: photo, likes: 0 });
      Store.set('wishes', list);
      $('#wMsg').value = ''; if (!GUEST) $('#wName').value = '';
      photo = ''; var im = $('#photoRing img'); if (im) im.remove();
      shown = Math.max(shown, PAGE); render();
      toast('Your wish has been sent ♡');
    };
    render();

    /* video wishes: kept in IndexedDB on this device */
    var DB = null;
    function db(cb) {
      if (DB) return cb(DB);
      if (!window.indexedDB) return toast('Video wishes need a newer browser');
      var r = indexedDB.open('james-amelia-videos', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('v', { keyPath: 'id' }); };
      r.onsuccess = function () { DB = r.result; cb(DB); };
      r.onerror = function () { toast('Could not open video storage'); };
    }
    function allVideos(cb) { db(function (d) { var q = d.transaction('v').objectStore('v').getAll(); q.onsuccess = function () { cb(q.result.sort(function (a, b) { return b.id - a.id; })); }; }); }
    var urls = [];
    function renderVideos() {
      allVideos(function (list) {
        urls.forEach(URL.revokeObjectURL); urls = [];
        var rail = $('#rail'); rail.innerHTML = '';
        $('#reelStrip').hidden = !list.length;
        list.forEach(function (v, i) {
          var u = URL.createObjectURL(v.blob); urls.push(u); v.url = u;
          var b = document.createElement('button'); b.type = 'button'; b.className = 'short';
          b.innerHTML = '<video muted playsinline preload="metadata" src="' + u + '#t=0.5"></video><div class="play"><div><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div><div class="short-tag">' + esc(v.name) + '</div>';
          b.onclick = function () { openViewer(list, i); };
          rail.appendChild(b);
        });
      });
    }
    function openViewer(list, at) {
      var reel = $('#reel'); reel.innerHTML = '';
      list.forEach(function (v) {
        var s = document.createElement('div'); s.className = 'reel-slide';
        s.innerHTML = '<video playsinline controls loop src="' + v.url + '"></video><div class="reel-cap"><b>' + esc(v.name) + '</b>' + (v.msg ? '<p>' + esc(v.msg) + '</p>' : '') + '</div>';
        reel.appendChild(s);
      });
      $('#viewer').classList.add('on');
      if (!music.paused) { music.pause(); music._viewer = true; }
      reel.scrollTop = reel.clientHeight * at;
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { var v = $('video', e.target); if (e.isIntersecting) v.play().catch(function () {}); else v.pause(); });
      }, { root: reel, threshold: .6 });
      $$('.reel-slide', reel).forEach(function (s) { io.observe(s); });
      reel._io = io;
    }
    function closeViewer() {
      var reel = $('#reel'); if (reel._io) reel._io.disconnect();
      $$('video', reel).forEach(function (v) { v.pause(); }); reel.innerHTML = '';
      $('#viewer').classList.remove('on');
      if (music._viewer) { music._viewer = false; playMusic(); }
    }
    $('#viewerX').onclick = closeViewer;
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#viewer.on')) closeViewer(); });

    $('#videoWish').onclick = function () {
      var name = $('#wName').value.trim();
      if (!name) { toast('Please add your name first'); $('#wName').focus(); return; }
      pickFile('video/*', function (f) {
        var probe = document.createElement('video'), u = URL.createObjectURL(f);
        probe.preload = 'metadata';
        probe.onloadedmetadata = function () {
          URL.revokeObjectURL(u);
          if (probe.duration > 61) { toast('Please choose a video of up to 60 seconds'); return; }
          db(function (d) {
            var tx = d.transaction('v', 'readwrite');
            tx.objectStore('v').put({ id: Date.now(), name: name, msg: $('#wMsg').value.trim(), blob: f });
            tx.oncomplete = function () { toast('Your video wish has been sent ♡'); renderVideos(); };
            tx.onerror = function () { toast('Could not save the video'); };
          });
        };
        probe.onerror = function () { URL.revokeObjectURL(u); toast('That video could not be read'); };
        probe.src = u;
      });
    };
    renderVideos();
  })();

  /* ---------- footer ---------- */
  /* the card is drawn on the spot from the invitation's own details */
  function drawCard() {
    var W = 1080, H = 1500, c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d');
    var bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#f7fbff'); bg.addColorStop(1, '#dfebf7');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(169,128,60,.7)'; g.lineWidth = 2; g.strokeRect(40, 40, W - 80, H - 80);
    g.strokeStyle = 'rgba(169,128,60,.35)'; g.lineWidth = 1; g.strokeRect(58, 58, W - 116, H - 116);
    g.strokeStyle = '#a9803c'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(W / 2, 190); g.lineTo(W / 2, 300); g.moveTo(W / 2 - 30, 222); g.lineTo(W / 2 + 30, 222); g.stroke();
    g.textAlign = 'center';
    g.fillStyle = '#3c5a7c'; g.font = '500 30px Cinzel, serif'; g.fillText('HOLY MATRIMONY', W / 2, 400);
    var gold = g.createLinearGradient(0, 480, 0, 860); gold.addColorStop(0, '#b8863e'); gold.addColorStop(.5, '#8a6224'); gold.addColorStop(1, '#6f4d1c');
    g.fillStyle = gold; g.font = '300 124px "Cormorant Garamond", serif'; g.fillText('JAMES', W / 2, 600);
    g.font = 'italic 400 64px "Cormorant Garamond", serif'; g.fillText('&', W / 2, 700);
    g.font = '300 124px "Cormorant Garamond", serif'; g.fillText('AMELIA', W / 2, 840);
    g.fillStyle = 'rgba(169,128,60,.8)'; g.fillRect(W / 2 - 60, 900, 120, 2);
    g.fillStyle = '#2b3550'; g.font = 'italic 44px "Cormorant Garamond", serif'; g.fillText('Wednesday \u00b7 30 December 2026', W / 2, 1000);
    g.font = '500 30px Cinzel, serif'; g.fillText('11:00 AM', W / 2, 1070);
    g.font = 'italic 38px "Cormorant Garamond", serif'; g.fillText('St. Dominic\u2019s Syro Malabar Catholic Cathedral Church', W / 2, 1150);
    g.fillText('Kanjirappally', W / 2, 1200);
    g.fillStyle = '#586380'; g.font = 'italic 34px "Cormorant Garamond", serif'; g.fillText('\u201cWhat God has joined together, let no one separate.\u201d', W / 2, 1330);
    return c.toDataURL('image/png');
  }
  $('#cardBtn').addEventListener('click', function (e) {
    e.preventDefault();
    var a = document.createElement('a'); a.href = drawCard(); a.download = 'James-and-Amelia-Wedding-Card.png';
    document.body.appendChild(a); a.click(); a.remove();
    toast('Saving the card\u2026 if it opens instead, press and hold to save.');
  });

  $('#pdfBtn').addEventListener('click', function () {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
    toast('Choose “Save as PDF” in the print dialog');
    setTimeout(function () { window.print(); }, 400);
  });
})();
