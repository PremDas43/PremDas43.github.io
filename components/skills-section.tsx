import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const skillCategories = [
  {
    category: "Frontend Development",
    skills: [
      { name: "React", level: "expert" },
      { name: "Next.js", level: "expert" },
      { name: "TypeScript", level: "expert" },
      { name: "Tailwind CSS", level: "expert" },
    ],
  },
  {
    category: "Backend Development",
    skills: [
      { name: "Node.js", level: "expert" },
      { name: "Express.js", level: "expert" },
      { name: "MongoDB", level: "expert" },
      { name: "PostgreSQL", level: "intermediate" },
    ],
  },
  {
  category: "AI & Agents",
  skills: [
    { name: "RAG Pipelines", level: "intermediate" },
    { name: "LLM APIs", level: "expert" },
    { name: "AI Agents & Tool Calling", level: "intermediate" },
    { name: "Vector Databases", level: "intermediate" },
  ],
},
  {
    category: "Tools & Services",
    skills: [
      { name: "Git & GitHub", level: "expert" },
      { name: "Vercel", level: "expert" },
      { name: "Stripe", level: "intermediate" },
      { name: "REST APIs", level: "expert" },
    ],
  },
];

export function SkillsSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto text-balance">
            Tools I use to build exceptional digital experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card
              key={category.category}
              className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-all"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-semibold mb-6 text-balance">
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between group"
                  >
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">
                      {skill.name}
                    </span>
                    <Badge
                      variant={
                        skill.level === "expert" ? "default" : "secondary"
                      }
                      className="text-xs capitalize"
                    >
                      {skill.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
