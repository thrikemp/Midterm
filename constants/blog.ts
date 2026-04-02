export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string[];
  date: string;
  author: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "getting-started-with-web-development",
    title: "Getting Started with Web Development",
    excerpt: "A beginner's guide to web development — from HTML basics to building your first website.",
    content: "Web development is one of the most in-demand skills today. Starting with HTML and CSS, you can build the foundation of any website. From there, learning JavaScript opens up interactivity and dynamic content.",
    category: ["tech", "web"],
    date: "Mar 20, 2024",
    author: "Thrik Dipmi Empic",
  },
  {
    id: "2",
    slug: "common-tech-support-issues-and-fixes",
    title: "Common Tech Support Issues & Fixes",
    excerpt: "The most frequent hardware and software issues I encounter — and how to resolve them quickly.",
    content: "In my role as a Technical Support Engineer, I've seen the same issues come up over and over again. From network connectivity problems to driver conflicts, most issues have straightforward solutions once you know where to look.",
    category: ["tech", "support"],
    date: "Feb 12, 2024",
    author: "Thrik Dipmi Empic",
  },
  {
    id: "3",
    slug: "my-journey-to-becoming-a-web-developer",
    title: "My Journey to Becoming a Web Developer",
    excerpt: "How I transitioned from technical support to aspiring web developer — the challenges and lessons learned.",
    content: "My journey into web development started out of curiosity. After years in technical support, I wanted to build the things I was supporting. I started with free resources online, practiced every day, and slowly built up my skills in HTML, CSS, JavaScript, and eventually React and Next.js.",
    category: ["life", "web"],
    date: "Jan 05, 2024",
    author: "Thrik Dipmi Empic",
  },
];
