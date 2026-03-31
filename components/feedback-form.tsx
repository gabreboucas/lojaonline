"use client"

import { useState } from "react"
import { MessageSquare, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function FeedbackForm() {
  const [isOpen, setIsOpen] = useState(false)
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch("https://makeform.ai/webhooks/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rating,
          feedback,
          timestamp: new Date().toISOString(),
          page: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      })

      if (response.ok) {
        setSubmitted(true)
        setTimeout(() => {
          setIsOpen(false)
          setRating(0)
          setFeedback("")
          setSubmitted(false)
        }, 2000)
      }
    } catch (error) {
      console.error("Erro ao enviar feedback:", error)
    }
  }

  return (
    <>
      {/* Botão Flutuante de Feedback */}
      <div className="fixed bottom-4 left-4 z-30">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full h-12 w-12 shadow-lg"
          size="icon"
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <MessageSquare className="h-6 w-6" />
          )}
        </Button>
      </div>

      {/* Modal de Feedback */}
      {isOpen && (
        <Card className="fixed bottom-20 left-4 w-80 shadow-lg z-30">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Seu Feedback</h3>

            {submitted ? (
              <div className="text-center py-4">
                <p className="text-green-600 font-semibold">
                  ✓ Obrigado pelo seu feedback!
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Sua opinião é muito importante para nós
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Rating */}
                <div>
                  <label className="text-sm font-medium block mb-2">
                    Como foi sua experiência?
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        className={`text-2xl transition-transform ${
                          rating >= value ? "scale-125" : "opacity-50"
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                {/* Feedback Text */}
                <div>
                  <label className="text-sm font-medium block mb-2">
                    Mensagem (opcional)
                  </label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Compartilhe sua opinião..."
                    className="w-full p-2 border rounded text-sm resize-none h-20 bg-background"
                    maxLength={200}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {feedback.length}/200
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setIsOpen(false)}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    disabled={rating === 0}
                    className="flex-1"
                  >
                    Enviar
                  </Button>
                </div>
              </form>
            )}
          </div>
        </Card>
      )}
    </>
  )
}
