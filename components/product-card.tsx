"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useStore, type Product } from "@/lib/store-context"
import { formatCurrency } from "@/lib/shipping"
import { ShoppingBag, Check, Star } from "lucide-react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useStore()
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    if (!selectedSize) return
    addToCart(product, selectedSize)
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      setSelectedSize(null)
    }, 2000)
  }

  return (
    <Link href={`/produto/${product.id}`}>
      <Card className="group overflow-hidden border-border bg-card transition-all hover:border-foreground/20 cursor-pointer h-full">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-2 right-2 bg-foreground text-background px-2 py-1 rounded text-xs font-semibold">
            ★ {product.rating.toFixed(1)}
          </div>
        </div>
        <CardContent className="p-4 flex flex-col h-full">
          <h3 className="font-semibold leading-tight">{product.name}</h3>
          
          <div className="flex items-center gap-1 mt-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">({product.reviewCount})</span>
          </div>

          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
          <p className="mt-2 text-lg font-bold">{formatCurrency(product.price)}</p>

          <div className="mt-3 flex-1">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              Tamanho
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={(e) => {
                    e.preventDefault()
                    setSelectedSize(size)
                  }}
                  className={`flex h-9 w-9 items-center justify-center rounded-md border text-sm font-medium transition-all ${
                    selectedSize === size
                      ? "border-foreground bg-foreground text-background"
                      : "border-border hover:border-foreground/50"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <Button
            className="mt-4 w-full gap-2"
            onClick={(e) => {
              e.preventDefault()
              handleAddToCart()
            }}
            disabled={!selectedSize || added}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" />
                Adicionado
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                Adicionar
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </Link>
  )
}
