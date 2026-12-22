import React from "react";
import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";
import { navigation } from "@/content/navigation";
import { siteConfig } from "@/content/site";
import { AtlasLogo, TenzorEdgeLogo } from "./BrandLogo";
import { CookiePreferencesButton } from "./CookieConsent";

export function SiteFooter() {
  const isRealEmail =
    siteConfig.contactEmail.includes("@") &&
    !siteConfig.contactEmail.includes("[OWNER");

  return (
    <footer className="bg-[#0B0D12] text-white">
      <div className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex">
              <AtlasLogo tone="dark" markSize={34} variant="endorsed" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A3A9B8]">
              {siteConfig.description} {siteConfig.taglineShort}
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-[#A3A9B8]">
              <Mail className="h-4 w-4 shrink-0 text-[#A3A9B8]" aria-hidden="true" />
              {isRealEmail ? (
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  {siteConfig.contactEmail}
                </a>
              ) : (
                <span>{siteConfig.contactEmail}</span>
              )}
            </div>
            <div className="mt-6 border-t border-[#262A35] pt-5">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-[#A3A9B8]">
                Made by
              </p>
              <a
                href={siteConfig.companyWebsite}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 hover:opacity-90"
              >
                <TenzorEdgeLogo tone="dark" iconSize={22} />
                <ExternalLink className="h-3.5 w-3.5 text-[#A3A9B8]" aria-hidden="true" />
              </a>
              <p className="mt-2 text-xs text-[#A3A9B8]">
                {siteConfig.companyTagline}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {navigation.footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="font-heading text-sm font-semibold text-white">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#A3A9B8] transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#262A35] pt-6 text-sm text-[#A3A9B8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.companyName} · {siteConfig.companyLocation}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={siteConfig.appUrl}
              target="_blank"
              rel="noopener"
              className="transition-colors hover:text-white"
            >
              Live app login
            </a>
            <Link href="/privacy/" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms/" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link href="/cookies/" className="transition-colors hover:text-white">
              Cookie policy
            </Link>
            <CookiePreferencesButton className="transition-colors hover:text-white">
              Cookie preferences
            </CookiePreferencesButton>
          </div>
        </div>
      </div>
    </footer>
  );
}
