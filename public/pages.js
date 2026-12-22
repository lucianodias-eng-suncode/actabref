/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA */
/* Legal and 404 pages: show the block for the saved or system language. Without JavaScript every language stays visible. */
(function () {
  "use strict";
  var LANGS = ["fr", "en", "lb", "de", "pt", "it", "es"];
  var key = document.documentElement.getAttribute("data-app") + ".lang";
  var select = document.getElementById("lang");
  function saved() { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function detect() {
    var list = [saved()].concat(navigator.languages || [navigator.language]);
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().split("-")[0];
      if (LANGS.indexOf(code) !== -1) return code;
    }
    return "fr";
  }
  function show(code) {
    document.documentElement.lang = code;
    Array.prototype.forEach.call(document.querySelectorAll("[data-l]"), function (el) {
      el.hidden = el.getAttribute("data-l") !== code;
    });
    var title = document.querySelector('h1[data-title="' + code + '"], [data-l="' + code + '"] h1');
    if (title) document.title = document.title.split(" | ")[0] + " | " + title.textContent;
    if (select) select.value = code;
  }
  if (select) select.addEventListener("change", function () {
    try { localStorage.setItem(key, select.value); } catch (e) { /* storage blocked */ }
    show(select.value);
  });
  show(detect());
})();
