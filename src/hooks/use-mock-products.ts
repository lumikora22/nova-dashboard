"use client"

import { useQuery } from "@tanstack/react-query"

import { mockProducts, type MockProduct } from "@/mock/products"

// Artificial delay so the products table's skeleton loader has something to
// demonstrate, even though this data is fully static.
async function loadMockProducts(): Promise<MockProduct[]> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return mockProducts
}

export function useMockProducts() {
  return useQuery({
    queryKey: ["mock-products"],
    queryFn: loadMockProducts,
    staleTime: Infinity,
  })
}
