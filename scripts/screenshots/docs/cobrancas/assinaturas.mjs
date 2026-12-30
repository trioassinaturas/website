import { card, openRow } from "../../helpers.mjs"

// Images for /docs/cobrancas/assinaturas.

export default [
  // The subscriptions list.
  { name: "assinaturas", path: "/subscriptions" },
  // One active subscription.
  {
    name: "assinatura",
    path: "/subscriptions",
    prepare: (page) => openRow(page, "Ativa"),
  },
  // The actions on a subscription that renews within a week. Gustavo is
  // seeded that way.
  {
    name: "cobrar-antecipado",
    path: "/subscriptions?query=gustavo",
    prepare: (page) => openRow(page, "Ativa"),
    target: (page) => card(page, "Gerenciamento da Assinatura"),
  },
]
