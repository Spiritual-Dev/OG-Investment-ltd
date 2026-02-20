"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Building2 } from "lucide-react";
import { projects } from "@/data/properties";

export default function ProjectsSection() {
  const deliveredProjects = projects.filter((p) => p.status === "delivered").slice(0, 2);
  const ongoingProjects = projects.filter((p) => p.status === "ongoing").slice(0, 2);

  return (
    <section className="section-py bg-brand-gray-50">
      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="section-eyebrow">Our Projects</span>
            <h2 className="section-title">
              Projects We&apos;re Proud Of
            </h2>
            <div className="brand-divider mt-4" />
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link href="/projects/delivered" className="btn-outline-blue text-sm px-5 py-2.5">
              Delivered
            </Link>
            <Link href="/projects/ongoing" className="btn-primary text-sm px-5 py-2.5">
              Ongoing
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Delivered Projects */}
        <div className="mb-12">
          <h3 className="font-heading font-semibold text-brand-gray-600 text-xs tracking-widest uppercase mb-6 flex items-center gap-3">
            <span className="w-6 h-px bg-emerald-500 inline-block" />
            Delivered Projects
            <span className="w-6 h-px bg-emerald-500 inline-block" />
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {deliveredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="group bg-white shadow-luxury overflow-hidden hover:shadow-card-hover transition-all duration-500"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1">
                    ✓ Delivered
                  </span>
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-heading text-xs text-white/70">{project.year}</p>
                    <p className="font-heading font-semibold text-sm">{project.units}</p>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-heading font-semibold text-brand-blue-dark text-base mb-1">
                    {project.title}
                  </h4>
                  <div className="flex items-center gap-1.5 mb-3">
                    <MapPin size={12} className="text-brand-red" />
                    <span className="text-brand-gray-500 text-xs">{project.location}</span>
                  </div>
                  <p className="text-brand-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Ongoing Projects */}
        <div>
          <h3 className="font-heading font-semibold text-brand-gray-600 text-xs tracking-widest uppercase mb-6 flex items-center gap-3">
            <span className="w-6 h-px bg-amber-500 inline-block" />
            Ongoing Projects
            <span className="w-6 h-px bg-amber-500 inline-block" />
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ongoingProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="group bg-white shadow-luxury overflow-hidden hover:shadow-card-hover transition-all duration-500"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-4 right-4 bg-amber-500 text-white text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1">
                    In Progress
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-heading font-semibold text-brand-blue-dark text-base">
                      {project.title}
                    </h4>
                    <span className="text-brand-red font-heading font-bold text-sm flex-shrink-0 ml-2">
                      {project.percentComplete}%
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-3">
                    <MapPin size={12} className="text-brand-red" />
                    <span className="text-brand-gray-500 text-xs">{project.location}</span>
                    {project.completionDate && (
                      <>
                        <span className="text-brand-gray-300">•</span>
                        <span className="text-brand-gray-500 text-xs">
                          Est. {project.completionDate}
                        </span>
                      </>
                    )}
                  </div>
                  {/* Progress bar */}
                  <div className="progress-bar mb-3">
                    <div
                      className="progress-fill"
                      style={{ width: `${project.percentComplete}%` }}
                    />
                  </div>
                  <p className="text-brand-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
