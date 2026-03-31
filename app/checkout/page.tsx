"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/lib/store-context"
import {
  formatCurrency,
  formatCep,
  formatPhone,
  fetchAddressByCep,
  calculateShipping,
} from "@/lib/shipping"
import { ArrowLeft, Truck, CheckCircle2, Loader2 } from "lucide-react"

export default function CheckoutPage() {
  const router = useRouter()
  const {
    cart,
    cartTotal,
    shippingCost,
    setShippingCost,
    clearCart,
  } = useStore()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cep: "",
    address: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
  })

  const [loadingCep, setLoadingCep] = useState(false)
  const [cepError, setCepError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)

  const total = cartTotal + shippingCost

  useEffect(() => {
    if (cart.length === 0 && !orderComplete) {
      router.push("/")
    }
  }, [cart, router, orderComplete])

  const handleCepChange = async (value: string) => {
    const formatted = formatCep(value)
    setFormData((prev) => ({ ...prev, cep: formatted }))
    setCepError("")

    const cleanCep = value.replace(/\D/g, "")
    if (cleanCep.length === 8) {
      setLoadingCep(true)
      const address = await fetchAddressByCep(cleanCep)
      setLoadingCep(false)

      if (address) {
        setFormData((prev) => ({
          ...prev,
          address: address.logradouro,
          neighborhood: address.bairro,
          city: address.localidade,
          state: address.uf,
          complement: address.complemento,
        }))

        const shipping = calculateShipping(address.uf, address.localidade)
        setShippingCost(shipping)
      } else {
        setCepError("CEP não encontrado")
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    // Criar mensagem para WhatsApp
    const orderItems = cart
      .map(
        (item) =>
          `• ${item.product.name} (${item.size}) x${item.quantity} - ${formatCurrency(
            item.product.price * item.quantity
          )}`
      )
      .join("\n")

    const message = `🛒 *NOVO PEDIDO - GBs Streetwear*

📦 *Itens:*
${orderItems}

💰 *Subtotal:* ${formatCurrency(cartTotal)}
🚚 *Frete:* ${shippingCost === 0 ? "GRÁTIS" : formatCurrency(shippingCost)}
💵 *Total:* ${formatCurrency(total)}

👤 *Cliente:*
Nome: ${formData.name}
Email: ${formData.email}
Telefone: ${formData.phone}

📍 *Endereço de Entrega:*
${formData.address}, ${formData.number}${formData.complement ? ` - ${formData.complement}` : ""}
${formData.neighborhood}
${formData.city} - ${formData.state}
CEP: ${formData.cep}`

    const whatsappNumber = "5592991677048"
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    // Abrir WhatsApp
    window.open(whatsappUrl, "_blank")

    // Limpar carrinho e mostrar confirmação
    setTimeout(() => {
      setSubmitting(false)
      setOrderComplete(true)
      clearCart()
    }, 1000)
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="mt-6 text-2xl font-bold">Pedido Enviado!</h1>
            <p className="mt-2 text-muted-foreground">
              Seu pedido foi enviado para o WhatsApp da GBs. Aguarde o contato
              para finalizar o pagamento e confirmar a entrega.
            </p>
            <Link href="/">
              <Button className="mt-8">Voltar à Loja</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto flex h-16 items-center px-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tighter">GBs</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Continuar Comprando
        </Link>

        <h1 className="mt-6 text-3xl font-bold">Finalizar Compra</h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informações de Contato</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          phone: formatPhone(e.target.value),
                        }))
                      }
                      maxLength={15}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Endereço de Entrega
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="cep">CEP</Label>
                  <div className="relative">
                    <Input
                      id="cep"
                      required
                      value={formData.cep}
                      onChange={(e) => handleCepChange(e.target.value)}
                      maxLength={9}
                      className={cepError ? "border-destructive" : ""}
                    />
                    {loadingCep && (
                      <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
                    )}
                  </div>
                  {cepError && (
                    <p className="mt-1 text-sm text-destructive">{cepError}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="address">Endereço</Label>
                  <Input
                    id="address"
                    required
                    value={formData.address}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="number">Número</Label>
                    <Input
                      id="number"
                      required
                      value={formData.number}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          number: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="complement">Complemento</Label>
                    <Input
                      id="complement"
                      value={formData.complement}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          complement: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="neighborhood">Bairro</Label>
                  <Input
                    id="neighborhood"
                    required
                    value={formData.neighborhood}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        neighborhood: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="city">Cidade</Label>
                    <Input
                      id="city"
                      required
                      value={formData.city}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          city: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">Estado</Label>
                    <Input
                      id="state"
                      required
                      value={formData.state}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          state: e.target.value.toUpperCase(),
                        }))
                      }
                      maxLength={2}
                    />
                  </div>
                </div>

                {formData.state && formData.city && (
                  <div className="rounded-lg bg-muted p-4">
                    {shippingCost === 0 ? (
                      <p className="flex items-center gap-2 font-medium text-green-600">
                        <Truck className="h-4 w-4" />
                        Frete Grátis para Manaus!
                      </p>
                    ) : (
                      <p className="flex items-center gap-2 text-muted-foreground">
                        <Truck className="h-4 w-4" />
                        Frete: {formatCurrency(shippingCost)}
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={submitting || !formData.state}
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Enviando Pedido...
                </>
              ) : (
                `Finalizar Pedido • ${formatCurrency(total)}`
              )}
            </Button>
          </form>

          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="flex gap-4"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium leading-tight">
                          {item.product.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Tamanho: {item.size} • Qtd: {item.quantity}
                        </p>
                        <p className="text-sm font-medium">
                          {formatCurrency(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-2 border-t border-border pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Frete</span>
                    <span>
                      {formData.state
                        ? shippingCost === 0
                          ? "Grátis"
                          : formatCurrency(shippingCost)
                        : "Calcular"}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 text-lg font-bold">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
