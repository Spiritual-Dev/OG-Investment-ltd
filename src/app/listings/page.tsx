"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, Search } from "lucide-react";
import { properties } from "@/data/properties";
import PropertyCard from "@/components/ui/PropertyCard";
import { cn } from "@/lib/utils";

const categories = [
  { label: "All Properties", value: "all" },
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Land", value: "land" },
];

const statuses = [
  { label: "All", value: "all" },
  { label: "Available", value: "available" },
  { label: "Ongoing", value: "ongoing" },
];

export default function ListingsPage() {
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = properties.filter((p) => {
    const matchCat = category === "all" || p.category === category;
    const matchStatus = status === "all" || p.status === status;
    const matchSearch =
      search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchStatus && matchSearch;
  });

  return (
    <>
      {/* Page Hero */}
      <section className="py-24 bg-hero-gradient relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="container-xl relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-red" />
            <span className="text-brand-red font-heading text-xs tracking-[0.2em] uppercase font-semibold">
              Real Estate
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">
            Property Listings
          </h1>
          <p className="text-white/60 font-body text-sm">
            Home <span className="text-brand-red mx-2">/</span> Listings
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-brand-gray-100 sticky top-[76px] z-30 shadow-luxury">
        <div className="container-xl py-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray-400" />
              <input
                type="text"
                placeholder="Search by title or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-brand-gray-200 text-sm font-body focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              <SlidersHorizontal size={14} className="text-brand-gray-400" />
              {/* Category Filter */}
              <div className="flex gap-1">
                {categories.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setCategory(c.value)}
                    className={cn(
                      "px-3 py-1.5 text-xs font-heading font-medium tracking-wide transition-all",
                      category === c.value
                        ? "bg-brand-blue text-white"
                        : "bg-brand-gray-100 text-brand-gray-600 hover:bg-brand-gray-200"
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="w-px h-5 bg-brand-gray-200" />
              {/* Status Filter */}
              <div className="flex gap-1">
                {statuses.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => setStatus(s.value)}
                    className={cn(
                      "px-3 py-1.5 text-xs font-heading font-medium tracking-wide transition-all",
                      status === s.value
                        ? "bg-brand-red text-white"
                        : "bg-brand-gray-100 text-brand-gray-600 hover:bg-brand-gray-200"
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="section-py bg-brand-gray-50">
        <div className="container-xl">
          <p className="text-brand-gray-500 text-sm mb-8">
            Showing <span className="font-semibold text-brand-blue">{filtered.length}</span> properties
            {search && ` for "${search}"`}
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-brand-gray-400 font-heading text-lg">No properties found.</p>
              <p className="text-brand-gray-400 text-sm mt-2">Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((property, i) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
