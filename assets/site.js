/* Light/dark theme switch. Dark is the default; the choice is saved in localStorage.
   The head script on each page applies a saved light choice before first paint. */
(function () {
  var KEY = 'yufan-theme';
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  var buttons = document.querySelectorAll('[data-theme-choice]');

  function current() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function sync() {
    var t = current();
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-choice') === t));
    });
    if (meta) meta.setAttribute('content', t === 'light' ? '#f6f2ea' : '#0d0d0d');
  }

  function apply(t) {
    if (t === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    try { localStorage.setItem(KEY, t); } catch (e) { /* storage unavailable: switch still works for this page */ }
    sync();
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.getAttribute('data-theme-choice'));
    });
  });

  sync();
})();
