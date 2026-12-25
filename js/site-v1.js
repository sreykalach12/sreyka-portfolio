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
  var socials = [
    { name: 'Behance', icon: 'icon-behance-v2.png', url: 'https://behance.net/sreyka-lach' },
    { name: 'LinkedIn', icon: 'icon-linkedin-v2.png', url: 'https://www.linkedin.com/in/sreykalach' },
    { name: 'Instagram', icon: 'icon-instagram-v2.png', url: 'https://www.instagram.com/hi_iam_meee' },
    { name: 'Telegram', icon: 'icon-telegram-v2.png', url: 'https://t.me/sreykalach' },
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
    var a = el('a', 'social');
    a.href = s.url; a.target = '_blank'; a.rel = 'noopener';
    var img = el('img');
    img.src = ROOT + 'assets/img/' + s.icon; img.alt = '';
    a.appendChild(img);
    a.appendChild(el('span', null, s.name));
    li.appendChild(a);
    $('socials').appendChild(li);
  });
  $('year').textContent = new Date().getFullYear();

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

  /* ---------- side menu + back-to-top: both follow the scroll ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.rail-link'));
  var sections = links.map(function (l) { return $(l.getAttribute('data-section')); });
  var toTop = $('to-top');
  var ring = $('to-top-ring');
  var railFill = $('rail-fill');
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
    linkState.items.forEach(function (it) {
      var b = it.n.getBoundingClientRect(), i = it.i;
      var left = b.left + b.width / 2 < cx + hb.left;
      var sx = (left ? b.right : b.left) - hb.left, sy = b.top + b.height / 2 - hb.top;
      var ex = cx + (left ? -reach : reach), ey = cy + (i % 2 ? 40 : -20);
      var c1 = (sx + ex) / 2, c2 = c1, bend = left ? 60 : -60;
      // a box low down beside the avatar: leave from the cap's edge, run level above the
      // waving hand, then drop to the box
      if (pic && sy > pb.top - hb.top + pb.height * 0.42) {
        ex = cx + (left ? -1 : 1) * pb.width * 0.135; ey = pb.top - hb.top + pb.height * 0.32;
        c1 = ex + (sx - ex) * 0.62; c2 = ex + (sx - ex) * 0.5; bend = 0;
      }
      // drawn from the avatar out to the box
      it.p.setAttribute('d', 'M' + ex + ' ' + ey + ' C' + c1 + ' ' + (ey + bend) + ' ' + c2 + ' ' + sy + ' ' + sx + ' ' + sy);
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

  /* ---------- transparent hero avatar ----------
     The video is two pictures stacked: colours on top, cut-out shape below.
     Each new frame is joined into one see-through picture on the canvas. */
  (function () {
    var box = $('hero-avatar');
    if (!box) return;
    var video = box.querySelector('video'), canvas = box.querySelector('canvas'), still = box.querySelector('img');
    var gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return; // the still picture stays

    function showStill(on) { still.hidden = !on; canvas.hidden = on; }
    function shader(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      return s;
    }
    function setup() {
      var prog = gl.createProgram();
      gl.attachShader(prog, shader(gl.VERTEX_SHADER,
        'attribute vec2 p; varying vec2 uv; void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }'));
      // keep half a pixel away from the seam so the two pictures never mix
      gl.attachShader(prog, shader(gl.FRAGMENT_SHADER,
        'precision mediump float; varying vec2 uv; uniform sampler2D t; void main() {' +
        ' float y = clamp(uv.y, .001, .999) * .5;' +
        ' vec3 c = texture2D(t, vec2(uv.x, y)).rgb; float a = texture2D(t, vec2(uv.x, y + .5)).r;' +
        ' a = clamp((a - .02) / .96, 0., 1.); gl_FragColor = vec4(c * a, a); }'));
      gl.linkProgram(prog); gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]
        .forEach(function (o) { gl.texParameteri(gl.TEXTURE_2D, o[0], o[1]); });
    }
    var lost = false, lastTime = -1;
    function draw() {
      var frame = Math.floor(video.currentTime * 24 + .01); // the video has 24 pictures a second
      if (lost || video.readyState < 2 || frame === lastTime) return;
      lastTime = frame;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (canvas.hidden) showStill(false);
    }
    function loop() {
      draw();
      requestAnimationFrame(loop);
    }
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; showStill(true); });
    canvas.addEventListener('webglcontextrestored', function () { setup(); lost = false; lastTime = -1; draw(); });
    setup();
    loop();
    function play() { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
    play();
    // iPhone low power mode blocks autoplay: the still picture shows until the first touch
    document.addEventListener('touchend', function () { if (video.paused) play(); }, { passive: true });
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
    if (y >= max - 4) current = sections[sections.length - 1];
    links.forEach(function (l) {
      var on = l.getAttribute('data-section') === current.id;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    railFill.style.transform = 'scaleY(' + progress + ')';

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
    document.querySelectorAll('.section-head, .cabinet, .ab, .contact').forEach(function (n) {
      n.classList.add('reveal');
      io.observe(n);
    });

  }
})();
