import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LayoutDashboard, Zap, Lock, CreditCard } from "lucide-react"

const services = [
  {
    icon: LayoutDashboard,
    title: "SaaS & Admin Dashboards",
    description:
      "Build intuitive, data-rich interfaces that help teams make better decisions and manage operations efficiently.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Deliver lightning-fast experiences that improve conversion rates and keep users engaged.",
  },
  {
    icon: Lock,
    title: "Authentication & APIs",
    description: "Implement secure, scalable backend systems with robust authentication and RESTful API design.",
  },
  {
    icon: CreditCard,
    title: "Payments & Integrations",
    description:
      "Seamlessly integrate payment processors and third-party services to extend your product capabilities.",
  },
]

export function WhatIDoSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">What I Do</h2>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto text-balance">
            End-to-end solutions that drive real business outcomes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
                className="transition-all hover:shadow-xl hover:-translate-y-1 group border-border/50 bg-card/50 backdrop-blur-sm"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors text-balance">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">{service.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
