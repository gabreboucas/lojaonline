"use client"

import { Users, Package, Truck, Award } from "lucide-react"
import { Card } from "@/components/ui/card"

const stats = [
  {
    icon: Users,
    label: "Clientes Satisfeitos",
    value: "2.500+",
    color: "bg-blue-500",
  },
  {
    icon: Package,
    label: "Produtos Vendidos",
    value: "15.000+",
    color: "bg-purple-500",
  },
  {
    icon: Truck,
    label: "Entregas Realizadas",
    value: "14.200+",
    color: "bg-green-500",
  },
  {
    icon: Award,
    label: "Avaliação Média",
    value: "4.8/5",
    color: "bg-yellow-500",
  },
]

export function StatsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold md:text-4xl">Nossa Jornada</h2>
          <p className="mt-2 text-muted-foreground">Números que falam por si</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="p-6 text-center">
                <div
                  className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 p-6 bg-muted rounded-lg border">
          <h3 className="text-xl font-bold mb-3">Sobre a GBs</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            A GBs é uma marca de streetwear nascida em Manaus com objetivo de trazer autenticidade,
            qualidade e estilo urbano para quem valoriza a arte. Desde 2024, somos comprometidos
            com entregar camisetas premium que unem design criativo com conforto. Cada peça é produzida
            respeitando os padrões de qualidade internacional e sustentabilidade.
          </p>
        </div>
      </div>
    </section>
  )
}
