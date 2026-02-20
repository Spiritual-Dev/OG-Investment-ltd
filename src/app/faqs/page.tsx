"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { faqs } from "@/data/properties";
import { cn } from "@/lib/utils";

export default function FAQsPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section className="py-28 bg-hero-gradient relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="container-xl relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-red" />
            <span className="text-brand-red font-heading text-xs tracking-[0.2em] uppercase font-semibold">
              FAQs
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-white/60 text-sm">
            Home <span className="text-brand-red mx-2">/</span> FAQs
          </p>
        </div>
      </section>

      <section className="section-py bg-brand-gray-50">
        <div className="container-xl max-w-3xl">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white border border-brand-gray-100 overflow-hidden shadow-luxury"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <h3 className={cn(
                    "font-heading font-semibold text-sm transition-colors",
                    open === i ? "text-brand-red" : "text-brand-blue-dark"
                  )}>
                    {faq.question}
                  </h3>
                  <ChevronDown
                    size={16}
                    className={cn(
                      "flex-shrink-0 text-brand-gray-400 transition-transform duration-300",
                      open === i && "rotate-180 text-brand-red"
                    )}
                  />
                </button>
                <div className={cn(
                  "overflow-hidden transition-all duration-300",
                  open === i ? "max-h-96" : "max-h-0"
                )}>
                  <div className="px-6 pb-5 border-t border-brand-gray-100 pt-4">
                    <p className="text-brand-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center bg-brand-blue p-8">
            <h3 className="font-display text-2xl text-white font-bold mb-2">
              Still have questions?
            </h3>
            <p className="text-white/70 text-sm mb-6">
              Our team is happy to help. Reach out and we&apos;ll get back to you.
            </p>
            <Link href="/contact" className="btn-secondary">
              Contact Us <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
