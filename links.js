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
