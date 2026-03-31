"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-foreground text-background">
      {/* Minimal geometric pattern background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 border border-background rounded-full" />
        <div className="absolute bottom-10 left-10 w-64 h-64 border border-background" />
        <div className="absolute top-1/2 right-1/3 w-32 h-32 border border-background rotate-45" />
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-widest uppercase text-background/70">
              Streetwear • Manaus
            </p>
            <h1 className="mt-4 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl">
              <img 
                src="/logo.png" 
                alt="GBs Logo" 
                className="h-32 w-32 md:h-40 md:w-40 lg:h-48 lg:w-48 mb-4 bg-background/20 p-2 rounded-lg"
              />
              <span className="block text-background/80">STREET</span>
            </h1>
            <p className="mt-6 text-lg text-background/70 leading-relaxed max-w-lg">
              Vista a sua essência. Minimalismo urbano que redefine seu estilo. 
              Peças exclusivas com design autêntico direto de Manaus.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="#produtos">
                <Button 
                  size="lg" 
                  className="bg-background text-foreground hover:bg-background/90 gap-2"
                >
                  Ver Coleção
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#sobre">
                <Button 
                  size="lg" 
                  variant="ghost" 
                  className="text-background/80 hover:text-background hover:bg-transparent underline underline-offset-4 decoration-background/40 hover:decoration-background"
                >
                  Sobre a Marca
                </Button>
              </Link>
            </div>
          </div>

          {/* Mascote */}
          <div className="hidden md:flex justify-center items-center">
            <div className="relative w-72 h-72 rounded-full bg-background/10 border-2 border-background/20 flex items-center justify-center overflow-hidden">
              <video 
                src="/mascote.mp4" 
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
