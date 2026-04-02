"use client";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Section } from "@/components/common/Section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }).max(500, { message: "Message must be at most 500 characters." }),
});

type FormData = z.infer<typeof formSchema>;

export function ContactForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (data: FormData) => {
    console.log("Form submitted:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success("Message sent successfully!");
    form.reset();
  };

  return (
    <Section className="min-h-screen">
      <div className="grid lg:grid-cols-2 lg:gap-24 gap-12 items-start">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">Let&apos;s Work Together</h1>
            <p className="text-muted-foreground md:text-lg/relaxed max-w-md">
              Have a project in mind, a technical issue to solve, or just want to connect? Feel free to reach out!
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: Mail, label: "Email", value: "thrik.empic@gmail.com", href: "mailto:thrik.empic@email.com" },
              { icon: Linkedin, label: "LinkedIn", value: "/in/thrikempic", href: "https://linkedin.com/in/thrikempic" },
              { icon: Github, label: "GitHub", value: "/thrik-empic", href: "https://github.com/thrik-empic" },
            ].map(({ icon: Icon, label, value, href }) => (
              <Link key={label} href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer">
                <div className="flex items-center gap-3 group">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{label}</p>
                    <p className="text-muted-foreground text-sm group-hover:text-primary transition-colors">{value}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Send a Message</CardTitle>
            <CardDescription>Fill out the form below and I&apos;ll get back to you as soon as possible.</CardDescription>
          </CardHeader>
          <CardContent>
            <form id="contact-form" onSubmit={form.handleSubmit(onSubmit)}>
              <FieldGroup>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Controller
                    name="name"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="name">Name</FieldLabel>
                        <Input {...field} id="name" aria-invalid={fieldState.invalid} placeholder="Thrik Dipmi" autoComplete="name" />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />
                  <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="email">Email</FieldLabel>
                        <Input {...field} id="email" type="email" aria-invalid={fieldState.invalid} placeholder="you@example.com" autoComplete="email" />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />
                </div>
                <Controller
                  name="subject"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="subject">Subject</FieldLabel>
                      <Input {...field} id="subject" aria-invalid={fieldState.invalid} placeholder="Project Inquiry" />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />
                <Controller
                  name="message"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="message">Message</FieldLabel>
                      <InputGroup>
                        <InputGroupTextarea
                          {...field}
                          id="message"
                          placeholder="Tell me about your project or inquiry..."
                          rows={5}
                          className="min-h-24 resize-none"
                          aria-invalid={fieldState.invalid}
                        />
                        <InputGroupAddon align="block-end">
                          <InputGroupText className="tabular-nums">
                            {field.value.length}/500 characters
                          </InputGroupText>
                        </InputGroupAddon>
                      </InputGroup>
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />
              </FieldGroup>
            </form>
          </CardContent>
          <CardFooter>
            <Button type="submit" form="contact-form" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg" disabled={form.formState.isSubmitting}>
              <Send className="mr-2 h-4 w-4" />
              {form.formState.isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </Section>
  );
}
