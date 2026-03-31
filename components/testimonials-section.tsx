"use client"

import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

interface Testimonial {
  name: string
  role: string
  image: string
  text: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    name: "Ana Silva",
    role: "Influencer Fashion",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
    text: "A qualidade das peças é incrível! Recomendo demais para quem quer estilo com conforto.",
    rating: 5
  },
  {
    name: "Marcus Santos",
    role: "Designer Gráfico",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    text: "Os designs são únicos e criativos. Excelente atendimento também!",
    rating: 5
  },
  {
    name: "Julia Costa",
    role: "Modelo",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Julia",
    text: "Adoro usar para fotos! As camisetas ficam perfeitas. Chegou super rápido em Manaus.",
    rating: 5
  },
  {
    name: "Pedro Oliveira",
    role: "Produtor de Conteúdo",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro",
    text: "Melhor custo-benefício que achei. Material durável e design impecável.",
    rating: 5
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold md:text-4xl">O que dizem sobre nós</h2>
          <p className="mt-2 text-muted-foreground">Depoimentos reais de clientes satisfeitos</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 flex flex-col">
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm flex-grow mb-4">{testimonial.text}</p>
              <div className="flex items-center gap-3">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
