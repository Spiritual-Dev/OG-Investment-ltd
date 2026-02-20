import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description: "Real estate news, investment tips, and market insights from Osekpolo Global.",
};

export default function BlogPage() {
  const featured = blogPosts.filter((p) => p.featured);
  const rest = blogPosts.filter((p) => !p.featured);

  return (
    <>
      {/* Hero */}
      <section className="py-28 bg-hero-gradient relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="container-xl relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-red" />
            <span className="text-brand-red font-heading text-xs tracking-[0.2em] uppercase font-semibold">
              Knowledge Hub
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">
            Blog & Insights
          </h1>
          <p className="text-white/60 font-body text-sm">
            Home <span className="text-brand-red mx-2">/</span> Blog
          </p>
        </div>
      </section>

      {/* Featured Posts */}
      {featured.length > 0 && (
        <section className="section-py bg-white">
          <div className="container-xl">
            <div className="mb-10">
              <span className="section-eyebrow">Featured Articles</span>
              <h2 className="section-title">Top Reads</h2>
              <div className="brand-divider mt-4" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featured.map((post) => (
                <article
                  key={post.id}
                  className="group border border-brand-gray-100 overflow-hidden hover:shadow-card-hover transition-all duration-500"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-brand-gray-400 text-xs mb-3">
                      <span className="flex items-center gap-1"><Calendar size={11} />{post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                    </div>
                    <h2 className="font-heading font-semibold text-brand-blue-dark text-lg mb-3 group-hover:text-brand-red transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-brand-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-brand-blue font-heading font-semibold text-sm hover:text-brand-red transition-colors group/link"
                    >
                      Read More
                      <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      {rest.length > 0 && (
        <section className="section-py bg-brand-gray-50">
          <div className="container-xl">
            <div className="mb-10">
              <span className="section-eyebrow">More Articles</span>
              <h2 className="section-title">Latest Posts</h2>
              <div className="brand-divider mt-4" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {rest.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white border border-brand-gray-100 overflow-hidden hover:shadow-card-hover transition-all duration-500"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-brand-blue text-white text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-brand-gray-400 text-xs mb-3">
                      <span className="flex items-center gap-1"><Calendar size={11} />{post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-brand-blue-dark text-sm mb-3 group-hover:text-brand-red transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-brand-gray-500 text-xs leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-brand-blue font-heading font-semibold text-xs hover:text-brand-red transition-colors group/link"
                    >
                      Read More <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
