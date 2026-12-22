import React from "react";
import Link from "next/link";
import type { LegalSection } from "@/content/legal";
import { siteConfig } from "@/content/site";
import { buttonClasses } from "@/components/ui/Button";
import { CookiePreferencesButton } from "@/components/layout/CookieConsent";

interface LegalDocumentProps {
  sections: readonly LegalSection[];
}

export function LegalDocument({ sections }: LegalDocumentProps) {
  return (
    <section className="bg-background py-14 sm:py-16">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
        {sections.map((section) => (
          <article
            key={section.heading}
            className="rounded-xl border border-border bg-card p-6 shadow-card sm:p-8"
          >
            <h2 className="font-heading text-h3 font-semibold text-foreground">
              {section.heading}
            </h2>

            {section.paragraphs?.map((para) => (
              <p
                key={para}
                className="mt-3 text-base leading-relaxed text-muted-foreground"
              >
                {para}
              </p>
            ))}

            {section.bullets ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}

            {section.table ? (
              <div className="mt-5 overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/60">
                      {section.table.headers.map((header) => (
                        <th
                          key={header}
                          className="px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.06em] text-foreground"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {section.table.rows.map((row, idx) => (
                      <tr key={idx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="px-4 py-3 align-top leading-relaxed text-muted-foreground"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {section.showCookieButton || section.dpdpEmailLink || section.cookiePolicyLink ? (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {section.showCookieButton ? (
                  <CookiePreferencesButton
                    className={buttonClasses("outline", "sm")}
                  >
                    Open cookie preferences
                  </CookiePreferencesButton>
                ) : null}
                {section.dpdpEmailLink ? (
                  <a
                    href={`mailto:${siteConfig.contactEmail}?subject=DPDP%20Request`}
                    className={buttonClasses("ghost", "sm")}
                  >
                    Email DPDP Request
                  </a>
                ) : null}
                {section.cookiePolicyLink ? (
                  <Link
                    href="/cookies/"
                    className={buttonClasses("ghost", "sm")}
                  >
                    View Cookie Policy
                  </Link>
                ) : null}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
