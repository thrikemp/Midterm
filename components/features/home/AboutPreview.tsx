import Link from "next/link";
import { Section } from "@/components/common/Section";
import { Button } from "@/components/ui/button";

const skills = [
  { name: "Hardware Troubleshooting", level: 90 },
  { name: "Software Troubleshooting", level: 85 },
  { name: "HTML / CSS / JavaScript", level: 70 },
  { name: "Web Development", level: 65 },
];

export function AboutPreview() {
  return (
    <Section className="py-12 md:py-16">
      <div className="grid md:grid-cols-2 gap-12">
        {/* About Me */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">About Me</h2>
          <p className="text-muted-foreground leading-relaxed">
            I&apos;m a Technical Support Engineer with a strong background in hardware &amp; software troubleshooting. Passionate about web development and creating clean, functional, user-friendly websites.
          </p>
          <Button variant="outline" size="sm" asChild>
            <Link href="/about">Read More</Link>
          </Button>
        </div>

        {/* Core Skills */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Core Skills</h2>
          <div className="space-y-4">
            {skills.map((skill) => (
              <div key={skill.name} className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-foreground">{skill.name}</span>
                  <span className="text-sm text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Education & Experience row */}
      <div className="grid md:grid-cols-2 gap-8 mt-12 pt-12 border-t border-border">
        {/* Education */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-primary">🎓</span>
            <h3 className="text-lg font-semibold text-foreground">Education</h3>
          </div>
          <div className="flex items-start gap-3">
            <div className="mt-1.5 h-2.5 w-2.5 rounded-full bg-primary shrink-0" />
            <div>
              <p className="font-medium text-foreground text-sm">Bachelor of Science in Information Technology</p>
              <p className="text-xs text-muted-foreground mt-0.5">College Undergraduate — 2019 - 2023</p>
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-primary">💼</span>
            <h3 className="text-lg font-semibold text-foreground">Experience</h3>
          </div>
          <div className="flex items-start gap-3">
            <div className="mt-1.5 h-2.5 w-2.5 rounded-full bg-primary shrink-0" />
            <div>
              <p className="font-medium text-foreground text-sm">Technical Support Engineer</p>
              <p className="text-xs text-muted-foreground mt-0.5">Current Employer — 2023 - Present</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
