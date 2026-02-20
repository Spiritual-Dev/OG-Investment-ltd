import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Bed, Bath, Maximize2, CheckCircle, Phone, Mail, ArrowLeft, ArrowRight } from "lucide-react";
import { properties } from "@/data/properties";
import { company } from "@/data/company";
import ConsultationForm from "@/components/ui/ConsultationForm";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const property = properties.find((p) => p.slug === params.slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: property.title,
    description: property.description,
    openGraph: {
      images: [property.images[0]],
    },
  };
}

export default function PropertyDetailPage({ params }: Props) {
  const property = properties.find((p) => p.slug === params.slug);
  if (!property) notFound();

  const related = properties
    .filter((p) => p.id !== property.id && p.category === property.category)
    .slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <section className="py-6 bg-brand-gray-50 border-b border-brand-gray-100">
        <div className="container-xl">
          <div className="flex items-center gap-2 text-sm text-brand-gray-500">
            <Link href="/" className="hover:text-brand-red transition-colors">Home</Link>
            <span className="text-brand-gray-300">/</span>
            <Link href="/listings" className="hover:text-brand-red transition-colors">Listings</Link>
            <span className="text-brand-gray-300">/</span>
            <span className="text-brand-blue-dark font-medium">{property.title}</span>
          </div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Main Image */}
              <div className="relative h-[400px] md:h-[500px] overflow-hidden mb-4">
                <Image
                  src={property.images[0]}
                  alt={property.title}
                  fill
                  className="object-cover"
                  priority
                />
                {property.tag && (
                  <span className="absolute top-4 left-4 bg-brand-red text-white text-xs font-heading font-bold tracking-widest uppercase px-4 py-1.5">
                    {property.tag}
                  </span>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {property.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 mb-8">
                  {property.images.map((img, i) => (
                    <div key={i} className="relative h-20 overflow-hidden">
                      <Image src={img} alt={`View ${i + 1}`} fill className="object-cover hover:opacity-80 transition-opacity cursor-pointer" />
                    </div>
                  ))}
                </div>
              )}

              {/* Title & Price */}
              <div className="mb-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h1 className="font-display text-3xl md:text-4xl text-brand-blue-dark font-bold">
                    {property.title}
                  </h1>
                  <div className="text-right flex-shrink-0">
                    <p className="font-heading font-bold text-2xl text-brand-red">{property.price}</p>
                    {property.priceNote && (
                      <p className="text-brand-gray-500 text-xs">{property.priceNote}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 mb-4">
                  <MapPin size={14} className="text-brand-red" />
                  <span className="text-brand-gray-600 text-sm">{property.location}</span>
                </div>

                {/* Specs */}
                <div className="flex flex-wrap items-center gap-6 py-4 border-t border-b border-brand-gray-100">
                  {property.bedrooms > 0 && (
                    <div className="flex items-center gap-2">
                      <Bed size={16} className="text-brand-blue" />
                      <span className="font-heading font-medium text-sm text-brand-gray-700">
                        {property.bedrooms} Bedrooms
                      </span>
                    </div>
                  )}
                  {property.bathrooms > 0 && (
                    <div className="flex items-center gap-2">
                      <Bath size={16} className="text-brand-blue" />
                      <span className="font-heading font-medium text-sm text-brand-gray-700">
                        {property.bathrooms} Bathrooms
                      </span>
                    </div>
                  )}
                  {property.area && (
                    <div className="flex items-center gap-2">
                      <Maximize2 size={16} className="text-brand-blue" />
                      <span className="font-heading font-medium text-sm text-brand-gray-700">
                        {property.area}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="font-heading font-semibold text-brand-blue-dark text-xl mb-4">
                  Property Description
                </h2>
                <p className="text-brand-gray-600 leading-relaxed">{property.description}</p>
              </div>

              {/* Features */}
              <div>
                <h2 className="font-heading font-semibold text-brand-blue-dark text-xl mb-4">
                  Features & Amenities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {property.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5 py-2">
                      <CheckCircle size={14} className="text-brand-red flex-shrink-0" />
                      <span className="text-brand-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Contact Card */}
              <div className="bg-brand-gray-50 p-6 mb-6 border border-brand-gray-100 sticky top-24">
                <h3 className="font-heading font-semibold text-brand-blue-dark text-lg mb-2">
                  Interested in this property?
                </h3>
                <p className="text-brand-gray-500 text-sm mb-5">
                  Fill out the form and our team will contact you within 24 hours.
                </p>
                <ConsultationForm propertyTitle={property.title} compact />

                <div className="mt-5 pt-5 border-t border-brand-gray-200 space-y-3">
                  <a
                    href={`tel:${company.phone}`}
                    className="flex items-center gap-3 text-brand-gray-700 hover:text-brand-red transition-colors text-sm"
                  >
                    <Phone size={15} className="text-brand-blue" />
                    {company.phone}
                  </a>
                  <a
                    href={`mailto:${company.salesEmail}`}
                    className="flex items-center gap-3 text-brand-gray-700 hover:text-brand-red transition-colors text-sm"
                  >
                    <Mail size={15} className="text-brand-blue" />
                    {company.salesEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Related Properties */}
          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-brand-gray-100">
              <h2 className="font-display text-2xl text-brand-blue-dark font-bold mb-8">
                Similar Properties
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    href={`/listings/${p.slug}`}
                    className="group block bg-white shadow-luxury hover:shadow-card-hover transition-all duration-500"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image src={p.images[0]} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <p className="font-heading font-semibold text-sm text-brand-blue-dark group-hover:text-brand-red transition-colors mb-1">{p.title}</p>
                      <p className="text-brand-red font-bold text-sm">{p.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Back */}
          <div className="mt-10">
            <Link
              href="/listings"
              className="inline-flex items-center gap-2 text-brand-blue font-heading font-medium text-sm hover:text-brand-red transition-colors"
            >
              <ArrowLeft size={15} />
              Back to All Listings
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
