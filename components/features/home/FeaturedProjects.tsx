import Link from "next/link";
import { Section } from "@/components/common/Section";
import { PROJECTS } from "@/constants/project";
import { ExternalLink, Github } from "lucide-react";

export function FeaturedProjects() {
  const featured = PROJECTS.slice(0, 3);

  return (
    <Section className="py-12 border-t border-border">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-foreground">Featured Projects</h2>
        <Link
          href="/projects"
          className="text-sm text-primary hover:underline flex items-center gap-1"
        >
          View All →
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((project, index) => (
          <div
            key={index}
            className="border border-border rounded-lg overflow-hidden bg-card hover:border-primary/50 transition-colors group"
          >
            {/* Wireframe image placeholder */}
            <div className="relative aspect-video bg-muted flex items-center justify-center border-b border-border">
              <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
                <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" />
                <rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <span className="text-xs text-muted-foreground mt-1 block">{project.category}</span>

              <div className="flex gap-2 mt-4">
                <Link
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </Link>
                <Link
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Demo
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
