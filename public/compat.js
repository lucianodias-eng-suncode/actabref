/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA */
/* Chrome reports the Fenced Frames globals as deprecated as soon as a script reads them, and Alpine's CSP build reads every
   global once at start-up. This file runs first and shadows those names with a plain value. Nothing here uses fenced frames. */
(function (w) {
  "use strict";
  Object.getOwnPropertyNames(w).forEach(function (name) {
    if (!/fence/i.test(name)) return;
    try { Object.defineProperty(w, name, { value: undefined, configurable: true, writable: true }); } catch (e) { /* not configurable: leave it */ }
  });
})(window);
