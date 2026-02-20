"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { navigation } from "@/data/navigation";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleDropdownEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(label);
  };

  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const isHomePage = pathname === "/";

  return (
    <>
      {/* Top bar */}
      <div className="hidden lg:block bg-brand-blue-dark text-white/80 text-xs py-2">
        <div className="container-xl flex justify-between items-center">
          <span>
            {company.openingHours} | {company.openingHoursSat}
          </span>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${company.email}`}
              className="hover:text-white transition-colors"
            >
              {company.email}
            </a>
            <a
              href={`tel:${company.phone}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone size={11} />
              {company.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-500",
          scrolled || !isHomePage
            ? "bg-white shadow-luxury border-b border-brand-gray-100"
            : "bg-brand-blue"
        )}
      >
        <div className="container-xl">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              {/* Replace with your actual logo image */}
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-brand-red flex items-center justify-center">
                  <span className="text-white font-display font-bold text-lg leading-none">
                    OG
                  </span>
                </div>
                <div className="hidden sm:block">
                  <p
                    className={cn(
                      "font-display font-bold text-sm leading-tight transition-colors",
                      scrolled || !isHomePage
                        ? "text-brand-blue-dark"
                        : "text-white"
                    )}
                  >
                    Osekpolo Global
                  </p>
                  <p
                    className={cn(
                      "font-heading text-[10px] tracking-[0.15em] uppercase transition-colors",
                      scrolled || !isHomePage
                        ? "text-brand-red"
                        : "text-white/70"
                    )}
                  >
                    Investment Limited
                  </p>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    item.children && handleDropdownEnter(item.label)
                  }
                  onMouseLeave={() => item.children && handleDropdownLeave()}
                >
                  {item.children ? (
                    <button
                      className={cn(
                        "flex items-center gap-1 px-4 py-2 font-heading font-medium text-sm transition-colors duration-200 tracking-wide",
                        scrolled || !isHomePage
                          ? "text-brand-gray-700 hover:text-brand-red"
                          : "text-white/90 hover:text-white",
                        activeDropdown === item.label &&
                          (scrolled || !isHomePage)
                          ? "text-brand-red"
                          : ""
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={cn(
                          "transition-transform duration-200",
                          activeDropdown === item.label && "rotate-180"
                        )}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        "px-4 py-2 font-heading font-medium text-sm transition-colors duration-200 tracking-wide block",
                        scrolled || !isHomePage
                          ? "text-brand-gray-700 hover:text-brand-red"
                          : "text-white/90 hover:text-white",
                        pathname === item.href &&
                          (scrolled || !isHomePage) &&
                          "text-brand-red"
                      )}
                    >
                      {item.label}
                    </Link>
                  )}

                  {/* Dropdown */}
                  <AnimatePresence>
                    {item.children && activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 mt-1 bg-white shadow-card-hover border border-brand-gray-100 min-w-[220px] py-2 z-50"
                        onMouseEnter={() => handleDropdownEnter(item.label)}
                        onMouseLeave={handleDropdownLeave}
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            target={
                              "external" in child && child.external
                                ? "_blank"
                                : undefined
                            }
                            className="block px-5 py-2.5 font-heading text-sm text-brand-gray-700 hover:text-brand-red hover:bg-brand-gray-50 transition-colors duration-150 border-l-2 border-transparent hover:border-brand-red"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/consultation"
                className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-brand-red text-white font-heading font-semibold text-xs tracking-widest uppercase transition-all duration-300 hover:bg-brand-red-dark hover:-translate-y-0.5"
              >
                Get Started
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={cn(
                  "lg:hidden p-2 rounded transition-colors",
                  scrolled || !isHomePage
                    ? "text-brand-blue"
                    : "text-white"
                )}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t border-brand-gray-100 overflow-hidden"
            >
              <div className="container-xl py-4 space-y-1">
                {navigation.map((item) => (
                  <div key={item.label}>
                    {item.children ? (
                      <>
                        <button
                          onClick={() =>
                            setMobileExpanded(
                              mobileExpanded === item.label
                                ? null
                                : item.label
                            )
                          }
                          className="flex items-center justify-between w-full px-4 py-3 font-heading font-medium text-sm text-brand-gray-800 hover:text-brand-red transition-colors"
                        >
                          {item.label}
                          <ChevronDown
                            size={14}
                            className={cn(
                              "transition-transform",
                              mobileExpanded === item.label && "rotate-180"
                            )}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileExpanded === item.label && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: "auto" }}
                              exit={{ height: 0 }}
                              className="overflow-hidden bg-brand-gray-50"
                            >
                              {item.children.map((child) => (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  className="block px-8 py-2.5 font-heading text-sm text-brand-gray-600 hover:text-brand-red border-l-2 border-transparent hover:border-brand-red transition-all"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className="block px-4 py-3 font-heading font-medium text-sm text-brand-gray-800 hover:text-brand-red transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="pt-3 pb-2 px-4">
                  <Link href="/consultation" className="btn-primary w-full justify-center">
                    Schedule Consultation
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
