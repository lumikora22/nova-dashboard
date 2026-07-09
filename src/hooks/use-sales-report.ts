"use client"

import { useQuery } from "@tanstack/react-query"

import { fetchSalesReport } from "@/lib/api"
import type { SalesMode } from "@/lib/types"

export function useSalesReport(from: string, to: string, mode: SalesMode) {
  return useQuery({
    queryKey: ["sales-report", mode, from, to],
    queryFn: () => fetchSalesReport(from, to, mode),
    staleTime: 5 * 60 * 1000,
  })
}
