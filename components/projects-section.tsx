import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, TrendingUp } from "lucide-react";

const projects = [
  {
    title: "LinkLaunch",
    subtitle: "AI Resume & Job Platform",
    description:
      "An AI-powered platform to build ATS-friendly resumes, generate cover letters, and apply for jobs seamlessly.",
    problem:
      "Job seekers struggle to create ATS-optimized resumes, write effective cover letters, and manage job applications in one place.",
    solution:
      "Built a full-stack web app with authentication and payment integration where users can create resumes using AI, generate cover letters, and apply for jobs—all in a single platform.",
    impact: "Build resumes, apply jobs with AI",
    metrics: "ATS-optimized resumes | Integrated payments",
    techStack: ["Next.js", "Node.js", "MongoDB", "AI APIs", "Payment Gateway"],
    liveUrl: "https://linklaunch.sdssoftltd.co.uk/",
    githubUrl: "",
  },
  {
    title: "Knowora AI",
    subtitle: "Open-Source RAG Knowledge App",
    description:
      "An open-source RAG app that lets you chat with your own documents and get accurate, source-backed answers.",
    problem:
      "Teams keep knowledge scattered across PDFs and docs, and generic chatbots hallucinate answers without citing sources.",
    solution:
      "Built a retrieval-augmented generation pipeline: documents are chunked, embedded, stored in a vector database, and retrieved as context so the LLM answers with citations.",
    impact: "Chat with your documents",
    metrics: "Open source | Source-backed answers",
    techStack: ["Next.js", "TypeScript", "RAG", "Vector DB", "LLM APIs"],
    liveUrl: "https://knowora-ai-fullstack.vercel.app/",
    githubUrl: "https://github.com/PremDas43/Knowora-AI",
  },
  {
    title: "Diagram Offline Tool",
    subtitle: "Offline Diagram Editor",
    description:
      "A fast, privacy-first diagram editor that works offline after initial load with JSON import/export support.",
    problem:
      "Most diagram tools require internet, login, and store user data on servers, making them slow, privacy-invasive, and unusable offline.",
    solution:
      "Built a lightweight diagram editor using Next.js that works entirely in the browser after the first load. No login, no database. Users can create diagrams, export them as JSON, and re-import them on any device for seamless editing.",
    impact: "Offline diagrams with full privacy",
    metrics: "100% offline usability | Zero backend dependency",
    techStack: ["Next.js", "TypeScript", "Canvas/SVG", "Tailwind CSS"],
    liveUrl: "https://diagram-offline-tool.vercel.app",
    githubUrl: "https://github.com/PremDas43/diagram-offline-tool",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto text-balance">
            Real-world solutions delivering measurable business impact
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="flex flex-col pt-0 transition-all hover:shadow-xl hover:-translate-y-1 group border-border/50 bg-card/50 backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-2 w-full bg-gradient-to-r from-primary via-accent to-primary rounded-t-lg" />

              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-9 w-9 rounded-lg bg-muted hover:bg-accent transition-colors flex items-center justify-center"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    <a
                      href={project.liveUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 w-9 rounded-lg bg-muted hover:bg-accent transition-colors flex items-center justify-center"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <CardTitle className="text-2xl mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  {project.subtitle}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col gap-6">
                <p className="text-sm leading-relaxed">{project.description}</p>

                <div className="flex items-center justify-between p-4 rounded-lg bg-primary/5 border border-primary/10">
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      {project.impact}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {project.metrics}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-3 text-foreground">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs px-2.5 py-1"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button
                  asChild
                  className="w-full mt-auto group-hover:bg-primary/90 transition-colors"
                >
                  <a
                    href={project.liveUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))} 
        </div>
      </div>
    </section>
  );
}
