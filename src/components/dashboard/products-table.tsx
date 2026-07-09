"use client"

import { useMemo, useState } from "react"
import { ArrowDownIcon, ArrowUpIcon, ArrowUpDownIcon } from "lucide-react"

import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { ProductDetailSheet } from "@/components/dashboard/product-detail-sheet"
import { useMockProducts } from "@/hooks/use-mock-products"
import { mockProductCategories, type MockProduct } from "@/mock/products"

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

type SortKey = "name" | "category" | "unitsSold" | "revenue"
type SortDir = "asc" | "desc"

const PAGE_SIZE = 8

function SortIcon({
  column,
  activeSortKey,
  sortDir,
}: {
  column: SortKey
  activeSortKey: SortKey
  sortDir: SortDir
}) {
  if (column !== activeSortKey) {
    return <ArrowUpDownIcon className="size-3.5 text-muted-foreground/60" />
  }
  return sortDir === "asc" ? (
    <ArrowUpIcon className="size-3.5" />
  ) : (
    <ArrowDownIcon className="size-3.5" />
  )
}

export function ProductsTable() {
  const { data: products, isLoading } = useMockProducts()

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<string>("all")
  const [sortKey, setSortKey] = useState<SortKey>("revenue")
  const [sortDir, setSortDir] = useState<SortDir>("desc")
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState<MockProduct | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const filtered = useMemo(() => {
    const list = products ?? []
    const query = search.trim().toLowerCase()

    const next = list.filter((product) => {
      const matchesSearch = query
        ? product.name.toLowerCase().includes(query)
        : true
      const matchesCategory = category === "all" || product.category === category
      return matchesSearch && matchesCategory
    })

    next.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1
      if (sortKey === "name" || sortKey === "category") {
        return a[sortKey].localeCompare(b[sortKey]) * dir
      }
      return (a[sortKey] - b[sortKey]) * dir
    })

    return next
  }, [products, search, category, sortKey, sortDir])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount - 1)
  const paginated = filtered.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE
  )

  function toggleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setSortDir("desc")
    }
    setPage(0)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setPage(0)
          }}
          className="sm:max-w-xs"
        />
        <Select
          value={category}
          onValueChange={(value) => {
            setCategory(value as string)
            setPage(0)
          }}
        >
          <SelectTrigger className="sm:w-48">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {mockProductCategories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-xl ring-1 ring-foreground/10">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <button
                  className="flex items-center gap-1"
                  onClick={() => toggleSort("name")}
                >
                  Product{" "}
                  <SortIcon column="name" activeSortKey={sortKey} sortDir={sortDir} />
                </button>
              </TableHead>
              <TableHead>
                <button
                  className="flex items-center gap-1"
                  onClick={() => toggleSort("category")}
                >
                  Category{" "}
                  <SortIcon column="category" activeSortKey={sortKey} sortDir={sortDir} />
                </button>
              </TableHead>
              <TableHead className="text-right">
                <button
                  className="ml-auto flex items-center gap-1"
                  onClick={() => toggleSort("unitsSold")}
                >
                  Units sold{" "}
                  <SortIcon column="unitsSold" activeSortKey={sortKey} sortDir={sortDir} />
                </button>
              </TableHead>
              <TableHead className="text-right">
                <button
                  className="ml-auto flex items-center gap-1"
                  onClick={() => toggleSort("revenue")}
                >
                  Revenue{" "}
                  <SortIcon column="revenue" activeSortKey={sortKey} sortDir={sortDir} />
                </button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading &&
              Array.from({ length: PAGE_SIZE }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={4}>
                    <Skeleton className="h-6 w-full" />
                  </TableCell>
                </TableRow>
              ))}

            {!isLoading && paginated.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="py-10 text-center text-muted-foreground"
                >
                  No products match your filters.
                </TableCell>
              </TableRow>
            )}

            {!isLoading &&
              paginated.map((product) => (
                <TableRow
                  key={product.id}
                  className="cursor-pointer"
                  onClick={() => {
                    setSelected(product)
                    setSheetOpen(true)
                  }}
                >
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {product.category}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {product.unitsSold.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {currencyFormatter.format(product.revenue)}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Page {currentPage + 1} of {pageCount} · {filtered.length} products
        </span>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage >= pageCount - 1}
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
          >
            Next
          </Button>
        </div>
      </div>

      <ProductDetailSheet
        product={selected}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </div>
  )
}
