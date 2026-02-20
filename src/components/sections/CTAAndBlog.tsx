"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { company } from "@/data/company";

export function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80"
          alt="Investment opportunity"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-brand-blue/90" />
      </div>

      {/* Decorative */}
      <div className="absolute left-0 top-0 bottom-0 w-2 bg-brand-red" />

      <div className="relative container-xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-brand-red font-heading font-semibold text-xs tracking-[0.25em] uppercase mb-4">
            Diaspora & Local Investors Welcome
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white font-bold mb-6 max-w-3xl mx-auto leading-tight">
            Your Dream Property is One Click Away
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Whether you&apos;re buying your first home, expanding your portfolio, or
            investing from abroad — we make the process simple, transparent, and
            rewarding.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/consultation" className="btn-primary">
              Schedule Free Consultation
              <ArrowRight size={16} />
            </Link>
            <a
              href={`tel:${company.phone}`}
              className="btn-secondary"
            >
              Call Us Now: {company.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function BlogSection() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="section-py bg-white">
      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="section-eyebrow">Blog & Insights</span>
            <h2 className="section-title">Real Estate News & Tips</h2>
            <div className="brand-divider mt-4" />
          </div>
          <Link href="/blog" className="btn-outline-blue flex-shrink-0 self-start md:self-auto">
            View All Articles
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white border border-brand-gray-100 hover:shadow-card-hover transition-all duration-500 overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-brand-blue text-white text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-brand-gray-400 text-xs mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={11} />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={11} />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-brand-blue-dark text-sm leading-snug mb-3 group-hover:text-brand-red transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-brand-gray-500 text-xs leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-heading font-semibold text-brand-blue text-xs hover:text-brand-red transition-colors group/link"
                >
                  Read More
                  <ArrowRight
                    size={12}
                    className="transition-transform group-hover/link:translate-x-1"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
