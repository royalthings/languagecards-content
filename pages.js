// Shows one language of a trilingual page: the one in the link (#en / #es / #uk), else the
// browser's, else English. Without this script every language stays visible.
(function () {
  var SUPPORTED = ["en", "es", "uk"];
  var FALLBACK = "en";

  function browserLanguage() {
    var preferred = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < preferred.length; i++) {
      var code = String(preferred[i]).slice(0, 2).toLowerCase();
      if (SUPPORTED.indexOf(code) !== -1) return code;
    }
    return FALLBACK;
  }

  function show(language) {
    SUPPORTED.forEach(function (code) {
      var article = document.getElementById(code);
      if (article) article.hidden = code !== language;
    });
    document.querySelectorAll(".langs a").forEach(function (link) {
      link.setAttribute("aria-current", link.dataset.lang === language ? "true" : "false");
    });
    document.documentElement.lang = language;
  }

  function current() {
    var hash = location.hash.replace("#", "");
    return SUPPORTED.indexOf(hash) !== -1 ? hash : browserLanguage();
  }

  document.documentElement.classList.add("js");
  show(current());
  window.addEventListener("hashchange", function () {
    show(current());
    window.scrollTo(0, 0);
  });
})();
