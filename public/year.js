/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA */
/* Footer year follows the device clock from 1 January on; it never goes below the year written in the HTML. */
(function () {
  "use strict";
  var now = new Date().getFullYear();
  Array.prototype.forEach.call(document.querySelectorAll(".year"), function (el) {
    if (now > Number(el.textContent)) el.textContent = String(now);
  });
})();
