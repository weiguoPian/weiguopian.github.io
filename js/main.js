(function () {
  var root = document.documentElement;

  /* ---------- Dark mode toggle ---------- */
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    themeBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------- News: hide the bottom fade once the list is scrolled to the end ---------- */
  var newsScroll = document.getElementById('newsScroll');
  if (newsScroll) {
    var updateFade = function () {
      var atEnd = newsScroll.scrollTop + newsScroll.clientHeight >= newsScroll.scrollHeight - 2;
      newsScroll.classList.toggle('at-end', atEnd);
    };
    newsScroll.addEventListener('scroll', updateFade, { passive: true });
    window.addEventListener('resize', updateFade);
    updateFade();
  }

  /* ---------- Publications ---------- */
  var list = document.getElementById('pubList');
  var pubs = window.PUBLICATIONS || [];
  if (!list || !pubs.length) return;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function authors(s) {
    return esc(s)
      .replace(/Weiguo Pian/g, '<span class="me">Weiguo Pian</span>')
      .replace(/†/g, '<sup>†</sup>');
  }
  function item(p) {
    var first = p.links && p.links.length ? p.links[0][1] : null;
    var preview;
    if (p.img) {
      var img = '<img src="img/pubs/' + esc(p.img) + '" alt="Figure from ' + esc(p.title) + '" loading="lazy">';
      preview = first
        ? '<a class="preview" href="' + esc(first) + '" target="_blank" rel="noopener"><span class="abbr">' + esc(p.abbr) + '</span>' + img + '</a>'
        : '<div class="preview"><span class="abbr">' + esc(p.abbr) + '</span>' + img + '</div>';
    } else {
      preview = '<div class="preview tile"><span>' + esc(p.abbr) + '<small>' + esc(p.year) + '</small></span></div>';
    }
    var links = (p.links || []).map(function (l) {
      return '<a class="btn" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + '</a>';
    }).join('');
    return '<li class="pub">' + preview +
      '<div>' +
        '<div class="title">' + esc(p.title) + '</div>' +
        '<div class="author">' + authors(p.authors) + '</div>' +
        '<div class="periodical"><em>' + esc(p.venue) + '</em>, ' + esc(p.year) + '</div>' +
        (p.note ? '<div class="pub-note">' + p.note + '</div>' : '') +
        (links ? '<div class="links">' + links + '</div>' : '') +
      '</div></li>';
  }

  var html = '';
  if (list.getAttribute('data-mode') === 'selected') {
    html = '<ul class="publications">' + pubs.filter(function (p) { return p.selected; }).map(item).join('') + '</ul>';
  } else {
    var year = null;
    pubs.forEach(function (p) {
      if (p.year !== year) {
        if (year !== null) html += '</ul>';
        year = p.year;
        html += '<h2 class="year">' + esc(year) + '</h2><ul class="publications">';
      }
      html += item(p);
    });
    html += '</ul>';
  }
  list.innerHTML = html;
})();
