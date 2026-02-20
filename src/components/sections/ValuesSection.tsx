"use client";
import { motion } from "framer-motion";
import {
  Shield,
  Star,
  Lightbulb,
  Users,
  CheckCircle,
  Leaf,
} from "lucide-react";
import { coreValues } from "@/data/company";

const iconMap: Record<string, React.ElementType> = {
  Shield,
  Star,
  Lightbulb,
  Users,
  CheckCircle,
  Leaf,
};

export default function ValuesSection() {
  return (
    <section className="section-py bg-white">
      <div className="container-xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-eyebrow">Our Foundation</span>
          <h2 className="section-title mb-4">Core Values That Drive Us</h2>
          <div className="brand-divider mx-auto" />
          <p className="section-subtitle mt-6 mx-auto">
            Our values are not just words on a wall — they are the principles
            that guide every decision, every deal, and every relationship we
            build.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((value, i) => {
            const Icon = iconMap[value.icon] || Shield;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-8 border border-brand-gray-100 hover:border-brand-red transition-all duration-300 hover:shadow-card-hover relative overflow-hidden"
              >
                {/* Background accent */}
                <div className="absolute top-0 left-0 w-1 h-full bg-brand-blue group-hover:bg-brand-red transition-colors duration-300" />

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-blue/5 group-hover:bg-brand-red/10 flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                    <Icon
                      size={22}
                      className="text-brand-blue group-hover:text-brand-red transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-brand-blue-dark text-base mb-2 group-hover:text-brand-red transition-colors duration-300">
                      {value.title}
                    </h4>
                    <p className="text-brand-gray-500 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
