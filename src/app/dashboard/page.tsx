"use client"

import { useMemo, useState } from "react"
import { format, subDays } from "date-fns"
import type { DateRange } from "react-day-picker"

import { DateRangePicker } from "@/components/dashboard/date-range-picker"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { SalesChartSection } from "@/components/dashboard/sales-chart-section"
import { useSalesReport } from "@/hooks/use-sales-report"

function toDateKey(date: Date) {
  return format(date, "yyyy-MM-dd")
}

export default function DashboardPage() {
  const [range, setRange] = useState<DateRange>(() => ({
    from: subDays(new Date(), 29),
    to: new Date(),
  }))

  const from = useMemo(() => toDateKey(range.from ?? subDays(new Date(), 29)), [range.from])
  const to = useMemo(() => toDateKey(range.to ?? new Date()), [range.to])

  const kpiQuery = useSalesReport(from, to, "optimized")
  const kpiData = kpiQuery.data?.report.data ?? []
  const totalSales = kpiData.reduce((sum, day) => sum + day.totalSales, 0)
  const totalOrders = kpiData.reduce((sum, day) => sum + day.orderCount, 0)

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Sales performance for the selected date range
          </p>
        </div>
        <DateRangePicker range={range} onChange={setRange} />
      </div>

      <KpiCards
        totalSales={totalSales}
        totalOrders={totalOrders}
        isLoading={kpiQuery.isLoading}
      />

      <SalesChartSection from={from} to={to} />
    </div>
  )
}
