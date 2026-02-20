"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, ChevronDown } from "lucide-react";
import { company, stats } from "@/data/company";
import { gsap } from "gsap";

export default function HeroSection() {
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    // Animate counters with GSAP
    counterRefs.current.forEach((el, i) => {
      if (!el) return;
      const target = parseFloat(stats[i].value.replace(/[^\d.]/g, ""));
      gsap.fromTo(
        el,
        { textContent: "0" },
        {
          textContent: target,
          duration: 2.5,
          ease: "power2.out",
          delay: 1 + i * 0.2,
          snap: { textContent: 1 },
          onUpdate: function () {
            if (el) {
              const val = Math.round(parseFloat(el.textContent || "0"));
              const suffix = stats[i].value.replace(/[\d.]/g, "");
              el.textContent = val + suffix;
            }
          },
        }
      );
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col bg-hero-gradient overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Background Image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80"
          alt="Premium real estate"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark/95 via-brand-blue/80 to-brand-blue-dark/60" />
      </div>

      {/* Red accent bar left */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: "60%" }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
        className="absolute left-0 top-20 w-1.5 bg-brand-red origin-top"
      />

      {/* Main content */}
      <div className="relative flex-1 flex items-center">
        <div className="container-xl w-full py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px w-10 bg-brand-red" />
              <span className="text-brand-red font-heading font-semibold text-xs tracking-[0.25em] uppercase">
                {company.heroTagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl text-white font-bold leading-[1.05] mb-6"
            >
              We Provide
              <br />
              You With Your{" "}
              <span className="text-brand-red italic">Dream</span>
              <br />
              Investment
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="text-white/70 text-lg leading-relaxed mb-10 max-w-xl"
            >
              {company.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/consultation" className="btn-primary">
                Start Here
                <ArrowRight size={16} />
              </Link>
              <Link href="/listings" className="btn-secondary">
                View Properties
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative bg-white/5 backdrop-blur-sm border-t border-white/10">
        <div className="container-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="px-6 py-7 text-center"
              >
                <div className="font-display text-3xl lg:text-4xl font-bold text-white mb-1">
                  <span ref={(el) => { counterRefs.current[i] = el; }}>
                    {stat.value}
                  </span>
                </div>
                <p className="text-white/50 font-heading text-xs tracking-widest uppercase">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-40 right-8 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase rotate-90 mb-3">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={16} className="text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
