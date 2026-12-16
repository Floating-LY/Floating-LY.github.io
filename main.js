(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  var filterBtns = document.querySelectorAll('.filters button');
  var pubs = document.querySelectorAll('.pub');
  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      filterBtns.forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      var f = b.getAttribute('data-filter');
      pubs.forEach(function (p) {
        var show = f === 'all' || p.hasAttribute('data-' + f);
        p.classList.toggle('hidden', !show);
      });
    });
  });

  var links = document.querySelectorAll('.nav a');
  var sections = [];
  links.forEach(function (a) {
    var s = document.querySelector(a.getAttribute('href'));
    if (s) sections.push({ a: a, s: s });
  });
  function onScroll() {
    var y = window.scrollY + 100;
    var current = null;
    sections.forEach(function (it) { if (it.s.offsetTop <= y) current = it; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1];
    links.forEach(function (a) { a.classList.remove('active'); });
    if (current) current.a.classList.add('active');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
