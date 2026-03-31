"use client"

import { useState, useMemo } from "react"
import { ProductCard } from "@/components/product-card"
import { ProductFilters } from "@/components/product-filters"
import { products } from "@/lib/products"
import type { FilterOptions } from "@/components/product-filters"

export function ProductsGrid() {
  const [filters, setFilters] = useState<FilterOptions>({
    search: "",
    minPrice: 0,
    maxPrice: 500,
    sortBy: "recent",
  })

  const filteredProducts = useMemo(() => {
    let result = products.filter(
      (p) =>
        p.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        p.price >= filters.minPrice &&
        p.price <= filters.maxPrice
    )

    switch (filters.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    return result
  }, [filters])

  return (
    <div className="grid gap-6 lg:grid-cols-4 lg:gap-4">
      <div className="lg:col-span-1">
        <ProductFilters onFilter={setFilters} />
      </div>
      <div className="lg:col-span-3">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Nenhum produto encontrado</p>
          </div>
        )}
      </div>
    </div>
  )
}
