import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"
import { CartDrawer } from "@/components/cart-drawer"
import { TestimonialsSection } from "@/components/testimonials-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { FAQSection } from "@/components/faq-section"
import { StatsSection } from "@/components/stats-section"
import { GallerySection } from "@/components/gallery-section"
import { ProductsGrid } from "@/components/products-grid"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <CartDrawer />

      <main>
        <HeroSection />

        <section id="produtos" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground">
                Coleção
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
                Nossos Produtos
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Peças exclusivas que unem o minimalismo urbano à qualidade premium. 
                Cada item é pensado para quem valoriza autenticidade e estilo.
              </p>
            </div>

            <ProductsGrid />
          </div>
        </section>

        <AboutSection />

        <StatsSection />

        <GallerySection />

        <TestimonialsSection />

        <FAQSection />

        <NewsletterSection />

        <section className="bg-foreground py-16 text-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold md:text-3xl">
              Frete Grátis para Manaus
            </h2>
            <p className="mt-2 text-background/70">
              Entrega grátis para toda a cidade de Manaus, AM. 
              Outras regiões consulte o valor no checkout.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
