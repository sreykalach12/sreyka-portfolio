/* The living hero avatar.
   She really turns: 19 pictures of her, drawn from looking left to looking right, are shown one after
   the other, and small "moves" maps say how every spot travels between two of them, so the turn is smooth.
   - assets/img/hero-turn/00-18.webp: the 19 pictures (09 looks straight ahead)
   - assets/img/hero-turn/moves.png: how far each spot travels to the next picture (tiles 18 and 19: into and out of the video)
   - assets/img/hero-turn/lids.webp: half closed and closed eyes for each picture, for blinking
   - assets/video/home-avatar-live-v5.mp4: her wave and wink (colours on top, cut-out shape below)
   - assets/img/home-avatar-depth-v2.png: what tilts with her head (green), where her eyes are (blue)
   She looks at the mouse or finger, eyes first. Hover, click or tap: she faces you, waves and winks.
   Scroll: she looks to the side. If anything fails, the still picture stays. */
(function () {
  'use strict';
  var box = document.getElementById('hero-avatar'), hero = document.getElementById('top');
  if (!box || !hero) return;
  var video = box.querySelector('video'), canvas = box.querySelector('canvas'), still = box.querySelector('img');
  var gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return;
  var highp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FPS = 24, HELLO = 49, BYE = 172; // the video pictures where the wave starts and ends
  var N = 19, MID = 9;
  // for each picture: where the blink patch starts, then the middle of each eye
  var EYES = [[375,501,385,639,381],[384,506,386,649,381],[394,511,386,659,381],[404,518,387,669,381],[415,524,388,680,381],[425,530,388,691,381],[435,536,388,699,382],[445,541,388,708,383],[455,548,388,716,383],[466,554,388,724,384],[470,729,377,557,393],[476,733,380,562,389],[484,738,384,568,386],[493,744,386,576,383],[504,751,387,586,382],[517,761,387,600,382],[531,770,386,614,382],[545,777,385,628,383],[557,784,384,641,382]];
  // each row: turn/size (x10000) and position (x10) of her head
  var POSE = [[10000,0,0,0],[10001,0,0,0],[10001,0,-1,0],[10001,0,-1,0],[10002,0,-1,-1],[10002,0,-2,-1],[10002,0,-2,-1],[10002,0,-3,-1],[10003,0,-3,-1],[10003,0,-3,-1],[10003,-1,-4,-1],[10004,-1,-4,-1],[10004,-1,-4,-1],[10004,-1,-4,-2],[10004,-1,-4,-2],[10005,0,-5,-2],[10006,0,-6,-2],[10010,-1,-8,0],[10017,-2,-14,5],[10030,-5,-24,14],[10047,-8,-36,28],[10067,-9,-49,46],[10087,-6,-60,64],[10109,7,-67,77],[10138,33,-73,78],[10169,70,-73,62],[10182,131,-53,20],[10172,222,-10,-51],[10152,328,44,-141],[10132,432,98,-234],[10118,523,146,-317],[10105,599,188,-386],[10089,659,226,-438],[10070,705,260,-476],[10052,738,288,-504],[10038,762,308,-523],[10030,778,321,-536],[10026,787,328,-543],[10024,793,331,-547],[10023,795,333,-549],[10022,796,334,-549],[10021,795,334,-548],[10022,795,333,-547],[10024,793,331,-545],[10027,791,327,-542],[10030,788,324,-539],[10032,784,321,-536],[10035,780,317,-532],[10036,776,314,-528],[10036,772,312,-524],[10038,766,308,-517],[10043,755,301,-506],[10053,739,289,-488],[10070,716,270,-461],[10090,685,247,-427],[10109,647,223,-387],[10120,601,202,-344],[10123,555,188,-306],[10122,516,179,-282],[10118,488,176,-274],[10109,471,180,-277],[10096,461,190,-288],[10081,458,204,-303],[10065,464,222,-321],[10049,484,244,-345],[10035,516,271,-373],[10024,557,300,-402],[10017,606,331,-433],[10014,664,363,-466],[10013,728,397,-500],[10014,795,430,-533],[10016,859,462,-565],[10020,917,490,-593],[10025,965,513,-616],[10029,1002,531,-636],[10029,1031,548,-652],[10022,1054,564,-666],[10015,1069,578,-676],[10009,1077,586,-683],[10005,1081,592,-686],[10001,1078,594,-686],[9998,1072,594,-683],[9995,1064,593,-679],[9993,1055,591,-675],[9991,1045,587,-671],[9990,1036,582,-666],[9991,1027,576,-661],[9994,1018,569,-655],[9999,1008,560,-649],[10008,1000,550,-643],[10016,995,541,-638],[10018,994,538,-636],[10015,996,540,-636],[10012,1000,542,-637],[10013,1001,542,-638],[10016,998,540,-637],[10017,996,540,-636],[10014,996,543,-637],[10010,999,548,-639],[10006,1004,553,-643],[10002,1007,558,-646],[9996,1008,563,-648],[9990,1010,569,-651],[9983,1011,575,-653],[9977,1011,580,-654],[9972,1012,583,-656],[9969,1012,585,-657],[9968,1011,585,-656],[9969,1009,584,-655],[9971,1007,582,-652],[9975,1003,577,-649],[9980,995,569,-641],[9988,982,557,-628],[9998,963,538,-609],[10012,933,510,-582],[10029,889,474,-544],[10041,830,431,-498],[10045,754,385,-444],[10047,664,331,-386],[10050,564,270,-328],[10050,456,205,-269],[10044,345,140,-211],[10034,236,77,-154],[10025,133,16,-100],[10021,37,-43,-47],[10023,-50,-101,2],[10026,-129,-155,50],[10026,-199,-200,95],[10024,-259,-236,137],[10022,-308,-263,176],[10019,-349,-283,210],[10020,-375,-300,234],[10026,-393,-315,251],[10029,-412,-323,267],[10027,-426,-325,280],[10025,-428,-323,284],[10019,-417,-315,280],[10015,-405,-308,273],[10017,-403,-305,270],[10020,-405,-303,268],[10020,-403,-300,265],[10018,-399,-297,261],[10017,-393,-295,256],[10020,-385,-296,249],[10026,-375,-300,241],[10031,-368,-303,235],[10032,-365,-304,232],[10033,-365,-304,231],[10034,-365,-305,231],[10036,-366,-306,231],[10037,-366,-306,231],[10036,-365,-304,232],[10032,-362,-297,233],[10028,-356,-285,235],[10026,-341,-269,233],[10029,-302,-246,219],[10042,-238,-220,189],[10069,-164,-196,149],[10088,-76,-159,95],[10080,44,-91,16],[10065,188,-9,-83],[10061,336,71,-194],[10056,479,148,-302],[10041,610,225,-400],[10020,725,298,-483],[10000,822,358,-551],[9984,898,405,-603],[9973,951,439,-640],[9965,986,462,-664],[9962,1006,476,-678],[9961,1018,485,-687],[9961,1026,490,-692],[9962,1031,492,-695],[9963,1035,493,-697],[9964,1037,493,-698],[9965,1037,491,-696],[9966,1034,488,-693],[9967,1027,485,-688],[9969,1021,481,-683],[9970,1015,477,-678],[9972,1010,474,-675],[9973,1006,471,-673],[9974,1002,468,-670],[9975,996,464,-666],[9976,987,459,-661],[9977,979,455,-655],[9977,972,451,-650],[9977,961,445,-642],[9980,940,434,-626],[9984,909,418,-602],[9989,874,401,-576],[9993,851,390,-559]];
  var VERT = 'attribute vec2 p; varying vec2 uv; void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }';
  var FRAG = [
    'precision ' + (highp && highp.precision ? 'highp' : 'mediump') + ' float;',
    'varying vec2 uv;',
    'uniform sampler2D film, depth, a, b, moves, lids;',
    'uniform vec4 pose, to, eyesA, eyesB;',     // head place in the video picture / where the head should be now
    'uniform vec2 gaze; uniform vec3 blink; uniform float step1, part, melt, join, stretch, slide, lidA, lidB;',
    'const vec2 SIZE = vec2(1280., 720.);',
    'vec2 place(vec4 h, vec2 q) { return vec2(h.x * q.x - h.y * q.y, h.y * q.x + h.x * q.y) + h.zw; }',
    'vec2 unplace(vec4 h, vec2 q) { q -= h.zw; return vec2(h.x * q.x + h.y * q.y, h.x * q.y - h.y * q.x) / dot(h.xy, h.xy); }',
    // undo the head tilt: which spot of a picture lands here
    'vec2 undo(vec4 h, vec2 at, float eye) {',
    '  vec2 q = at;',
    '  for (int i = 0; i < 5; i++) { vec2 u = unplace(h, q); vec3 m = texture2D(depth, u / SIZE).rgb; q = at - m.g * (place(to, u) - q) - m.b * gaze * eye; }',
    '  return q;',
    '}',
    'vec2 travel(float i, vec2 q) {',            // how far this spot goes from one picture to the next
    '  vec2 k = clamp((q - vec2(192., 0.)) / vec2(896., 720.), vec2(.003), vec2(.997));',
    '  return (texture2D(moves, (vec2(mod(i, 4.), floor(i / 4.)) + k) / vec2(4., 5.)).rg * 255. - 128.) / 4.;',
    '}',
    'vec4 wave(vec2 at, vec2 m) {',
    '  vec2 k = (undo(pose, at, 1.) + m) / SIZE;',
    '  float y = clamp(k.y, .001, .998) * .5, s = texture2D(film, vec2(k.x, y + .5)).r;',
    '  s = clamp((s - .02) / .96, 0., 1.) * step(0., k.x) * step(k.x, 1.) * step(0., k.y);',
    '  return vec4(texture2D(film, vec2(k.x, y)).rgb * s, s);',
    '}',
    'vec2 look(vec4 e, vec2 q) {',               // only her eyeballs move, softly fading out before the glasses
    '  vec2 r = (q - e.xy) / vec2(40., 36.), s = (q - e.zw) / vec2(40., 36.);',
    '  float m = max(0., 1. - dot(r, r)), n = max(0., 1. - dot(s, s));',
    '  return q - gaze * (m * m + n * n);',
    '}',
    'vec4 lid(float i, float x, vec2 q) {',
    '  vec2 k = (q - vec2(x, 326.)) / vec2(352., 136.);',
    '  if (k.x < .01 || k.y < .01 || k.x > .99 || k.y > .99) return vec4(0.);',
    '  return texture2D(lids, (vec2(mod(i, 8.), floor(i / 8.)) + k) / vec2(8., 5.));',
    '}',
    // crisp at any place between two dots, so she never goes from sharp to soft while she moves
    'vec4 crisp(sampler2D t, vec2 k) {',
    '  const vec2 S = vec2(896., 720.);',
    '  vec2 p = k * S - .5, f = fract(p), c = floor(p) + .5;',
    '  vec2 w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2;',
    '  vec2 a0 = (c - 1.) / S, m = (c + w2 / w) / S, a3 = (c + 2.) / S; float bottom = 719.4 / 720.;',
    '  a0.y = min(a0.y, bottom); m.y = min(m.y, bottom); a3.y = min(a3.y, bottom);',
    '  vec4 o = texture2D(t, m) * (w.x * w.y) + texture2D(t, vec2(m.x, a0.y)) * (w.x * w0.y) + texture2D(t, vec2(m.x, a3.y)) * (w.x * w3.y)',
    '    + texture2D(t, vec2(a0.x, m.y)) * (w0.x * w.y) + texture2D(t, vec2(a3.x, m.y)) * (w3.x * w.y);',
    '  o = clamp(o / (w.x * w.y + w.x * (w0.y + w3.y) + w.y * (w0.x + w3.x)), 0., 1.);',
    '  return vec4(min(o.rgb, o.aaa), o.a);',
    '}',
    'vec4 one(sampler2D t, vec4 e, float n, float x, vec2 q) {',
    '  vec2 k = (look(e, q) - vec2(192., 0.)) / vec2(896., 720.);',
    '  vec4 c = crisp(t, vec2(k.x, min(k.y, .9985))) * step(0., k.x) * step(k.x, 1.) * step(0., k.y);',
    '  if (blink.z > 0.) { vec4 h = lid(n * 2., x, q) * blink.x, s = lid(n * 2. + 1., x, q) * blink.y; c = c * (1. - h.a) + h * c.a; c = c * (1. - s.a) + s * c.a; }',
    '  return c;',
    '}',
    'vec4 turning(vec2 q) {',
    '  vec2 m = travel(step1, q);',
    '  vec4 c = one(a, eyesA, step1, lidA, q - m * part);',
    '  if (part > .001) c = mix(c, one(b, eyesB, step1 + 1., lidB, q + m * (1. - part)), part);',
    '  return c;',
    '}',
    'void main() {',
    '  vec2 at = vec2((uv.x - .5) * stretch + .5, 1. - (1. - uv.y) / stretch) * SIZE; at.x += slide;',
    '  if (melt >= 1.) { gl_FragColor = wave(at, vec2(0.)); return; }',
    '  vec2 q = undo(vec4(1., 0., 0., 0.), at, 0.);',
    '  if (melt <= 0.) { gl_FragColor = turning(q); return; }',
    '  vec2 m = travel(join, q);',             // every hair travels from the picture to the video, so nothing doubles
    '  gl_FragColor = mix(turning(q - m * melt), wave(at, m * (1. - melt)), smoothstep(.15, .85, melt));',
    '}'].join('\n');

  var U, film, maps = {}, turn = [], lost = false, dirty = true, reach = 1, slide = 0, mode = 'turn', melt = 0, shown = -1, waitFilm = 0;
  function shader(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  function texture(img, clear) {
    var t = gl.createTexture(), f = clear ? gl.RGBA : gl.RGB;
    gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, t);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]
      .forEach(function (o) { gl.texParameteri(gl.TEXTURE_2D, o[0], o[1]); });
    if (!img) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3)); return t; }
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!clear);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, clear ? gl.BROWSER_DEFAULT_WEBGL : gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, f, f, gl.UNSIGNED_BYTE, img);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL);
    return t;
  }
  function setup() {
    var prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    U = {};
    ['film', 'depth', 'a', 'b', 'moves', 'lids', 'pose', 'to', 'eyesA', 'eyesB', 'gaze', 'blink', 'step1', 'part', 'melt', 'join', 'stretch', 'slide', 'lidA', 'lidB']
      .forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    film = texture(); shown = -1; mode = 'turn'; melt = 0;
    maps.t = { depth: texture(maps.depth), moves: maps.moves && texture(maps.moves), lids: maps.lids && texture(maps.lids, true) };
    turn.forEach(function (p) { p.t = null; });
    ['film', 'depth', 'a', 'b', 'moves', 'lids'].forEach(function (n, i) { gl.uniform1i(U[n], i); });
    return true;
  }
  function showStill(on) { still.hidden = !on; canvas.hidden = on; }
  function resize() {
    reach = innerWidth < 1700 ? .78 : 1; slide = innerWidth < 1700 ? 24 : 0;
    var w = Math.round(Math.min(1920, Math.max(1280, canvas.clientWidth * (window.devicePixelRatio || 1))) / 16) * 16;
    if (canvas.width !== w) { canvas.width = w; canvas.height = w * 9 / 16; }
    dirty = true;
  }

  /* ---- what she reacts to ---- */
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function ease(v, to, speed, dt) { return v + (to - v) * (1 - Math.exp(-speed * dt)); }
  function now() { return performance.now(); }
  var look = { x: 0, y: 0 }, lookAt = -1e9, rest = 3500, over = false, overAt = 0, greeted = -1e9, bounce = -1;
  // x: how far she is turned (-1 left, 1 right), v: how fast, ex/ey: her eyes, side: scrolled past
  var move = { x: 0, y: 0, v: 0, tx: 0, ex: 0, ey: 0, side: 0 };
  var glance = { x: 0, y: 0, next: 0, n: 0 }, blink = { t: -1, next: 2500 }, born = 0;
  function onHer(e) {
    var r = canvas.getBoundingClientRect();
    return !(e.target.closest && e.target.closest('a, button, .h2-frame, .h2-stat, .h2-skills')) && hero.contains(e.target) &&
      e.clientY > r.top + r.height * .05 && e.clientY < r.bottom && Math.abs(e.clientX - (r.left + r.width / 2)) < r.width * .19;
  }
  // wave: first she turns to face you, then the video of her wave takes over
  function hello() { if (mode === 'turn' && !calm) { mode = 'face'; waitFilm = now(); greeted = now(); wish = 0; prime(); } }
  // phones do not load a video before it plays once: play it for a moment, unseen, then wait at the start of the wave
  var primed = false, priming = false, wish = 0; // wish: she wanted to wave but the video was not ready yet
  function prime() {
    if (primed || priming) return;
    priming = true;
    var p = video.play(), ok = function () { priming = false; if (!primed) { primed = true; if (mode !== 'wave') rewind(); } };
    if (p && p.then) p.then(ok, function () { priming = false; }); else ok();
  }
  function aim(e) {
    var r = canvas.getBoundingClientRect();
    look.x = clamp((e.clientX - (r.left + r.width / 2)) / Math.min(innerWidth * .42, 900), -1, 1);
    look.y = clamp((e.clientY - (r.top + r.height * .52)) / (innerHeight * .5), -1, 1);
    lookAt = now(); rest = e.pointerType === 'mouse' ? 12000 : 3500;
  }
  if (!calm) {
    addEventListener('pointermove', function (e) {
      aim(e);
      if (e.pointerType !== 'mouse') return;
      var is = !canvas.hidden && onHer(e);
      if (is !== over) {
        over = is; hero.style.cursor = is ? 'pointer' : '';
        overAt = now();
      }
    }, { passive: true });
    hero.addEventListener('pointerdown', function (e) { if (!e.button) aim(e); }, { passive: true });
  }
  hero.addEventListener('click', function (e) {
    if (canvas.hidden || !onHer(e)) return;
    hello(); if (!calm && bounce < 0) bounce = 0;
  });

  /* ---- her wave (video) ---- */
  function pose(i) { var h = POSE[clamp(i, 0, POSE.length - 1)]; return [h[0] / 1e4, h[1] / 1e4, h[2] / 10, h[3] / 10]; }
  function play() { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
  function rewind() { video.pause(); if (video.readyState) video.currentTime = HELLO / FPS + .01; }
  function filmPicture() {
    var f = Math.floor(video.currentTime * FPS + .01);
    if (video.readyState < 2 || video.seeking || f === shown) return shown >= 0;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, film);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
    shown = f; dirty = true;
    return true;
  }
  function direct(dt) {
    if (calm) { melt = filmPicture() ? 1 : 0; return; }
    if (mode === 'face') {
      var f = Math.floor(video.currentTime * FPS + .01);
      if (Math.abs(move.x) < .05 && Math.abs(move.v) < .5 && blink.t < 0 && video.readyState >= 2 && !video.seeking && f >= HELLO - 1 && f < HELLO + 6) {
        shown = -1;
        if (filmPicture()) { mode = 'wave'; waitFilm = 0; }
      } else if (now() - waitFilm > 2500) { mode = 'turn'; wish = now(); } // the video is not ready: look around, and wave as soon as it is
    } else if (mode === 'wave') {
      melt = Math.min(1, melt + dt / .5);
      if (melt === 1) { if (!waitFilm) { waitFilm = now(); play(); } filmPicture(); }
      if (waitFilm && (shown >= BYE || (now() - waitFilm > 1500 && shown < HELLO + 3) || now() - waitFilm > 12000)) { mode = 'turn'; greeted = now(); video.pause(); }
    } else if (melt > 0) {
      melt = Math.max(0, melt - dt / .6);
      if (!melt) rewind();
    } else if (wish && primed && video.readyState >= 2 && !video.seeking) { if (now() - wish < 30000) hello(); wish = 0; }
  }

  /* ---- drawing ---- */
  function ready(i) {
    var p = turn[i];
    if (!p || !p.ok) return false;
    if (!p.t) { if (ready.busy) return false; ready.busy = true; p.t = texture(p.img, true); }
    return true;
  }
  function bind(n, t) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); }
  var last = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    var dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    if (lost || document.hidden || hero.getBoundingClientRect().bottom < 0) return;
    ready.busy = false;
    var lo = MID, hi = MID, first = ready(MID);
    if (maps.t.moves) { while (lo > 0 && ready(lo - 1)) lo--; while (hi < N - 1 && ready(hi + 1)) hi++; }
    if (!first && !calm) return;
    if (!born) { born = now(); blink.next = born + 2200; }
    direct(dt);
    if (calm && !melt && !first) return;
    var stretch = 1, s = t / 1000, tilt = 0, gx = 0, gy = 0;
    if (!calm) {
      var time = now(), idle = time - lookAt > rest;
      if (idle && time > glance.next) { // nobody moves: she looks around by herself, with little rests
        glance.n++;
        glance.x = [0, -.45, .1, .55, 0, -.75, .3][glance.n % 7]; glance.y = [0, .1, -.2, .15, 0, -.1, .2][glance.n % 7];
        glance.next = time + 4200 + (glance.n * 977) % 1700;
        if (glance.n % 7 === 0 && time - greeted > 15000) hello();
      }
      var x = idle ? glance.x : look.x, y = idle ? glance.y : look.y;
      move.side = clamp(scrollY / Math.max(1, hero.offsetHeight) / .6, 0, 1);
      x = x * (1 - move.side) - move.side * .85; y = y * (1 - move.side) + move.side * .35;
      if (over && mode === 'turn' && time - overAt > 450 && time - greeted > 14000) hello(); // staying on her, not just passing by
      if (mode !== 'turn') { x = 0; y = 0; }
      x *= reach; // on smaller screens she turns a little less, so her cap stays clear of the edges and boxes
      if (time - lookAt > 250) x = Math.round(x * MID) / MID; // at rest she settles on a real picture, so she is always sharp
      // her eyes go first, then her head follows like a soft spring, so it starts and stops gently
      if (!idle && Math.abs(x - move.tx) > .5 && blink.t < 0 && time > blink.next - 2200) blink.t = 0; // people blink when they turn
      move.tx = ease(move.tx, x, idle && mode === 'turn' ? 1.8 : 9, dt); // by herself she turns slowly and softly
      var stiff = idle ? 14 : 42;
      for (var k = 0; k < 4; k++) { move.v += ((move.tx - move.x) * stiff - move.v * 2 * Math.sqrt(stiff)) * dt / 4; move.x += move.v * dt / 4; }
      move.x = clamp(move.x, -1, 1);
      move.y = ease(move.y, y, 5, dt);
      gx = clamp((x - move.x) * 9 + x * 1.5, -5, 5); gy = y * 3.6;
      move.ex = ease(move.ex, gx, 14, dt); move.ey = ease(move.ey, gy, 12, dt);
      tilt = move.x * .012 + Math.sin(s * .8) * .004;
      stretch = 1 + Math.sin(s * 1.7) * .0016; // breathing
      if (blink.t < 0 && time > blink.next && mode === 'turn') blink.t = 0;
      if (blink.t >= 0) { blink.t += dt / .34; if (blink.t >= 1) { blink.t = -1; blink.next = time + 2600 + Math.random() * 2600; } }
      if (bounce >= 0) {
        bounce += dt / .55;
        if (bounce >= 1) bounce = -1; else stretch += Math.sin(bounce * Math.PI) * Math.sin(bounce * Math.PI) * .018;
      }
    } else if (!dirty) return;
    var at = clamp(MID + move.x * MID, lo, hi), i = Math.min(N - 2, Math.floor(at)), part = at - i;
    if (!ready(i)) { i = MID; part = 0; }
    var m = melt * melt * (3 - 2 * melt), h = pose(shown < 0 ? 0 : shown), c = Math.cos(tilt), n = Math.sin(tilt), nx = 634, ny = 520;
    // where her head should be: her own small tilt and nod, melting into where the video has it
    var own = [c, n, nx - c * nx + n * ny + move.x * 3, ny - n * nx - c * ny + move.y * 4], to = calm ? h : own.map(function (v, q) { return v + (h[q] - v) * m; });
    gl.viewport(0, 0, canvas.width, canvas.height);
    bind(0, film); bind(1, maps.t.depth);
    bind(2, turn[i] && turn[i].t || film); bind(3, part && turn[i + 1].t || turn[i] && turn[i].t || film);
    bind(4, maps.t.moves || film); bind(5, maps.t.lids || film);
    gl.uniform4fv(U.pose, h); gl.uniform4fv(U.to, to);
    var A = EYES[i], B = EYES[i + 1], p = blink.t < 0 ? 0 : blink.t;
    gl.uniform4f(U.eyesA, A[1], A[2], A[3], A[4]); gl.uniform4f(U.eyesB, B[1], B[2], B[3], B[4]);
    gl.uniform1f(U.lidA, A[0]); gl.uniform1f(U.lidB, B[0]);
    gl.uniform2f(U.gaze, move.ex, move.ey);
    var soft = function (v) { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
    var shut = soft((p - .18) / .2) * soft((.7 - p) / .24), half = soft(p / .26) * soft((1 - p) / .36);
    gl.uniform3f(U.blink, half, shut, blink.t >= 0 && maps.t.lids ? 1 : 0);
    gl.uniform1f(U.step1, i); gl.uniform1f(U.part, part); gl.uniform1f(U.melt, m); gl.uniform1f(U.join, mode === 'wave' ? 18 : 19); gl.uniform1f(U.stretch, stretch); gl.uniform1f(U.slide, slide * move.x);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    dirty = false;
    if (canvas.hidden) { showStill(false); resize(); }
  }

  /* ---- start: the front picture first, then the others from the middle outwards ---- */
  var DIR = box.dataset.turn, NEW = '?v=22'; // change the number with the pictures, so nobody keeps old ones
  function load(src, done) { var i = new Image(); i.onload = function () { var go = function () { done(i); }; if (i.decode) i.decode().then(go, go); else go(); }; i.src = src; }
  function start() {
    if (!setup()) return;
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; showStill(true); });
    canvas.addEventListener('webglcontextrestored', function () { lost = !setup(); });
    addEventListener('resize', resize);
    requestAnimationFrame(frame);
    if (calm) { video.loop = true; play(); return; }
    prime();
    // iPhone low power mode only lets a video play after a touch
    ['touchend', 'click'].forEach(function (n) { document.addEventListener(n, prime, { passive: true }); });
    load(DIR + 'moves.png' + NEW, function (m) { maps.moves = m; if (!lost) maps.t.moves = texture(m); });
    load(DIR + 'lids.webp' + NEW, function (m) { maps.lids = m; if (!lost) maps.t.lids = texture(m, true); });
    for (var d = 0; d <= MID; d++) (d ? [MID - d, MID + d] : [MID]).forEach(function (i) {
      load(DIR + (i < 10 ? '0' : '') + i + '.webp' + NEW, function (m) { turn[i] = { ok: true, img: m, t: null }; });
    });
    setTimeout(function () { if (now() - lookAt > 1200) hello(); }, 1400); // a wave to say welcome
  }
  load(box.dataset.depth, function (m) { maps.depth = m; start(); });
  window.heroAvatar = { move: move, video: video, blink: blink, hello: hello, shown: function () { return shown; }, state: function () { return mode + ' ' + melt.toFixed(2); }, drawn: function () { return !canvas.hidden; } };
})();
