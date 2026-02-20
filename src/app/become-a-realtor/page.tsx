"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";

type RealtorFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  experience: string;
  bio: string;
  agreeToTerms: boolean;
};

function RealtorForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<RealtorFormData>();

  const onSubmit = async (data: RealtorFormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Realtor application:", data);
    setLoading(false);
    setSubmitted(true);
    reset();
  };

  const inputClass = "w-full border border-brand-gray-200 px-4 py-3 font-body text-sm focus:outline-none focus:border-brand-blue transition-colors placeholder-brand-gray-400";

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center py-12 gap-3">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center">
          <CheckCircle size={32} className="text-emerald-500" />
        </div>
        <h3 className="font-heading font-semibold text-brand-blue-dark text-xl">Application Submitted!</h3>
        <p className="text-brand-gray-500 text-sm max-w-sm">
          Thank you for your interest in becoming an Osekpolo Realtor. Our partnerships team will contact you within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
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
      <div>
        <input {...register("email", { required: "Required" })} type="email" placeholder="Email Address *" className={inputClass} />
        {errors.email && <p className="text-brand-red text-xs mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <input {...register("phone", { required: "Required" })} type="tel" placeholder="Phone Number *" className={inputClass} />
        {errors.phone && <p className="text-brand-red text-xs mt-1">{errors.phone.message}</p>}
      </div>
      <div>
        <input {...register("address")} placeholder="Residential Address" className={inputClass} />
      </div>
      <div>
        <select {...register("experience", { required: "Required" })} className={`${inputClass} cursor-pointer`} defaultValue="">
          <option value="" disabled>Years of Real Estate Experience *</option>
          <option value="new">New to Real Estate</option>
          <option value="1-2">1–2 years</option>
          <option value="3-5">3–5 years</option>
          <option value="5+">5+ years</option>
        </select>
        {errors.experience && <p className="text-brand-red text-xs mt-1">{errors.experience.message}</p>}
      </div>
      <div>
        <textarea {...register("bio")} placeholder="Tell us about yourself and why you'd like to join our realtor network..." rows={4} className={`${inputClass} resize-none`} />
      </div>
      <div className="flex items-start gap-3">
        <input {...register("agreeToTerms", { required: "You must agree to continue" })} type="checkbox" id="agree" className="mt-1 accent-brand-blue" />
        <label htmlFor="agree" className="text-brand-gray-600 text-xs leading-relaxed">
          I agree to the terms of the Osekpolo Realtor Partnership Program and acknowledge that my information will be used for verification purposes.
        </label>
      </div>
      {errors.agreeToTerms && <p className="text-brand-red text-xs">{errors.agreeToTerms.message}</p>}

      <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
        {loading ? <><Loader2 size={15} className="animate-spin" /> Submitting...</> : "Submit Application"}
      </button>
    </form>
  );
}

export default function BecomeARealtorPage() {
  return (
    <>
      <section className="py-28 bg-hero-gradient relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="container-xl relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-red" />
            <span className="text-brand-red font-heading text-xs tracking-[0.2em] uppercase font-semibold">
              Partnership
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-white font-bold mb-4">
            Become a Realtor
          </h1>
          <p className="text-white/70 max-w-xl">
            Join our network of registered realtors and earn competitive commissions by selling premium Osekpolo properties.
          </p>
        </div>
      </section>

      <section className="section-py bg-brand-gray-50">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 bg-white p-8 shadow-luxury border border-brand-gray-100">
            <h2 className="font-display text-2xl text-brand-blue-dark font-bold mb-2">Realtor KYC Form</h2>
            <p className="text-brand-gray-500 text-sm mb-6">Fill in your details to apply to our realtor network.</p>
            <RealtorForm />
          </div>

          <div className="space-y-6">
            <div className="bg-brand-blue text-white p-6">
              <h3 className="font-heading font-semibold text-lg mb-4">Why Partner With Us?</h3>
              <ul className="space-y-3 text-sm text-white/80">
                {[
                  "Earn 5–10% commission on every sale",
                  "Access to exclusive property inventory",
                  "Marketing support & materials",
                  "Regular training & capacity building",
                  "Dedicated realtor support team",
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
