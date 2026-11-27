// China by Numbers — router.
// Hash routes keep every section reachable by a link with no server and no
// network request: #/overview, #/population, #/economy, #/prices, #/trade,
// #/provinces. Unknown hashes fall back to the overview.

(function () {
  'use strict';
  var VIEWS = window.CNB_VIEWS;
  var ORDER = ['overview', 'population', 'economy', 'prices', 'trade', 'provinces'];
  var main = document.getElementById('view');
  var heading = document.getElementById('view-title');

  function currentRoute() {
    var h = window.location.hash.replace(/^#\/?/, '');
    return ORDER.indexOf(h) !== -1 ? h : 'overview';
  }

  function render() {
    var route = currentRoute();
    var view = VIEWS[route];
    heading.textContent = view.title;
    main.innerHTML = view.html();
    document.querySelectorAll('.nav-link').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-route') === route);
    });
    if (view.bind) view.bind(main);
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  render();
})();
