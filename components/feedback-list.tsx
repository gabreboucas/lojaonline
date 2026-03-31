"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

interface Feedback {
  id: string
  rating: number
  feedback: string
  timestamp: string
}

export function FeedbackList() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([
    {
      id: "1",
      rating: 5,
      feedback: "Adorei os produtos! Qualidade excelente e entrega rápida.",
      timestamp: new Date(Date.now() - 86400000).toLocaleDateString("pt-BR"),
    },
    {
      id: "2",
      rating: 5,
      feedback: "GBS Streetwear é referência em moda urbana. Recomendo!",
      timestamp: new Date(Date.now() - 172800000).toLocaleDateString("pt-BR"),
    },
    {
      id: "3",
      rating: 4,
      feedback: "Ótimas peças, design minimalista perfeito.",
      timestamp: new Date(Date.now() - 259200000).toLocaleDateString("pt-BR"),
    },
    {
      id: "4",
      rating: 5,
      feedback: "Melhor compra que fiz esse ano. Muito bom mesmo!",
      timestamp: new Date(Date.now() - 345600000).toLocaleDateString("pt-BR"),
    },
  ])

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold">O que nossos clientes dizem</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {feedbacks.map((item) => (
          <Card key={item.id} className="p-4">
            <div className="flex justify-between items-start mb-2">
              <div>{renderStars(item.rating)}</div>
              <span className="text-xs text-muted-foreground">{item.timestamp}</span>
            </div>
            <p className="text-sm text-foreground">{item.feedback}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
