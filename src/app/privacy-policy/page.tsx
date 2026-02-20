import type { Metadata } from "next";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${company.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="py-24 bg-hero-gradient relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
        <div className="container-xl relative">
          <h1 className="font-display text-5xl text-white font-bold mb-2">Privacy Policy</h1>
          <p className="text-white/60 text-sm">Last updated: January 2025</p>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-xl max-w-3xl prose-custom">
          <div className="space-y-8 text-brand-gray-600 text-sm leading-relaxed">

            <div>
              <h2 className="font-heading font-semibold text-brand-blue-dark text-xl mb-3">1. Introduction</h2>
              <p>
                {company.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting your personal
                information and your right to privacy. This Privacy Policy explains how we collect, use,
                disclose, and safeguard your information when you visit our website or contact us.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-semibold text-brand-blue-dark text-xl mb-3">2. Information We Collect</h2>
              <p>We may collect the following types of personal information:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Name, email address, phone number</li>
                <li>Property preferences and requirements</li>
                <li>Location data (city/country)</li>
                <li>Communications sent to us via forms or email</li>
                <li>Website usage data (analytics, cookies)</li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading font-semibold text-brand-blue-dark text-xl mb-3">3. How We Use Your Information</h2>
              <p>We use your information to:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Respond to your property enquiries and consultation requests</li>
                <li>Send relevant property listings and updates (with your consent)</li>
                <li>Process applications and transactions</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading font-semibold text-brand-blue-dark text-xl mb-3">4. Information Sharing</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties.
                We may share your information with trusted service providers who assist us in
                operating our website and business, provided they agree to keep your information confidential.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-semibold text-brand-blue-dark text-xl mb-3">5. Cookies</h2>
              <p>
                Our website may use cookies to enhance your browsing experience. You can choose
                to disable cookies in your browser settings, though this may affect some functionality
                of our website.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-semibold text-brand-blue-dark text-xl mb-3">6. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction. However,
                no internet transmission is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-semibold text-brand-blue-dark text-xl mb-3">7. Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your personal data</li>
                <li>Opt out of marketing communications at any time</li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading font-semibold text-brand-blue-dark text-xl mb-3">8. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at:{" "}
                <a href={`mailto:${company.email}`} className="text-brand-blue hover:text-brand-red transition-colors underline">
                  {company.email}
                </a>
                <br />
                {company.address}
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
