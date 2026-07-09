"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from "recharts"

import { Badge } from "@/components/ui/badge"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { MockProduct } from "@/mock/products"

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

interface ProductDetailSheetProps {
  product: MockProduct | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProductDetailSheet({
  product,
  open,
  onOpenChange,
}: ProductDetailSheetProps) {
  const trendData =
    product?.weeklyTrend.map((value, index) => ({
      week: `W${index + 1}`,
      revenue: value,
    })) ?? []

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        {product && (
          <>
            <SheetHeader>
              <SheetTitle>{product.name}</SheetTitle>
              <SheetDescription>
                <Badge variant="secondary" className="font-normal">
                  {product.category}
                </Badge>
              </SheetDescription>
            </SheetHeader>

            <div className="grid grid-cols-3 gap-3 px-4">
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Units sold</p>
                <p className="mt-1 text-lg font-semibold tabular-nums">
                  {product.unitsSold.toLocaleString()}
                </p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Revenue</p>
                <p className="mt-1 text-lg font-semibold tabular-nums">
                  {currencyFormatter.format(product.revenue)}
                </p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Rating</p>
                <p className="mt-1 text-lg font-semibold tabular-nums">
                  {product.avgRating.toFixed(1)}
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-2 px-4">
              <p className="text-sm font-medium">Revenue, last 8 weeks</p>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trendData}>
                    <XAxis
                      dataKey="week"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{ borderRadius: 8, fontSize: 12 }}
                      formatter={(value) => [
                        currencyFormatter.format(Number(value)),
                        "Revenue",
                      ]}
                    />
                    <Bar
                      dataKey="revenue"
                      fill="var(--color-primary)"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-muted-foreground">
                Demo data — synthesized for portfolio purposes.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
