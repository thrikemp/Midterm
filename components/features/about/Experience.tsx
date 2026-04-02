import { Section } from "@/components/common/Section";

const experiences = [
  {
    title: "Technical Support Engineer",
    company: "Current Employer",
    period: "2023 - Present",
    description: "Providing hardware and software technical support, troubleshooting network and system issues, and assisting end users with resolving technical problems efficiently.",
  },
  {
    title: "IT Intern",
    company: "Tech Solutions Co.",
    period: "2022 - 2023",
    description: "Assisted the IT department with hardware maintenance, software installations, and basic network configuration tasks.",
  },
];

const education = [
  {
    title: "Bachelor of Science in Information Technology",
    institution: "College Undergraduate",
    period: "2019 - 2023",
    description: "Focused on networking, systems administration, and web development fundamentals.",
  },
];

const skills = [
  { name: "Hardware Troubleshooting", level: 90 },
  { name: "Software Troubleshooting", level: 85 },
  { name: "HTML / CSS / JavaScript", level: 70 },
  { name: "Web Development", level: 65 },
  { name: "Network Configuration", level: 75 },
  { name: "React / Next.js", level: 60 },
];

export function Experience() {
  return (
    <Section className="space-y-16">
      {/* Work Experience */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold tracking-tighter">Work Experience</h2>
        <div className="relative border-l border-border ml-3 md:ml-6 space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="ml-6 relative">
              <span className="absolute -left-[1.85rem] top-1 h-3 w-3 rounded-full border border-primary bg-background ring-4 ring-background" />
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-semibold">{exp.title}</h3>
                <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">{exp.period}</span>
              </div>
              <p className="text-primary font-medium mb-2">{exp.company}</p>
              <p className="text-muted-foreground">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold tracking-tighter">Education</h2>
        <div className="relative border-l border-border ml-3 md:ml-6 space-y-8">
          {education.map((edu, index) => (
            <div key={index} className="ml-6 relative">
              <span className="absolute -left-[1.85rem] top-1 h-3 w-3 rounded-full border border-primary bg-background ring-4 ring-background" />
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-semibold">{edu.title}</h3>
                <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">{edu.period}</span>
              </div>
              <p className="text-primary font-medium mb-2">{edu.institution}</p>
              <p className="text-muted-foreground">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold tracking-tighter">Core Skills</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div key={skill.name} className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium text-foreground">{skill.name}</span>
                <span className="text-sm text-muted-foreground">{skill.level}%</span>
              </div>
              <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
