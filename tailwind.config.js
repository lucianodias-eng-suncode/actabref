/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA */
/** Read by the standalone Tailwind CLI. */
module.exports = {
  content: ["./public/*.html", "./public/*.js"],
  theme: {
    extend: {
      colors: {
        canvas: "#0A111F",
        surface: "#0F172A",
        field: "#060B14",
        line: "#1F2B41",
        edge: "#55657F",
        cobalt: { DEFAULT: "#2563EB", hover: "#1D4ED8", glow: "#38BDF8" },
        ink: "#F8FAFC",
        muted: "#9AA9BD",
      },
    },
  },
  plugins: [],
};
