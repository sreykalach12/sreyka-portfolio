/* Site script. Projects come from js/work-projects-v7.js. */
(function () {
  'use strict';

  var ROOT = '';
  var projects = window.WORK_PROJECTS || [];

  var story = [
    { title: 'The Spark', text: "Before code, there was the pencil. I grew up bound to sketchbooks, digital art, and the quiet thrill of creating something from nothing. When it came time to choose a path, logic won, and I chose technology, but the creative drive never left. It was simply waiting." },
    { title: 'The Shift', text: "Technology was a bet on the future. I enrolled in Management Information Systems, driven by a desire to build things that mattered. At the time, I didn't realize it was only the foundation." },
    { title: 'The Friction', text: "Internships and front-end roles brought an unexpected letdown. The work felt less like building and more like assembling: patching together CMS platforms, off-the-shelf templates, and minor customizations. Every project felt pre-boxed. My constant thought: If this were mine, I'd rebuild it from scratch." },
    { title: 'The Craft', text: "That frustration became my leverage. I dove into UI/UX design, pairing rigorous self-study with formal training and high-growth roles. Today, I operate as a creative UI/UX designer, seamlessly bridging product design, brand identity, digital art, and graphic systems." },
  ];
  var experience = [
    { title: 'Creative UI/UX Designer', place: 'Thortok', url: 'https://thortok.com/', years: 'Mar 2025 – Present' },
    { title: 'Visual | Web | Branding Designer', place: 'Vector Studio · Freelance', years: 'Aug 2024 – Present' },
    { title: 'Web Designer | UX/UI', place: 'Apsara Media Services · Full-time', years: 'Feb 2024 – Mar 2025' },
    { title: 'Web designer | Digital Marketing Executive', place: 'Nafih Digital Marketing Agent Co., Ltd · Part-time', years: 'Nov 2021 – Jan 2024' },
    { title: 'Home Monitor', place: "Toutes à l'école · Part-time", years: 'Nov 2020 – Oct 2021' },
  ];
  var education = [
    { title: 'SETEC Institute', place: "Bachelor's degree, Management Information Systems", years: 'Oct 2019 – Present' },
    { title: 'Future.bit Academy', place: 'UI/UX Design Course, Design and Visual Communications', years: 'Apr 2024 – Jun 2024' },
    { title: 'American University of Phnom Penh', place: 'Soft Skill Program', years: '2017' },
    { title: 'Australian Centre for Education (ACE)', place: 'English', years: '2016' },
    { title: "Toutes à l'école", place: 'Khmer, English', years: '2007 – 2019' },
  ];
  var tools = ['Figma', 'Illustrator', 'Photoshop', 'Adobe XD', 'Procreate'];
  var strengths = ['Attention to detail', 'Problem solving', 'Adaptability', 'Creativity'];
  var hobbies = ['Anime & manga', 'Technology research', 'Design & creative books'];
  // icons drawn for this site: one line weight, round ends
  var socials = [
    { name: 'Behance', url: 'https://behance.net/sreyka-lach', icon: '<path d="M3.5 6.5v11h4.2a3.1 3.1 0 0 0 .6-6.1 2.5 2.5 0 0 0-1-4.9Z"/><path d="M3.5 11.5h4.3M14 14h6.5a3.25 3.25 0 1 0-.9 2.4M15 7.5h4.5"/>' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sreykalach', icon: '<path d="M6 10.5V18M6 6.2v.01M11 18v-7.5M11 14c0-2.2 1.4-3.6 3.5-3.6S18 11.8 18 14v4"/>' },
    { name: 'Instagram', url: 'https://www.instagram.com/hi_iam_meee', icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="5.2"/><circle cx="12" cy="12" r="3.9"/><path d="M16.8 7.2v.01"/>' },
    { name: 'Telegram', url: 'https://t.me/sreykalach', icon: '<path d="M20.8 4 3.2 10.8l6.2 2.6 1.6 6.4 3-3.4 4 2.8Z"/><path d="M20.8 4 9.4 13.4"/>' },
  ];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function $(id) { return document.getElementById(id); }

  /* ---------- work grid with category filters ---------- */
  var filter = 'All';
  var cats = ['All'];
  projects.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
  cats.forEach(function (c) {
    var b = el('button', 'filter', c);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(c === filter));
    b.addEventListener('click', function () {
      filter = c;
      document.querySelectorAll('.filter').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      renderWork();
    });
    $('work-filters').appendChild(b);
  });

  /* ---------- work: folder drawer ---------- */
  // tabs alternate between two spots, like a real index-card drawer
  var TAB_POS = [0.22, 0.62];
  var cabinet = $('cabinet');
  function currentList() {
    return projects.filter(function (p) { return filter === 'All' || p.category === filter; });
  }
  /* touch screens have no hover, so a tap does that job (see WORK ON TOUCH SCREENS in the css) */
  var hasHover = window.matchMedia('(hover: hover)');
  var lastPointer = '';
  cabinet.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType; });
  // a mouse on a touch laptop: go back to plain hover
  cabinet.addEventListener('pointerover', function (e) {
    if (e.pointerType === 'mouse' && hasHover.matches && cabinet.classList.contains('is-touch')) { peek(null); setTouch(false); }
  });
  function isTouch(e) {
    if (e.detail === 0) return false;    // Enter key: open straight away
    return (e.pointerType || lastPointer) !== 'mouse' || !hasHover.matches;
  }
  function setTouch(on) {
    cabinet.classList.toggle('is-touch', on);
    if (!on) cabinet.style.removeProperty('--peek');
    cabinet.querySelectorAll('.dfolder-open').forEach(function (v) { v.textContent = on ? 'View project →' : 'Open project →'; });
    drawEdges();
  }
  // how far the folders in front slide down: just enough for this preview
  function fitPeek(f) {
    var body = f.querySelector('.dfolder-body'), info = f.querySelector('.dfolder-info');
    var need = body.offsetTop + info.offsetTop + info.offsetHeight + 16 - f.offsetHeight;
    cabinet.style.setProperty('--peek', Math.ceil(need) + 'px');
    drawEdges();
  }
  function peek(f) {
    if (f && !cabinet.classList.contains('is-touch')) setTouch(true);
    cabinet.querySelectorAll('.dfolder').forEach(function (d) {
      d.classList.toggle('is-open', d === f);
      if (cabinet.classList.contains('is-touch')) d.querySelector('.dfolder-tab').setAttribute('aria-expanded', String(d === f));
    });
    cabinet.classList.toggle('has-open', !!f);
    if (!f) return;
    fitPeek(f);
    // keep the whole preview on screen, clear of the menu bar (top or bottom) and the back-to-top button
    var top = cabinet.getBoundingClientRect().top + f.offsetTop;
    var end = top + f.offsetHeight + parseFloat(cabinet.style.getPropertyValue('--peek'));
    var bar = document.querySelector('.rail'), br = bar && bar.getBoundingClientRect();
    var isBar = br && br.width > br.height, low = isBar && br.top > window.innerHeight / 2;
    var limit = low ? br.top : window.innerHeight;
    var start = (isBar && !low ? br.bottom : 0) + 12;
    var up = document.querySelector('.to-top');
    if (up) limit = Math.min(limit, up.getBoundingClientRect().top);
    var move = 0;
    if (end + 12 > limit) move = end + 12 - limit;
    if (top - move < start) move = top - start;
    if (move) window.scrollBy({ top: move, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function renderWork() {
    cabinet.innerHTML = '';
    cabinet.classList.remove('has-open');
    currentList().forEach(function (p, i) {
      var f = el('article', 'dfolder');
      f.style.setProperty('--p', String(TAB_POS[i % 2]));
      f.style.zIndex = String(i + 1);
      var sheet = el('div', 'dfolder-sheet');
      var tab = el('a', 'dfolder-tab');
      tab.href = '#work/' + p.id;
      tab.setAttribute('aria-label', p.title + ', ' + p.category + (hasHover.matches ? '. Open project' : '. Show preview'));
      // tab = curved left shoulder + label + curved right shoulder (outlined like a line drawing)
      tab.appendChild(el('span', 'dfolder-label', p.title));
      // the folder's whole top edge (corners, tab and its curves) is one SVG
      // path drawn by drawEdges(), so the outline is a single smooth line
      var NS = 'http://www.w3.org/2000/svg';
      var edge = document.createElementNS(NS, 'svg');
      edge.setAttribute('class', 'dfolder-edge'); edge.setAttribute('aria-hidden', 'true');
      ['edge-fill', 'edge-tab', 'edge-line'].forEach(function (c) {
        var pth = document.createElementNS(NS, 'path'); pth.setAttribute('class', c); edge.appendChild(pth);
      });
      sheet.appendChild(edge);
      sheet.appendChild(tab);
      // what shows when the folder is lifted
      var body = el('div', 'dfolder-body');
      var img = el('div', 'dfolder-img');
      img.style.backgroundImage = 'url("' + ROOT + p.coverImage + '")';
      body.appendChild(img);
      var info = el('div', 'dfolder-info');
      info.appendChild(el('span', 'dfolder-kicker', p.category));
      info.appendChild(el('span', 'dfolder-name', p.title));
      info.appendChild(el('span', 'dfolder-meta', [p.client, p.year].filter(Boolean).join(' · ')));
      info.appendChild(el('p', 'dfolder-text', p.overview || ''));
      var view = el('a', 'dfolder-open', 'Open project →');
      view.href = '#work/' + p.id;
      view.setAttribute('aria-label', 'View project: ' + p.title);
      info.appendChild(view);
      body.appendChild(info);
      sheet.appendChild(body);
      f.appendChild(sheet);
      f.addEventListener('click', function (e) {
        e.preventDefault();
        // touch: 1st tap shows the project, its View button opens it, tapping the tab again closes it
        if (isTouch(e) && !e.target.closest('.dfolder-open')) {
          if (!f.classList.contains('is-open')) peek(f);
          else if (!e.target.closest('.dfolder-body')) peek(null);
          return;
        }
        tab.focus({ preventScroll: true });
        openProject(p.id, true);
      });
      f.addEventListener('focusin', function (e) { f.classList.toggle('is-focus', e.target.matches(':focus-visible')); });
      f.addEventListener('focusout', function () { f.classList.remove('is-focus'); });
      cabinet.appendChild(f);
    });
    // drawer front with a stacked handle
    var front = el('div', 'cabinet-shelf');
    front.innerHTML = '<svg viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true"><path d="M1 1H999L975 149H25Z"/></svg><span class="drawer-handle" aria-hidden="true"><i></i><i></i><i></i></span>';
    cabinet.appendChild(front);
    setTouch(cabinet.classList.contains('is-touch') || !hasHover.matches);
  }

  /* one continuous outline per folder: left corner -> top edge -> smooth
     S-curve up into the tab -> tab top -> S-curve down -> right corner */
  function drawEdges() {
    var cs = getComputedStyle(cabinet);
    var th = parseFloat(cs.getPropertyValue('--tab-h')) || 34;
    var phone = window.matchMedia('(max-width: 700px)').matches;
    var r = phone ? 12 : 16;            // corner radius
    var sh = Math.round(th * 1.05);      // width of each tab slope (gentle, like the reference)
    var k = sh * 0.55;                   // curve handles: flat where they meet each line
    var h = 0.7, y0 = 0.7;               // half the line width, so lines sit inside the box
    var folders = cabinet.querySelectorAll('.dfolder');
    var n = folders.length;
    // each step must be clearly wider than the line itself, or the side of the
    // folder behind lands mid-curve on the corner in front and reads as a kink
    var step = phone ? 2.4 : Math.min(3.4, 40 / Math.max(n - 1, 1));
    folders.forEach(function (f, i) {
      var sheet = f.querySelector('.dfolder-sheet'), tab = f.querySelector('.dfolder-tab');
      var svg = f.querySelector('.dfolder-edge');
      // each folder is a little wider than the one behind it, so its corners
      // sit just outside the sides of the folder behind (a stepped stack edge)
      var inset = Math.round((n - 1 - i) * step * 10) / 10;
      sheet.style.left = inset + 'px'; sheet.style.right = inset + 'px';
      var W = sheet.clientWidth, H = sheet.clientHeight;
      var gap = phone ? 22 : 12;
      var x0 = Math.max(tab.offsetLeft, r + gap), x1 = Math.min(x0 + tab.offsetWidth, W - r - gap);
      var tabPath =
        ' L' + x0 + ' ' + th +
        ' C' + (x0 + k) + ' ' + th + ' ' + (x0 + sh - k) + ' ' + y0 + ' ' + (x0 + sh) + ' ' + y0 +
        ' L' + (x1 - sh) + ' ' + y0 +
        ' C' + (x1 - sh + k) + ' ' + y0 + ' ' + (x1 - k) + ' ' + th + ' ' + x1 + ' ' + th;
      // ONE outline for the whole folder: left side, corner, top + tab, corner, right side
      var outline = 'M' + h + ' ' + H + ' L' + h + ' ' + (th + r) +
        ' A' + (r - h) + ' ' + (r - h) + ' 0 0 1 ' + r + ' ' + (th + h) +
        tabPath.replace(' ' + th + ' C', ' ' + (th + h) + ' C').replace(/ (\S+) (\S+)$/, ' $1 ' + (th + h)) +
        ' L' + (W - r) + ' ' + (th + h) +
        ' A' + (r - h) + ' ' + (r - h) + ' 0 0 1 ' + (W - h) + ' ' + (th + r) + ' L' + (W - h) + ' ' + H;
      // keep the label text between the two tab slopes, even when the tab
      // is pulled in from the folder's edge (it never runs into a curve)
      var label = tab.querySelector('.dfolder-label');
      if (label) {
        var pad = Math.round(sh * 0.55);
        label.style.paddingLeft = (x0 - tab.offsetLeft + pad) + 'px';
        label.style.paddingRight = (tab.offsetLeft + tab.offsetWidth - x1 + pad) + 'px';
      }
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.setAttribute('width', W); svg.setAttribute('height', H);
      svg.querySelector('.edge-line').setAttribute('d', outline);
      svg.querySelector('.edge-fill').setAttribute('d', outline + 'Z');
      svg.querySelector('.edge-tab').setAttribute('d', 'M' + x0 + ' ' + (th + h) + tabPath.slice(tabPath.indexOf(' C')).replace(/ (\S+) (\S+)$/, ' $1 ' + (th + h)) + 'Z');
    });
  }
  if ('ResizeObserver' in window) new ResizeObserver(function () {
    var open = cabinet.querySelector('.is-open');
    if (open) fitPeek(open); else drawEdges();
  }).observe(cabinet);
  else window.addEventListener('resize', drawEdges);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawEdges);
  renderWork();

  /* ---------- full project view ---------- */
  var pd = $('pd'), pdSheet = $('pd-sheet');
  var toolIcons = window.WORK_TOOL_ICONS || {};
  var lastFocus = null;
  function section(title, text) {
    if (!text) return null;
    var d = el('div', 'pd-section');
    d.appendChild(el('h3', 'pd-h', title));
    d.appendChild(el('p', 'pd-text', text));
    return d;
  }
  function openProject(id, push) {
    var list = projects;
    var i = -1;
    list.forEach(function (p, k) { if (p.id === id) i = k; });
    if (i < 0) return;
    var p = list[i];
    if (pd.hidden) lastFocus = document.activeElement;
    pdSheet.innerHTML = '';
    var close = el('button', 'pd-close');
    close.type = 'button';
    close.innerHTML = '<span aria-hidden="true">←</span> Back to work';
    close.className = 'pd-close';
    close.addEventListener('click', function () { closeProject(true); });
    var oldClose = pd.querySelector('.pd-bar'); if (oldClose) oldClose.remove();
    var bar = el('div', 'pd-bar'); bar.appendChild(close);
    pdSheet.appendChild(bar);

    var hero = el('div', 'pd-hero');
    hero.style.backgroundImage = 'url("' + ROOT + p.coverImage + '")';
    pdSheet.appendChild(hero);

    var body = el('div', 'pd-body');
    body.appendChild(el('span', 'pd-cat', p.category));
    var h = el('h2', 'pd-title', p.title); h.id = 'pd-title';
    body.appendChild(h);
    var meta = el('dl', 'pd-meta');
    [['Client', p.client], ['Role', p.role], ['Year', p.year], ['Category', p.category]].forEach(function (m) {
      if (!m[1]) return;
      var d = el('div'); d.appendChild(el('dt', null, m[0])); d.appendChild(el('dd', null, m[1])); meta.appendChild(d);
    });
    body.appendChild(meta);
    if (p.overview) body.appendChild(el('p', 'pd-lead', p.overview));
    var two = el('div', 'pd-two');
    [section('The problem', p.problem), section('The process', p.process)].forEach(function (x) { if (x) two.appendChild(x); });
    body.appendChild(two);
    var shots = el('div', 'pd-shots');
    (p.detailImages || []).forEach(function (src) {
      var im = el('img'); im.src = ROOT + src; im.alt = p.title + ' screen'; im.loading = 'lazy'; shots.appendChild(im);
    });
    if (shots.children.length) body.appendChild(shots);
    var out = section('The outcome', p.outcome); if (out) body.appendChild(out);
    if (p.tools && p.tools.length) {
      var tl = el('div', 'pd-tools');
      p.tools.forEach(function (t) {
        var c = el('span', 'chip pd-tool');
        c.innerHTML = (toolIcons[t] || '') + '<span></span>';
        c.lastChild.textContent = t;
        tl.appendChild(c);
      });
      body.appendChild(tl);
    }
    var pager = el('nav', 'pd-pager'); pager.setAttribute('aria-label', 'More projects');
    [[-1, '← Previous'], [1, 'Next →']].forEach(function (d) {
      var q = list[(i + d[0] + list.length) % list.length];
      var b = el('button', 'pd-next'); b.type = 'button';
      b.appendChild(el('small', null, d[1])); b.appendChild(el('strong', null, q.title));
      b.addEventListener('click', function () { openProject(q.id, true); pdSheet.scrollTop = 0; });
      pager.appendChild(b);
    });
    body.appendChild(pager);
    pdSheet.appendChild(body);

    var wasHidden = pd.hidden;
    pd.hidden = false;
    document.documentElement.classList.add('pd-lock');
    if (wasHidden) { pdSheet.scrollTop = 0; requestAnimationFrame(function () { requestAnimationFrame(function () { pd.classList.add('is-open'); }); }); }
    if (push && location.hash !== '#work/' + id) history.pushState({ project: id }, '', '#work/' + id);
    close.focus({ preventScroll: true });
  }
  function closeProject(push) {
    if (pd.hidden) return;
    pd.classList.remove('is-open');
    document.documentElement.classList.remove('pd-lock');
    setTimeout(function () { if (!pd.classList.contains('is-open')) { pd.hidden = true; pdSheet.innerHTML = ''; } }, 350);
    if (push && /^#work\//.test(location.hash)) history.pushState({}, '', location.pathname + location.search + '#work');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function fromHash() {
    var m = location.hash.match(/^#work\/(.+)$/);
    if (m) openProject(decodeURIComponent(m[1]), false); else closeProject(false);
  }
  pd.addEventListener('click', function (e) { if (e.target === pd) closeProject(true); });
  window.addEventListener('popstate', fromHash);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pd.hidden) closeProject(true); });
  if (/^#work\//.test(location.hash)) fromHash();

  /* ---------- projects at a glance: a curved row of cards to swipe ----------
     "pos" is the card in the middle (it can be between two cards while moving).
     The middle card is flat; the others turn towards it around their inner edge,
     so their outer edge comes closer and looks taller. The row never ends. */
  (function () {
    var stage = $('sc-stage'), box = $('sc'), n = projects.length;
    if (!stage || !n) return;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ANGLE = 43, DEPTH = 2.89, GAP = 0.05;   // sizes are in card widths
    var W = 0;
    var pos = 0, target = 0, raf = 0, lastT = 0, near = false, inView = false, centre = -1;

    // where the inner edge of the 1st, 2nd, 3rd... card sits, so each starts just after the one before
    var rad = ANGLE * Math.PI / 180, grow = DEPTH / (DEPTH - Math.sin(rad)), slots = [-0.5, 0.5 + GAP];
    for (var s = 2; s < 7; s++) slots.push((slots[s - 1] + Math.cos(rad)) * grow + GAP);

    var cards = projects.map(function (p, i) {
      var a = el('a', 'sc-card');
      a.href = '#work/' + p.id;
      a.draggable = false;
      a.style.setProperty('--tab-c', ['var(--sky)', 'var(--vanilla)', 'var(--brown-light)'][i % 3]);
      a.setAttribute('aria-label', p.title + ', ' + p.category + '. Open project');
      var media = el('span', 'sc-media'), img = el('img');
      img.alt = ''; img.draggable = false; img.decoding = 'async';
      media.appendChild(img); a.appendChild(media);
      var foot = el('span', 'sc-foot'), text = el('span', 'sc-text');
      text.appendChild(el('span', 'sc-name', p.title));
      text.appendChild(el('span', 'sc-cat', p.category));
      foot.appendChild(text);
      var go = el('span', 'sc-go');
      go.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>';
      foot.appendChild(go);
      a.appendChild(foot);
      stage.appendChild(a);
      return { p: p, a: a, img: img, media: media, video: null };
    });

    function wrap(i) { return ((i % n) + n) % n; }
    function offset(i) { var d = wrap(i - pos); return d > n / 2 ? d - n : d; }

    function measure() {
      W = cards[0].a.offsetWidth;
      if (!W) return;
      stage.style.perspective = W * DEPTH + 'px';
      place();
    }

    function place() {
      cards.forEach(function (c, i) {
        var d = offset(i), m = Math.abs(d), side = d < 0 ? -1 : 1;
        var show = m < Math.min(slots.length - 1, n / 2 - 0.5);
        c.a.style.visibility = show ? '' : 'hidden';
        if (!show) return;
        if (near && m < 4 && !c.img.src) c.img.src = ROOT + c.p.coverImage;
        var f = Math.floor(m), inner = slots[f] + (slots[f + 1] - slots[f]) * (m - f);
        var t = Math.min(m, 1) * rad;
        var x = side * (inner + Math.cos(t) / 2) * W, z = Math.sin(t) / 2 * W;
        c.a.style.transform = 'translate3d(' + x + 'px,0,' + z + 'px) rotateY(' + (-side * t * 180 / Math.PI) + 'deg)';
        // how far it is turned: the css uses it for the pale side cards and their thin outer edge
        c.a.style.setProperty('--turn', Math.min(m, 1).toFixed(3));
        c.a.style.setProperty('--side', side);
      });
      var now = wrap(Math.round(pos));
      if (now !== centre) {
        centre = now;
        cards.forEach(function (c, i) {
          c.a.classList.toggle('is-mid', i === now);
          c.a.tabIndex = i === now ? 0 : -1;
          if (i === now) c.a.removeAttribute('aria-hidden'); else c.a.setAttribute('aria-hidden', 'true');
        });
        $('sc-num').textContent = String(now + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
        $('sc-name').textContent = cards[now].p.title + ', ';
        play();
      }
    }

    /* only the middle card plays, and only while it is on screen */
    function play() {
      cards.forEach(function (c, i) {
        var on = i === centre && inView && !still && !document.hidden && pd.hidden;
        if (on && c.p.video && !c.video) {
          var v = c.video = el('video');
          v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.tabIndex = -1;
          v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
          // the cover picture stays until the video really runs (or if it can't load)
          v.addEventListener('playing', function () { v.classList.add('is-on'); });
          v.src = ROOT + c.p.video;
          c.media.appendChild(v);
        }
        if (!c.video) return;
        if (on) { var pr = c.video.play(); if (pr && pr.catch) pr.catch(function () {}); }
        else c.video.pause();
      });
    }
    document.addEventListener('visibilitychange', play);
    new MutationObserver(play).observe(pd, { attributes: true, attributeFilter: ['hidden'] });

    function tick(t) {
      var dt = Math.min(0.05, (t - lastT) / 1000 || 0.016); lastT = t;
      pos += (target - pos) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - pos) < 0.0008) { pos = target; raf = 0; } else raf = requestAnimationFrame(tick);
      place();
    }
    function go(to) {
      target = to;
      if (still) { pos = to; place(); return; }
      if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(tick); }
    }
    function step(by) { go(Math.round(target) + by); }
    function stop() { cancelAnimationFrame(raf); raf = 0; target = pos; }

    /* swipe or drag. Up and down still scrolls the page (touch-action in the css) */
    var drag = null, moved = false;
    stage.addEventListener('pointerdown', function (e) {
      if (e.button || !e.isPrimary) return;
      moved = false;
      drag = { id: e.pointerId, x: e.clientX, from: pos, home: Math.round(target), last: e.clientX, t: e.timeStamp, v: 0 };
    });
    stage.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!moved) {
        if (Math.abs(e.clientX - drag.x) < 6) return;
        moved = true; stop(); drag.from = pos; drag.x = e.clientX;
        stage.classList.add('is-drag');
        try { stage.setPointerCapture(drag.id); } catch (err) {}
      }
      var dt = e.timeStamp - drag.t;
      if (dt > 0) { drag.v = drag.v * 0.6 + (e.clientX - drag.last) / dt * 0.4; drag.last = e.clientX; drag.t = e.timeStamp; }
      pos = target = drag.from - (e.clientX - drag.x) / (W * 1.05);
      place();
    });
    function drop(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var g = drag; drag = null;
      stage.classList.remove('is-drag');
      if (!moved) return;
      var v = e.timeStamp - g.t > 90 ? 0 : g.v;            // held still before letting go
      var to = Math.round(pos - v * 260 / W);
      // a short swipe or a quick flick is enough to move one card
      var gone = pos - g.home;
      if (to === g.home && (Math.abs(gone) > 0.14 || Math.abs(v) > 0.25)) to += (Math.abs(v) > 0.25 ? -v : gone) > 0 ? 1 : -1;
      go(to);
    }
    stage.addEventListener('pointerup', drop);
    stage.addEventListener('pointercancel', drop);
    stage.addEventListener('dragstart', function (e) { e.preventDefault(); });

    // trackpad: a sideways swipe moves the row, up and down scrolls the page
    var wheelEnd = 0, wheelHome = null;
    stage.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (wheelHome === null) wheelHome = Math.round(target);
      stop();
      pos = target = pos + e.deltaX * (e.deltaMode ? 16 : 1) / (W * 1.05);
      place();
      clearTimeout(wheelEnd);
      wheelEnd = setTimeout(function () {
        var to = Math.round(pos), gone = pos - wheelHome;
        if (to === wheelHome && Math.abs(gone) > 0.14) to += gone > 0 ? 1 : -1;
        wheelHome = null; go(to);
      }, 150);
    }, { passive: false });

    // the middle card opens its project; a card at the side comes to the middle
    stage.addEventListener('click', function (e) {
      var a = e.target.closest('.sc-card');
      if (e.metaKey || e.ctrlKey || e.shiftKey) { if (moved) e.preventDefault(); return; }
      e.preventDefault();
      if (moved && e.detail) { moved = false; return; }     // that was a drag, not a click
      if (!a) return;
      var i = cards.findIndex(function (c) { return c.a === a; }), d = Math.round(offset(i));
      if (d) go(Math.round(pos) + d);
      else { a.focus({ preventScroll: true }); openProject(cards[i].p.id, true); }
    });
    box.addEventListener('keydown', function (e) {
      var by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!by || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      var onCard = stage.contains(document.activeElement);
      step(by);
      if (onCard) { var a = cards[wrap(target)].a; a.tabIndex = 0; a.removeAttribute('aria-hidden'); a.style.visibility = ''; a.focus({ preventScroll: true }); }
    });
    $('sc-prev').addEventListener('click', function () { step(-1); });
    $('sc-next').addEventListener('click', function () { step(1); });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es, o) {
        if (es.some(function (e) { return e.isIntersecting; })) { near = true; place(); o.disconnect(); }
      }, { rootMargin: '800px 0px' }).observe(stage);
      // the first time it shows, the row glides in by one card: a hint that it moves
      var greeted = still || /^#work\//.test(location.hash);
      if (!greeted) pos = target = -1;
      new IntersectionObserver(function (es) {
        inView = es[es.length - 1].isIntersecting;
        if (inView && !greeted) { greeted = true; if (target === -1 && !drag) go(0); }
        play();
      }, { threshold: 0.45 }).observe(stage);
    } else { near = inView = true; }
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(stage); else window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    measure();
  })();

  /* ---------- about: photo + moving tag strip + one folder with 3 tabs ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pad2(n) { return String(n).padStart(2, '0'); }

  // tag strip: tools, strengths and hobbies in one line; a second copy (hidden
  // from screen readers) follows so the loop is seamless
  var tags = tools.concat(strengths, hobbies);
  [0, 1].forEach(function (copy) {
    var grp = el('div', 'ab-belt-set');
    if (copy) grp.setAttribute('aria-hidden', 'true');
    tags.forEach(function (t) {
      grp.appendChild(el('span', 'ab-pill', t));
      var star = el('span', 'ab-star', '\u2726'); star.setAttribute('aria-hidden', 'true');
      grp.appendChild(star);
    });
    $('ab-belt').appendChild(grp);
  });

  // story: all four parts sit in the same spot (so the box keeps the height of
  // the longest one); only the current one shows
  var chapterEls = story.map(function (s, i) {
    var c = el('div', 'ab-chapter' + (i ? '' : ' is-on'));
    c.appendChild(el('h3', 'ab-chapter-title', s.title));
    c.appendChild(el('p', 'ab-chapter-text', s.text));
    if (i) c.setAttribute('aria-hidden', 'true');
    $('ab-chapters').appendChild(c);
    $('ab-segs').appendChild(el('i'));
    return c;
  });
  var segEls = $('ab-segs').children, cur = 0, timer = null, playing = !reduce, STEP = 7000;
  function showChapter(n) {
    cur = (n + story.length) % story.length;
    chapterEls.forEach(function (c, i) {
      c.classList.toggle('is-on', i === cur);
      if (i === cur) c.removeAttribute('aria-hidden'); else c.setAttribute('aria-hidden', 'true');
    });
    Array.prototype.forEach.call(segEls, function (s, i) {
      s.className = i < cur ? 'done' : i === cur ? 'now' : '';
    });
    $('ab-num').textContent = pad2(cur + 1) + ' / ' + pad2(story.length);
    restart();
  }
  function restart() {
    clearTimeout(timer);
    var seg = segEls[cur];
    // restart the filling bar of the current part
    seg.classList.remove('now'); void seg.offsetWidth; seg.classList.add('now');
    $('ab-fold').classList.toggle('is-paused', !playing);
    if (playing) timer = setTimeout(function () { showChapter(cur + 1); }, STEP);
  }
  function setPlaying(on) {
    playing = on;
    $('ab-play').textContent = on ? 'Auto-plays' : 'Paused';
    $('ab-play').setAttribute('aria-label', on ? 'Pause the story' : 'Play the story');
    restart();
  }
  $('ab-prev').addEventListener('click', function () { showChapter(cur - 1); });
  $('ab-next').addEventListener('click', function () { showChapter(cur + 1); });
  $('ab-play').addEventListener('click', function () { setPlaying(!playing); });
  // only play while the folder is on screen
  if ('IntersectionObserver' in window && !reduce) {
    new IntersectionObserver(function (entries) {
      var vis = entries[0].isIntersecting;
      if (!vis) { clearTimeout(timer); $('ab-fold').classList.add('is-paused'); }
      else if (playing) restart();
    }, { threshold: 0.4 }).observe($('ab-fold'));
  }
  if (reduce) setPlaying(false);
  showChapter(0);

  // experience / education rows
  function cvList(id, items) {
    items.forEach(function (it) {
      var li = el('li');
      li.appendChild(el('span', 'ab-years', it.years));
      var body = el('div');
      body.appendChild(el('div', 'ab-title', it.title));
      if (it.url) {
        var a = el('a', 'ab-place', it.place);
        a.href = it.url; a.target = '_blank'; a.rel = 'noopener';
        body.appendChild(a);
      } else {
        body.appendChild(el('div', 'ab-place', it.place));
      }
      li.appendChild(body);
      $(id).appendChild(li);
    });
  }
  cvList('experience', experience);
  cvList('education', education);

  // tabs
  var abTabs = Array.prototype.slice.call(document.querySelectorAll('.aftab'));
  function selectTab(n, focus) {
    abTabs.forEach(function (t, i) {
      var on = i === n;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      $('ab-panel-' + i).hidden = !on;
    });
    if (focus) abTabs[n].focus();
    $('ab-fold').dataset.active = String(n);
    if (n === 0) restart(); else clearTimeout(timer);
    drawFold();
  }
  abTabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(i); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') selectTab((i + 1) % abTabs.length, true);
      if (e.key === 'ArrowLeft') selectTab((i + abTabs.length - 1) % abTabs.length, true);
    });
  });

  /* folder outline as ONE path: sides, rounded corners, and the top edge rising
     in smooth S-curves into the open tab. Closed tabs are drawn behind it. */
  function drawFold() {
    var f = $('ab-fold'), svg = f.querySelector('.afold-svg');
    var th = f.querySelector('.afold-tabs').offsetHeight, W = f.offsetWidth, H = f.offsetHeight;
    if (!W || !H) return;
    var sh = parseFloat(getComputedStyle(f).getPropertyValue('--sh')) || 28;
    var k = sh * 0.55, r = 12, h = 0.75, top = th + h, act = +(f.dataset.active || 0), back = '';
    function seg(t) {
      var x0 = t.offsetLeft, x1 = x0 + t.offsetWidth;
      return { x0: x0, d: ' L' + x0 + ' ' + top + ' C' + (x0 + k) + ' ' + top + ' ' + (x0 + sh - k) + ' ' + h + ' ' + (x0 + sh) + ' ' + h +
        ' L' + (x1 - sh) + ' ' + h + ' C' + (x1 - sh + k) + ' ' + h + ' ' + (x1 - k) + ' ' + top + ' ' + x1 + ' ' + top };
    }
    function closed(s) { return 'M' + s.x0 + ' ' + top + s.d.slice(s.d.indexOf(' C')) + 'Z'; }
    abTabs.forEach(function (t, i) { if (i !== act) back += closed(seg(t)); });
    var a = seg(abTabs[act]), R = r - h;
    var outline = 'M' + h + ' ' + (H - r) + ' L' + h + ' ' + (top + r) + ' A' + R + ' ' + R + ' 0 0 1 ' + r + ' ' + top + a.d +
      ' L' + (W - r) + ' ' + top + ' A' + R + ' ' + R + ' 0 0 1 ' + (W - h) + ' ' + (top + r) +
      ' L' + (W - h) + ' ' + (H - r) + ' A' + R + ' ' + R + ' 0 0 1 ' + (W - r) + ' ' + (H - h) +
      ' L' + r + ' ' + (H - h) + ' A' + R + ' ' + R + ' 0 0 1 ' + h + ' ' + (H - r) + 'Z';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML = '<path class="af-back" d="' + back + '"/><path class="af-fill" d="' + outline + '"/>' +
      '<path class="af-tab" d="' + closed(a) + '"/><path class="af-line" d="' + outline + '"/>';
  }
  if ('ResizeObserver' in window) new ResizeObserver(drawFold).observe($('ab-fold'));
  else window.addEventListener('resize', drawFold);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawFold);
  drawFold();

  /* ---------- contact ---------- */
  socials.forEach(function (s) {
    var li = el('li');
    var a = el('a', 'social social--' + s.name.toLowerCase());
    a.href = s.url; a.target = '_blank'; a.rel = 'noopener';
    var icon = el('span', 'social-icon');
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + s.icon + '</svg>';
    a.appendChild(icon);
    a.appendChild(el('span', null, s.name));
    li.appendChild(a);
    $('socials').appendChild(li);
  });

  // copy email to the clipboard, with a short "Copied!" confirmation
  var copyBtn = $('copy-email');
  copyBtn.addEventListener('click', function () {
    var email = copyBtn.getAttribute('data-email');
    var done = function () {
      copyBtn.textContent = 'Copied!';
      copyBtn.classList.add('is-copied');
      setTimeout(function () { copyBtn.textContent = 'Copy email'; copyBtn.classList.remove('is-copied'); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, function () { window.prompt('Copy my email:', email); });
    } else {
      window.prompt('Copy my email:', email);
    }
  });

  /* ---------- menu + back-to-top: both follow the scroll ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.rail-link'));
  var sections = links.map(function (l) { return $(l.getAttribute('data-section')); });
  var toTop = $('to-top');
  var ring = $('to-top-ring');
  /* ---------- hero: toolkit icons + curved connector lines ---------- */
  var heroTools = $('hero-tools');
  if (heroTools) {
    var icons = window.WORK_TOOL_ICONS || {};
    ['Photoshop', 'Illustrator', 'Figma', 'Adobe XD', 'Procreate'].forEach(function (t) {
      var span = el('span', 'h2-tool'); span.title = t;
      span.innerHTML = icons[t] || '';
      if (!icons[t]) span.textContent = t.slice(0, 2);
      heroTools.appendChild(span);
    });
  }
  // curved lines from the avatar to each info block. The blocks float gently, so the lines
  // are re-shaped every frame to stay attached; a small dot travels out along each line.
  var linkState = null;
  var linksReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function buildHeroLinks() {
    var svg = $('h2-links'), heroEl = $('top'), anchor = $('h2-anchor');
    linkState = null;
    if (!svg || !anchor) return;
    svg.innerHTML = '';
    if (getComputedStyle(svg).display === 'none') return;
    var NS = 'http://www.w3.org/2000/svg', defs = document.createElementNS(NS, 'defs');
    svg.appendChild(defs);
    var items = [];
    heroEl.querySelectorAll('[data-link]').forEach(function (n, i) {
      var id = 'h2-fade-' + i, pid = 'h2-path-' + i;
      var g = document.createElementNS(NS, 'linearGradient');
      g.setAttribute('id', id); g.setAttribute('gradientUnits', 'userSpaceOnUse');
      // invisible where it leaves the avatar, full strength where it meets the box
      g.innerHTML = '<stop offset="0" stop-color="currentColor" stop-opacity="0"/><stop offset="0.3" stop-color="currentColor" stop-opacity="0.75"/><stop offset="1" stop-color="currentColor" stop-opacity="1"/>';
      defs.appendChild(g);
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('id', pid); p.setAttribute('pathLength', '1');
      p.style.stroke = 'url(#' + id + ')';
      p.style.animationDelay = (0.25 + i * 0.12) + 's';
      svg.appendChild(p);
      if (!linksReduce) {
        var dot = document.createElementNS(NS, 'circle');
        dot.setAttribute('r', '2.6'); dot.setAttribute('class', 'h2-dot');
        var dur = 4.2 + (i % 3) * 0.6, begin = 1.6 + i * 0.9;
        dot.innerHTML = '<animateMotion dur="' + dur + 's" begin="' + begin + 's" repeatCount="indefinite" keyPoints="0.15;1" keyTimes="0;1" calcMode="linear"><mpath href="#' + pid + '"/></animateMotion>' +
          '<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.2;0.85;1" dur="' + dur + 's" begin="' + begin + 's" repeatCount="indefinite"/>';
        dot.setAttribute('opacity', '0');
        svg.appendChild(dot);
      }
      items.push({ n: n, i: i, p: p, g: g });
    });
    linkState = { svg: svg, heroEl: heroEl, anchor: anchor, items: items };
    updateHeroLinks();
  }
  function avatarPicture() { return document.querySelector('#hero-avatar .h2-avatar:not([hidden])'); }
  function updateHeroLinks() {
    if (!linkState) return;
    var hb = linkState.heroEl.getBoundingClientRect(), ab = linkState.anchor.getBoundingClientRect();
    linkState.svg.setAttribute('viewBox', '0 0 ' + hb.width + ' ' + hb.height);
    // the lines meet the sides of the cap, whatever size the avatar is
    var pic = avatarPicture(), pb = pic ? pic.getBoundingClientRect() : ab;
    var cx = pb.left + pb.width / 2 - hb.left, reach = pic ? pb.width * 0.12 : ab.width * 0.36;
    var cy = pic ? pb.top + pb.height * 0.27 - hb.top : ab.top + ab.height * 0.42 - hb.top;
    var count = { l: 0, r: 0 }, last = null;
    linkState.items.forEach(function (it) {
      var b = it.n.getBoundingClientRect();
      var left = b.left + b.width / 2 < cx + hb.left, i = count[left ? 'l' : 'r']++;
      var sx = (left ? b.right : b.left) - hb.left, sy = b.top + b.height / 2 - hb.top;
      var ex = cx + (left ? -reach : reach), ey = cy + (i ? 40 : -20);
      var c1 = (sx + ex) / 2, c2 = c1, bend = left ? 60 : -60;
      // a box low down beside the avatar: leave from the cap's edge, run level above the
      // waving hand, then drop to the box
      if (pic && sy > pb.top - hb.top + pb.height * 0.42) {
        ex = cx + (left ? -1 : 1) * pb.width * 0.135; ey = pb.top - hb.top + pb.height * 0.32;
        c1 = ex + (sx - ex) * 0.62; c2 = ex + (sx - ex) * 0.5; bend = 0;
      }
      // a third box on one side runs just below the second line all the way, so they never cross
      var turn = sx;
      if (i === 2 && last) { ex = last.ex; ey = last.ey + 24; c1 = last.c1; c2 = last.c2; bend = last.bend; turn = last.sx; }
      last = { ex: ex, ey: ey, c1: c1, c2: c2, bend: bend, sx: sx };
      // drawn from the avatar out to the box
      it.p.setAttribute('d', 'M' + ex + ' ' + ey + ' C' + c1 + ' ' + (ey + bend) + ' ' + c2 + ' ' + sy + ' ' + turn + ' ' + sy + ' L' + sx + ' ' + sy);
      it.g.setAttribute('x1', ex); it.g.setAttribute('y1', ey); it.g.setAttribute('x2', sx); it.g.setAttribute('y2', sy);
    });
  }
  function linkLoop() {
    if (linkState && window.scrollY < window.innerHeight * 1.2) updateHeroLinks();
    requestAnimationFrame(linkLoop);
  }
  window.addEventListener('resize', buildHeroLinks);
  window.addEventListener('load', buildHeroLinks);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildHeroLinks);
  buildHeroLinks();
  if (!linksReduce) requestAnimationFrame(linkLoop);

  /* ---------- hero: small text and box animations ----------
     Once the boxes are on screen: the numbers count up and Core Expertise types itself in,
     line by line. Then a selection frame moves from line to line, with one toolkit icon
     lifting at the same time. Without this script, or with reduced motion, all text just shows. */
  (function () {
    var list = document.querySelector('.h2-skills');
    if (!list || linksReduce || !('IntersectionObserver' in window)) return;
    var rows = Array.prototype.slice.call(list.children);
    var toolEls = document.querySelectorAll('.h2-tool');
    var words = rows.map(function (li) {
      var w = el('span', 'h2-word', li.textContent);
      li.textContent = ''; li.appendChild(w);
      return w;
    });
    function countUp(strong) {
      var node = strong.firstChild, full = node.nodeValue, end = parseInt(full, 10), t0 = performance.now();
      strong.style.minWidth = strong.offsetWidth + 'px'; // the label beside it stays still
      (function step(t) {
        var k = Math.min(1, Math.max(0, (t - t0) / 1300)), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
        node.nodeValue = k < 1 ? String(v).padStart(full.length, '0') : full;
        if (k < 1) requestAnimationFrame(step); else strong.style.minWidth = '';
      })(t0);
    }
    function typeRow(r) {
      if (r === words.length) { setTimeout(select, 700, 0); return; }
      var w = words[r], text = w.textContent, n = 0;
      var typed = el('span', 'h2-typed'), rest = el('span', 'h2-rest', text);
      w.textContent = ''; w.appendChild(typed); w.appendChild(rest);
      w.style.visibility = '';
      (function key() {
        typed.textContent = text.slice(0, n); rest.textContent = text.slice(n);
        if (n++ < text.length) setTimeout(key, 38);
        else setTimeout(function () { w.textContent = text; typeRow(r + 1); }, 120);
      })();
    }
    function select(i) {
      // wait while the hero is out of view
      if (!document.hidden && list.getBoundingClientRect().bottom > 0) {
        rows.forEach(function (li, k) { li.classList.toggle('is-on', k === i); });
        toolEls.forEach(function (t, k) { t.classList.toggle('is-on', k === i); });
        i = (i + 1) % rows.length;
      }
      setTimeout(select, 1900, i);
    }
    words.forEach(function (w) { w.style.visibility = 'hidden'; });
    var seen = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      seen.disconnect();
      document.querySelectorAll('.h2-stat strong').forEach(countUp);
      setTimeout(typeRow, 500, 0);
    }, { threshold: 0.2 });
    seen.observe(list);
  })();

  var hero = $('top');
  var avatar = $('hero-avatar');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ticking = false;

  function onScroll() {
    ticking = false;
    var y = window.scrollY;
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var progress = Math.min(1, y / max);

    // which section is in view
    var mark = window.innerHeight * 0.4;
    var current = sections[0];
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= mark) current = s; });
    // the project cards belong to Work in the menu
    if (current === sections[0] && $('showcase').getBoundingClientRect().top <= mark) current = $('work');
    if (y >= max - 4) current = sections[sections.length - 1];
    links.forEach(function (l) {
      var on = l.getAttribute('data-section') === current.id;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });

    // back-to-top shows once the hero is mostly scrolled past
    toTop.classList.toggle('is-visible', y > window.innerHeight * 0.6);
    ring.style.strokeDashoffset = String(100 - progress * 100);

    // hero parallax: the big name drifts up slower, the avatar slightly faster
    if (!reduceMotion && y < window.innerHeight * 1.2) {
      // (no parallax on the hero: the connector lines are anchored to the avatar)
    }
  }
  function requestTick() { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick);
  onScroll();

  // hero entrance animation starts once the page has painted
  requestAnimationFrame(function () { document.documentElement.classList.add('hero-ready'); });

  /* ---------- gentle reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.section-head, .cabinet, .ab, .cx').forEach(function (n) {
      n.classList.add('reveal');
      io.observe(n);
    });

  }
})();
