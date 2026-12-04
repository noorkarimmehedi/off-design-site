import type { Catalog, Feature } from "../types"

// Shopdesk (shopdeskbd.com, commerce software for Bangladeshi shops) buys storefront templates in Figma to
// offer its merchants: ৳8,000 each for home, product and checkout, desktop + mobile. The first order is 10,
// one per sector. Template 1 (organic food, built from dawahbd.com) is already made and shared view-only;
// Shopdesk picks the other nine sectors. Fixed scope, ৳80,000, 50% advance.
const DEMO_URL = "https://www.figma.com/design/KsKKoqKi30D4fZPFLzNrpM/Dawah-Storefront-Template?node-id=12-5"

const PAGES = "Home, product and checkout pages, each for desktop (1440) and mobile (390)."

// Examples only: Shopdesk chooses the actual sectors
const EXAMPLES = ["Clothing", "Footwear", "Cosmetics & skincare", "Electronics & gadgets", "Home & kitchen", "Jewellery", "Kids & toys", "Bags & accessories", "Health & wellness"]

const sector = (n: number, example: string): Feature => ({
  id: `template-${n}`,
  name: `Template ${String(n).padStart(2, "0")} · Sector of your choice`,
  detail: `For example ${example.toLowerCase()}. Same three pages, desktop and mobile.`,
  price: 8000,
  compareAt: 8000,
  required: true,
})

export const SHOPDESK_CATALOG: Catalog = {
  id: "shopdesk",
  name: "Storefront templates",
  delivery: "3 weeks",
  hideCompareAt: true,
  mode: "quote",
  headline: "your quotation.",
  lead: "Ten storefront templates for your merchants, one for each sector.",
  blurb:
    "Each one is a full Figma design: home, product and checkout, on desktop and mobile. The first, organic food, is ready to view now. You choose the other nine sectors.",
  groups: [
    {
      id: "ready",
      title: "Ready to view",
      note: "Template 01",
      accent: true,
      features: [
        {
          id: "template-1",
          name: "Template 01 · Organic food",
          detail: `Built from dawahbd.com. ${PAGES}`,
          highlight: "You can view it in Figma now. Download and use open up once payment is made.",
          highlightTag: "Demo",
          link: { label: "View the demo in Figma", href: DEMO_URL },
          price: 8000,
          compareAt: 8000,
          required: true,
        },
      ],
    },
    {
      id: "sectors",
      title: "Your sectors",
      note: "Templates 02–10, chosen by you",
      features: EXAMPLES.map((example, i) => sector(i + 2, example)),
    },
  ],
  terms: [
    ["Delivery", "All 10 templates within 3 weeks from the date the advance is confirmed and the nine sectors are chosen."],
    ["Payment", "50% advance (৳40,000) to confirm and start work; the remaining 50% (৳40,000) on delivery of all 10 templates."],
    ["Sectors", "Shopdesk chooses the sectors for templates 02–10 (for example clothing or footwear). Each template is designed around its sector's products."],
    ["Each template", "Home, product and checkout pages, each designed for desktop (1440) and mobile (390), as Figma files."],
    ["Demo", "The organic food template can be viewed now, view only. It can't be downloaded, duplicated or used until payment is made."],
    ["Handover", "Editable Figma files for all 10 templates are shared once the final payment is made."],
  ],
}
