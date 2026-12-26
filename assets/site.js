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

// Early access email capture on Grow and Prime pricing cards.
(function () {
  var ENDPOINT = 'https://asia-southeast1-swiip-prod-c6e1d.cloudfunctions.net/joinEarlyAccess';
  var EMAIL_RE = /^[^\s@]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,}$/i;
  var TYPOS = {
    'gmil.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmial.com': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.ph': 'gmail.com',
    'icooud.com': 'icloud.com', 'iclod.com': 'icloud.com', 'icluod.com': 'icloud.com', 'icloud.con': 'icloud.com',
    'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'outlok.com': 'outlook.com', 'hotmial.com': 'hotmail.com'
  };
  var boxes = document.querySelectorAll('[data-early-access]');
  if (!boxes.length) return;

  var requestedPlan = '';
  try {
    requestedPlan = (new URLSearchParams(window.location.search).get('plan') || '').toLowerCase();
  } catch (e) {}

  boxes.forEach(function (box) {
    var plan = box.dataset.earlyAccess;
    var planLabel = plan === 'prime' ? 'Prime' : 'Grow';
    var trigger = box.querySelector('.early-trigger');
    var form = box.querySelector('.early-form');
    var input = form && form.querySelector('input[type="email"]');
    var hp = form && form.querySelector('input[name="company"]');
    var submitBtn = form && form.querySelector('button[type="submit"]');
    var msg = form && form.querySelector('.early-msg');
    if (!trigger || !form || !input || !submitBtn || !msg) return;

    function openForm(focusInput) {
      trigger.hidden = true;
      trigger.setAttribute('aria-expanded', 'true');
      form.hidden = false;
      if (focusInput) input.focus();
    }

    function showDone(email) {
      openForm(false);
      var row = form.querySelector('.early-row');
      var hint = form.querySelector('.early-hint');
      if (row) row.hidden = true;
      if (hint) hint.hidden = true;
      msg.hidden = false;
      msg.className = 'early-msg is-ok';
      msg.textContent = "You're on the " + planLabel + ' early access list (' + email + "). We'll email you at launch.";
    }

    try {
      var saved = window.sessionStorage.getItem('swiip.early.' + plan);
      if (saved) showDone(saved);
    } catch (e) {}

    trigger.addEventListener('click', function () { openForm(true); });

    if (requestedPlan === plan) {
      openForm(false);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (input.value || '').trim().toLowerCase();
      msg.hidden = true;
      msg.textContent = '';

      if (!EMAIL_RE.test(email)) {
        msg.hidden = false;
        msg.className = 'early-msg is-err';
        msg.textContent = 'Enter a valid email address, such as you@yourshop.com.';
        input.focus();
        return;
      }

      var parts = email.split('@');
      var typoFix = TYPOS[parts[1]];
      if (typoFix) {
        var fixed = parts[0] + '@' + typoFix;
        msg.hidden = false;
        msg.className = 'early-msg is-err';
        msg.textContent = 'Check the spelling — did you mean ';
        var fixBtn = document.createElement('button');
        fixBtn.type = 'button';
        fixBtn.className = 'early-fix';
        fixBtn.textContent = fixed;
        fixBtn.addEventListener('click', function () {
          input.value = fixed;
          msg.hidden = true;
          input.focus();
        });
        msg.appendChild(fixBtn);
        msg.appendChild(document.createTextNode('?'));
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Saving…';

      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email,
          plan: plan,
          source: 'pricing-card',
          company: hp ? hp.value : ''
        })
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            if (!res.ok) {
              var err = new Error(data.error || 'Request failed');
              err.fromServer = !!data.error;
              throw err;
            }
            try { window.sessionStorage.setItem('swiip.early.' + plan, email); } catch (err) {}
            showDone(email);
          });
        })
        .catch(function (err) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Notify Me';
          msg.hidden = false;
          msg.className = 'early-msg is-err';
          if (err && err.fromServer) {
            msg.textContent = err.message;
            return;
          }
          var mailto = 'mailto:support@swiipapp.com?subject=' + encodeURIComponent('SWIIP ' + planLabel + ' Early Access')
            + '&body=' + encodeURIComponent('Please notify me when SWIIP ' + planLabel + ' launches.\nEmail: ' + email);
          msg.textContent = "Couldn't reach the server right now. ";
          var a = document.createElement('a');
          a.href = mailto;
          a.textContent = 'Email support@swiipapp.com instead';
          msg.appendChild(a);
          msg.appendChild(document.createTextNode('.'));
        });
    });
  });

  // Business-type tabs (arrow keys move between tabs).
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  if (tabs.length) {
    function selectTab(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { selectTab(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (next === null) return;
        var t = tabs[(next + tabs.length) % tabs.length];
        selectTab(t);
        t.focus();
        e.preventDefault();
      });
    });
  }
})();
