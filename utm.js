// Passes email/social tracking tags (utm_*) from the page address on to
// Raisely donation and ticket links, so Raisely records which email or post
// each gift came from. Tags are kept for the visit, so they survive a click
// to another page on the site before the visitor gives.
(function () {
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var STORE = 'tvp_utm';
  var tags = {};
  try { tags = JSON.parse(sessionStorage.getItem(STORE) || '{}') || {}; } catch (e) { tags = {}; }
  var params = new URLSearchParams(window.location.search);
  var fresh = false;
  KEYS.forEach(function (k) {
    if (params.get(k)) { if (!fresh) { tags = {}; fresh = true; } tags[k] = params.get(k); }
  });
  try { sessionStorage.setItem(STORE, JSON.stringify(tags)); } catch (e) {}
  if (!Object.keys(tags).length) return;
  function tagLinks() {
    var links = document.querySelectorAll('a[href*="raiselysite.com"], a[href*="raisely.com"]');
    for (var i = 0; i < links.length; i++) {
      try {
        var url = new URL(links[i].href);
        KEYS.forEach(function (k) { if (tags[k] && !url.searchParams.get(k)) url.searchParams.set(k, tags[k]); });
        links[i].href = url.toString();
      } catch (e) {}
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tagLinks);
  else tagLinks();
  window.addEventListener('load', tagLinks);
})();
