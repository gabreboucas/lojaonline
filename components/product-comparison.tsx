"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, X } from "lucide-react"
import type { Product } from "@/lib/store-context"

interface ProductComparisonProps {
  products: Product[]
  onClose: () => void
}

export function ProductComparison({ products, onClose }: ProductComparisonProps) {
  if (products.length === 0) {
    return (
      <Card className="p-6 text-center">
        <p className="text-muted-foreground">Selecione pelo menos 2 produtos para comparar</p>
      </Card>
    )
  }

  const specs = [
    { label: "Preço", key: (p: Product) => `R$ ${p.price.toFixed(2)}` },
    { label: "Categoria", key: (p: Product) => p.category },
    { label: "Tamanhos", key: (p: Product) => p.sizes.join(", ") },
    { label: "Avaliação", key: (p: Product) => `${p.rating}/5 (${p.reviewCount} reviews)` },
    { label: "Material", key: (p: Product) => "100% Algodão Premium" },
  ]

  return (
    <Card className="p-6 overflow-x-auto">
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-lg font-bold">Comparação de Produtos</h3>
        <Button variant="outline" size="sm" onClick={onClose}>
          Fechar
        </Button>
      </div>

      <table className="w-full min-w-[600px]">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4 font-semibold">Especificação</th>
            {products.map((product) => (
              <th key={product.id} className="text-left py-3 px-4">
                <div className="font-semibold text-sm">{product.name}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {specs.map((spec, idx) => (
            <tr key={idx} className="border-b">
              <td className="py-3 px-4 font-medium text-sm">{spec.label}</td>
              {products.map((product) => (
                <td key={product.id} className="py-3 px-4 text-sm">
                  {spec.key(product)}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td className="py-3 px-4 font-medium">Adicionar ao Carrinho</td>
            {products.map((product) => (
              <td key={product.id} className="py-3 px-4">
                <Button size="sm" variant="outline">
                  Adicionar
                </Button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </Card>
  )
}
