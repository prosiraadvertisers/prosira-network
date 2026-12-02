export const INDIA_ORIGIN = {
  name: "India",
  latitude: 20.5937,
  longitude: 78.9629,
  color: "#38DFFF",
} as const

export type GlobalRegion = "Asia Pacific" | "Middle East & Africa" | "Europe" | "North America" | "Latin America"

export interface TradeCountry {
  name: string
  code: string
  flag: string
  region: GlobalRegion
  market: string
  latitude: number
  longitude: number
  color: string
  description: string
}

export const tradeCountries: TradeCountry[] = [
  { name: INDIA_ORIGIN.name, code: "IN", flag: "🇮🇳", region: "Asia Pacific", market: "Origin · South Asia", latitude: INDIA_ORIGIN.latitude, longitude: INDIA_ORIGIN.longitude, color: INDIA_ORIGIN.color, description: "Geographic origin for the illustrative DoExim network routes." },
  { name: "United Arab Emirates", code: "AE", flag: "🇦🇪", region: "Middle East & Africa", market: "Dubai", latitude: 25.2048, longitude: 55.2708, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "United Kingdom", code: "GB", flag: "🇬🇧", region: "Europe", market: "London", latitude: 51.5072, longitude: -0.1276, color: "#A8EEFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Singapore", code: "SG", flag: "🇸🇬", region: "Asia Pacific", market: "Singapore", latitude: 1.3521, longitude: 103.8198, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Japan", code: "JP", flag: "🇯🇵", region: "Asia Pacific", market: "Tokyo", latitude: 35.6762, longitude: 139.6503, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Australia", code: "AU", flag: "🇦🇺", region: "Asia Pacific", market: "Sydney", latitude: -33.8688, longitude: 151.2093, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "United States", code: "US", flag: "🇺🇸", region: "North America", market: "New York", latitude: 40.7128, longitude: -74.006, color: "#A8EEFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "France", code: "FR", flag: "🇫🇷", region: "Europe", market: "Paris", latitude: 48.8566, longitude: 2.3522, color: "#A8EEFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Germany", code: "DE", flag: "🇩🇪", region: "Europe", market: "Berlin", latitude: 52.52, longitude: 13.405, color: "#A8EEFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Netherlands", code: "NL", flag: "🇳🇱", region: "Europe", market: "Amsterdam", latitude: 52.3676, longitude: 4.9041, color: "#A8EEFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Canada", code: "CA", flag: "🇨🇦", region: "North America", market: "Toronto", latitude: 43.6532, longitude: -79.3832, color: "#A8EEFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Brazil", code: "BR", flag: "🇧🇷", region: "Latin America", market: "São Paulo", latitude: -23.5505, longitude: -46.6333, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "South Africa", code: "ZA", flag: "🇿🇦", region: "Middle East & Africa", market: "Cape Town", latitude: -33.9249, longitude: 18.4241, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Saudi Arabia", code: "SA", flag: "🇸🇦", region: "Middle East & Africa", market: "Riyadh", latitude: 24.7136, longitude: 46.6753, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Kenya", code: "KE", flag: "🇰🇪", region: "Middle East & Africa", market: "Nairobi", latitude: -1.2921, longitude: 36.8219, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "South Korea", code: "KR", flag: "🇰🇷", region: "Asia Pacific", market: "Seoul", latitude: 37.5665, longitude: 126.978, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Thailand", code: "TH", flag: "🇹🇭", region: "Asia Pacific", market: "Bangkok", latitude: 13.7563, longitude: 100.5018, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Indonesia", code: "ID", flag: "🇮🇩", region: "Asia Pacific", market: "Jakarta", latitude: -6.2088, longitude: 106.8456, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "New Zealand", code: "NZ", flag: "🇳🇿", region: "Asia Pacific", market: "Auckland", latitude: -36.8509, longitude: 174.7645, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Turkey", code: "TR", flag: "🇹🇷", region: "Europe", market: "Istanbul", latitude: 41.0082, longitude: 28.9784, color: "#A8EEFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Egypt", code: "EG", flag: "🇪🇬", region: "Middle East & Africa", market: "Cairo", latitude: 30.0444, longitude: 31.2357, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Nigeria", code: "NG", flag: "🇳🇬", region: "Middle East & Africa", market: "Lagos", latitude: 6.5244, longitude: 3.3792, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
  { name: "Mexico", code: "MX", flag: "🇲🇽", region: "Latin America", market: "Mexico City", latitude: 19.4326, longitude: -99.1332, color: "#38DFFF", description: "Illustrative destination; no local DoExim presence or participation is implied." },
]

export const destinationCountries = tradeCountries.filter((country) => country.name !== INDIA_ORIGIN.name)
