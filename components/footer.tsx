import Link from "next/link"
import { Instagram, MapPin, Phone } from "lucide-react"
import { MakeFormBlock } from "@/components/makeform-block"

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        {/* MakeForm Section */}
        <div className="mb-12 pb-12 border-b border-background/20">
          <h3 className="text-2xl font-bold mb-6 text-center">Entre em Contato Conosco</h3>
          <MakeFormBlock />
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-2xl font-black tracking-tighter">GBs</h3>
            <p className="mt-2 text-sm text-background/70">
              Street • Manaus • Vieiralves
            </p>
            <p className="mt-4 text-sm text-background/70">
              Vista a sua essência. Minimalismo urbano que redefine seu estilo.
            </p>
          </div>

          <div>
            <h4 className="font-semibold">Contato</h4>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-background/70">
                <MapPin className="h-4 w-4" />
                <span>Vieiralves, Manaus - AM</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-background/70">
                <Phone className="h-4 w-4" />
                <span>(92) 99167-7048</span>
              </div>
              <a
                href="https://instagram.com/gbstoree"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-background/70 transition-colors hover:text-background"
              >
                <Instagram className="h-4 w-4" />
                <span>@gbstoree</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Links</h4>
            <div className="mt-4 flex flex-col gap-3">
              <Link
                href="/"
                className="text-sm text-background/70 transition-colors hover:text-background"
              >
                Início
              </Link>
              <Link
                href="/#produtos"
                className="text-sm text-background/70 transition-colors hover:text-background"
              >
                Produtos
              </Link>
              <Link
                href="/#sobre"
                className="text-sm text-background/70 transition-colors hover:text-background"
              >
                Sobre
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-background/20 pt-8 text-center text-sm text-background/50">
          <p>© {new Date().getFullYear()} GBs Streetwear. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
