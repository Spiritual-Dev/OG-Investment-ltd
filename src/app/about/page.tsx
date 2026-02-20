import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Shield, Star, Lightbulb, Users, CheckCircle, Leaf, ArrowRight } from "lucide-react";
import { company, stats, coreValues, companyPurpose } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${company.name} — our story, mission, vision, and core values.`,
};

const iconMap: Record<string, React.ElementType> = {
  Shield, Star, Lightbulb, Users, CheckCircle, Leaf,
};

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative py-32 bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80"
            alt="About"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="relative container-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-red" />
            <span className="text-brand-red font-heading text-xs tracking-[0.2em] uppercase font-semibold">
              Our Story
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">
            About Us
          </h1>
          <p className="text-white/60 font-body text-sm">
            Home <span className="text-brand-red mx-2">/</span> About Us
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-py bg-white">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="section-eyebrow">Who We Are</span>
            <h2 className="section-title mb-6">
              Experts in Delivering Premium Real Estate Projects
            </h2>
            <div className="brand-divider" />
            <p className="text-brand-gray-600 leading-relaxed mb-6">
              {company.description}
            </p>
            <p className="text-brand-gray-600 leading-relaxed mb-8">
              Since {company.founded}, we&apos;ve operated guided by the core values of integrity
              and professionalism, ensuring the delivery of projects that meet and exceed global
              standards for durability and sustainability. Our team of over 50 professionals
              works tirelessly to make your real estate dreams a reality.
            </p>

            {/* VMV */}
            <div className="space-y-4">
              {[
                { label: "Our Vision", text: companyPurpose.vision, color: "border-brand-blue" },
                { label: "Our Mission", text: companyPurpose.mission, color: "border-brand-red" },
                { label: "Our Philosophy", text: companyPurpose.philosophy, color: "border-brand-blue" },
              ].map(({ label, text, color }) => (
                <div key={label} className={`p-4 bg-brand-gray-50 border-l-2 ${color}`}>
                  <h4 className="font-heading font-semibold text-brand-blue-dark text-sm uppercase tracking-wide mb-1">
                    {label}
                  </h4>
                  <p className="text-brand-gray-600 text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[500px]">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
              alt="Osekpolo Properties"
              fill
              className="object-cover"
            />
            <div className="absolute -bottom-8 -left-8 bg-brand-red text-white p-6 shadow-brand-red">
              <p className="font-display text-4xl font-bold">10+</p>
              <p className="font-heading text-xs text-white/80 uppercase tracking-wider mt-1">
                Years of Excellence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-brand-blue">
        <div className="container-xl grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-4xl lg:text-5xl font-bold text-white mb-2">
                {stat.value}
              </p>
              <p className="text-white/50 font-heading text-xs tracking-widest uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="section-py bg-brand-gray-50">
        <div className="container-xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-eyebrow">Our Foundation</span>
            <h2 className="section-title mb-4">Our Core Values</h2>
            <div className="brand-divider mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value) => {
              const Icon = iconMap[value.icon] || Shield;
              return (
                <div
                  key={value.title}
                  className="bg-white p-8 border border-brand-gray-100 hover:shadow-card-hover hover:border-brand-red transition-all duration-300 group relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-blue group-hover:bg-brand-red transition-colors duration-300" />
                  <div className="w-12 h-12 bg-brand-blue/5 flex items-center justify-center mb-4">
                    <Icon size={22} className="text-brand-blue" />
                  </div>
                  <h4 className="font-heading font-semibold text-brand-blue-dark text-base mb-2">
                    {value.title}
                  </h4>
                  <p className="text-brand-gray-500 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-red">
        <div className="container-xl text-center">
          <h2 className="font-display text-3xl md:text-4xl text-white font-bold mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">
            Let&apos;s build something great together. Schedule a free consultation today.
          </p>
          <Link href="/consultation" className="btn-secondary">
            Schedule a Consultation
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
