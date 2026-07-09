import { buildMockSalesReport } from "@/mock/sales"
import type { SalesMode, SalesReportResponse, SalesReportResult } from "@/lib/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL

function endpointFor(mode: SalesMode) {
  return mode === "naive" ? "/reports/sales" : "/reports/sales/optimized"
}

// Simulated latency gap so the naive-vs-optimized comparison still tells its
// story in demo mode, when the real backend isn't reachable.
function simulatedDelayMs(mode: SalesMode) {
  return mode === "naive" ? 1400 + Math.random() * 900 : 8 + Math.random() * 40
}

async function mockSalesReport(
  from: string,
  to: string,
  mode: SalesMode
): Promise<SalesReportResult> {
  const start = performance.now()
  await new Promise((resolve) => setTimeout(resolve, simulatedDelayMs(mode)))
  const report = buildMockSalesReport(from, to)
  return { report, latencyMs: performance.now() - start, source: "mock" }
}

export async function fetchSalesReport(
  from: string,
  to: string,
  mode: SalesMode
): Promise<SalesReportResult> {
  if (!API_URL) {
    return mockSalesReport(from, to, mode)
  }

  const start = performance.now()
  try {
    const res = await fetch(
      `${API_URL}${endpointFor(mode)}?from=${from}&to=${to}`,
      { cache: "no-store" }
    )
    if (!res.ok) throw new Error(`API responded with ${res.status}`)
    const report = (await res.json()) as SalesReportResponse
    return { report, latencyMs: performance.now() - start, source: "live" }
  } catch {
    return mockSalesReport(from, to, mode)
  }
}
