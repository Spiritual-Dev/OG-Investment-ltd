import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Building2, ArrowRight } from "lucide-react";
import { projects } from "@/data/properties";

export const metadata: Metadata = { title: "Delivered Projects" };

export default function DeliveredProjectsPage() {
  const delivered = projects.filter((p) => p.status === "delivered");
  return (
    <>
      <section className="py-28 bg-hero-gradient relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="container-xl relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-red" />
            <span className="text-brand-red font-heading text-xs tracking-[0.2em] uppercase font-semibold">Completed</span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">Delivered Projects</h1>
          <p className="text-white/60 text-sm">Home / Projects / Delivered</p>
        </div>
      </section>
      <section className="section-py bg-white">
        <div className="container-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {delivered.map((project) => (
              <div key={project.id} className="group border border-brand-gray-100 shadow-luxury hover:shadow-card-hover transition-all duration-500 overflow-hidden">
                <div className="relative h-52 overflow-hidden">
                  <Image src={project.image} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1">✓ Delivered</span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-brand-blue-dark text-base mb-2">{project.title}</h3>
                  <div className="flex items-center gap-4 mb-3 text-xs text-brand-gray-500">
                    <span className="flex items-center gap-1"><MapPin size={11} className="text-brand-red" />{project.location}</span>
                    <span>{project.year}</span>
                    <span>{project.units}</span>
                  </div>
                  <p className="text-brand-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
