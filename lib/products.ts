import type { Product } from "./store-context"

export const products: Product[] = [
  {
    id: "brush-s-tee",
    name: "Camiseta Brush S",
    price: 179.90,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_p2pv48p2pv48p2pv-5Cr6Y2da8NUO8wh1QkY5QhOLRiGiBb.png",
    description: "Camiseta exclusiva com design Brush S. Edição limitada com acabamento premium. 100% algodão.",
    sizes: ["P", "M", "G", "GG"],
    category: "camisetas",
    rating: 4.8,
    reviewCount: 45,
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    reviews: [
      { id: "1", author: "João Silva", rating: 5, comment: "Excelente qualidade, super recomendo!", date: "2026-03-20" },
      { id: "2", author: "Maria Santos", rating: 5, comment: "Perfeita! Chegou rápido e bem embalada.", date: "2026-03-18" },
    ]
  },
  {
    id: "samurai-oni",
    name: "Camiseta Samurai Oni",
    price: 189.90,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%2020%20de%20mar.%20de%202026%2C%2020_08_57-hhaetj7wdRiPVVH6gMthuStSovTucr.png",
    description: "Camiseta cinza estonada com estampa exclusiva Samurai Oni. Arte detalhada com espadas cruzadas e máscara hannya. 100% algodão premium, corte oversized.",
    sizes: ["P", "M", "G", "GG"],
    category: "camisetas",
    rating: 4.9,
    reviewCount: 62,
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    reviews: [
      { id: "1", author: "Carlos Mendes", rating: 5, comment: "Design impressionante!", date: "2026-03-19" },
    ]
  },
  {
    id: "gbs-dynamic-white",
    name: "Camiseta GBs Dynamic",
    price: 149.90,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%2020%20de%20mar.%20de%202026%2C%2020_14_03-UmCWomNuvsPR9ds993kqSO8EqX470T.png",
    description: "Camiseta branca com logo GBs em estilo dinâmico. Design clean e moderno com acabamento premium. 100% algodão.",
    sizes: ["P", "M", "G", "GG"],
    category: "camisetas",
    rating: 4.6,
    reviewCount: 38,
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    reviews: []
  },
  {
    id: "gbs-mini-logo-black",
    name: "Camiseta GBs Mini Logo",
    price: 129.90,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Camisetas%20streetwear%20da%20GBs%20excelentes-Q8phKy1PjpukAVjUENloYvNLKj7DgX.png",
    description: "Camiseta preta minimalista com logo GBs pequeno no peito. Estilo discreto e elegante. 100% algodão premium.",
    sizes: ["P", "M", "G", "GG"],
    category: "camisetas",
    rating: 4.7,
    reviewCount: 51,
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    reviews: []
  },
  {
    id: "gbs-signature-white",
    name: "Camiseta GBs Signature",
    price: 139.90,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%2020%20de%20mar.%20de%202026%2C%2020_01_44-jX6JiAcqcfpds7J7wwOTS9R4u0jHsQ.png",
    description: "Camiseta branca com logo GBs cursivo no peito. Design minimalista e versátil. 100% algodão premium.",
    sizes: ["P", "M", "G", "GG"],
    category: "camisetas",
    rating: 4.5,
    reviewCount: 29,
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    reviews: []
  },
  {
    id: "pantera-negra",
    name: "Camiseta Pantera Negra",
    price: 169.90,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%2020%20de%20mar.%20de%202026%2C%2020_14_15-HXRT9Ba1piEWtYQILKoRnxc3HnkbHn.png",
    description: "Camiseta branca com estampa exclusiva Pantera Negra. Arte agressiva e marcante com logo GBs. 100% algodão premium, corte oversized.",
    sizes: ["P", "M", "G", "GG"],
    category: "camisetas",
    rating: 4.8,
    reviewCount: 55,
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    reviews: []
  },
  {
    id: "cobra-venom",
    name: "Camiseta Cobra Venom",
    price: 189.90,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%2020%20de%20mar.%20de%202026%2C%2019_58_36-TaI2dkrTDBed6D2K0K8PShTA6kgqhY.png",
    description: "Camiseta preta com estampa de serpente detalhada. Design impactante com cobra enrolada e logo GBs. 100% algodão premium, corte oversized.",
    sizes: ["P", "M", "G", "GG"],
    category: "camisetas",
    rating: 4.9,
    reviewCount: 70,
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    reviews: []
  }
]

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}
