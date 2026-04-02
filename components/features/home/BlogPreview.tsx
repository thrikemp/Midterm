import Link from "next/link";
import { BLOG_POSTS } from "@/constants/blog";

export function BlogPreview() {
  return (
    <div className="py-12 border-t border-border">
      <h2 className="text-2xl font-bold text-foreground mb-6">Blog &amp; Updates</h2>
      <div className="space-y-4">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="flex items-start gap-4 group"
          >
            {/* Wireframe image thumbnail */}
            <div className="relative shrink-0 w-14 h-12 bg-muted border border-border rounded flex items-center justify-center overflow-hidden">
              <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
                <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors leading-snug">
                {post.title}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{post.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
