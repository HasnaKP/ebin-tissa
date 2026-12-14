/* Ebin & Tissa – wedding invitation (recreation). Plain JS, no dependencies. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var IMG = 'https://imagedelivery.net/pXU-KzWtO2cgM-XrR20TQg/';
  var WEDDING_AT = '2026-12-30T11:00:00+05:30';
  var KEY = 'ebin-tissa:';
  var params = new URLSearchParams(location.search);
  var GUEST = (params.get('guest') || '').trim().slice(0, 60);
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- data ---------- */
  var GALLERY = ['07422b87-8c0d-4e2c-95cb-da0652b03700', 'd8655caf-d8ab-4789-de1a-d19122e50b00',
    'c40d4acd-e133-49d7-3d39-ffed10ab8000', 'ad8afe33-74be-4463-a089-b8b7ccb21000',
    'f461c969-f211-4ff1-6790-47532e9d2400', '6a1208fe-a925-4f96-3daa-202147523f00',
    'eee83e2c-d162-4154-c4bb-8c9dd7420b00', '5cfbbfdc-778f-4be2-a376-21490ca9db00',
    '6721d49c-7d2c-454d-49ac-7c4646980b00', 'c6669abf-b85f-47f0-d14d-89e55ef29c00',
    '8f146f7c-990e-4303-a565-6757fd905a00', 'cf273d86-43ca-44d2-43fa-7af0990c4100',
    '0922dbb0-c3a5-4d3e-8910-e49757702100', 'c050d6c9-e9a3-462d-7153-59eb77dece00',
    '67b9be05-9198-41d1-0f40-7e1e80965f00'];
  var PARTY = [
    { side: 'The Groom’s Side', people: [
      ['Jobit Abby', 'Sister', '05aefde5-3289-4391-b30b-30bd59e59900'],
      ['Tom Babu', 'Brother', 'ed274eed-2b24-4300-382a-e30fc9039300'],
      ['Abby Skaria', 'Brother-in-law', '5357fcf7-dfd4-4f58-ec21-1919f03af300'],
      ['Ethan Zak Abby', 'Nephew', '556d4f3b-1cc8-4809-2c64-84cfbab28500'],
      ['Emira Claire Abby', 'Niece', 'e22d943a-f065-4d35-54ee-13e677649000'],
      ['Mishka Mariam Abby', 'Niece', 'dc67d98d-7184-4333-18fe-aadbe98b0700']] },
    { side: 'The Bride’s Side', people: [
      ['Annu Jaison', 'Sister', 'd7677003-402e-4784-53f6-d8ebae448000'],
      ['Jacob Jaison', 'Brother', '72d0bf13-f37c-41ca-46ae-e428006ba400']] }
  ];
  /* wishes already on the original invitation (shown oldest at the bottom, as there) */
  var SEED_WISHES = [
    { id: 's1', name: 'Anbu', time: '7 Dec, 5:51 PM', likes: 1, photo: IMG + '2864b80d-8f0e-4893-ac14-fcfb887f9300/w200',
      msg: 'Two hearts, one beautiful journey! ♥️🤗 Wishing you both endless love, lifelong happiness, and a future filled with beautiful moments. Congratulations, Sir! 💐' },
    { id: 's2', name: 'Ahasan', time: '7 Dec, 4:20 PM', likes: 2, photo: IMG + '0d92797f-e53c-4540-acfe-b6612865a700/w200',
      msg: '💍 Congratulations on your Wedding! ❤️\n\nMay Allah bless you both with endless love, happiness, understanding, and togetherness. May your married life be filled with beautiful memories and countless blessings.\n\nWishing you both a lifetime of love and happiness! 💐❤️' },
    { id: 's3', name: 'Amal', time: '7 Dec, 11:58 AM', likes: 2, photo: '',
      msg: 'Happy Married Life, Ebi! ❤️ Wishing you both a lifetime of love, happiness, and togetherness. May your new journey be filled with endless beautiful moments. Congratulations, my friend! 💐❤️' },
    { id: 's4', name: 'Alen', time: '29 Nov, 12:15 AM', likes: 2, photo: '',
      msg: 'Eda mone soo happy that you are getting married. Wishing you guys nothing but everything wonderfull in life...❤️❤️' }
  ];
  var TICKER = ['Ebin', 'Tissa', 'Holy Matrimony · 30 December 2026', 'St. Dominic’s Cathedral', 'Kanjirappally'];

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
        html += '<div class="person"><div class="avatar">' + esc(p[0][0]) +
          '<img loading="lazy" alt="" src="' + IMG + p[2] + '/w400" onerror="this.remove()"></div>' +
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
      f.innerHTML = '<div class="pic"><img loading="lazy" alt="Ebin &amp; Tissa" src="' + IMG + id + '/w900"></div><figcaption>Ebin &amp; Tissa ♡</figcaption>';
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
      var liked = Store.get('liked', {}), all = Store.get('wishes', []).concat(SEED_WISHES.map(function (w) { return Object.assign({}, w, { likes: w.likes + (liked[w.id] ? 1 : 0) }); }));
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
          var seedItem = SEED_WISHES.filter(function (x) { return x.id === w.id; })[0];
          if (!item && !seedItem) return;
          if (lk[w.id]) delete lk[w.id]; else lk[w.id] = 1;
          var count;
          if (item) { item.likes = Math.max(0, (item.likes || 0) + (lk[w.id] ? 1 : -1)); count = item.likes; Store.set('wishes', list); }
          else count = seedItem.likes + (lk[w.id] ? 1 : 0);
          Store.set('liked', lk);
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
      var r = indexedDB.open('ebin-tissa-videos', 1);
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
  $('#cardBtn').addEventListener('click', function () { toast('Saving the card… if it opens instead, press and hold to save.'); });
  $('#pdfBtn').addEventListener('click', function () {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
    toast('Choose “Save as PDF” in the print dialog');
    setTimeout(function () { window.print(); }, 400);
  });
})();
