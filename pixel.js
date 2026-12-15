/* Activity 5: pixel art. Five 30 x 30 Christmas pictures to recreate on a grid. */
(function () {
  var COL = { L: '#bfe3f7', W: '#ffffff', R: '#d62839', G: '#1f7a3a', Y: '#ffd23f', B: '#7a4a22', N: '#b97a3f', P: '#f4c9a0', C: '#f48fb1', K: '#222222', O: '#f28c28', b: '#2d6cdf', r: '#9e1b2b', g: '#5bbf5a', S: '#c3ced9', V: '#8fb339', v: '#5f8a24', E: '#f6e3a1' };
  var NAME = { L: 'Sky', W: 'White', R: 'Red', G: 'Green', Y: 'Yellow', B: 'Brown', N: 'Light brown', P: 'Peach', C: 'Pink', K: 'Black', O: 'Orange', b: 'Blue', r: 'Dark red', g: 'Light green', S: 'Grey', V: 'Grinch green', v: 'Dark green', E: 'Pale yellow' };
  var ART = [
    { id: 'tree', title: 'Christmas tree', ico: '🎄', rows: [
      'LLLLLLLLLLLLLLLLLLLLLLLLLLLLLL',
      'LLLLLLLLLLLLLLYYLLLLLLLLLLLLLL',
      'LLLLLLLLLLLLYYYYYYLLLLLLLLLLLL',
      'LLLLLLLLLLLLYYYYYYLLLLLLLLLLLL',
      'LLLLLLLLLLLLLYYYYLLLLLLLLLLLLL',
      'LLLLLLLLLLLLLYYYYLLLLLLLLLLLLL',
      'LLLLLLLLLLLLYggGGYLLLLLLLLLLLL',
      'LLLLLLLLLLLLGgGGGGLLLLLLLLLLLL',
      'LLLLLLLLLLLGgRRGGGLLLLLLLLLLLL',
      'LLLLLLLLLLLggRRGGbbLLLLLLLLLLL',
      'LLLLLLLLLLGYYYYGGbbGLLLLLLLLLL',
      'LLLLLLLLLGgGGGGYYYYGGLLLLLLLLL',
      'LLLLLLLLGGbbGGGGGGGYGGLLLLLLLL',
      'LLLLLLLLLLbbGYYGGGGGLLLLLLLLLL',
      'LLLLLLLLLGggGYYGGGGRRLLLLLLLLL',
      'LLLLLLLLGWWWWWGGGGGRRGLLLLLLLL',
      'LLLLLLLGggGGGWWWWWGGGGGLLLLLLL',
      'LLLLLLGgRRGGGGGGGGWWWWYYLLLLLL',
      'LLLLLGGgRRGGGGGbbGGGGGYYGLLLLL',
      'LLLLLLLGGGGGGGGbbGGGGGLLLLLLLL',
      'LLLLLLGGggGGRRGGGGGGGGGLLLLLLL',
      'LLLLLGYYYYYYRRGGGGGbbGGGLLLLLL',
      'LLLLGggGGGGGYYYYYYGbbGGRRLLLLL',
      'LLLGggbbGGGGGGGYYGYYYYYRRGLLLL',
      'LLGGgGbbGGGGGGGYYGGGGGGGYGGLLL',
      'LLLLYLYLLLLLLBBBBLLLLLLWLWLLLL',
      'LLbbbYbbbLLLLBBBBLLLLRRRWRRRLL',
      'LLbbbYbbbLLYYYYYYYYLLRRRWRRRLL',
      'WWbbbYbbbWWRRRRRRRRWWRRRWRRRWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'] },
    { id: 'snowman', title: 'Snowman', ico: '⛄', rows: [
      'LLLLLLLLLLLKKKKKKKKKLLLLLLLLLL',
      'LLLLLLLLLLLKKKKKKKGKLLWLLLLLLL',
      'LLLLLLLWLLLKKKKKKGGGLLLLLLLLLL',
      'LLWLLLLLLLLRRRRRRRYYLLLLLLLLLL',
      'LLLLLLLLKKKKKKKKKKKKKKKLLLWLLL',
      'LLLLLLLLLLLWWWWWWSSLLLLLLLLLLL',
      'LLLLLLLLLLWWWKWWWWKSLLLLLLLLLL',
      'LLLLLLLLLLWWKKWWWKKSLLLLLLLLLL',
      'LLLLBWLLLLWWWWOOOWSSLLLLWLBLLL',
      'LLLLBLLLLLWWWWOOOOOOOLLLLLBLLL',
      'LLLBBLLLLLLWKWWWWSKLLLLLLLBBLL',
      'LLBBBBLLLLWWSKKKKKSSLLLLBBBBLL',
      'LLBLLLBBLWRRGRRGRRGRRLLBBLLLBL',
      'LLLLLLLBBWRRRRRRRRRRRBBLLLLLLL',
      'LLLLLLLLLBWWWWWWWRRRRBLLLLLLLL',
      'LLLLLLLLLWWWWWWWWRRRRLLLLLLLLL',
      'LLLLLLLLLWWWWKKWWGGGGLLLLLLLLL',
      'LLLLLLLLLWWWWKKWWRRRRLLLLLLLLL',
      'LLLWLLLLWWWSWWWWSRRRRSLLLLLWLL',
      'LLLLLLLWWWWWWKKSWGGGGSSLLLLLLL',
      'LLLLLLLWWWWWWKKWWRRRRSSLLLLLLL',
      'LLLLLLLWWWWWWWWWWRWRWSSLLLLLLL',
      'LLLLLLSWWWWWWWWWWWWWWSSSLLLLLL',
      'LLLLLLLWWWWWWWKKWWWWWSSLLLLLLL',
      'LWLLLLLWWWWWWWKKWWWWWSSLLLLLWL',
      'LLLLLLLSWWWWWWWWWWWWSSSLLLLLLL',
      'LLLLLLLLSWWWWWWWWWWSSSLLLLLLLL',
      'WWWWWWWWWWSWWWWWWSSSWWWWWWWWWW',
      'WWWWWWWWWWWWSSSSSSWWWWWWWWWWWW',
      'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'] },
    { id: 'santa', title: 'Santa', ico: '🎅', rows: [
      'LLLLLLLLLLLLLLLLLLLLLLLLLLLLLL',
      'LLLLLLLLLLLLLLLLLLLLLLLLLLLLLL',
      'LLWLLLLLLLLLRRRRRRRRLLLLLLLLLL',
      'LLLLLLLLLLRRrrRRRRRRRRLLLLLLWL',
      'LLLLLLLLLRrrRRRRRRRRrrRRLLLLLL',
      'LLLLLLLLRrrRRRRRRRRRRRrrRLLLLL',
      'LLLLLLLRRrRRRRRRRRRRRRRrrRLLLL',
      'LLLLLLLRRRRRRRRRRRRRRRRRRrSLLL',
      'LLLLLLWWWWWWWWWWWWWWWWWWWWWWSL',
      'LLLLLLWWWWSWWWWWSWWWWWSWWWWWSL',
      'LLLLLLWSWWWWWSWWWWWSWWWWWWWWSS',
      'LLLLLWWWPPWWWWPPWWWWPPWWWWWWSL',
      'LLLLLWWWPPPWKPPPPWKPPPWWWSSSSL',
      'LLLLLWWWPPPKKPPPPKKPPPWWWLSLLL',
      'LLLLWWWWPPPKKWCCWKKPPPWWWLLLLL',
      'LLLLLWWWCCCWWCWCCWWCCCWWWLLWLL',
      'LLLLLWWWCCCWWCCCCWWCCCWWWLLLLL',
      'LLLLLLWWWWWWWWWWWWWWWWWWLLLLLL',
      'LLLLLLWSWWWWWWWWWWWWWWSWLLLLLL',
      'LLLLLSWWSWWWWWSSWWWWWSWWSLLLLL',
      'LLWLLSWWWWSSSrRRrSSSWWWWSLLLLL',
      'LLLLLSWWSWWWWWWWWWWWWWSWSLLLLL',
      'LLLLLSWWWWWSWWWWWWWSWWWWSLLLLL',
      'LLLLRRSWWWWWWWWWWWWWWWWSRRLLLL',
      'LLLLrrSSWSWWWWWWWWWWWSSSrrLLLL',
      'LLLRrrRSSWWWWWWSWWWWWSSRrrRLLL',
      'LLLrrRRRRSSSSWWWWWSSSRRRRrrLLL',
      'LLrrrRRRRRRSYYYYYYSRRRRRRrrrLL',
      'LLrKKKKKKKKKYYKKYYKKKKKKKKKrLL',
      'LRrKKKKKKKKKYYYYYYKKKKKKKKKrrL'] },
    { id: 'gift', title: 'Presents', ico: '🎁', rows: [
      'LLLLLLLLLLLLLLLLLLLLLLLLLLLLLL',
      'LLLLLLLLYYYYYLLLLYYYYYLLLLLLLL',
      'LLLLLLYYYYYYYYYYYYYYYYYYLLLYLL',
      'LLLYLLYYLLLLLYYYYLLLLLYYLLLLLL',
      'LLYYYLYYYLLLYOOOOYLLLYYYLLLLLL',
      'LLLYLLLYYYYYYOOOOYYYYYYLLLLLLL',
      'LLLLLLLLLYYYYYYOYYYYYLLLLLLLLL',
      'LLLLLLLGGGYYGWWWSGGYYGGLLLLLLL',
      'LLLLLLLGGGGGGWWWSGGGGGGLLYLLLL',
      'LLLLLLLggggggWWWSggggggLYYYLLL',
      'LLLLLLLLGGGggWWWSGGgGGLLLYLLLL',
      'LLLLLLLLGGgggWWWSGGGGgLLLLLLLL',
      'LLYLLLLLWWWWWWWWWWWWWWLLLLLLLL',
      'LLLLLLLLGgGgGWWWSGGgggLLLLLLLL',
      'LLLLLLLLgGgGGWWWSGGgggLLLLLLLL',
      'LLLLLLLLgGgGGWWWSGGgggLLLLLLLL',
      'LLLRRRRRRRRRRYYYORRRRRRRRRRLLL',
      'LLLRRRRRRRRRRYYYORRRRRRRRRRLLL',
      'LLLrrrrrrrrrrYYYOrrrrrrrrrrLLL',
      'LLLLRRRRRRRRRYYYORRRRrrrrrLLLL',
      'LLLLRRWWRRWWRYYYORRWWrrrrrLLLL',
      'LLLLRRRRRRRRRYYYORRRRrrrrrLLLL',
      'LLLLYYYYYYYYYYYYYYYYYYYYYYLLLL',
      'LLLLYYYYYYYYYYYYYYYYYYYYYYLLLL',
      'LLLLRRRRRWWRRYYYORRRRrrrrrLLLL',
      'LLLLRRRRRRRRRYYYORRRRrrrrrLLLL',
      'LLLLRRWWRRRRRYYYORRWWrrrrrLLLL',
      'LLLLRRRRRRRRRYYYORRRRrrWWrLLLL',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'] },
    { id: 'deer', title: 'Reindeer', ico: '🦌', rows: [
      'LLLLLLLLLLLLLLLLLLLLLLLLLLLLLL',
      'LLBLLLLLBBBBLLLWLLBBLBBLLLBBLL',
      'LLBLLLLLBBLLLLLLLLLBBBBLLLBLLL',
      'LLBLLLLLBBLLLLLLLLLLLBBLLLBLLL',
      'LLLBBBBBBBLLLLLLLLLLLBBBBBBLLL',
      'LLLLLLLLBBLLLLLLLLLLLBBLLLLLLL',
      'LLLLLLLLBBLLLLLLLLLLBBBLLLLLLL',
      'LLLBBLLLBBBLLLLLLLLBBBLLBBBLLL',
      'LLLLLBBBBBBLBBBBBBLBBBBBBLLLLL',
      'LLLLLLLLLLBBNBBBBNBBLLLLLLLLLL',
      'LLLLNNNNLBNNNNNBNNNNBLNNNNLLLL',
      'LLNNNNNNBNBBBNNNNBBBNBNNNNNNLL',
      'LLNNPPPPBNNNNNNNNNNNNBPPPPNNLL',
      'LLNNNNNBNNWWKNNNNWWKNNBNNNNNLL',
      'LLLLNNNBNNKKKNNNNKKKNNBNNNLLLL',
      'LLLLLLLBNNKKKNNNNKKKNNBLLLLLLL',
      'LLLLLLLBNNKKKNNNNKKKNNBLLLLLLL',
      'LLLLLLLBNNNNPPPPPPNNNNBLLLLLLL',
      'LLLLLLLBNCCPPRRRRPPCCNBLLLLLLL',
      'LLLLLLLLBCCPRWWRRrPCCBLLLLLLLL',
      'LLWLLLLLBPPPRWRRRrPPPBLLLLLLLL',
      'LLLLLLLLLPPPPrRRrPPPPLLLLLLWLL',
      'LLLLLLLLLPPPPPPPPPPPPLLLLLLLLL',
      'LLLLLLLLLPPPKPKKPKPPPLLLLLLLLL',
      'LLLLLLLLLLPPPKKKKPPPLLLLLLLLLL',
      'LLLLLLLLLLLLPPPPPPLLLLLLLLLLLL',
      'LLLLLLLGGGGGGGYYGGGGGGGLLLLLLL',
      'LWLLLLLGRRGGRYWYYRGGRRGLLLLLWL',
      'LLLLLLLGGGGGGYYYYGGGGGGLLLLLLL',
      'LLLLLLLLLLLLLYOOYLLLLLLLLLLLLL'] },
    { id: 'grinch', title: 'Grinch', ico: '💚', rows: [
      'LLLLLLLLLLLLLLLLLLLLLLLLLLLLLL',
      'LLLLLLLLLLLLLLLLLLLLLLLLLLLLLL',
      'LLLLLLLLLLLLLRRRRRRRRLLLLLLLLL',
      'LLLLLLLLLLLRRrrRRRRRRRLLLLLLLL',
      'LLLLLLLLLLRrrRRRrrrrrrRRLLLLLL',
      'LLLLLLLLLRrrRRRRRRRRRRrRRLLLLL',
      'LLLLLLLLRRrRRRRRRRRRRRRRRRLLLL',
      'LLLLLLLLRRRRWWWWWLLLLRRrRRLLLL',
      'LLLLLLWWWWWWWWWWWWWWWWWRrRRLLL',
      'LLLLSWWWWWWWWWWWWWWWWWWWSrRLLL',
      'LLLLSWWWWWWWWWWWWWWWWWWWSRWLLL',
      'LLLLLLSSSWWWWWWWWWWWSSSLWWWWSL',
      'LLLLLLKKKVVVSSSSSVVVKKKKWWWWSL',
      'LLLLLLKKVKKKVVVVVKKKKVKKWWWWSL',
      'LLLLLLVVVvEVKVVVVKEEvVVLSWWSSL',
      'LLLLVVVVvEKEVVVVVEKEEvVVLVSLLL',
      'LLLLLVVVEEKKVVVVVEKKEVVVLLLLLL',
      'LLLVLVVVVEEVVVVVVVEEVVVVLLVLLL',
      'LLLLLvVVVVVVVKWKVVVVVVVVvLLLLL',
      'LLLLVVVVVVVVVKKKVVVVVVVVLVLLLL',
      'LLLLLLvVvVVVVVKVVVVVVvVvLLLLLL',
      'LLLLLVKVVvVVVVKVVVVVvVVKVLLLLL',
      'LLLLLLLKKVVVVVKVVVVVVKKLLLLLLL',
      'LLLLLLVLVKKKKVKVVKKKKLLVLLLLLL',
      'LLLLLLLLLVVVVKKKKVVVLLLLLLLLLL',
      'LLLLLLLLLLLVVVVVVVLLLLLLLLLLLL',
      'LLLLLLLLLLLKVVVVVKVLLLLLLLLLLL',
      'LLLLLLLLLLVKVVvVVKVLLLLLLLLLLL',
      'LLLLLLLLLLVKVVVvVKVVLLLLLLLLLL',
      'LLLLLLLLLVVKVvVVVKVVVVLLLLLLLL'] }
  ];
  var N = 30, $ = function (id) { return document.getElementById(id); };
  var grid = $('pxGrid'), g = grid.getContext('2d'), ref = $('pxRef'), rg = ref.getContext('2d');
  var CELL = grid.width / N, KEY = 'xmas-pixel-v2';
  var saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { saved = {}; }
  var cur = 0, cells = [], colour = 'G', showNumbers = true, down = false, marks = [], armed = null;

  function art() { return ART[cur]; }
  function target(x, y) { return art().rows[y].charAt(x); }
  /* the colours a picture uses (not counting the sky the grid starts with) */
  function colours() { var seen = {}, list = []; art().rows.join('').split('').forEach(function (c) { if (c !== 'L' && !seen[c]) { seen[c] = 1; list.push(c); } }); return list; }
  function blank() { var a = []; for (var i = 0; i < N * N; i++) a.push('L'); return a; }
  function load() { var s = saved[art().id]; cells = (typeof s === 'string' && s.length === N * N) ? s.split('') : blank(); }
  function save() { saved[art().id] = cells.join(''); try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { } }

  function paintRef() {
    var c = ref.width / N;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) { rg.fillStyle = COL[target(x, y)]; rg.fillRect(x * c, y * c, c, c); }
  }
  function paint() {
    var list = colours();
    g.clearRect(0, 0, grid.width, grid.height);
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var v = cells[y * N + x];
      g.fillStyle = COL[v]; g.fillRect(x * CELL, y * CELL, CELL, CELL);
      var t = target(x, y);
      if (showNumbers && t !== 'L' && v !== t) {
        g.fillStyle = 'KBGrv'.indexOf(v) >= 0 ? '#fff' : '#33505e';
        g.font = 'bold ' + Math.round(CELL * 0.55) + 'px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(String(list.indexOf(t) + 1), x * CELL + CELL / 2, y * CELL + CELL / 2 + 1);
      }
    }
    g.strokeStyle = 'rgba(20,50,70,.28)'; g.lineWidth = 1;
    for (var i = 0; i <= N; i++) { g.beginPath(); g.moveTo(i * CELL + 0.5, 0); g.lineTo(i * CELL + 0.5, grid.height); g.stroke(); g.beginPath(); g.moveTo(0, i * CELL + 0.5); g.lineTo(grid.width, i * CELL + 0.5); g.stroke(); }
    g.strokeStyle = '#d62839'; g.lineWidth = 3;
    marks.forEach(function (i2) { var x2 = i2 % N, y2 = Math.floor(i2 / N); g.strokeRect(x2 * CELL + 3, y2 * CELL + 3, CELL - 6, CELL - 6); });
  }
  function palette() {
    var box = $('pxPalette'), list = colours(); box.innerHTML = '';
    if (list.indexOf(colour) < 0 && colour !== 'L') colour = list[0];
    list.concat(['L']).forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'pxc';
      b.setAttribute('aria-pressed', c === colour ? 'true' : 'false');
      b.setAttribute('aria-label', c === 'L' ? 'Rubber' : NAME[c]);
      var sw = document.createElement('i'); sw.style.background = COL[c]; sw.textContent = c === 'L' ? '🧽' : String(list.indexOf(c) + 1);
      if ('KBGRbrv'.indexOf(c) >= 0) sw.style.color = '#fff';
      var t = document.createElement('span'); t.textContent = c === 'L' ? 'Rubber' : NAME[c];
      b.appendChild(sw); b.appendChild(t);
      b.onclick = function () { colour = c; palette(); };
      box.appendChild(b);
    });
  }
  function chooser() {
    var box = $('pxPick'); box.innerHTML = '';
    ART.forEach(function (a, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'pxp'; b.setAttribute('aria-pressed', i === cur ? 'true' : 'false');
      b.textContent = a.ico + ' ' + a.title;
      b.onclick = function () { cur = i; marks = []; load(); chooser(); palette(); paintRef(); paint(); $('pxMsg').textContent = ''; };
      box.appendChild(b);
    });
  }
  function at(e) {
    var r = grid.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * N), y = Math.floor((e.clientY - r.top) / r.height * N);
    return (x < 0 || y < 0 || x >= N || y >= N) ? -1 : y * N + x;
  }
  var filling = false, last = -1;
  function setCell(i) { cells[i] = colour; var k = marks.indexOf(i); if (k >= 0) marks.splice(k, 1); }
  function put(i) {
    if (i < 0) { last = -1; return; }
    var from = last < 0 ? i : last, x0 = from % N, y0 = Math.floor(from / N), x1 = i % N, y1 = Math.floor(i / N), n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1, k;
    for (k = 0; k <= n; k++) setCell(Math.round(y0 + (y1 - y0) * k / n) * N + Math.round(x0 + (x1 - x0) * k / n));
    last = i; paint();
  }
  /* paint every touching square of the same colour */
  function fill(i) {
    var was = cells[i]; if (i < 0 || was === colour) return; var todo = [i];
    while (todo.length) { var c = todo.pop(); if (cells[c] !== was) continue; setCell(c); var x = c % N, y = Math.floor(c / N); if (x > 0) todo.push(c - 1); if (x < N - 1) todo.push(c + 1); if (y > 0) todo.push(c - N); if (y < N - 1) todo.push(c + N); }
    paint();
  }
  grid.addEventListener('pointerdown', function (e) { e.preventDefault(); if (filling) { var c = at(e); if (c >= 0) { fill(c); save(); } return; } down = true; last = -1; try { grid.setPointerCapture(e.pointerId); } catch (x) { } put(at(e)); });
  grid.addEventListener('pointermove', function (e) { if (down) { e.preventDefault(); put(at(e)); } });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { grid.addEventListener(n, function () { if (down) { down = false; save(); } }); });

  $('pxFill').onclick = function () { filling = !filling; this.setAttribute('aria-pressed', filling ? 'true' : 'false'); };
  $('pxNumbers').onclick = function () { showNumbers = !showNumbers; this.setAttribute('aria-pressed', showNumbers ? 'true' : 'false'); paint(); };
  $('pxCheck').onclick = function () {
    var total = 0, right = 0; marks = [];
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var i = y * N + x, t = target(x, y);
      if (t !== 'L') { total++; if (cells[i] === t) right++; else if (cells[i] !== 'L') marks.push(i); }
      else if (cells[i] !== 'L') marks.push(i);
    }
    var done = right === total && !marks.length;
    $('pxMsg').textContent = done ? '🎉 Perfect! Your ' + art().title + ' picture is finished!' : 'You have ' + right + ' of ' + total + ' squares right.' + (marks.length ? ' The red boxes need changing.' : ' Keep going!');
    paint();
  };
  var clr = $('pxClear'), idle = function () { armed = null; clr.textContent = '🗑️ Start again'; };
  clr.onclick = function () {
    if (armed) { clearTimeout(armed); idle(); cells = blank(); marks = []; save(); paint(); $('pxMsg').textContent = ''; return; }
    clr.textContent = 'Tap again to clear'; armed = setTimeout(idle, 3500);
  };
  $('pxPrint').onclick = function () { document.body.classList.add('pp'); window.print(); setTimeout(function () { document.body.classList.remove('pp'); }, 500); };

  load(); chooser(); palette(); paintRef(); paint();

  /* the home tile shows the tree */
  var t5 = document.getElementById('t5');
  if (t5) { var c = document.createElement('canvas'); c.width = c.height = 300; var cg = c.getContext('2d'); ART[0].rows.forEach(function (row, y) { row.split('').forEach(function (v, x) { cg.fillStyle = COL[v]; cg.fillRect(x * 10, y * 10, 10, 10); }); }); t5.src = c.toDataURL(); }
  window.__pixel = { ART: ART };
})();
