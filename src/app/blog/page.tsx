import Link from "next/link";
import { getAllBlogPosts } from "@/content/blog-posts";

export const metadata = {
  title: "Blog | Horizon Heights Productions",
  description:
    "Real estate marketing insights, industry trends, and tips for agents from Horizon Heights Productions in Marietta, Ohio.",
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-5xl px-6 py-6 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            Horizon Heights
          </Link>
          <nav className="flex gap-6 text-sm text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link
              href="/blog"
              className="text-white font-medium"
            >
              Blog
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Blog</h1>
        <p className="mt-4 text-lg text-zinc-400 max-w-2xl">
          Real estate marketing insights, industry trends, and tips to help
          agents win more listings and close faster.
        </p>
      </section>

      {/* Posts Grid */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition-all hover:border-orange-500/50 hover:bg-zinc-900/80"
            >
              <div className="text-xs font-medium text-orange-400 uppercase tracking-wider">
                {post.category}
              </div>
              <h2 className="mt-3 text-lg font-semibold leading-snug group-hover:text-orange-300 transition-colors">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-400 line-clamp-3">
                {post.description}
              </p>
              <div className="mt-4 flex items-center gap-3 text-xs text-zinc-500">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
                <span>&middot;</span>
                <span>{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8">
        <div className="mx-auto max-w-5xl px-6 text-center text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} Horizon Heights Productions.
          Marietta, Ohio.
        </div>
      </footer>
    </div>
  );
}
