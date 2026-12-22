"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { contactContent } from "@/content/contact";
import { pricingContent } from "@/content/pricing";
import { submitLead, type CompanyType, type LeadIntent } from "@/lib/submit-lead";
import {
  MIN_SUBMIT_MS,
  validateLeadForm,
  type LeadFieldErrors,
} from "@/lib/validation";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface ContactFormProps {
  intent?: LeadIntent;
  title?: string;
}

function ContactFormInner({ intent = "contact", title }: ContactFormProps) {
  const isPricing = intent === "pricing";
  const searchParams = useSearchParams();
  const initialPlan = searchParams.get("plan") ?? "";

  const mountedAtRef = useRef<number>(0);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyType, setCompanyType] = useState<CompanyType | "">("");
  const [assetCount, setAssetCount] = useState("");
  const [planOverride, setPlanOverride] = useState<string | null>(null);
  const plan = planOverride ?? initialPlan;
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<LeadFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const elapsedMs = Date.now() - mountedAtRef.current;

    const validationErrors = validateLeadForm({
      intent,
      name,
      company,
      workEmail,
      phone,
      companyType,
      assetCount,
      plan,
      message,
      consent,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (website.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    if (elapsedMs < MIN_SUBMIT_MS) {
      setErrors({
        form: "Please wait a couple of seconds and submit the form again.",
      });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const result = await submitLead({
        intent,
        name: name.trim(),
        company: company.trim(),
        workEmail: workEmail.trim(),
        phone: phone.trim(),
        companyType,
        assetCount,
        plan: plan.trim(),
        message: message.trim(),
        consent,
        website,
        elapsedMs,
      });

      if (!result.ok) {
        setErrors({
          form:
            result.error ??
            "Could not send your request. Please try again shortly.",
        });
        return;
      }

      setSubmitted(true);
    } catch {
      setErrors({
        form: "Something went wrong while sending. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[#166534]/25 bg-card p-8 shadow-card"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-5 font-heading text-h2 font-semibold text-foreground">
          {isPricing
            ? pricingContent.requestCard.thankYouTitle
            : contactContent.thankYou.title}
        </h2>
        <p className="mt-3 text-base text-muted-foreground">
          {isPricing
            ? pricingContent.requestCard.thankYouBody
            : contactContent.thankYou.body}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link href="/demo/" className={buttonClasses("primary", "lg")}>
            {contactContent.thankYou.demoLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/" className={buttonClasses("outline", "lg")}>
            {contactContent.thankYou.homeLabel}
          </Link>
        </div>
      </div>
    );
  }

  const inputBase =
    "mt-1.5 block h-12 lg:h-11 w-full rounded-md border border-input bg-muted/40 px-3.5 text-base text-foreground placeholder:text-subtle-foreground transition-colors focus:border-primary focus:bg-card";

  const idPrefix = isPricing ? "pricing-" : "";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-card p-5 text-foreground shadow-card sm:p-7"
    >
      {title ? (
        <h2 className="mb-5 font-heading text-h2 font-semibold tracking-[-0.02em]">{title}</h2>
      ) : null}
      {/* Honeypot field — visually hidden and excluded from tab/assistive flow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`${idPrefix}website`}>Website</label>
        <input
          id={`${idPrefix}website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errors.form ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-md border border-[#991B1B]/25 bg-[#FEE2E2] px-4 py-3 text-sm font-medium text-[#991B1B]"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errors.form}</span>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor={`${idPrefix}name`} className="block text-sm font-medium text-foreground">
            {contactContent.fields.name.label} <span className="text-[#991B1B]">*</span>
          </label>
          <input
            id={`${idPrefix}name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={contactContent.fields.name.placeholder}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}name-error` : undefined}
            className={cn(inputBase, errors.name && "border-[#991B1B]")}
          />
          {errors.name ? (
            <p id={`${idPrefix}name-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-[#991B1B]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${idPrefix}company`} className="block text-sm font-medium text-foreground">
            {contactContent.fields.company.label} <span className="text-[#991B1B]">*</span>
          </label>
          <input
            id={`${idPrefix}company`}
            name="company"
            type="text"
            required
            autoComplete="organization"
            placeholder={contactContent.fields.company.placeholder}
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              if (errors.company) setErrors((p) => ({ ...p, company: undefined }));
            }}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? `${idPrefix}company-error` : undefined}
            className={cn(inputBase, errors.company && "border-[#991B1B]")}
          />
          {errors.company ? (
            <p id={`${idPrefix}company-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-[#991B1B]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.company}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${idPrefix}workEmail`} className="block text-sm font-medium text-foreground">
            {contactContent.fields.workEmail.label} <span className="text-[#991B1B]">*</span>
          </label>
          <input
            id={`${idPrefix}workEmail`}
            name="workEmail"
            type="email"
            required
            autoComplete="email"
            placeholder={contactContent.fields.workEmail.placeholder}
            value={workEmail}
            onChange={(e) => {
              setWorkEmail(e.target.value);
              if (errors.workEmail) setErrors((p) => ({ ...p, workEmail: undefined }));
            }}
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? `${idPrefix}workEmail-error` : undefined}
            className={cn(inputBase, errors.workEmail && "border-[#991B1B]")}
          />
          {errors.workEmail ? (
            <p id={`${idPrefix}workEmail-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-[#991B1B]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.workEmail}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${idPrefix}phone`} className="block text-sm font-medium text-foreground">
            {contactContent.fields.phone.label}
          </label>
          <input
            id={`${idPrefix}phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={contactContent.fields.phone.placeholder}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${idPrefix}phone-error` : undefined}
            className={cn(inputBase, errors.phone && "border-[#991B1B]")}
          />
          {errors.phone ? (
            <p id={`${idPrefix}phone-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-[#991B1B]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${idPrefix}companyType`} className="block text-sm font-medium text-foreground">
            {contactContent.fields.companyType.label} <span className="text-[#991B1B]">*</span>
          </label>
          <div className="relative mt-1.5">
            <select
              id={`${idPrefix}companyType`}
              name="companyType"
              required
              value={companyType}
              onChange={(e) => {
                setCompanyType(e.target.value as CompanyType | "");
                if (errors.companyType) setErrors((p) => ({ ...p, companyType: undefined }));
              }}
              aria-invalid={Boolean(errors.companyType)}
              aria-describedby={errors.companyType ? `${idPrefix}companyType-error` : undefined}
              className={cn(
                inputBase,
                "atlas-select mt-0 appearance-none pr-10",
                errors.companyType && "border-[#991B1B]"
              )}
            >
              <option value="">Select type</option>
              {contactContent.fields.companyType.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          {errors.companyType ? (
            <p id={`${idPrefix}companyType-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-[#991B1B]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.companyType}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${idPrefix}assetCount`} className="block text-sm font-medium text-foreground">
            {contactContent.fields.assetCount.label}
          </label>
          <div className="relative mt-1.5">
            <select
              id={`${idPrefix}assetCount`}
              name="assetCount"
              value={assetCount}
              onChange={(e) => setAssetCount(e.target.value)}
              className={cn(inputBase, "atlas-select mt-0 appearance-none pr-10")}
            >
              <option value="">{contactContent.fields.assetCount.placeholder}</option>
              {contactContent.fields.assetCount.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
        </div>

        {!isPricing && initialPlan ? (
          <div className="sm:col-span-full">
            <label htmlFor={`${idPrefix}plan`} className="block text-sm font-medium text-foreground">
              {contactContent.fields.plan.label}
            </label>
            <input
              id={`${idPrefix}plan`}
              name="plan"
              type="text"
              placeholder={contactContent.fields.plan.placeholder}
              value={plan}
              onChange={(e) => setPlanOverride(e.target.value)}
              className={inputBase}
            />
          </div>
        ) : null}

        <div className="sm:col-span-full">
          <label htmlFor={`${idPrefix}message`} className="block text-sm font-medium text-foreground">
            {contactContent.fields.message.label}
          </label>
          <textarea
            id={`${idPrefix}message`}
            name="message"
            rows={3}
            placeholder={
              isPricing
                ? "Tell us about your team size, number of branches or customers, and whether you need QR sticker packs or onboarding support…"
                : contactContent.fields.message.placeholder
            }
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1.5 block w-full rounded-md border border-input bg-muted/40 px-3.5 py-3 text-base text-foreground placeholder:text-subtle-foreground transition-colors focus:border-primary focus:bg-card"
          />
        </div>

        <div className="sm:col-span-full">
          <label className="flex items-start gap-3 text-sm leading-relaxed text-foreground cursor-pointer">
            <input
              id={`${idPrefix}consent`}
              name="consent"
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (errors.consent) setErrors((p) => ({ ...p, consent: undefined }));
              }}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? `${idPrefix}consent-error` : undefined}
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-input accent-primary cursor-pointer"
            />
            <span className="flex-1">
              {(() => {
                const words = contactContent.fields.consent.label.trim().split(" ");
                const last = words.pop() ?? "";
                return (
                  <>
                    {words.join(" ")}{" "}
                    <span className="whitespace-nowrap">
                      {last}
                      <span className="text-[#991B1B]" aria-hidden="true">{"\u00A0"}*</span>
                    </span>
                  </>
                );
              })()}
            </span>
          </label>
          {errors.consent ? (
            <p id={`${idPrefix}consent-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-[#991B1B]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.consent}</span>
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <button
          type="submit"
          disabled={submitting}
          className={buttonClasses(isPricing ? "accent" : "primary", "xl", "w-full sm:w-auto")}
        >
          {submitting
            ? isPricing
              ? pricingContent.requestCard.submittingLabel
              : contactContent.submittingLabel
            : isPricing
              ? pricingContent.requestCard.submitLabel
              : contactContent.submitLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

export function ContactForm({ intent = "contact", title }: ContactFormProps) {
  return (
    <Suspense
      fallback={
        <div className="rounded-xl border border-border bg-card p-8 text-base text-muted-foreground shadow-card">
          Loading form…
        </div>
      }
    >
      <ContactFormInner intent={intent} title={title} />
    </Suspense>
  );
}
