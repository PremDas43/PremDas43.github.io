import { Code2, MessageSquare, Target, TrendingUp } from "lucide-react"

const reasons = [
  {
    icon: Code2,
    title: "Clean & scalable code",
    description: "Built with best practices and long-term maintainability in mind",
  },
  {
    icon: MessageSquare,
    title: "Clear communication",
    description: "Regular updates and transparent progress throughout the project",
  },
  {
    icon: Target,
    title: "Deadline-focused delivery",
    description: "Committed to meeting timelines without compromising quality",
  },
  {
    icon: TrendingUp,
    title: "Long-term product mindset",
    description: "Building solutions that scale and evolve with your business",
  },
]

export function WhyWorkWithMeSection() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Work With Me</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A partnership built on quality, communication, and results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <div key={reason.title} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{reason.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
