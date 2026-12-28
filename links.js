// Amber & Ember account links. This is the only place they live.
// Leave a link as '' and it stays hidden everywhere on the site.
// Fill one in and it shows up in every footer and on the matching page.
var AE_LINKS = {
  spotify: '',
  youtube: 'https://www.youtube.com/@AmberandEmber',
  facebook: 'https://www.facebook.com/profile.php?id=61598031181176',
  instagram: ''
};

(function () {
  var names = { facebook: 'Facebook', youtube: 'YouTube', instagram: 'Instagram', spotify: 'Spotify' };
  // Each account's logo, drawn on a 24 by 24 grid
  var logos = {
    facebook: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
    youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    instagram: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
    spotify: 'M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z'
  };

  // Buttons already in the page, e.g. <a data-ae-link="spotify" hidden>
  document.querySelectorAll('[data-ae-link]').forEach(function (el) {
    var url = AE_LINKS[el.getAttribute('data-ae-link')];
    if (!url) return;
    el.href = url;
    el.target = '_blank';
    el.rel = 'noopener';
    el.hidden = false;
  });

  // Row of account logos across the top of the footer
  var live = Object.keys(names).filter(function (k) { return AE_LINKS[k]; });
  var footer = document.querySelector('footer');
  if (!footer || !live.length) return;
  var row = document.createElement('div');
  row.className = 'footer-social';
  live.forEach(function (k) {
    var a = document.createElement('a');
    a.href = AE_LINKS[k];
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'Amber and Ember on ' + names[k]);
    a.title = names[k];
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + logos[k] + '"/></svg>';
    row.appendChild(a);
  });
  footer.insertBefore(row, footer.querySelector('.hp-footer-top') || footer.firstChild);
})();

// Sign-ups from the Facebook ad go to their own Kit form, so that form's subscriber count is the ad's result.
// The ad link carries utm_source=facebook and a utm_campaign that starts with "grow-". It sticks until the tab is closed.
(function () {
  var AD_FORM = { id: '10384193', uid: '133aa2f122' };
  var q = new URLSearchParams(location.search), fromAd = false;
  try {
    if (q.get('utm_source') === 'facebook' && /^grow-/.test(q.get('utm_campaign') || '')) sessionStorage.setItem('ae-from-ad', '1');
    fromAd = sessionStorage.getItem('ae-from-ad') === '1';
  } catch (e) {
    fromAd = q.get('utm_source') === 'facebook' && /^grow-/.test(q.get('utm_campaign') || '');
  }
  if (!fromAd) return;
  document.querySelectorAll('form[data-sv-form="9544084"]').forEach(function (form) {
    form.action = 'https://app.kit.com/forms/' + AD_FORM.id + '/subscriptions';
    form.setAttribute('data-sv-form', AD_FORM.id);
    form.setAttribute('data-uid', AD_FORM.uid);
  });
})();

// Email sign-ups: send to Kit in the background and answer on the page, so nobody lands on Kit's own page.
// If that fails, the form goes to Kit the ordinary way.
document.querySelectorAll('form[data-sv-form]').forEach(function (form) {
  var note = document.createElement('p');
  note.className = 'signup-note';
  note.setAttribute('role', 'status');
  form.insertAdjacentElement('afterend', note);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    var btn = form.querySelector('button');
    if (btn.disabled) return;
    btn.disabled = true;
    note.textContent = '';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        btn.disabled = false;
        if (d.status === 'success') {
          form.hidden = true;
          note.textContent = 'One more step. Open the email we just sent you and tap "Confirm your subscription". Check spam or promotions if you don\'t see it.';
        } else if (d.status === 'failed' && d.errors && d.errors.fields && d.errors.fields.indexOf('email_address') > -1) {
          note.textContent = 'That email address doesn\'t look right. Check it and try again.';
        } else form.submit();
      })
      .catch(function () { btn.disabled = false; form.submit(); });
  }, true);
});

// Chat button: use the coal flame and the site's ember orange instead of the picture and blue set in Botpress.
window.addEventListener('load', function () {
  var bp = window.botpress;
  if (!bp || !bp.config) return;
  function dress() {
    var look = Object.assign({}, bp.configuration, {
      fabImage: 'https://amberandember.org/chat-flame.png',
      botAvatar: 'https://amberandember.org/chat-flame.png',
      color: '#C2410C'
    });
    bp.config({ configuration: look });
  }
  if (bp.initialized) dress();
  else bp.on('webchat:initialized', dress);
});

// Background: the fire dies down and comes back as the page scrolls.
// Computers crossfade ember-1 to ember-4 in place. Phones slide down the one tall picture.
(function () {
  if (document.body.classList.contains('map-page')) return;
  var tall = window.matchMedia('(max-width: 900px) and (orientation: portrait)');
  var box = document.createElement('div');
  box.className = 'ember-bg';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = '<i class="ember-1"></i><i class="ember-2"></i><i class="ember-3"></i><i class="ember-4"></i><b></b><s></s>';
  document.body.insertBefore(box, document.body.firstChild);
  var layers = box.querySelectorAll('i'), long = box.querySelector('b'), veil = box.querySelector('s');
  var queued = false;

  function draw() {
    queued = false;
    var view = window.innerHeight;
    var room = document.documentElement.scrollHeight - view;
    var y = Math.max(0, window.scrollY);
    var p = room > 0 ? Math.min(1, y / room) : 0;
    // Bright at the top, dark behind the reading, bright again over the last stretch
    var last = Math.max(0, 1 - (room - y) / (view * 0.6));
    veil.style.opacity = Math.min(1, 0.45 + 0.55 * Math.min(1, y / (view * 0.6))) - (room > view ? 0.5 * last : 0);
    if (tall.matches) {
      long.style.transform = 'translate3d(0,' + (-p * Math.max(0, long.offsetHeight - box.offsetHeight)) + 'px,0)';
    } else {
      for (var n = 1; n < layers.length; n++) {
        layers[n].style.opacity = Math.max(0, Math.min(1, p * 3 - (n - 1)));
      }
    }
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(draw); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  window.addEventListener('load', function () { box.classList.add('ready'); ask(); });
  draw();
})();
