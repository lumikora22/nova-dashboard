"use client"

import { useState } from "react"
import { format } from "date-fns"
import { InboxIcon } from "lucide-react"
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useSalesReport } from "@/hooks/use-sales-report"
import type { SalesMode } from "@/lib/types"

interface SalesChartSectionProps {
  from: string
  to: string
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

export function SalesChartSection({ from, to }: SalesChartSectionProps) {
  const [mode, setMode] = useState<SalesMode>("optimized")
  const optimizedQuery = useSalesReport(from, to, "optimized")
  const naiveQuery = useSalesReport(from, to, "naive")
  const activeQuery = mode === "optimized" ? optimizedQuery : naiveQuery

  const chartData =
    activeQuery.data?.report.data.map((d) => ({
      date: format(new Date(`${d.date}T00:00:00Z`), "MMM d"),
      revenue: d.totalSales,
    })) ?? []

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Revenue over time</CardTitle>
          <CardDescription>
            Daily revenue for the selected range
          </CardDescription>
        </div>
        <Tabs
          value={mode}
          onValueChange={(value) => setMode(value as SalesMode)}
        >
          <TabsList>
            <TabsTrigger value="optimized">Optimized</TabsTrigger>
            <TabsTrigger value="naive">Naive</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent>
        {activeQuery.isLoading ? (
          <Skeleton className="h-72 w-full" />
        ) : chartData.length === 0 ? (
          <div className="flex h-72 w-full flex-col items-center justify-center gap-2 text-center">
            <InboxIcon className="size-8 text-muted-foreground/50" />
            <p className="text-sm font-medium">No sales in this range</p>
            <p className="text-xs text-muted-foreground">
              Try picking a different date range.
            </p>
          </div>
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border"
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  width={56}
                  tickFormatter={(value: number) => `$${Math.round(value / 1000)}k`}
                />
                <Tooltip
                  contentStyle={{ borderRadius: 8, fontSize: 12 }}
                  formatter={(value) => [
                    currencyFormatter.format(Number(value)),
                    "Revenue",
                  ]}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {optimizedQuery.data && (
            <Badge
              variant={mode === "optimized" ? "default" : "secondary"}
              className="font-normal"
            >
              Optimized: {optimizedQuery.data.latencyMs.toFixed(0)}ms
              {optimizedQuery.data.source === "mock" ? " (simulated)" : ""}
            </Badge>
          )}
          {naiveQuery.data && (
            <Badge
              variant={mode === "naive" ? "default" : "secondary"}
              className="font-normal"
            >
              Naive: {naiveQuery.data.latencyMs.toFixed(0)}ms
              {naiveQuery.data.source === "mock" ? " (simulated)" : ""}
            </Badge>
          )}
          {optimizedQuery.data && naiveQuery.data && (
            <span className="text-xs text-muted-foreground">
              {(naiveQuery.data.latencyMs / optimizedQuery.data.latencyMs).toFixed(0)}x faster with the optimized path
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
