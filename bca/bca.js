// Concept animation: plays muted while in view, chapter buttons, pause / play.
(function () {
  function $(id) { return document.getElementById(id); }
  var vid = $('conceptVid'), chapEls = [].slice.call(document.querySelectorAll('#conceptChapters button')), tgl = $('conceptToggle');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, userPaused = reduce;
  function label() { tgl.textContent = vid.paused ? 'Play' : 'Pause'; }
  function mark() {
    var t = vid.currentTime, cur = 0;
    chapEls.forEach(function (b, i) { if (t >= +b.dataset.t) cur = i; });
    chapEls.forEach(function (b, i) { b.classList.toggle('on', i === cur); });
  }
  vid.addEventListener('timeupdate', mark); vid.addEventListener('play', label); vid.addEventListener('pause', label);
  chapEls.forEach(function (b) { b.addEventListener('click', function () { vid.currentTime = +b.dataset.t + 0.5; userPaused = false; vid.play(); mark(); }); });
  tgl.addEventListener('click', function () { if (vid.paused) { userPaused = false; vid.play(); } else { userPaused = true; vid.pause(); } });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { if (!userPaused) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } } else vid.pause(); });
    }, { threshold: 0.35 }).observe(vid);
  }
  mark(); label();
})();
