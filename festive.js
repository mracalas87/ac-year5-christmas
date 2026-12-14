/* Festive decorations: lights, stars, snow drifts, a flying sleigh and bobbing baubles */
(function () {
  var make = function (tag, cls, html) { var e = document.createElement(tag); e.className = cls; e.setAttribute('aria-hidden', 'true'); if (html) e.innerHTML = html; return e; };
  var COL = ['#ff3b4e', '#ffd23f', '#3ddc6f', '#37b6ff', '#ff8ad8'];

  var lights = make('div', 'lights');
  var n = Math.max(12, Math.min(34, Math.round(window.innerWidth / 42)));
  for (var i = 0; i < n; i++) { var b = document.createElement('i'); b.style.setProperty('--c', COL[i % COL.length]); b.style.setProperty('--d', (i % 5) * 0.28 + 's'); lights.appendChild(b); }
  document.body.insertBefore(lights, document.body.firstChild);

  var stars = make('div', 'stars');
  for (var s = 0; s < 40; s++) { var st = document.createElement('i'); st.style.left = Math.random() * 100 + '%'; st.style.top = Math.random() * 65 + '%'; st.style.setProperty('--d', Math.random() * 2.6 + 's'); stars.appendChild(st); }
  document.body.appendChild(stars);

  document.body.appendChild(make('div', 'drift',
    '<svg viewBox="0 0 1200 110" preserveAspectRatio="none">' +
    '<path d="M0 60 C150 20 300 90 480 55 C660 20 820 85 1000 50 C1100 32 1160 45 1200 55 V110 H0Z" fill="#cfe6f7"/>' +
    '<path d="M0 85 C180 50 340 105 560 78 C780 52 940 105 1200 76 V110 H0Z" fill="#ffffff"/></svg>'));
  var trees = make('div', 'drift', '');
  trees.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-end;padding:0 4% 30px;font-size:2.6rem';
  trees.innerHTML = '<span>🎄</span><span>⛄</span><span>🎁</span><span>🎄</span><span>🦌</span><span>🎄</span>';
  document.body.appendChild(trees);

  /* the emojis face left, so mirror them: Santa behind, reindeer leading to the right */
  var sleigh = make('div', 'sleigh', '<span style="display:inline-block;transform:scaleX(-1)">🦌🦌🦌 🛷🎅 ✨</span>');
  document.body.appendChild(sleigh);

  /* a row of bobbing decorations instead of the single tree */
  var home = document.getElementById('v-home');
  if (home) {
    var first = home.firstElementChild;
    if (first && first.textContent.trim() === '🎄') {
      first.className = 'hero'; first.removeAttribute('style');
      first.innerHTML = ['⭐', '🔔', '🎄', '🎁', '⭐'].map(function (x, k) { return '<span style="--d:' + k * 0.22 + 's">' + x + '</span>'; }).join('');
    }
  }
  /* calm the sleigh on the writing and colouring activities */
  var calm = function () { sleigh.style.display = (location.hash === '#code' || location.hash === '#pixel') ? 'none' : ''; };
  addEventListener('hashchange', calm); calm();
})();
