"use client"

import { Star } from "lucide-react"
import { Card } from "@/components/ui/card"

interface ReviewsProps {
  rating: number
  reviewCount: number
  reviews: Array<{
    id: string
    author: string
    rating: number
    comment: string
    date: string
  }>
}

export function ProductReviews({ rating, reviewCount, reviews }: ReviewsProps) {
  const renderStars = (rate: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < Math.floor(rate) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold">{rating.toFixed(1)}</span>
            <div>{renderStars(rating)}</div>
          </div>
          <p className="text-sm text-muted-foreground">Based on {reviewCount} reviews</p>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <Card key={review.id} className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold">{review.author}</p>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
              </div>
              <div className="mb-2">{renderStars(review.rating)}</div>
              <p className="text-sm">{review.comment}</p>
            </Card>
          ))
        ) : (
          <p className="text-muted-foreground">Sem avaliações ainda. Seja o primeiro!</p>
        )}
      </div>
    </div>
  )
}
