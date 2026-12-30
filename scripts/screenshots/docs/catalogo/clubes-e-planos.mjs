import { openRow } from "../../helpers.mjs"

// Images for /docs/catalogo/clubes-e-planos.

export default [
  // The clubs list, shown when the account has more than one.
  {
    name: "clubes",
    path: "/variants",
    viewport: { width: 1440, height: 480 },
  },
  // The club page, with its plans and prices.
  { name: "clube", path: "/variants", prepare: (page) => openRow(page) },
]
