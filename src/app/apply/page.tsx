"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import { properties } from "@/data/properties";

type ApplicationFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  nationality: string;
  propertyOfInterest: string;
  paymentPlan: string;
  employmentStatus: string;
  employer?: string;
  monthlyIncome?: string;
  additionalInfo?: string;
  agreeToTerms: boolean;
};

export default function ApplyPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ApplicationFormData>();

  const onSubmit = async (data: ApplicationFormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    console.log("Application:", data);
    setLoading(false);
    setSubmitted(true);
    reset();
  };

  const inputClass = "w-full border border-brand-gray-200 px-4 py-3 font-body text-sm focus:outline-none focus:border-brand-blue transition-colors placeholder-brand-gray-400";

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-brand-gray-50">
        <div className="text-center py-16 max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-emerald-500" />
          </div>
          <h2 className="font-display text-2xl text-brand-blue-dark font-bold mb-3">Application Received!</h2>
          <p className="text-brand-gray-500 text-sm leading-relaxed">
            Thank you for submitting your application. Our team will review your details and reach out within 48–72 business hours to discuss next steps.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="py-28 bg-hero-gradient relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="container-xl relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-red" />
            <span className="text-brand-red font-heading text-xs tracking-[0.2em] uppercase font-semibold">Purchase</span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">e-Application Form</h1>
          <p className="text-white/70 max-w-xl text-sm">
            Ready to own your dream property? Complete this application form and our team will process it and get back to you promptly.
          </p>
        </div>
      </section>

      <section className="section-py bg-brand-gray-50">
        <div className="container-xl max-w-3xl">
          <div className="bg-white p-8 shadow-luxury border border-brand-gray-100">
            <h2 className="font-display text-2xl text-brand-blue-dark font-bold mb-2">Property Application Form</h2>
            <p className="text-brand-gray-500 text-sm mb-8">All fields marked * are required.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <h3 className="font-heading font-semibold text-brand-blue-dark text-sm uppercase tracking-widest border-b border-brand-gray-100 pb-2">Personal Information</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input {...register("firstName", { required: "Required" })} placeholder="First Name *" className={inputClass} />
                  {errors.firstName && <p className="text-brand-red text-xs mt-1">{errors.firstName.message}</p>}
                </div>
                <div>
                  <input {...register("lastName", { required: "Required" })} placeholder="Last Name *" className={inputClass} />
                  {errors.lastName && <p className="text-brand-red text-xs mt-1">{errors.lastName.message}</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input {...register("email", { required: "Required" })} type="email" placeholder="Email *" className={inputClass} />
                  {errors.email && <p className="text-brand-red text-xs mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <input {...register("phone", { required: "Required" })} type="tel" placeholder="Phone / WhatsApp *" className={inputClass} />
                  {errors.phone && <p className="text-brand-red text-xs mt-1">{errors.phone.message}</p>}
                </div>
              </div>
              <input {...register("address", { required: "Required" })} placeholder="Residential Address *" className={inputClass} />
              <input {...register("nationality")} placeholder="Nationality" className={inputClass} />

              <h3 className="font-heading font-semibold text-brand-blue-dark text-sm uppercase tracking-widest border-b border-brand-gray-100 pb-2 pt-4">Property Details</h3>

              <div>
                <select {...register("propertyOfInterest", { required: "Required" })} className={`${inputClass} cursor-pointer`} defaultValue="">
                  <option value="" disabled>Select Property of Interest *</option>
                  {properties.filter(p => p.status === "available").map(p => (
                    <option key={p.id} value={p.title}>{p.title} — {p.location}</option>
                  ))}
                  <option value="other">Other / Not Sure Yet</option>
                </select>
                {errors.propertyOfInterest && <p className="text-brand-red text-xs mt-1">{errors.propertyOfInterest.message}</p>}
              </div>

              <div>
                <select {...register("paymentPlan", { required: "Required" })} className={`${inputClass} cursor-pointer`} defaultValue="">
                  <option value="" disabled>Preferred Payment Plan *</option>
                  <option value="outright">Outright Payment</option>
                  <option value="installment-12">Installment — 12 Months</option>
                  <option value="installment-24">Installment — 24 Months</option>
                  <option value="mortgage">Mortgage</option>
                  <option value="discuss">I&apos;d Like to Discuss Options</option>
                </select>
                {errors.paymentPlan && <p className="text-brand-red text-xs mt-1">{errors.paymentPlan.message}</p>}
              </div>

              <h3 className="font-heading font-semibold text-brand-blue-dark text-sm uppercase tracking-widest border-b border-brand-gray-100 pb-2 pt-4">Financial Information</h3>

              <div>
                <select {...register("employmentStatus", { required: "Required" })} className={`${inputClass} cursor-pointer`} defaultValue="">
                  <option value="" disabled>Employment Status *</option>
                  <option value="employed">Employed (Full-time)</option>
                  <option value="self-employed">Self-Employed / Business Owner</option>
                  <option value="retired">Retired</option>
                  <option value="diaspora">Diaspora</option>
                  <option value="other">Other</option>
                </select>
                {errors.employmentStatus && <p className="text-brand-red text-xs mt-1">{errors.employmentStatus.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input {...register("employer")} placeholder="Employer / Business Name" className={inputClass} />
                <input {...register("monthlyIncome")} placeholder="Monthly Income Range (₦)" className={inputClass} />
              </div>

              <textarea {...register("additionalInfo")} placeholder="Any additional information or special requirements..." rows={3} className={`${inputClass} resize-none`} />

              <div className="flex items-start gap-3 pt-2">
                <input {...register("agreeToTerms", { required: "You must agree to continue" })} type="checkbox" id="agreeApp" className="mt-1 accent-brand-blue" />
                <label htmlFor="agreeApp" className="text-brand-gray-600 text-xs leading-relaxed">
                  I confirm that the information provided is accurate. I have read and agree to the Data Privacy Policy and the Terms & Conditions of purchase.
                </label>
              </div>
              {errors.agreeToTerms && <p className="text-brand-red text-xs">{errors.agreeToTerms.message}</p>}

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center text-sm">
                {loading ? <><Loader2 size={15} className="animate-spin" /> Processing...</> : "Submit Application"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
