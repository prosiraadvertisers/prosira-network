import type { GlobalRegion } from "./countries"

export const regions: { name: GlobalRegion; description: string; focus: string }[] = [
  { name: "Asia Pacific", description: "Explore India’s regional connections across Asia and the Pacific, from established trade centres to growing markets.", focus: "Sourcing · Distribution · Regional partnerships" },
  { name: "Middle East & Africa", description: "Consider business conversations spanning the Gulf, East Africa and wider African markets.", focus: "Buyer introductions · Trade services · Market discovery" },
  { name: "Europe", description: "Explore potential connections across established European business and trade centres.", focus: "Product discovery · Export conversations · Collaboration" },
  { name: "North America", description: "Discover possible business connections across North American markets.", focus: "Buyer connections · Sourcing · Distribution" },
  { name: "Latin America", description: "Open a conversation about business opportunities across Latin American markets.", focus: "Market exploration · Partnerships · Product sourcing" },
]
