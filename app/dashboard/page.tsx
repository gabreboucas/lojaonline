"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, ShoppingBag, Users, DollarSign } from "lucide-react"

export default function DashboardPage() {
  const dashboardStats = [
    {
      title: "Receita Total",
      value: "R$ 45.230",
      change: "+12.5%",
      icon: DollarSign,
      color: "bg-green-500",
    },
    {
      title: "Pedidos",
      value: "284",
      change: "+8.2%",
      icon: ShoppingBag,
      color: "bg-blue-500",
    },
    {
      title: "Clientes",
      value: "2.547",
      change: "+15.3%",
      icon: Users,
      color: "bg-purple-500",
    },
    {
      title: "Crescimento",
      value: "23.8%",
      change: "+4.1%",
      icon: TrendingUp,
      color: "bg-orange-500",
    },
  ]

  const topProducts = [
    { name: "Camiseta Cobra Venom", sales: 156, revenue: "R$ 29.622" },
    { name: "Camiseta Samurai Oni", sales: 142, revenue: "R$ 26.925" },
    { name: "Camiseta Brush S", sales: 98, revenue: "R$ 17.630" },
  ]

  const monthlySales = [
    { month: "Jan", sales: 45000 },
    { month: "Fev", sales: 52000 },
    { month: "Mar", sales: 48000 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard de Vendas</h1>
          <p className="text-muted-foreground">Análise de desempenho em tempo real</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {dashboardStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold mt-2">{stat.value}</p>
                    <p className="text-xs text-green-600 mt-1">{stat.change} vs mês passado</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-8">
          <Card className="lg:col-span-2 p-6">
            <h2 className="text-lg font-bold mb-4">Vendas Mensais</h2>
            <div className="space-y-4">
              {monthlySales.map((month, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="font-medium">{month.month}</span>
                  <div className="flex-1 ml-4 bg-muted rounded-full h-2">
                    <div
                      className="bg-blue-500 h-full rounded-full"
                      style={{ width: `${(month.sales / 52000) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold ml-4">
                    R$ {(month.sales / 1000).toFixed(0)}k
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-bold mb-4">Segmentação</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Camisetas</span>
                <span className="font-semibold">92%</span>
              </div>
              <div className="flex justify-between">
                <span>Acessórios</span>
                <span className="font-semibold">8%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 mt-3">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: "92%" }} />
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="text-lg font-bold mb-4">Produtos Mais Vendidos</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Produto</th>
                  <th className="text-center py-3 px-4">Vendas</th>
                  <th className="text-right py-3 px-4">Receita</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => (
                  <tr key={index} className="border-b hover:bg-muted">
                    <td className="py-3 px-4 font-medium">{product.name}</td>
                    <td className="py-3 px-4 text-center">{product.sales}</td>
                    <td className="py-3 px-4 text-right font-semibold">{product.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}
