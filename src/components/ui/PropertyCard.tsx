import Link from "next/link";
import Image from "next/image";
import { Bed, Bath, Maximize2, MapPin, ArrowRight } from "lucide-react";
import { type Property } from "@/data/properties";
import { cn } from "@/lib/utils";

const tagColors: Record<string, string> = {
  Featured: "bg-brand-blue text-white",
  "Hot Deal": "bg-brand-red text-white",
  Luxury: "bg-amber-600 text-white",
  Affordable: "bg-emerald-600 text-white",
  Investment: "bg-purple-600 text-white",
  Commercial: "bg-brand-gray-700 text-white",
  "New Launch": "bg-brand-red text-white",
};

const statusColors: Record<string, string> = {
  available: "bg-emerald-500 text-white",
  sold: "bg-brand-gray-400 text-white",
  ongoing: "bg-amber-500 text-white",
};

type Props = {
  property: Property;
  className?: string;
};

export default function PropertyCard({ property, className }: Props) {
  return (
    <div className={cn("property-card", className)}>
      {/* Image */}
      <div className="relative h-60 overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Tag */}
        {property.tag && (
          <span
            className={cn(
              "absolute top-4 left-4 text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1",
              tagColors[property.tag] || "bg-brand-blue text-white"
            )}
          >
            {property.tag}
          </span>
        )}

        {/* Status */}
        <span
          className={cn(
            "absolute top-4 right-4 text-[10px] font-heading font-bold tracking-widest uppercase px-3 py-1",
            statusColors[property.status]
          )}
        >
          {property.status === "available"
            ? "Available"
            : property.status === "sold"
            ? "Sold Out"
            : "Ongoing"}
        </span>

        {/* Price on image bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-white font-heading font-bold text-lg leading-tight">
            {property.price}
          </p>
          {property.priceNote && (
            <p className="text-white/70 text-[11px] font-body">
              {property.priceNote}
            </p>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start gap-1.5 mb-2">
          <MapPin size={13} className="text-brand-red mt-0.5 flex-shrink-0" />
          <span className="text-brand-gray-500 text-xs font-body">
            {property.location}
          </span>
        </div>

        <h3 className="font-heading font-semibold text-brand-blue-dark text-base leading-snug mb-3 group-hover:text-brand-red transition-colors">
          {property.title}
        </h3>

        {/* Specs */}
        <div className="flex items-center gap-4 py-3 border-t border-brand-gray-100">
          {property.bedrooms > 0 && (
            <div className="flex items-center gap-1.5 text-brand-gray-500">
              <Bed size={13} />
              <span className="text-xs font-body">
                {property.bedrooms} Bed{property.bedrooms !== 1 ? "s" : ""}
              </span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex items-center gap-1.5 text-brand-gray-500">
              <Bath size={13} />
              <span className="text-xs font-body">
                {property.bathrooms} Bath{property.bathrooms !== 1 ? "s" : ""}
              </span>
            </div>
          )}
          {property.area && (
            <div className="flex items-center gap-1.5 text-brand-gray-500">
              <Maximize2 size={13} />
              <span className="text-xs font-body">{property.area}</span>
            </div>
          )}
        </div>

        {/* CTA */}
        <Link
          href={`/listings/${property.slug}`}
          className="flex items-center justify-between mt-4 pt-4 border-t border-brand-gray-100 font-heading font-semibold text-brand-blue text-sm hover:text-brand-red transition-colors group/link"
        >
          View Details
          <ArrowRight
            size={15}
            className="transition-transform group-hover/link:translate-x-1"
          />
        </Link>
      </div>
    </div>
  );
}