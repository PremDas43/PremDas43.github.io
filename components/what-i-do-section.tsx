import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LayoutDashboard,
  Zap,
  Lock,
  CreditCard,
  Bot,
  Database,
} from "lucide-react";
const services = [
  {
    icon: LayoutDashboard,
    title: "SaaS & Admin Dashboards",
    description:
      "I design and build clean, scalable admin panels and internal tools that help teams manage data efficiently.",
  },
  {
    icon: Bot,
    title: "Agentic AI & Automation",
    description:
      "I build AI agents that use tools, call APIs, and automate multi-step workflows, from support bots to internal assistants.",
  },
  {
    icon: Database,
    title: "RAG & AI Chatbots",
    description:
      "I build retrieval-augmented apps that answer from your own documents and data, with sources and guardrails.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "I improve application speed, API performance, and frontend rendering to deliver smooth user experiences.",
  },
  {
    icon: Lock,
    title: "Authentication & APIs",
    description:
      "I implement secure authentication, role-based access, and reliable REST APIs for production-ready apps.",
  },
  {
    icon: CreditCard,
    title: "Payments & Integrations",
    description:
      "I integrate Stripe, third-party APIs, and automation tools to support real business workflows.",
  },
];

export function WhatIDoSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            What I Do
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto text-balance">
            End-to-end solutions that drive real business outcomes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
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
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
