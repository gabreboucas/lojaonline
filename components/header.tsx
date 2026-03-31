"use client"

import Link from "next/link"
import { ShoppingBag, Menu, X } from "lucide-react"
import { useStore } from "@/lib/store-context"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"

export function Header() {
  const { cartCount, setIsCartOpen } = useStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="GBs Logo" 
            className="h-10 w-10"
          />
          <span className="hidden text-sm font-medium tracking-widest text-muted-foreground sm:inline">
            STREETWEAR
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className="text-sm font-medium transition-colors hover:text-foreground/80"
          >
            Início
          </Link>
          <Link
            href="/#produtos"
            className="text-sm font-medium transition-colors hover:text-foreground/80"
          >
            Produtos
          </Link>
          <Link
            href="/#sobre"
            className="text-sm font-medium transition-colors hover:text-foreground/80"
          >
            Sobre
          </Link>
          <Link
            href="/dashboard"
            className="text-sm font-medium transition-colors hover:text-foreground/80"
          >
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => setIsCartOpen(true)}
            aria-label="Abrir carrinho"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background">
                {cartCount}
              </span>
            )}
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetHeader className="sr-only">
                <SheetTitle>Menu de Navegacao</SheetTitle>
                <SheetDescription>Links de navegacao do site</SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-6 pt-8">
                <Link
                  href="/"
                  className="text-lg font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Início
                </Link>
                <Link
                  href="/#produtos"
                  className="text-lg font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Produtos
                </Link>
                <Link
                  href="/#sobre"
                  className="text-lg font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sobre
                </Link>
                <Link
                  href="/dashboard"
                  className="text-lg font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
