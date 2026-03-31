"use client"

import { useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface FAQ {
  id: string
  question: string
  answer: string
}

const faqs: FAQ[] = [
  {
    id: "1",
    question: "Qual é o prazo de entrega?",
    answer:
      "Para Manaus, a entrega é grátis e leva de 3 a 5 dias úteis. Para outras regiões, consulte o valor no checkout. O prazo pode variar de 7 a 15 dias úteis.",
  },
  {
    id: "2",
    question: "Como funciona a troca ou devolução?",
    answer:
      "Você tem 7 dias após o recebimento para solicitar troca ou devolução. Entre em contato com nosso support via WhatsApp ou email.",
  },
  {
    id: "3",
    question: "As peças desbotam com o tempo?",
    answer:
      "Nossas peças são feitas com corantes de alta qualidade. Recomendamos lavar com água fria e secar à sombra para manter a cor por mais tempo.",
  },
  {
    id: "4",
    question: "Qual é o melhor tamanho para mim?",
    answer:
      "Temos as medidas em nossa tabela de tamanhos. Geralmente: P (até 60kg), M (60-75kg), G (75-90kg), GG (acima de 90kg). Para dúvidas, entre em contato!",
  },
  {
    id: "5",
    question: "Vocês fazem camisetas personalizadas?",
    answer:
      "Sim! Para pedidos em lote de personalizadas, entre em contato via WhatsApp ou email com seu orçamento e quantidade desejada.",
  },
  {
    id: "6",
    question: "Qual é a composição do material?",
    answer:
      "Todas as nossas peças são 100% algodão premium. Somos comprometidos com sustentabilidade e qualidade.",
  },
  {
    id: "7",
    question: "Fazem envio para o exterior?",
    answer:
      "Atualmente, enviamos apenas para o Brasil. Estamos trabalhando para expandir a entrega internacional em breve!",
  },
  {
    id: "8",
    question: "Como faço para rastrear meu pedido?",
    answer:
      "Você receberá um código de rastreamento via email assim que o pedido for despachado. Use esse código no site dos Correios.",
  },
]

export function FAQSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold md:text-4xl">Perguntas Frequentes</h2>
          <p className="mt-2 text-muted-foreground">Dúvidas comuns respondidas</p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger className="text-left font-semibold">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
