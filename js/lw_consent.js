

(function () {
  "use strict";
  var tries = 0;
  function reveal() {
    if (typeof window.__tcfapi === "function") {
      var items = document.querySelectorAll(".lw-consent-open");
      for (var i = 0; i < items.length; i++) items[i].hidden = false;
      return;
    }
    if (tries++ < 40) setTimeout(reveal, 250);
  }
  if (document.readyState === "complete") reveal();
  else window.addEventListener("load", reveal);
})();
