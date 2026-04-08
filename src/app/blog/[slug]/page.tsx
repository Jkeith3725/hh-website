import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost, getAllBlogPosts } from "@/content/blog-posts";

export async function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Horizon Heights Productions`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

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
              className="hover:text-white transition-colors"
            >
              Blog
            </Link>
          </nav>
        </div>
      </header>

      {/* Article */}
      <article className="mx-auto max-w-3xl px-6 pt-16 pb-24">
        {/* Meta */}
        <div className="mb-8">
          <div className="text-sm font-medium text-orange-400 uppercase tracking-wider">
            {post.category}
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-tight">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-zinc-400">
            <span>{post.author}</span>
            <span>&middot;</span>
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
        </div>

        {/*
          Content is from static TypeScript source files we control,
          not from user input or external sources. Safe to render as HTML.
        */}
        <div
          className="prose prose-invert prose-zinc max-w-none
            prose-headings:font-bold prose-headings:tracking-tight
            prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
            prose-p:text-zinc-300 prose-p:leading-relaxed
            prose-a:text-orange-400 prose-a:no-underline hover:prose-a:text-orange-300 hover:prose-a:underline
            prose-strong:text-white prose-strong:font-semibold
            prose-hr:border-zinc-800 prose-hr:my-10
            prose-lead:text-xl prose-lead:text-zinc-300 prose-lead:leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* CTA */}
        <div className="mt-16 rounded-xl border border-orange-500/30 bg-orange-500/5 p-8 text-center">
          <h3 className="text-xl font-bold">
            Ready to elevate your listings?
          </h3>
          <p className="mt-2 text-zinc-400">
            Professional photography, drone footage, and video for Southeast
            Ohio real estate agents.
          </p>
          <a
            href="https://www.facebook.com/profile.php?id=61563031974419"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-orange-500 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-400"
          >
            Get in Touch
          </a>
        </div>

        {/* Back */}
        <div className="mt-12">
          <Link
            href="/blog"
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            &larr; Back to Blog
          </Link>
        </div>
      </article>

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
