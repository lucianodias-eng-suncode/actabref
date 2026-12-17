/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA */
/* Shared runtime: language negotiation, PWA install, offline support, safe downloads. */
(function (w) {
  "use strict";
  var LANGS = ["fr", "en", "lb", "de", "pt", "it", "es"];
  var NAMES = ["Français", "English", "Lëtzebuergesch", "Deutsch", "Português", "Italiano", "Español"];
  function store(key, value) {
    try {
      if (value === undefined) return w.localStorage.getItem(key);
      if (value === null) w.localStorage.removeItem(key); else w.localStorage.setItem(key, value);
    } catch (e) { /* storage blocked: the app keeps working in memory */ }
    return null;
  }
  /* Saved choice, then the operating system languages in order, then French. */
  function detect(saved, preferred) {
    if (LANGS.indexOf(saved) !== -1) return saved;
    var list = preferred || [];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().split("-")[0];
      if (LANGS.indexOf(code) !== -1) return code;
    }
    return "fr";
  }
  /* Missing text falls back to French, then English. Entries follow the LANGS order. */
  function pick(entry, lang) {
    if (!entry) return "";
    return entry[LANGS.indexOf(lang)] || entry[0] || entry[1] || "";
  }
  function download(name, text, type) {
    var url = URL.createObjectURL(new Blob([text], { type: type }));
    var a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  var deferred = null, listeners = [];
  w.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); deferred = e; listeners.forEach(function (f) { f(); });
  });
  function standalone() {
    return w.matchMedia("(display-mode: standalone)").matches || w.navigator.standalone === true;
  }
  /* Returns false when the browser has no install prompt, so the UI can show manual steps. */
  function install() {
    if (!deferred) return false;
    deferred.prompt(); deferred = null;
    return true;
  }
  /* The HTML ships in French. For any other language, hide the text until it is translated, so nothing jumps. */
  var root = document.documentElement;
  if (detect(store(root.getAttribute("data-app") + ".lang"), w.navigator.languages || [w.navigator.language]) !== "fr") {
    root.classList.add("i18n-pending");
    w.setTimeout(function () { root.classList.remove("i18n-pending"); }, 2500);
  }
  if ("serviceWorker" in w.navigator) {
    var url = "./sw.js";
    if (w.trustedTypes && w.trustedTypes.createPolicy) {
      url = w.trustedTypes.createPolicy("app", {
        createScriptURL: function (s) { if (s === "./sw.js") return s; throw new TypeError("blocked"); }
      }).createScriptURL(url);
    }
    w.navigator.serviceWorker.register(url).catch(function () {});
  }
  w.Core = {
    LANGS: LANGS, NAMES: NAMES, store: store, detect: detect, pick: pick,
    download: download, install: install, standalone: standalone,
    onInstallable: function (f) { listeners.push(f); if (deferred) f(); }
  };
})(window);
