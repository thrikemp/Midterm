import { Hero } from "@/components/features/home/Hero";
import { AboutPreview } from "@/components/features/home/AboutPreview";
import { FeaturedProjects } from "@/components/features/home/FeaturedProjects";
import { BlogPreview } from "@/components/features/home/BlogPreview";
import { ConnectSection } from "@/components/features/home/ConnectSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <div className="grid md:grid-cols-2 gap-8 py-12">
        <BlogPreview />
        <ConnectSection />
      </div>
    </>
  );
}
