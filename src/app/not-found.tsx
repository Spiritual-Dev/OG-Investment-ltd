import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-brand-gray-50">
      <div className="text-center px-4">
        <div className="font-display text-[10rem] font-bold text-brand-blue/10 leading-none select-none">
          404
        </div>
        <h1 className="font-display text-3xl text-brand-blue-dark font-bold mb-3 -mt-8">
          Page Not Found
        </h1>
        <p className="text-brand-gray-500 text-sm mb-8 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            Back to Home <ArrowRight size={15} />
          </Link>
          <Link href="/listings" className="btn-outline-blue">
            View Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
