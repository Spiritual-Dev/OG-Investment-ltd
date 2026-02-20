"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import { company, companyPurpose } from "@/data/company";

const highlights = [
  "Legally verified properties with clean titles",
  "Flexible payment plans for all budgets",
  "24/7 dedicated client support team",
  "Over 10 years of industry expertise",
];

export default function AboutSection() {
  return (
    <section className="section-py bg-white overflow-hidden">
      <div className="container-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[500px] lg:h-[600px]">
              {/* Main image */}
              <div className="absolute inset-0 rounded-none overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
                  alt="Osekpolo Global Properties"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Floating card — stat */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-8 -right-8 bg-brand-blue text-white p-6 shadow-brand-blue w-48"
              >
                <p className="font-display text-4xl font-bold text-white">
                  {company.founded}
                </p>
                <p className="font-heading text-xs text-white/70 tracking-wider uppercase mt-1">
                  Founded
                </p>
                <div className="h-0.5 w-8 bg-brand-red mt-3" />
              </motion.div>

              {/* Floating card — secondary image */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute -top-6 -right-6 w-48 h-48 overflow-hidden border-4 border-white shadow-luxury"
              >
                <Image
                  src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80"
                  alt="Property interior"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>

            {/* Blue accent line */}
            <div className="absolute -left-6 top-16 bottom-16 w-1 bg-brand-red hidden lg:block" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-eyebrow">Who We Are</span>
            <h2 className="section-title mb-6">
              A Premier Real Estate & Investment Firm
            </h2>
            <div className="brand-divider" />
            <p className="section-subtitle mb-6">{company.description}</p>

            {/* VMV */}
            <div className="space-y-4 mb-8">
              <div className="flex gap-4 p-4 bg-brand-gray-50 border-l-2 border-brand-blue">
                <div>
                  <h4 className="font-heading font-semibold text-brand-blue text-sm uppercase tracking-wide mb-1">
                    Our Vision
                  </h4>
                  <p className="text-brand-gray-600 text-sm leading-relaxed">
                    {companyPurpose.vision}
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-brand-gray-50 border-l-2 border-brand-red">
                <div>
                  <h4 className="font-heading font-semibold text-brand-red text-sm uppercase tracking-wide mb-1">
                    Our Mission
                  </h4>
                  <p className="text-brand-gray-600 text-sm leading-relaxed">
                    {companyPurpose.mission}
                  </p>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <ul className="space-y-2.5 mb-8">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3 text-brand-gray-700 text-sm font-body"
                >
                  <CheckCircle size={16} className="text-brand-red flex-shrink-0" />
                  {item}
                </motion.li>
              ))}
            </ul>

            <Link href="/about" className="btn-outline-blue">
              Learn More About Us
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
