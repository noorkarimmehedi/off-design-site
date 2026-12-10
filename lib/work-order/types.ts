// Shared shapes for the work-order builder. A catalogue is a priced feature list for one
// kind of project (a D2C merchant suite, a website + bot build) with its own terms.

export type Feature = {
  id: string
  name: string
  /** One-line explanation. Omitted when the feature list speaks for itself. */
  detail?: string
  /** Bullet points listed under the detail — what the deliverable actually includes */
  points?: string[]
  /** Points split under the catalogue's own section headings */
  pointGroups?: FeaturePointGroup[]
  /** Short callout shown under the detail even while the features are folded */
  highlight?: string
  /** Word on the highlight's tag. Defaults to "New". */
  highlightTag?: string
  /** A link shown under the row, e.g. a demo to look at */
  link?: { label: string; href: string }
  /** Small note under the price, e.g. "9 × ৳8,000" */
  priceNote?: string
  /** Open slots the client fills in (e.g. the sectors for each template): one text box per slot,
      with suggestions they can pick or ignore. Sent with the signed order. */
  slots?: { label: string; hint: string }[]
  /** Suggestions offered in every slot */
  slotOptions?: string[]
  price: number
  compareAt: number
  /** Always part of the order; shown ticked and locked */
  required?: boolean
  /** Comes with another item (e.g. a module of the admin panel): keeps its own compare-at price,
      costs nothing on its own and reads "Included" in the price column */
  bundled?: boolean
  /** Priced per unit; the client picks how many */
  perUnit?: { label: string; min: number; max: number; default: number }
}

export type FeaturePointGroup = {
  title: string
  points: string[]
  /** Drawn as a tinted panel so it stands out from the other sections */
  highlight?: boolean
}

export type FeatureGroup = {
  id: string
  title: string
  note: string
  /** Drawn in the coral accent instead of stone */
  accent?: boolean
  features: Feature[]
}

export type Catalog = {
  id: string
  /** Shown in the order header and on the printed copy */
  name: string
  /** What the document is called on the page, e.g. "Quotation". Defaults to "Quotation". */
  docLabel?: string
  /** Delivery window quoted on the order */
  delivery: string
  /** Hide every compare-at ("Was") price, the compare-at total and the "You save" line */
  hideCompareAt?: boolean
  /** "builder" lets the client pick features; "quote" is a fixed scope at a fixed price */
  mode: "builder" | "quote"
  /** Headline on the order page hero */
  headline: string
  /** Opening line of the hero paragraph, drawn in ivory */
  lead: string
  /** Rest of the hero paragraph */
  blurb: string
  groups: FeatureGroup[]
  terms: [string, string][]
  /** Bank account for the advance, when this quotation is paid somewhere other than the default BANK */
  bank?: [string, string][]
}

/** Selection: feature id → quantity (1 for on/off features) */
export type Selection = Record<string, number>

export type Line = { feature: Feature; qty: number; price: number; compareAt: number }
