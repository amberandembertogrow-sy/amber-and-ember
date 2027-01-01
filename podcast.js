// Ask It Anyway episodes. The podcast page and the homepage card pick this week's, next week's and
// last week's from this list, and switch over on their own at each release time.
// Add an episode once it is scheduled on Spotify. Times are Eastern (-05:00 in winter, -04:00 in summer).
var AE_EPISODES = [
  { out: '2027-01-06T06:00:00-05:00', title: "Why We're Doing This", part: 'The intro', verse: '1 Peter 2:2' },
  { out: '2027-01-13T06:00:00-05:00', title: 'Why God Gave Us a Book', part: 'Series 1, Episode 1', verse: 'John 20:31' },
  { out: '2027-01-20T06:00:00-05:00', title: 'Faith Comes by Hearing with John Kuhn', part: 'Series 1, Episode 2', verse: 'Romans 10:17' },
  { out: '2027-01-27T06:00:00-05:00', title: 'Reading vs. Studying', part: 'Series 1, Episode 3', verse: 'Acts 17:11' }
];

(function () {
  var now = Date.now(), WEEK = 7 * 24 * 60 * 60 * 1000;
  var out = AE_EPISODES.filter(function (e) { return Date.parse(e.out) <= now; });
  var ahead = AE_EPISODES.filter(function (e) { return Date.parse(e.out) > now; });
  var started = out.length > 0;
  var fresh = started && now - Date.parse(out[out.length - 1].out) < WEEK;
  var main = started ? out[out.length - 1] : ahead[0];
  var next = started ? ahead[0] : ahead[1];
  var last = out[out.length - 2];

  function day(e) {
    return new Date(e.out).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'America/New_York' });
  }
  function fill(id, label, e) {
    var box = document.getElementById(id);
    if (!box) return;
    box.hidden = !e;
    if (!e) return;
    box.querySelector('[data-ep="label"]').textContent = label;
    box.querySelector('[data-ep="title"]').textContent = e.title;
    box.querySelector('[data-ep="part"]').textContent = e.part + (box.id === 'epMain' ? ', ' + e.verse : '');
  }

  fill('epMain', !started ? 'First episode, ' + day(main) : fresh ? "This week's episode" : 'Latest episode', main);
  fill('epNext', next ? 'Coming ' + day(next) : '', next);
  fill('epLast', fresh ? "Last week's episode" : 'Before that', last);

  // Wording that only makes sense before or after the first release
  if (started) document.querySelectorAll('[data-after-launch]').forEach(function (el) { el.textContent = el.getAttribute('data-after-launch'); });
  document.querySelectorAll('[data-ep-home]').forEach(function (el) {
    if (started) el.textContent = (fresh ? 'This week: ' : 'Latest: ') + main.title;
  });
})();
