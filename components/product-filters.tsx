"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"

interface ProductFiltersProps {
  onFilter: (filters: FilterOptions) => void
}

export interface FilterOptions {
  search: string
  minPrice: number
  maxPrice: number
  sortBy: "recent" | "price-asc" | "price-desc" | "rating"
}

export function ProductFilters({ onFilter }: ProductFiltersProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    search: "",
    minPrice: 0,
    maxPrice: 500,
    sortBy: "recent",
  })

  const handleSearch = (value: string) => {
    const newFilters = { ...filters, search: value }
    setFilters(newFilters)
    onFilter(newFilters)
  }

  const handlePriceChange = (value: number[]) => {
    const newFilters = { ...filters, minPrice: value[0], maxPrice: value[1] }
    setFilters(newFilters)
    onFilter(newFilters)
  }

  const handleSortChange = (sortBy: FilterOptions["sortBy"]) => {
    const newFilters = { ...filters, sortBy }
    setFilters(newFilters)
    onFilter(newFilters)
  }

  return (
    <Card className="p-6 space-y-6">
      <div>
        <Label className="text-lg font-semibold mb-2 block">Buscar</Label>
        <Input
          placeholder="Buscar produtos..."
          value={filters.search}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full"
        />
      </div>

      <div>
        <Label className="text-lg font-semibold mb-4 block">Preço</Label>
        <Slider
          min={0}
          max={500}
          step={10}
          value={[filters.minPrice, filters.maxPrice]}
          onValueChange={handlePriceChange}
          className="w-full"
        />
        <div className="flex justify-between mt-2 text-sm text-muted-foreground">
          <span>R$ {filters.minPrice.toFixed(2)}</span>
          <span>R$ {filters.maxPrice.toFixed(2)}</span>
        </div>
      </div>

      <div>
        <Label className="text-lg font-semibold mb-3 block">Ordenar</Label>
        <div className="space-y-2">
          {[
            { value: "recent" as const, label: "Mais Recentes" },
            { value: "price-asc" as const, label: "Menor Preço" },
            { value: "price-desc" as const, label: "Maior Preço" },
            { value: "rating" as const, label: "Melhor Avaliação" },
          ].map((option) => (
            <Button
              key={option.value}
              variant={filters.sortBy === option.value ? "default" : "outline"}
              onClick={() => handleSortChange(option.value)}
              className="w-full justify-start"
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  )
}
