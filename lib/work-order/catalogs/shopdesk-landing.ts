import type { Catalog } from "../types"
import { SECTORS } from "./shopdesk"

// Shopdesk's second order (2026-12-10), after the first quotation (10 templates + 2 landing pages) was invoiced:
// 13 landing pages at ৳6,000 each, single long page, desktop + mobile, in Figma. Fixed scope, ৳78,000, 50% advance.
const COUNT = 13
const PRICE = 6000

const EXAMPLES = ["Cosmetics", "Electronics", "Clothing", "Footwear", "Perfume", "Jewellery", "Kids & toys", "Grocery", "Home & kitchen", "Watches", "Bags", "Health", "Gifts"]

export const SHOPDESK_LANDING_CATALOG: Catalog = {
  id: "shopdesk-landing",
  name: "Landing pages",
  delivery: "3 weeks",
  hideCompareAt: true,
  mode: "quote",
  headline: "your quotation.",
  lead: "Thirteen landing pages for your merchants, one category each.",
  blurb:
    "Each one is a single long sales page designed in Figma, for desktop and mobile. You choose the category for each page.",
  groups: [
    {
      id: "landing",
      title: "Landing pages",
      note: `${COUNT} pages`,
      features: [
        {
          id: "landing-pages",
          name: "Thirteen landing pages",
          detail: "A single long sales page each, in Figma, for desktop (1440) and mobile (390). Choose the category for each one.",
          slots: EXAMPLES.map((example, i) => ({ label: `LP ${String(i + 1).padStart(2, "0")}`, hint: `e.g. ${example}` })),
          slotOptions: SECTORS,
          priceNote: `${COUNT} × ৳6,000`,
          price: COUNT * PRICE,
          compareAt: COUNT * PRICE,
          required: true,
        },
      ],
    },
  ],
  terms: [
    ["Delivery", "All 13 landing pages within 3 weeks from the date the advance is confirmed and the categories are chosen."],
    ["Payment", "50% advance (৳39,000) to confirm and start work; the remaining 50% (৳39,000) on delivery of all 13 landing pages."],
    ["Categories", "Shopdesk chooses the category for each landing page (for example cosmetics or electronics). Each page is designed around its category's products."],
    ["Each page", "A single long landing page, designed for desktop (1440) and mobile (390), as a Figma file."],
    ["Handover", "Editable Figma files for all 13 landing pages are shared once the final payment is made."],
  ],
}
