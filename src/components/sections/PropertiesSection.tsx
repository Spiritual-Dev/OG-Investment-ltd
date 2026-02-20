"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { properties } from "@/data/properties";
import PropertyCard from "@/components/ui/PropertyCard";
import { cn } from "@/lib/utils";

const categories = [
  { label: "All", value: "all" },
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Land", value: "land" },
];

export default function PropertiesSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? properties.filter((p) => p.featured || properties.indexOf(p) < 6)
      : properties.filter((p) => p.category === activeCategory);

  return (
    <section className="section-py bg-brand-gray-50">
      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="section-eyebrow">Property Listings</span>
            <h2 className="section-title">
              Find Your Perfect Property
            </h2>
            <div className="brand-divider mt-4" />
          </div>
          <Link
            href="/listings"
            className="btn-outline-blue flex-shrink-0 self-start md:self-auto"
          >
            View All Properties
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={cn(
                "px-5 py-2 font-heading font-medium text-sm tracking-wide uppercase transition-all duration-200",
                activeCategory === cat.value
                  ? "bg-brand-blue text-white"
                  : "bg-white text-brand-gray-600 border border-brand-gray-200 hover:border-brand-blue hover:text-brand-blue"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.slice(0, 6).map((property, i) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-brand-gray-500 text-sm mb-4">
            Showing {Math.min(filtered.length, 6)} of {properties.length}{" "}
            available properties
          </p>
          <Link href="/listings" className="btn-primary">
            Browse All Properties
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
