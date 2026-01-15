import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Sparkles } from "lucide-react"

const features = ["Click-to-report bugs", "Automatic screenshots & metadata", "Developer dashboard"]

export function CurrentlyBuildingSection() {
  return (
    <section className="py-20 px-4 bg-accent/20">
      <div className="max-w-4xl mx-auto">
        <Card className="border-2 border-primary/20 shadow-xl">
          <CardHeader className="text-center pb-6">
            <div className="inline-flex items-center justify-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">Currently Building</span>
            </div>
            <CardTitle className="text-3xl md:text-4xl mb-4">BugSnap</CardTitle>
            <CardDescription className="text-lg leading-relaxed">
              A visual bug tracking tool for agencies and product teams. Report bugs directly on websites with
              screenshots and browser context.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-base text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
