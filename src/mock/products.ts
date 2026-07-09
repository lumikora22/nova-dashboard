import { seededRandom } from "@/mock/seed"

export interface MockProduct {
  id: string
  name: string
  category: string
  unitsSold: number
  revenue: number
  avgRating: number
  weeklyTrend: number[]
}

const CATALOG: Array<{ name: string; category: string; basePrice: number }> = [
  { name: "Aurora Wireless Headphones", category: "Electronics", basePrice: 129 },
  { name: "Nimbus Mechanical Keyboard", category: "Electronics", basePrice: 89 },
  { name: "Pulse Fitness Tracker", category: "Electronics", basePrice: 74 },
  { name: "Halo Desk Lamp", category: "Home & Kitchen", basePrice: 39 },
  { name: "Ember Ceramic Cookware Set", category: "Home & Kitchen", basePrice: 149 },
  { name: "Drift Memory Foam Pillow", category: "Home & Kitchen", basePrice: 45 },
  { name: "Summit Trail Running Shoes", category: "Sports", basePrice: 98 },
  { name: "Ridge Insulated Water Bottle", category: "Sports", basePrice: 28 },
  { name: "Basecamp 30L Backpack", category: "Sports", basePrice: 84 },
  { name: "Lumen Vitamin C Serum", category: "Beauty", basePrice: 32 },
  { name: "Velvet Matte Lipstick Trio", category: "Beauty", basePrice: 26 },
  { name: "Cascade Argan Hair Oil", category: "Beauty", basePrice: 22 },
  { name: "Meridian Linen Shirt", category: "Apparel", basePrice: 58 },
  { name: "Northfield Wool Sweater", category: "Apparel", basePrice: 76 },
  { name: "Harbor Denim Jacket", category: "Apparel", basePrice: 92 },
  { name: "Quiet Hours Sleep Sound Machine", category: "Home & Kitchen", basePrice: 41 },
  { name: "Foundations of Product Design", category: "Books", basePrice: 24 },
  { name: "The Systems Thinking Handbook", category: "Books", basePrice: 21 },
  { name: "Orbit Building Blocks Set", category: "Toys", basePrice: 34 },
  { name: "Glide RC Stunt Car", category: "Toys", basePrice: 65 },
]

function buildProduct(
  entry: (typeof CATALOG)[number],
  index: number
): MockProduct {
  const random = seededRandom(entry.name)
  const id = `prod-${String(index + 1).padStart(2, "0")}`
  const unitsSold = Math.round(80 + random() * 1100)
  const priceJitter = 0.9 + random() * 0.25
  const revenue = Math.round(unitsSold * entry.basePrice * priceJitter * 100) / 100
  const avgRating = Math.round((3.6 + random() * 1.3) * 10) / 10

  const weeklyTrend: number[] = []
  let level = revenue / 8
  for (let week = 0; week < 8; week++) {
    const wobble = 0.75 + random() * 0.5
    level = (level + (revenue / 8) * wobble) / 2
    weeklyTrend.push(Math.round(level))
  }

  return { id, name: entry.name, category: entry.category, unitsSold, revenue, avgRating, weeklyTrend }
}

export const mockProducts: MockProduct[] = CATALOG.map(buildProduct)

export const mockProductCategories = Array.from(
  new Set(mockProducts.map((p) => p.category))
).sort()
