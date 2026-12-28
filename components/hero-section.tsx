"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BookOpen,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent" />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="relative mx-auto mb-6">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary/20 shadow-xl shadow-primary/10 mx-auto">
            <img
              src="/prem.jpeg"
              alt="Prem Chandra Das, full-stack developer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-background border border-primary/20 text-sm font-medium text-primary shadow-lg text-nowrap">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for hire
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight">
          Building <span className="text-primary">scalable web apps</span> and
          agentic AI
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
          Prem Chandra Das, full-stack developer building web apps and AI
          products with React, Next.js, RAG and AI agents.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
          <Button
            size="lg"
            onClick={scrollToProjects}
            title="View my work"
            className="min-w-[180px] text-base h-12"
          >
            View My Work
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={scrollToContact}
            title="Get in touch"
            className="min-w-[180px] text-base h-12 bg-background/50 backdrop-blur-sm"
          >
            Get In Touch
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            title="Download my resume"
            className="min-w-[180px] text-base h-12 bg-background/50 backdrop-blur-sm"
          >
            <a
              href="https://drive.google.com/file/d/1FtszDfno1O-RGylbQDNaKTyks9MdvVOr/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume
              <Download className="h-5 w-5" />
            </a>
          </Button>
        </div>

        <div className="flex gap-4 justify-center items-center pt-8">
          <Link
            href="/blog"
            title="Read my blog"
            className="h-10 px-4 rounded-lg bg-primary/10 hover:bg-primary/20 border border-primary/20 transition-colors flex items-center justify-center gap-2 text-sm font-medium text-primary"
          >
            <BookOpen className="h-4 w-4" />
            Read My Blog
          </Link>
          <a
            href="https://github.com/PremDas43"
            target="_blank"
            rel="noopener noreferrer"
            title="Visit my GitHub profile"
            className="h-10 w-10 rounded-lg bg-muted hover:bg-accent transition-colors flex items-center justify-center"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            title="Visit my LinkedIn profile"
            className="h-10 w-10 rounded-lg bg-muted hover:bg-accent transition-colors flex items-center justify-center"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="mailto:prem@example.com"
            title="Send me an email"
            className="h-10 w-10 rounded-lg bg-muted hover:bg-accent transition-colors flex items-center justify-center"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
