"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useCountUp } from "@/hooks/use-count-up"

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat("en-US")

interface KpiCardsProps {
  totalSales: number
  totalOrders: number
  isLoading: boolean
}

export function KpiCards({ totalSales, totalOrders, isLoading }: KpiCardsProps) {
  const avgTicket = totalOrders > 0 ? totalSales / totalOrders : 0

  const animatedSales = useCountUp(totalSales)
  const animatedOrders = useCountUp(totalOrders)
  const animatedTicket = useCountUp(avgTicket)

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-4 w-24" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const items = [
    { label: "Total sales", value: currencyFormatter.format(animatedSales) },
    { label: "Total orders", value: numberFormatter.format(Math.round(animatedOrders)) },
    { label: "Avg. ticket", value: currencyFormatter.format(animatedTicket) },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((item) => (
        <Card key={item.label}>
          <CardHeader>
            <CardTitle className="text-sm font-normal text-muted-foreground">
              {item.label}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-3xl font-semibold tabular-nums">
              {item.value}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
