import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { company } from "@/data/company";
import ConsultationForm from "@/components/ui/ConsultationForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${company.name}. We'd love to hear from you.`,
};

export default function ContactPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="py-28 bg-hero-gradient relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="container-xl relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-red" />
            <span className="text-brand-red font-heading text-xs tracking-[0.2em] uppercase font-semibold">
              Get In Touch
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-white/60 font-body text-sm">
            Home <span className="text-brand-red mx-2">/</span> Contact
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-py bg-brand-gray-50">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Column */}
          <div className="lg:col-span-1">
            <h2 className="font-display text-2xl text-brand-blue-dark font-bold mb-2">
              Have a Question?
            </h2>
            <p className="text-brand-gray-500 text-sm mb-8 leading-relaxed">
              Get in touch and we&apos;ll get back to you as soon as we can. We look
              forward to hearing from you!
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-blue flex items-center justify-center flex-shrink-0">
                  <Mail size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-brand-blue-dark text-sm mb-1">
                    Email Us
                  </p>
                  <a
                    href={`mailto:${company.salesEmail}`}
                    className="text-brand-gray-600 text-sm hover:text-brand-red transition-colors"
                  >
                    {company.salesEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-blue flex items-center justify-center flex-shrink-0">
                  <Phone size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-brand-blue-dark text-sm mb-1">
                    Call Us
                  </p>
                  <a
                    href={`tel:${company.phone}`}
                    className="text-brand-gray-600 text-sm hover:text-brand-red transition-colors block"
                  >
                    {company.phone}
                  </a>
                  {company.phone2 && (
                    <a
                      href={`tel:${company.phone2}`}
                      className="text-brand-gray-600 text-sm hover:text-brand-red transition-colors block"
                    >
                      {company.phone2}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-blue flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-brand-blue-dark text-sm mb-1">
                    Our Address
                  </p>
                  <p className="text-brand-gray-600 text-sm">{company.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-blue flex items-center justify-center flex-shrink-0">
                  <Clock size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-brand-blue-dark text-sm mb-1">
                    Office Hours
                  </p>
                  <p className="text-brand-gray-600 text-sm">{company.openingHours}</p>
                  <p className="text-brand-gray-600 text-sm">{company.openingHoursSat}</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-8 pt-8 border-t border-brand-gray-200">
              <p className="font-heading font-semibold text-brand-blue-dark text-sm mb-4">
                Follow Us
              </p>
              <div className="flex gap-2">
                {[
                  { Icon: Facebook, href: company.social.facebook, label: "Facebook" },
                  { Icon: Instagram, href: company.social.instagram, label: "Instagram" },
                  { Icon: Youtube, href: company.social.youtube, label: "YouTube" },
                  { Icon: Twitter, href: company.social.twitter, label: "Twitter" },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 border border-brand-gray-200 flex items-center justify-center text-brand-gray-500 hover:text-white hover:bg-brand-red hover:border-brand-red transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-2 bg-white p-8 shadow-luxury border border-brand-gray-100">
            <h2 className="font-display text-2xl text-brand-blue-dark font-bold mb-2">
              Welcome to Osekpolo Community
            </h2>
            <p className="text-brand-gray-500 text-sm mb-6">
              We provide you with your dream home and investment opportunity.
              Fill out the form below and our team will reach out to you.
            </p>
            <ConsultationForm />
          </div>
        </div>
      </section>
    </>
  );
}
