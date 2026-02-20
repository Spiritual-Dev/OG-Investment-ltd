import Link from "next/link";
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Youtube, Twitter, Linkedin, ArrowRight } from "lucide-react";
import { company } from "@/data/company";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Projects", href: "/projects" },
    { label: "Property Listings", href: "/listings" },
    { label: "Blog & Insights", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  services: [
    { label: "Property Sales", href: "/listings" },
    { label: "Real Estate Investment", href: "/listings" },
    { label: "Property Development", href: "/projects" },
    { label: "Facility Management", href: "/about" },
    { label: "Property Leasing", href: "/listings" },
  ],
  resources: [
    { label: "FAQs", href: "/faqs" },
    { label: "Schedule Consultation", href: "/consultation" },
    { label: "Become a Realtor", href: "/become-a-realtor" },
    { label: "e-Application Form", href: "/apply" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: company.social.facebook, label: "Facebook" },
  { icon: Instagram, href: company.social.instagram, label: "Instagram" },
  { icon: Youtube, href: company.social.youtube, label: "YouTube" },
  { icon: Twitter, href: company.social.twitter, label: "Twitter" },
  { icon: Linkedin, href: company.social.linkedin, label: "LinkedIn" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue-dark text-white">
      {/* CTA Band */}
      <div className="bg-brand-red py-12">
        <div className="container-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl md:text-3xl text-white font-bold">
              Ready to find your dream property?
            </h3>
            <p className="text-white/80 mt-1 font-body text-sm">
              Speak with our property consultants today — no obligation.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link href="/consultation" className="btn-secondary">
              Schedule Consultation
            </Link>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-brand-red font-heading font-semibold text-sm tracking-wide uppercase transition-all duration-300 hover:bg-white/90 hover:-translate-y-0.5"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="section-py border-b border-white/10">
        <div className="container-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 bg-brand-red flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">OG</span>
              </div>
              <div>
                <p className="font-display font-bold text-sm text-white leading-tight">
                  Osekpolo Global
                </p>
                <p className="font-heading text-[10px] tracking-[0.15em] uppercase text-white/50">
                  Investment Limited
                </p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              {company.description}
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-brand-red mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm">{company.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-brand-red flex-shrink-0" />
                <a
                  href={`tel:${company.phone}`}
                  className="text-white/60 text-sm hover:text-white transition-colors"
                >
                  {company.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-brand-red flex-shrink-0" />
                <a
                  href={`mailto:${company.email}`}
                  className="text-white/60 text-sm hover:text-white transition-colors"
                >
                  {company.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={15} className="text-brand-red mt-0.5 flex-shrink-0" />
                <div className="text-white/60 text-sm">
                  <p>{company.openingHours}</p>
                  <p>{company.openingHoursSat}</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-7">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-brand-red hover:bg-brand-red transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-heading font-semibold text-sm tracking-widest uppercase text-white mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/55 text-sm hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-1.5 group"
                  >
                    <ArrowRight
                      size={11}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm tracking-widest uppercase text-white mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/55 text-sm hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-1.5 group"
                  >
                    <ArrowRight
                      size={11}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm tracking-widest uppercase text-white mb-5">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/55 text-sm hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-1.5 group"
                  >
                    <ArrowRight
                      size={11}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-5">
        <div className="container-xl flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-xs">
            © {currentYear} {company.name}. All rights reserved. {company.registrationNumber}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-policy"
              className="text-white/40 text-xs hover:text-white/70 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/faqs"
              className="text-white/40 text-xs hover:text-white/70 transition-colors"
            >
              FAQs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
