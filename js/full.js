/* Click a piece (or its expand button) to view it full screen. Esc or X closes.
   Markup: data-full="<selector of the clickable area inside>" on the viewer element. */
(function () {
  var EXPAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  var CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var els = document.querySelectorAll('[data-full]');
  for (var k = 0; k < els.length; k++) setup(els[k]);

  function setup(el) {
    var target = el.querySelector(el.getAttribute('data-full')) || el;
    target.classList.add('zoom-target');
    var open = document.createElement('button');
    open.type = 'button'; open.className = 'full-open'; open.innerHTML = EXPAND;
    open.setAttribute('aria-label', 'View full screen'); open.title = 'View full screen';
    target.appendChild(open);
    var close = document.createElement('button');
    close.type = 'button'; close.className = 'full-close'; close.innerHTML = CLOSE;
    close.setAttribute('aria-label', 'Close full screen'); close.title = 'Close (Esc)';
    el.appendChild(close);

    function isFull() { return el.classList.contains('is-full'); }
    function enter() {
      if (isFull()) return;
      el.classList.add('is-full');
      document.body.classList.add('full-lock');
      if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
      close.focus({ preventScroll: true });
    }
    function exit() {
      if (!isFull()) return;
      el.classList.remove('is-full');
      document.body.classList.remove('full-lock');
      if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
      el.scrollIntoView({ block: 'center' });
    }
    target.addEventListener('click', function (e) {
      if (isFull()) return;
      if (e.target.closest('button') && e.target.closest('button') !== open) return;   // arrows keep working
      enter();
    });
    close.addEventListener('click', exit);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') exit(); });
    document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement) exit(); });
  }
})();
