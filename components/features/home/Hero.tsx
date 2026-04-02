import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/common/Section";

export function Hero() {
  return (
    <Section className="relative overflow-hidden bg-background border-b border-border py-16 md:py-24 -mx-6 px-6">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-2xl">
        <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
          Hello, I&apos;m
        </p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-foreground leading-tight mb-4">
          Thrik Dipmi Empic
        </h1>
        <p className="text-lg text-muted-foreground mb-3">
          <span className="text-foreground font-medium">Technical Support Engineer</span>
          {" · "}
          <span>Aspiring Web Developer</span>
        </p>
        <p className="text-muted-foreground mb-8 max-w-lg">
          I love building web solutions &amp; solving technical problems.
        </p>

        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group" asChild>
          <Link href="/projects">
            View Projects +
          </Link>
        </Button>
      </div>

      {/* Decorative image placeholder (wireframe box) */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center w-52 h-44 border-2 border-border rounded-lg bg-muted/20">
        <div className="w-full h-full relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full border border-border/50 rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground text-xs">Photo</span>
            </div>
          </div>
          {/* X lines like wireframe */}
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1"/>
            <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1"/>
          </svg>
        </div>
      </div>
    </Section>
  );
}
