import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import PropertiesSection from "@/components/sections/PropertiesSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ValuesSection from "@/components/sections/ValuesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { CTASection, BlogSection } from "@/components/sections/CTAAndBlog";

export const metadata: Metadata = {
  title: "Home | Osekpolo Global Investment Limited",
  description:
    "Premium real estate and global investments in Nigeria. Browse our luxury and affordable properties in Lagos and beyond.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <PropertiesSection />
      <ProjectsSection />
      <ValuesSection />
      <TestimonialsSection />
      <CTASection />
      <BlogSection />
    </>
  );
}
