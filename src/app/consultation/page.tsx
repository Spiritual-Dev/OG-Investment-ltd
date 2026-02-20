import type { Metadata } from "next";
import ConsultationForm from "@/components/ui/ConsultationForm";
import { company } from "@/data/company";
import { Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Schedule a Consultation",
  description: "Book a free real estate consultation with our team.",
};

export default function ConsultationPage() {
  return (
    <>
      <section className="py-28 bg-hero-gradient relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="container-xl relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-red" />
            <span className="text-brand-red font-heading text-xs tracking-[0.2em] uppercase font-semibold">
              Free Consultation
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">
            Schedule a Consultation
          </h1>
          <p className="text-white/70 max-w-xl">
            Let our experts guide you to the perfect property or investment opportunity.
            No obligations — just expert advice tailored to your goals.
          </p>
        </div>
      </section>

      <section className="section-py bg-brand-gray-50">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 bg-white p-8 shadow-luxury border border-brand-gray-100">
            <h2 className="font-display text-2xl text-brand-blue-dark font-bold mb-2">
              Book Your Free Session
            </h2>
            <p className="text-brand-gray-500 text-sm mb-6">
              Fill out the form below and one of our consultants will reach out within 24 hours.
            </p>
            <ConsultationForm />
          </div>

          <div className="space-y-6">
            <div className="bg-brand-blue text-white p-6">
              <h3 className="font-heading font-semibold text-lg mb-4">Contact Options</h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <Phone size={15} className="text-brand-red flex-shrink-0" />
                  <a href={`tel:${company.phone}`} className="hover:text-brand-red transition-colors">{company.phone}</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={15} className="text-brand-red flex-shrink-0" />
                  <a href={`mailto:${company.email}`} className="hover:text-brand-red transition-colors">{company.email}</a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={15} className="text-brand-red flex-shrink-0 mt-0.5" />
                  <div>
                    <p>{company.openingHours}</p>
                    <p>{company.openingHoursSat}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-brand-gray-100 p-6 shadow-luxury">
              <h3 className="font-heading font-semibold text-brand-blue-dark mb-3">What to Expect</h3>
              <ul className="space-y-2 text-sm text-brand-gray-600">
                {[
                  "30–60 minute consultation session",
                  "Property options tailored to your budget",
                  "Expert market insights & advice",
                  "Payment plan options explained",
                  "Site visit scheduling if needed",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-brand-red font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
