import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft, Tag, User } from "lucide-react";
import { blogPosts } from "@/data/blog";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [post.image] },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  // Simple markdown-to-HTML: convert **bold** and newlines
  const renderContent = (content: string) => {
    return content
      .split("\n\n")
      .map((paragraph, i) => {
        if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
          return (
            <h3 key={i} className="font-heading font-semibold text-brand-blue-dark text-xl mt-8 mb-3">
              {paragraph.replace(/\*\*/g, "")}
            </h3>
          );
        }
        // Replace inline bold
        const parts = paragraph.split(/\*\*(.*?)\*\*/g);
        return (
          <p key={i} className="text-brand-gray-600 leading-relaxed mb-4">
            {parts.map((part, j) =>
              j % 2 === 1 ? <strong key={j} className="font-semibold text-brand-blue-dark">{part}</strong> : part
            )}
          </p>
        );
      });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <Image src={post.image} alt={post.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-brand-blue-dark/80" />
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="relative h-full flex items-end container-xl pb-12">
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-brand-red text-white text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1">
                {post.category}
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-white font-bold max-w-3xl leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 mt-4 text-white/60 text-sm">
              <span className="flex items-center gap-1.5">
                <User size={13} />
                {post.author}
                {post.authorRole && ` — ${post.authorRole}`}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={13} />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-py bg-white">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Article */}
          <article className="lg:col-span-2">
            <div className="prose-custom max-w-none">
              {renderContent(post.content)}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-brand-gray-100">
              <span className="flex items-center gap-1.5 text-brand-gray-500 text-xs">
                <Tag size={12} /> Tags:
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-brand-gray-100 text-brand-gray-600 text-xs font-heading px-3 py-1 hover:bg-brand-blue hover:text-white transition-colors cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 mt-8 text-brand-blue font-heading font-medium text-sm hover:text-brand-red transition-colors"
            >
              <ArrowLeft size={14} />
              Back to Blog
            </Link>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Related */}
              <div>
                <h3 className="font-heading font-semibold text-brand-blue-dark text-base mb-4 pb-2 border-b border-brand-gray-100">
                  Related Articles
                </h3>
                <div className="space-y-4">
                  {related.map((p) => (
                    <Link key={p.id} href={`/blog/${p.slug}`} className="flex gap-3 group">
                      <div className="relative w-16 h-16 flex-shrink-0 overflow-hidden">
                        <Image src={p.image} alt={p.title} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-heading font-medium text-xs text-brand-blue-dark group-hover:text-brand-red transition-colors leading-snug line-clamp-2">
                          {p.title}
                        </p>
                        <p className="text-brand-gray-400 text-[11px] mt-1">{p.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA box */}
              <div className="bg-brand-blue p-6">
                <p className="text-white/70 text-xs uppercase font-heading tracking-wider mb-2">
                  Interested?
                </p>
                <h4 className="font-display text-white text-xl font-bold mb-3">
                  Find Your Perfect Property
                </h4>
                <p className="text-white/60 text-xs leading-relaxed mb-4">
                  Browse our premium listings or schedule a free consultation with our team.
                </p>
                <Link href="/listings" className="btn-primary text-xs px-5 py-2.5">
                  View Listings
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
