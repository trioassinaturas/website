import { openRow } from "../../helpers.mjs"

// Images for /docs/recursos/webhooks.

export default [
  // A webhook, with its signing secret and recent deliveries.
  {
    name: "webhook",
    path: "/webhook_endpoints",
    prepare: (page) => openRow(page),
  },
]
