import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { StoreProvider } from '@/lib/store-context'
import { ChatBot } from '@/components/chatbot'
import { CartDrawer } from '@/components/cart-drawer'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'GBs Streetwear | Loja Oficial',
  description: 'Vista a sua essência. Minimalismo urbano que redefine seu estilo. Peças exclusivas de streetwear direto de Manaus.',
  keywords: ['streetwear', 'moda', 'manaus', 'gbs', 'camisetas', 'urban'],
  openGraph: {
    title: 'GBs Streetwear',
    description: 'O essencial urbano. Peças exclusivas com design autêntico.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        <StoreProvider>
          {children}
          <CartDrawer />
          <ChatBot />
        </StoreProvider>
        <Analytics />
      </body>
    </html>
  )
}
