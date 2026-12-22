import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-[#0B0D12] py-20 text-white">
      <div className="relative mx-auto max-w-lg px-4 text-center sm:px-6">
        <p className="font-mono text-base font-medium text-[#A3A9B8]">404</p>
        <h1 className="mt-3 font-heading text-h1 font-bold text-white">
          This one isn’t in the register.
        </h1>
        <p className="mt-3 text-lead text-[#A3A9B8]">
          We couldn’t find that page. It may have been moved, retired or never
          tagged. Let’s get you somewhere useful.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonClasses("on-night-primary", "lg", "w-full sm:w-auto")}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
          <Link href="/demo/" className={buttonClasses("on-night-outline", "lg", "w-full sm:w-auto")}>
            Open the live demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
