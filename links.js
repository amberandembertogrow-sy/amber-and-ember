// Amber & Ember account links. This is the only place they live.
// Leave a link as '' and it stays hidden everywhere on the site.
// Fill one in and it shows up in every footer and on the matching page.
var AE_LINKS = {
  spotify: '',
  youtube: '',
  facebook: '',
  instagram: ''
};

(function () {
  var names = { spotify: 'Spotify', youtube: 'YouTube', facebook: 'Facebook', instagram: 'Instagram' };

  // Buttons already in the page, e.g. <a data-ae-link="spotify" hidden>
  document.querySelectorAll('[data-ae-link]').forEach(function (el) {
    var url = AE_LINKS[el.getAttribute('data-ae-link')];
    if (!url) return;
    el.href = url;
    el.target = '_blank';
    el.rel = 'noopener';
    el.hidden = false;
  });

  // Row of account links in the footer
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
    a.textContent = names[k];
    row.appendChild(a);
  });
  (footer.querySelector('.hp-footer-bottom') || footer).appendChild(row);
})();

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
