export interface DailySales {
  date: string
  orderCount: number
  totalSales: number
}

export interface SalesReportResponse {
  from: string
  to: string
  data: DailySales[]
}

export type SalesMode = "naive" | "optimized"

export type SalesSource = "live" | "mock"

export interface SalesReportResult {
  report: SalesReportResponse
  latencyMs: number
  source: SalesSource
}
