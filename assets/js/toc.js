// Highlights the section currently being read in the "On this page" list (blog posts only).
(function () {
  var links = document.querySelectorAll('.toc a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var byId = {};
  var headings = [];
  links.forEach(function (a) {
    var el = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (el) { byId[el.id] = a; headings.push(el); }
  });
  function setActive(id) {
    links.forEach(function (a) { a.classList.remove('is-active'); });
    if (byId[id]) byId[id].classList.add('is-active');
  }
  var visible = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
    // the first heading in view wins; if none are in view, keep the last one passed
    for (var i = 0; i < headings.length; i++) {
      if (visible[headings[i].id]) { setActive(headings[i].id); return; }
    }
  }, { rootMargin: '-80px 0px -60% 0px' });
  headings.forEach(function (h) { io.observe(h); });
})();
