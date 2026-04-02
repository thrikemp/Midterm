import Link from "next/link";
import { Mail, Linkedin, Github } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "thrik.empic@email.com",
    href: "mailto:thrik.empic@email.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "/in/thrikempic",
    href: "https://linkedin.com/in/thrikempic",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "/thrik-empic",
    href: "https://github.com/thrik-empic",
  },
];

export function ConnectSection() {
  return (
    <div className="py-12 border-t border-border">
      <h2 className="text-2xl font-bold text-foreground mb-6">Let&apos;s Connect</h2>
      <div className="space-y-5">
        {contactLinks.map(({ icon: Icon, label, value, href }) => (
          <Link
            key={label}
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
            className="flex items-start gap-3 group"
          >
            <div className="mt-0.5 h-8 w-8 rounded-md border border-border flex items-center justify-center shrink-0 bg-muted group-hover:border-primary/50 group-hover:bg-primary/5 transition-colors">
              <Icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{label}</p>
              <p className="text-xs text-muted-foreground group-hover:text-primary transition-colors">{value}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
