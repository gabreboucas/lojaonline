import Image from "next/image"
import { Shirt, Truck, Award } from "lucide-react"

export function AboutSection() {
  return (
    <section id="sobre" className="bg-muted py-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground">
              Sobre a GBs
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              O Essencial Urbano
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Nascida da paixão pelo estilo de vida urbano e na estética minimalista 
              contemporânea. Mais que roupa — uma marca que transcende o vestuário para 
              representar uma atitude única.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Inspirados pela cidade, criamos linhas limpas, formas geométricas e 
              o poder do contraste preto e branco. Peças que se destacam pela 
              simplicidade elegante e pela qualidade premium dos materiais.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background">
                  <Shirt className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-semibold">Qualidade Premium</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  100% algodão de alta qualidade
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background">
                  <Truck className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-semibold">Frete Grátis</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Para Manaus, AM
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-semibold">Design Exclusivo</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Estampas únicas e autênticas
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_c3lvvwc3lvvwc3lv%20%281%29-vfokoWs30IGtI1y0fTnF78Iu5SSRQZ.png"
                alt="GBs Shopping Bag"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg mt-8">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_1m3fep1m3fep1m3f-Ijot3LPXfbFnKzqs21jMJqXdlo7207.png"
                alt="GBs Packaging"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
