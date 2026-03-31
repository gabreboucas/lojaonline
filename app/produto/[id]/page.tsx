"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { ProductReviews } from "@/components/product-reviews"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useStore } from "@/lib/store-context"
import { products } from "@/lib/products"
import { ShoppingCart, Heart } from "lucide-react"
import { useParams } from "next/navigation"

export default function ProductDetailPage() {
  const params = useParams()
  const id = params?.id as string
  const { addToCart } = useStore()
  const [selectedSize, setSelectedSize] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <p>Produto não encontrado</p>
          <Link href="/">
            <Button className="mt-4">Voltar para Home</Button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  const handleAddToCart = () => {
    if (selectedSize) {
      addToCart(product, selectedSize, quantity)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: "Produtos", href: "/#produtos" },
            { label: product.category, href: "/#produtos" },
            { label: product.name, href: `#` },
          ]}
        />

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {/* Product Image */}
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full rounded-lg object-cover aspect-square"
            />
            {product.video && (
              <div className="mt-4">
                <Label className="text-sm font-semibold mb-2 block">Vídeo do Produto</Label>
                <iframe
                  width="100%"
                  height="300"
                  src={product.video}
                  title={product.name}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                />
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase">
                {product.category}
              </p>
              <h1 className="text-3xl font-bold mt-2">{product.name}</h1>
              <p className="text-2xl font-semibold text-foreground mt-4">R$ {product.price.toFixed(2)}</p>
            </div>

            <p className="text-muted-foreground leading-relaxed">{product.description}</p>

            <div>
              <Label className="font-semibold mb-3 block">Tamanho</Label>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    onClick={() => setSelectedSize(size)}
                    className="w-full"
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <Label className="font-semibold mb-3 block">Quantidade</Label>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </Button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 border rounded px-2 text-center"
                  min="1"
                />
                <Button
                  variant="outline"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                size="lg"
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className="flex-1"
              >
                <ShoppingCart className="mr-2 w-5 h-5" />
                Adicionar ao Carrinho
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
              </Button>
            </div>

            <Card className="p-4 bg-muted">
              <h3 className="font-semibold mb-2">Frete Grátis em Manaus</h3>
              <p className="text-sm text-muted-foreground">
                Entrega em 3-5 dias úteis. Outras regiões, consulte no checkout.
              </p>
            </Card>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 pt-8 border-t">
          <h2 className="text-2xl font-bold mb-8">Avaliações</h2>
          <ProductReviews
            rating={product.rating}
            reviewCount={product.reviewCount}
            reviews={product.reviews}
          />
        </div>
      </main>

      <Footer />
    </div>
  )
}
