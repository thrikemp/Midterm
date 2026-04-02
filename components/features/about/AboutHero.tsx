import { Section } from "@/components/common/Section";
import { Button } from "@/components/ui/button";
import { Download, Mail } from "lucide-react";
import Link from "next/link";

export function AboutHero() {
  return (
    <Section className="grid lg:grid-cols-2 gap-8 items-center">
      <div className="flex flex-col items-center lg:items-start justify-center space-y-8">
        <div className="space-y-4">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest">About Me</p>
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Thrik Dipmi Empic
          </h1>
          <p className="text-lg font-medium text-muted-foreground">
            Technical Support Engineer · Aspiring Web Developer
          </p>
          <p className="max-w-[600px] text-muted-foreground leading-relaxed">
            I&apos;m a Technical Support Engineer with a strong background in hardware &amp; software troubleshooting. Passionate about web development and creating clean, functional, user-friendly websites. I&apos;m currently transitioning into full-time web development and love every step of the journey.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
            <Link href="/resume.pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="mailto:thrik.empic@email.com">
              <Mail className="mr-2 h-4 w-4" />
              Contact Me
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex justify-center items-center">
        <div className="relative w-full max-w-[400px] aspect-square border-2 border-border rounded-2xl bg-muted/20 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full opacity-10 rounded-2xl" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="2" />
            <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="text-muted-foreground text-sm">Photo</span>
        </div>
      </div>
    </Section>
  );
}
