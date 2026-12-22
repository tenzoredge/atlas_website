"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { demoContent } from "@/content/demo";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { DemoLoginRow } from "./DemoLoginRow";

type CompanyId = (typeof demoContent.companies)[number]["id"];

export function DemoDirectory() {
  const [selected, setSelected] = useState<CompanyId>("service-company");
  const company =
    demoContent.companies.find((c) => c.id === selected) ?? demoContent.companies[0];

  /* The home page links straight to a company: /demo/#internal-it */
  useEffect(() => {
    function readHash() {
      const match = demoContent.companies.find((c) => `#${c.id}` === window.location.hash);
      if (match) setSelected(match.id);
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  return (
    <>
      <section className="scene relative bg-background">
        {demoContent.companies.map((c) => (
          <span key={c.id} id={c.id} className="absolute top-0" />
        ))}
        <div className="mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div role="group" aria-label="Demo companies" className="grid grid-cols-2 lg:flex">
              {demoContent.companies.map((c) => {
                const active = c.id === selected;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelected(c.id)}
                    className={cn(
                      "cursor-pointer border-b-[3px] pb-3 text-left font-heading text-base font-semibold transition-colors lg:pr-10 lg:text-2xl",
                      active
                        ? "border-accent text-foreground"
                        : "border-border text-muted-foreground hover:border-[#A3A9B8] hover:text-foreground"
                    )}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-3">
              <p className="text-sm text-muted-foreground">
                One password for everyone:{" "}
                <code className="block whitespace-nowrap font-mono text-base font-medium text-foreground sm:inline">
                  {siteConfig.demoPassword}
                </code>
              </p>
              <CopyButton
                value={siteConfig.demoPassword}
                label={demoContent.copyPasswordLabel}
                copiedLabel={demoContent.copiedLabel}
              />
            </div>
          </div>

          <div
            key={company.id}
            className="animate-panel-in mt-4 grid items-center gap-8 lg:mt-9 lg:grid-cols-12 lg:gap-12"
          >
            <figure className="hidden lg:col-span-5 lg:block">
              <Image
                src={company.preview.src}
                alt={company.preview.alt}
                width={1024}
                height={640}
                className="block h-auto w-full rounded-xl border border-border shadow-frame"
              />
              <figcaption className="mt-3 text-base text-muted-foreground">
                {company.subtitle}
              </figcaption>
            </figure>
            <ul className="divide-y divide-border border-y border-border lg:col-span-7">
              {company.accounts.map((account) => (
                <DemoLoginRow key={account.id} account={account} />
              ))}
            </ul>
          </div>
          <p className="mt-3 text-sm lg:mt-5 text-muted-foreground">
            <span className="hidden sm:inline">{demoContent.serverNote}. </span>
            <a
              href={siteConfig.loginUrl}
              target="_blank"
              rel="noopener"
              className="font-semibold text-foreground underline underline-offset-4"
            >
              Already a customer? Log in here
            </a>
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-site gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-8 lg:py-14">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-h3 font-semibold text-foreground">
              {demoContent.notesTitle}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-muted-foreground">
              {demoContent.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-heading text-h3 font-semibold text-foreground">
              {demoContent.guidedTour.title}
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              {demoContent.guidedTour.description}
            </p>
            <Link
              href={demoContent.guidedTour.ctaHref}
              className={buttonClasses("primary", "lg", "mt-5")}
            >
              {demoContent.guidedTour.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
