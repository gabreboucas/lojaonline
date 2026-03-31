"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageCircle, X, Send, Loader2 } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

const PREDEFINED_RESPONSES: Record<string, string> = {
  oi: "Olá! Bem-vindo à GBs Streetwear 👋 Como posso ajudá-lo hoje?",
  ola: "Olá! Bem-vindo à GBs Streetwear 👋 Como posso ajudá-lo hoje?",
  "bom dia": "Bom dia! Bem-vindo à GBs Streetwear! 🌅 Em que posso ajudá-lo?",
  "boa tarde": "Boa tarde! Bem-vindo à GBs Streetwear! 🌞 Em que posso ajudá-lo?",
  "boa noite": "Boa noite! Bem-vindo à GBs Streetwear! 🌙 Em que posso ajudá-lo?",
  
  produtos: "Temos uma coleção completa de streetwear de qualidade premium! Visite nossa seção de produtos para conferir as últimas tendências. 👕",
  preço: "Nossos preços variam de acordo com o produto. Para informações específicas, visite o catálogo ou consulte um de nossos vendedores.",
  entrega: "Realizamos entregas rápidas e seguras por todo o Brasil. Os prazos de entrega variam conforme sua localização. 📦",
  frete: "O frete será calculado no carrinho de compras com base no seu CEP. Oferecemos várias opções de entrega! 🚚",
  
  pagamento: "Aceitamos diversos meios de pagamento: cartão de crédito, débito, PIX e boleto. Escolha a opção que preferir! 💳",
  pix: "Sim, aceitamos PIX! É uma forma rápida e segura de fazer sua compra. 💚",
  cartão: "Aceitamos todos os principais cartões de crédito e débito. Seus dados são protegidos com segurança de ponta! 🔒",
  
  devolução: "Nossa política de devolução permite devoluções em até 30 dias após a compra. Entre em contato conosco para iniciar o processo. ↩️",
  garantia: "Todos os nossos produtos vêm com garantia de qualidade. Se houver algum problema, entre em contato conosco! ✅",
  
  sobre: "GBs Streetwear é a sua loja oficial de moda urbana minimalista diretamente de Manaus. Oferecemos peças exclusivas com design autêntico! 🎨",
  história: "Somos uma marca de streetwear focada em minimalismo urbano. Cada peça é pensada para expressão de estilo pessoal! 👔",
  
  contato: "Você pode entrar em contato conosco através do email ou pelas redes sociais. Também estou aqui para ajudar! 📧",
  email: "Para dúvidas específicas, envie um email para nossa equipe: contato@gbsstreetwear.com",
  whatsapp: "Você pode nos chamar no WhatsApp para atendimento rápido! 📱",
  
  tamanho: "Para encontrar o tamanho ideal, consulte nossa tabela de medidas nos detalhes de cada produto! 📏",
  medidas: "Cada produto possui um guia de medidas detalhado. Confira na página do produto para garantir o melhor ajuste! 📐",
  
  cupom: "Fique atento às nossas promoções especiais e cupons de desconto! Eles são publicados em nossas redes sociais. 🎉",
  desconto: "Oferecemos promoções sazonais e descontos especiais. Acompanhe nossas redes sociais para não perder nenhuma oferta! 💰",
  promocao: "Temos promoções incríveis! Visite a seção de promoções ou acompanhe nossas redes sociais! 🎊",
  
  rastrear: "Você pode rastrear seu pedido usando o código fornecido no email de confirmação. 📍",
  pedido: "Você pode acompanhar seu pedido no seu dashboard ou usando o código de rastreamento. Verifique seu email! 💌",
  
  ajuda: "Posso ajudá-lo com informações sobre produtos, entregas, pagamentos, devoluções e muito mais! O que você gostaria de saber? 🤝",
}

const KEYWORDS: Record<string, string[]> = {
  oi: ["oi", "ola", "olá", "e aí", "e ai"],
  "bom dia": ["bom dia", "bomdia"],
  "boa tarde": ["boa tarde", "boatarde"],
  "boa noite": ["boa noite", "boanoite"],
  produtos: ["produtos", "coleção", "catálogo", "peças", "itens"],
  preço: ["preço", "preco", "valor", "quanto custa", "caro"],
  entrega: ["entrega", "prazo", "quanto tempo", "quando chegará"],
  frete: ["frete", "envio", "transporte"],
  pagamento: ["pagamento", "como pagar", "formas de pagamento"],
  pix: ["pix", "transferência"],
  cartão: ["cartão", "credito", "crédito", "débito", "debito"],
  devolução: ["devolução", "devolucao", "devolver", "troca"],
  garantia: ["garantia", "defeito", "problemas"],
  sobre: ["sobre", "quem são", "a empresa", "marca"],
  história: ["história", "historia", "origem", "fundação"],
  contato: ["contato", "falar", "suporte", "atendimento"],
  email: ["email", "e-mail", "mensagem"],
  whatsapp: ["whatsapp", "zap", "numero"],
  tamanho: ["tamanho", "tam", "tamanhos", "P", "M", "G", "GG"],
  medidas: ["medidas", "medida", "altura", "largura"],
  cupom: ["cupom", "cupao", "código de desconto"],
  desconto: ["desconto", "promoção", "promocao", "oferta"],
  promocao: ["promoção", "promocao", "black friday", "liquidação"],
  rastrear: ["rastrear", "rastreear", "onde está", "onde esta"],
  pedido: ["pedido", "meu pedido", "meu compra", "minha compra"],
  ajuda: ["ajuda", "help", "dúvida", "duvida", "pergunta"],
}

function findBestMatch(message: string): string {
  const lowerMessage = message.toLowerCase().trim()

  for (const [response, keywords] of Object.entries(KEYWORDS)) {
    if (keywords.some((keyword) => lowerMessage.includes(keyword))) {
      return PREDEFINED_RESPONSES[response] || PREDEFINED_RESPONSES["ajuda"]
    }
  }

  return "Desculpe, não compreendi sua pergunta. 🤔 Posso ajudá-lo com: produtos, preços, entrega, pagamento, devoluções, garantia, ou outras informações sobre a loja."
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Olá! 👋 Bem-vindo à GBs Streetwear! Como posso ajudá-lo hoje?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTimeout(() => {
      if (scrollAreaRef.current) {
        const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
        if (scrollContainer) {
          scrollContainer.scrollTop = scrollContainer.scrollHeight
        }
      }
    }, 0)
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: findBestMatch(inputValue),
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
      setIsLoading(false)
    }, 500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {isOpen && (
        <Card className="mb-4 w-96 shadow-lg">
          <div className="flex flex-col h-[500px]">
            <div className="flex items-center justify-between border-b p-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-t-lg">
              <div className="flex items-center gap-3">
                <video 
                  src="/mascote.mp4" 
                  className="h-8 w-8 rounded-full object-cover"
                  autoPlay
                  loop
                  muted
                />
                <h3 className="font-semibold">GBs Assistant</h3>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-white hover:bg-white/20"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div ref={scrollAreaRef} className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs rounded-lg px-4 py-2 text-sm ${
                        message.sender === "user"
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 text-slate-900"
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 text-slate-900 px-4 py-2 rounded-lg">
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t p-4 space-y-2">
              <Input
                placeholder="Digite sua mensagem..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                className="text-sm"
                disabled={isLoading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="w-full"
                size="sm"
              >
                <Send className="h-4 w-4 mr-2" />
                Enviar
              </Button>
            </div>
          </div>
        </Card>
      )}

      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 rounded-full shadow-lg"
        size="icon"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>
    </div>
  )
}
