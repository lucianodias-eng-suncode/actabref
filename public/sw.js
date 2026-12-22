/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA */
/* Offline support: precache the app shell, serve from cache, replace the cache on every release. */
"use strict";
var VERSION = "actabref-2566b2c81448";
var ASSETS = ["./", "./app.css", "./manifest.webmanifest", "./icons/icon.svg", "./icons/icon-192.png", "./compat.js", "./i18n.js", "./engine.js", "./core.js", "./app.js", "./pages.js", "./year.js", "./vendor/alpine-csp-3.17.6.min.js", "./legal"];
self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(VERSION).then(function (cache) {
    return cache.addAll(ASSETS.map(function (u) { return new Request(u, { cache: "reload" }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(req).catch(function () {
      if (req.mode === "navigate") return caches.match("./");
      return Response.error();
    });
  }));
});
