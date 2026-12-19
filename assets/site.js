// Header Help menu: opens on click, closes on Escape, on a click outside, or when focus leaves it.
(function () {
  document.querySelectorAll('.menu').forEach(function (menu) {
    var toggle = menu.querySelector('.menu-toggle');
    var panel = menu.querySelector('.menu-panel');
    if (!toggle || !panel) return;
    var links = Array.prototype.slice.call(panel.querySelectorAll('a'));

    function setOpen(open, focusToggle) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
      if (!open && focusToggle) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        setOpen(true);
        if (links[0]) links[0].focus();
        e.preventDefault();
      }
    });
    panel.addEventListener('keydown', function (e) {
      var i = links.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        var next = links[(i + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length];
        if (next) next.focus();
        e.preventDefault();
      }
    });
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setOpen(false, true);
    });
    menu.addEventListener('focusout', function (e) {
      if (!menu.contains(e.relatedTarget)) setOpen(false);
    });
    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target)) setOpen(false);
    });
  });
})();

// Header: a bottom border once the page scrolls.
(function () {
  var header = document.querySelector('header.site');
  if (!header) return;
  function update() { header.classList.toggle('scrolled', window.scrollY > 8); }
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

// Pricing: monthly or yearly prices (home page and Compare plans).
(function () {
  var buttons = document.querySelectorAll('[data-billing]');
  if (!buttons.length) return;
  function apply(mode) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.billing === mode ? 'true' : 'false'); });
    document.querySelectorAll('.price[data-monthly]').forEach(function (p) {
      p.querySelector('.amt').textContent = p.dataset[mode];
      var unit = p.querySelector('.unit'); unit.textContent = unit.dataset[mode];
    });
    document.querySelectorAll('.per[data-monthly]').forEach(function (p) { p.textContent = p.dataset[mode] || 'Billed every month'; });
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.billing); }); });
})();
