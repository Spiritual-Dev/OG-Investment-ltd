"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

type Props = {
  propertyTitle?: string;
  compact?: boolean;
};

export default function ConsultationForm({ propertyTitle, compact }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    // Simulate form submission — replace with your actual form API
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Form data:", { ...data, property: propertyTitle });
    setLoading(false);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center py-8 gap-3">
        <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center">
          <CheckCircle size={28} className="text-emerald-500" />
        </div>
        <h3 className="font-heading font-semibold text-brand-blue-dark text-lg">
          Thank You!
        </h3>
        <p className="text-brand-gray-500 text-sm">
          Your message has been received. Our team will contact you within 24
          hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-brand-blue text-sm font-heading font-medium hover:text-brand-red transition-colors mt-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass = cn(
    "w-full border font-body text-sm transition-colors focus:outline-none focus:border-brand-blue",
    compact ? "px-3 py-2.5" : "px-4 py-3",
    "border-brand-gray-200 placeholder-brand-gray-400 text-brand-gray-800"
  );

  const errorClass = "text-brand-red text-xs mt-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {propertyTitle && !compact && (
        <div className="bg-brand-blue/5 border-l-2 border-brand-blue p-3 mb-2">
          <p className="text-brand-blue text-xs font-heading font-medium">
            Enquiring about: {propertyTitle}
          </p>
        </div>
      )}

      <div className={compact ? "space-y-3" : "grid grid-cols-1 sm:grid-cols-2 gap-4"}>
        <div>
          <input
            {...register("firstName", { required: "First name is required" })}
            placeholder="First Name *"
            className={inputClass}
          />
          {errors.firstName && (
            <p className={errorClass}>{errors.firstName.message}</p>
          )}
        </div>
        <div>
          <input
            {...register("lastName", { required: "Last name is required" })}
            placeholder="Last Name *"
            className={inputClass}
          />
          {errors.lastName && (
            <p className={errorClass}>{errors.lastName.message}</p>
          )}
        </div>
      </div>

      <div>
        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email",
            },
          })}
          type="email"
          placeholder="Email Address *"
          className={inputClass}
        />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      <div>
        <input
          {...register("phone", { required: "Phone number is required" })}
          type="tel"
          placeholder="Phone / WhatsApp *"
          className={inputClass}
        />
        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
      </div>

      <div>
        <select
          {...register("interest", { required: "Please select an option" })}
          className={cn(inputClass, "cursor-pointer")}
          defaultValue=""
        >
          <option value="" disabled>
            I&apos;m interested in... *
          </option>
          <option value="property-information">Property Information</option>
          <option value="site-inspection">Site Inspection</option>
          <option value="property-investment">Property Investment</option>
          <option value="joint-venture">Joint Venture</option>
          <option value="mortgage">Mortgage</option>
          <option value="others">Others</option>
        </select>
        {errors.interest && (
          <p className={errorClass}>{errors.interest.message}</p>
        )}
      </div>

      {!compact && (
        <div>
          <textarea
            {...register("message")}
            placeholder="Tell us more about what you're looking for..."
            rows={4}
            className={cn(inputClass, "resize-none")}
          />
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full justify-center"
      >
        {loading ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Sending...
          </>
        ) : (
          "Submit Enquiry"
        )}
      </button>

      <p className="text-brand-gray-400 text-[11px] text-center">
        By submitting this form, I acknowledge that I have read and agree to
        the{" "}
        <a href="/privacy-policy" className="underline hover:text-brand-blue">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
