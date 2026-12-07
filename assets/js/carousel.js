// Mobile carousels (homepage clients and blog cards): adds dot buttons under each
// .carousel and keeps the active dot in sync while swiping. Below 768px the CSS
// turns the grid into a horizontal swipe row; on wider screens the dots are hidden.
(function () {
  var carousels = document.querySelectorAll('.carousel');
  if (!carousels.length) return;

  carousels.forEach(function (track) {
    var items = Array.prototype.slice.call(track.children);
    if (items.length < 2) return;

    // Items are positioned relative to the track (CSS: position: relative)
    function pad() { return parseFloat(getComputedStyle(track).paddingLeft) || 0; }

    var nav = document.createElement('div');
    nav.className = 'carousel-dots';
    var dots = items.map(function (item, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Show item ' + (i + 1) + ' of ' + items.length);
      b.addEventListener('click', function () {
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        track.scrollTo({ left: item.offsetLeft - pad(), behavior: reduce ? 'auto' : 'smooth' });
      });
      nav.appendChild(b);
      return b;
    });
    track.after(nav);

    function setActive(i) {
      dots.forEach(function (d, j) {
        d.classList.toggle('is-active', i === j);
        if (i === j) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }
    setActive(0);

    // Active dot = the item whose left edge is closest to the start of the track
    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var start = track.scrollLeft, best = 0, bestDist = Infinity;
        items.forEach(function (item, i) {
          var d = Math.abs(item.offsetLeft - pad() - start);
          if (d < bestDist) { bestDist = d; best = i; }
        });
        // At the far end the last item can't reach the start, so treat "scrolled to the end" as last
        if (start + track.clientWidth >= track.scrollWidth - 2) best = items.length - 1;
        setActive(best);
      });
    }, { passive: true });
  });
})();
