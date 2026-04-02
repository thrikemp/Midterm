import Link from "next/link";
import { BLOG_POSTS } from "@/constants/blog";
import { Section } from "@/components/common/Section";
import { Badge } from "@/components/ui/badge";

export function BlogLandingContent() {
  return (
    <Section className="min-h-screen space-y-10">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tighter">Blog &amp; Updates</h1>
        <p className="text-muted-foreground max-w-lg">
          Thoughts on web development, technical support, and my journey as an aspiring developer.
        </p>
      </div>

      <div className="space-y-5">
        {BLOG_POSTS.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="block group">
            <article className="flex items-start gap-5 p-5 border border-border rounded-lg hover:border-primary/50 hover:bg-muted/20 transition-all">
              {/* Thumbnail placeholder */}
              <div className="relative shrink-0 w-20 h-16 bg-muted border border-border rounded flex items-center justify-center overflow-hidden">
                <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
                  <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>

              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                  <div className="flex gap-1">
                    {post.category.map((cat) => (
                      <Badge key={cat} variant="secondary" className="text-xs py-0">
                        {cat}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </Section>
  );
}
