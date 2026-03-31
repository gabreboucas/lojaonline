"use client"

import { Card } from "@/components/ui/card"
import { Play } from "lucide-react"

interface GalleryItem {
  id: string
  title: string
  description: string
  videoUrl: string
  thumbnail: string
}

const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Conhece a GBs?",
    description: "Descubra a história por trás da marca",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
  },
  {
    id: "2",
    title: "Como é feito?",
    description: "Veja o processo de produção",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
  },
  {
    id: "3",
    title: "Estilo e Conforto",
    description: "Camisetas que combinam qualidade e design",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
  },
  {
    id: "4",
    title: "Clientes Falando",
    description: "O que nossos clientes têm a dizer",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
  },
]

export function GallerySection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold md:text-4xl">Galeria Visual</h2>
          <p className="mt-2 text-muted-foreground">Conheça mais sobre a GBs</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {galleryItems.map((item) => (
            <a
              key={item.id}
              href={item.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden rounded-lg"
            >
              <Card className="p-0 border-0 overflow-hidden cursor-pointer">
                <div className="relative aspect-video bg-muted overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition flex items-center justify-center">
                    <Play className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 fill-white transition" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
