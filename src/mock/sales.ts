import { seededRandom } from "@/mock/seed"
import type { DailySales, SalesReportResponse } from "@/lib/types"

function toUtcDate(value: string) {
  return new Date(`${value}T00:00:00Z`)
}

function formatDate(date: Date) {
  return date.toISOString().slice(0, 10)
}

export function buildMockSalesReport(
  from: string,
  to: string
): SalesReportResponse {
  const start = toUtcDate(from)
  const end = toUtcDate(to)
  const data: DailySales[] = []

  for (const d = start; d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const dateKey = formatDate(d)
    const random = seededRandom(dateKey)
    const dayOfWeek = d.getUTCDay()
    const weekendFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 0.62 : 1

    const baseOrders = 55 + random() * 45
    const orderCount = Math.max(5, Math.round(baseOrders * weekendFactor))
    const avgTicket = 42 + random() * 68
    const totalSales = Math.round(orderCount * avgTicket * 100) / 100

    data.push({ date: dateKey, orderCount, totalSales })
  }

  return { from, to, data }
}
