import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Building2, ArrowRight } from "lucide-react";
import { projects } from "@/data/properties";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Explore our delivered and ongoing real estate projects.",
};

export default function ProjectsPage() {
  const delivered = projects.filter((p) => p.status === "delivered");
  const ongoing = projects.filter((p) => p.status === "ongoing");

  return (
    <>
      {/* Hero */}
      <section className="py-28 bg-hero-gradient relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="container-xl relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-red" />
            <span className="text-brand-red font-heading text-xs tracking-[0.2em] uppercase font-semibold">
              Our Portfolio
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">
            Our Projects
          </h1>
          <p className="text-white/60 font-body text-sm">
            Home <span className="text-brand-red mx-2">/</span> Projects
          </p>
          <div className="flex gap-4 mt-8">
            <Link href="/projects/delivered" className="btn-secondary">
              Delivered Projects
            </Link>
            <Link href="/projects/ongoing" className="btn-primary">
              Ongoing Projects <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Delivered */}
      <section className="section-py bg-white">
        <div className="container-xl">
          <div className="mb-12">
            <span className="section-eyebrow">Completed</span>
            <h2 className="section-title">Delivered Projects</h2>
            <div className="brand-divider mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {delivered.map((project) => (
              <div
                key={project.id}
                className="bg-white border border-brand-gray-100 shadow-luxury hover:shadow-card-hover transition-all duration-500 overflow-hidden group"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1">
                    ✓ Delivered
                  </span>
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-heading font-semibold text-sm">{project.units}</p>
                    <p className="text-white/70 text-xs">{project.year}</p>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-brand-blue-dark text-base mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1.5 mb-3">
                    <MapPin size={12} className="text-brand-red" />
                    <span className="text-brand-gray-500 text-xs">{project.location}</span>
                    <span className="text-brand-gray-300 mx-1">•</span>
                    <Building2 size={12} className="text-brand-gray-400" />
                    <span className="text-brand-gray-500 text-xs">{project.type}</span>
                  </div>
                  <p className="text-brand-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ongoing */}
      <section className="section-py bg-brand-gray-50">
        <div className="container-xl">
          <div className="mb-12">
            <span className="section-eyebrow">In Progress</span>
            <h2 className="section-title">Ongoing Projects</h2>
            <div className="brand-divider mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ongoing.map((project) => (
              <div
                key={project.id}
                className="bg-white border border-brand-gray-100 shadow-luxury hover:shadow-card-hover transition-all duration-500 overflow-hidden group"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-4 right-4 bg-amber-500 text-white text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1">
                    In Progress
                  </span>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex justify-between text-white mb-1.5">
                      <span className="text-xs font-heading">Progress</span>
                      <span className="text-xs font-heading font-bold">{project.percentComplete}%</span>
                    </div>
                    <div className="progress-bar bg-white/20">
                      <div className="progress-fill" style={{ width: `${project.percentComplete}%` }} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-brand-blue-dark text-lg mb-2">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 mb-4 text-xs">
                    <span className="flex items-center gap-1 text-brand-gray-500">
                      <MapPin size={12} className="text-brand-red" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1 text-brand-gray-500">
                      <Building2 size={12} className="text-brand-gray-400" />
                      {project.units}
                    </span>
                    {project.completionDate && (
                      <span className="text-brand-gray-500">
                        Est. Completion: <strong>{project.completionDate}</strong>
                      </span>
                    )}
                  </div>
                  <p className="text-brand-gray-600 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>
                  <Link href="/consultation" className="btn-primary">
                    Express Interest
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
