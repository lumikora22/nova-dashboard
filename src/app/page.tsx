"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRightIcon, GaugeIcon, LineChartIcon, TableIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const features = [
  {
    icon: LineChartIcon,
    title: "Real sales data",
    description:
      "KPI cards and a revenue chart driven by a live reporting API, with a seeded demo fallback so the dashboard always renders.",
  },
  {
    icon: GaugeIcon,
    title: "Naive vs. optimized",
    description:
      "Toggle between an N+1 query path and a cached, stored-procedure path to see the actual latency gap on the same dataset.",
  },
  {
    icon: TableIcon,
    title: "Sortable data table",
    description:
      "A filterable, paginated product catalog with a detail drawer, clearly labeled as demo data.",
  },
]

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative overflow-hidden px-6 py-28 sm:py-36">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(60%_50%_at_50%_0%,var(--color-primary)/12%,transparent_70%)]" />

        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 rounded-full border border-border/60 px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            Sales analytics, made fast
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-balance font-heading text-4xl font-semibold tracking-tight sm:text-6xl"
          >
            A sales dashboard that shows its own engineering
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 max-w-xl text-lg text-muted-foreground"
          >
            Explore daily revenue, orders, and top products, then flip a
            switch to compare a naive query path against an optimized one on
            the same data.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9"
          >
            <Button
              size="lg"
              className="gap-2 px-6"
              nativeButton={false}
              render={<Link href="/dashboard" />}
            >
              Open the dashboard
              <ArrowRightIcon />
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 pb-28">
        <div className="grid gap-4 sm:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardHeader>
                    <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-4.5" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent />
                </Card>
              </motion.div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
