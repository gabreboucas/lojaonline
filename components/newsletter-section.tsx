"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Mail, Check } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section className="py-16 bg-foreground text-background">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="p-8 bg-background border-none">
          <div className="text-center mb-6">
            <Mail className="w-12 h-12 mx-auto mb-3 text-foreground" />
            <h2 className="text-2xl font-bold text-foreground">Receba 10% OFF</h2>
            <p className="text-muted-foreground mt-2">
              Inscreva-se na nossa newsletter e ganhe um cupom exclusivo + novidades em primeira mão!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1"
            />
            <Button type="submit" className="bg-foreground text-background hover:bg-foreground/90">
              {submitted ? <Check size={20} /> : "Enviar"}
            </Button>
          </form>

          {submitted && (
            <p className="text-center text-sm text-green-600 mt-3">
              ✓ Sucesso! Confira seu email para o cupom exclusive.
            </p>
          )}
        </Card>
      </div>
    </section>
  )
}
