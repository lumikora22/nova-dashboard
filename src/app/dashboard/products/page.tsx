import { Badge } from "@/components/ui/badge"
import { ProductsTable } from "@/components/dashboard/products-table"

export default function ProductsPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Products
        </h1>
        <Badge variant="secondary" className="w-fit font-normal">
          Demo data
        </Badge>
      </div>
      <p className="-mt-4 text-sm text-muted-foreground">
        This catalog has no backend counterpart — it&apos;s seeded data used
        to demonstrate sorting, filtering, and pagination.
      </p>

      <ProductsTable />
    </div>
  )
}
