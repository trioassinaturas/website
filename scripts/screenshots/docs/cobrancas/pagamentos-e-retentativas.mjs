import { card, openRow } from "../../helpers.mjs"

// Images for /docs/cobrancas/pagamentos-e-retentativas.

export default [
  // The charges list.
  { name: "cobrancas", path: "/charges" },
  // A failed charge, with its attempts.
  {
    name: "cobranca-com-falha",
    path: "/charges",
    prepare: (page) => openRow(page, "Falha"),
  },
  // The same charge, cropped to the recovery Pix block. Needs a Pix provider:
  // seed trio with PAYMENT_PROVIDER=mixed.
  {
    name: "pix-de-recuperacao",
    path: "/charges",
    prepare: (page) => openRow(page, "Falha"),
    target: (page) => card(page, "Pix de recuperação"),
  },
  // Which provider serves each payment method.
  {
    name: "pagamentos",
    path: "/payment_providers",
    viewport: { width: 1440, height: 680 },
  },
]
