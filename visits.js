// Public visitor count from visits.apoorvdarshan.com, shown at the foot of the sidebar.
// The sidebar itself still needs no JavaScript; this only loads the count. It runs only
// on the deployed site and counts this browser at most once a day (later loads only
// read the count). If the count can't be loaded, nothing is shown.
(function () {
  var VISITS_URL = "https://visits.apoorvdarshan.com/v1/sidebar-menu-panel";
  var VISIT_DAY_KEY = "sidebar-menu-panel:visit-day";

  var visitCount = document.getElementById("visitCount");
  if (!visitCount || !window.fetch) return;
  if (location.protocol !== "https:" || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return;

  var today = new Date().toISOString().slice(0, 10);
  var counted;
  try {
    counted = localStorage.getItem(VISIT_DAY_KEY) === today;
  } catch (e) {
    // Storage blocked: only read the count, so this browser can't inflate it.
    counted = true;
  }

  fetch(VISITS_URL, {
    method: counted ? "GET" : "POST",
    headers: { Accept: "application/json" },
  })
    .then(function (response) {
      return response.ok ? response.json() : null;
    })
    .then(function (data) {
      var visits = data && data.visits;
      if (typeof visits !== "number" || !isFinite(visits) || visits <= 0) return;
      try {
        localStorage.setItem(VISIT_DAY_KEY, today);
      } catch (e) {
        // Storage blocked: still show the count.
      }
      visitCount.textContent =
        new Intl.NumberFormat("en-US").format(visits) + (visits === 1 ? " visitor" : " visitors");
    })
    .catch(function () {});
})();
