"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { legalContent } from "@/content/legal";
import { siteConfig } from "@/content/site";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const STORAGE_KEY = "atlas_v_consent_v1";
const OPEN_EVENT = "atlas:open-cookie-preferences";
const TWELVE_MONTHS_MS = 365 * 24 * 60 * 60 * 1000;

interface StoredConsent {
  analytics: boolean;
  updatedAt: number;
}

function readConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.updatedAt !== "number"
    ) {
      return null;
    }
    if (Date.now() - parsed.updatedAt > TWELVE_MONTHS_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function saveConsent(analytics: boolean) {
  const value: StoredConsent = { analytics, updatedAt: Date.now() };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // ignore storage errors in restricted browsing modes
  }
}

function deleteAnalyticsCookies() {
  const prefixes = ["_ga", "_gid", "_gat", "_clck", "_clsk", "CLID", "MUID"];
  const cookies = document.cookie.split(";");
  const hostParts = window.location.hostname.split(".");
  const domains = ["", window.location.hostname];
  if (hostParts.length >= 2) {
    domains.push(`.${hostParts.slice(-2).join(".")}`);
  }

  for (const rawCookie of cookies) {
    const name = rawCookie.split("=")[0]?.trim();
    if (!name) continue;
    if (!prefixes.some((p) => name === p || name.startsWith(p))) continue;
    for (const domain of domains) {
      const domainAttr = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}`;
    }
  }
}

function injectAnalyticsScripts() {
  const { gaId, clarityId } = siteConfig.analytics;

  if (gaId && !document.getElementById("atlas-ga-script")) {
    const gaSrc = document.createElement("script");
    gaSrc.id = "atlas-ga-script";
    gaSrc.async = true;
    gaSrc.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(gaSrc);

    const gaInit = document.createElement("script");
    gaInit.id = "atlas-ga-init";
    gaInit.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId.replace(/[^A-Za-z0-9-]/g, "")}',{anonymize_ip:true});`;
    document.head.appendChild(gaInit);
  }

  if (clarityId && !document.getElementById("atlas-clarity-init")) {
    const safeId = clarityId.replace(/[^A-Za-z0-9]/g, "");
    const clarity = document.createElement("script");
    clarity.id = "atlas-clarity-init";
    clarity.text = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${safeId}");`;
    document.head.appendChild(clarity);
  }
}

export function openCookiePreferences() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
  }
}

export function CookiePreferencesButton({
  children = "Cookie preferences",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className={cn("cursor-pointer", className)}
    >
      {children}
    </button>
  );
}

export function CookieConsent() {
  const copy = legalContent.consentBanner;
  const [bannerOpen, setBannerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [analyticsDraft, setAnalyticsDraft] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const existing = readConsent();
      if (!existing) {
        setBannerOpen(true);
      } else {
        setAnalyticsDraft(existing.analytics);
        if (existing.analytics) {
          injectAnalyticsScripts();
        }
      }
    });

    function handleOpen() {
      const current = readConsent();
      setAnalyticsDraft(current?.analytics ?? false);
      setModalOpen(true);
      setBannerOpen(false);
    }

    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setModalOpen(false);
    }

    window.addEventListener(OPEN_EVENT, handleOpen);
    document.addEventListener("keydown", handleEsc);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener(OPEN_EVENT, handleOpen);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  function applyChoice(allowAnalytics: boolean) {
    saveConsent(allowAnalytics);
    setAnalyticsDraft(allowAnalytics);
    setBannerOpen(false);
    setModalOpen(false);
    if (allowAnalytics) {
      injectAnalyticsScripts();
    } else {
      deleteAnalyticsCookies();
    }
  }

  return (
    <>
      {bannerOpen ? (
        <div
          role="region"
          aria-label={copy.heading}
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-4xl rounded-xl border border-[#262A35] bg-[#0B0D12] p-5 text-white shadow-stage sm:inset-x-6 sm:bottom-5 sm:p-6"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-heading text-base font-semibold text-white">
                {copy.heading}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A3A9B8]">
                {copy.body}{" "}
                <Link
                  href="/privacy/"
                  className="font-medium text-white underline underline-offset-4 hover:text-[#FF2D3D]"
                >
                  {copy.privacyLabel}
                </Link>
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap lg:shrink-0">
              <button
                type="button"
                onClick={() => {
                  setModalOpen(true);
                  setBannerOpen(false);
                }}
                className={buttonClasses("on-night-outline", "sm")}
              >
                {copy.manageLabel}
              </button>
              <button
                type="button"
                onClick={() => applyChoice(false)}
                className={buttonClasses("on-night-outline", "sm")}
              >
                {copy.rejectLabel}
              </button>
              <button
                type="button"
                onClick={() => applyChoice(true)}
                className={buttonClasses("accent", "sm")}
              >
                {copy.acceptLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-prefs-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-frame sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="cookie-prefs-title"
                  className="font-heading text-xl font-semibold text-foreground"
                >
                  {copy.dialogTitle}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {copy.dialogSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-lg border border-border bg-background p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    {copy.necessaryTitle}
                  </h3>
                  <span className="rounded-full border border-[#166534]/20 bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-semibold text-[#166534]">
                    {copy.necessaryBadge}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {copy.necessaryDesc}
                </p>
              </div>

              <div className="rounded-lg border border-border bg-background p-4">
                <label className="flex cursor-pointer items-center justify-between gap-3">
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    {copy.analyticsTitle}
                  </h3>
                  <input
                    type="checkbox"
                    aria-label="Allow analytics"
                    checked={analyticsDraft}
                    onChange={(e) => setAnalyticsDraft(e.target.checked)}
                    className="h-5 w-5 rounded border-input accent-primary cursor-pointer"
                  />
                </label>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {copy.analyticsDesc}
                </p>
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-subtle-foreground">
              {copy.dialogFooter}{" "}
              <Link
                href="/privacy/"
                onClick={() => setModalOpen(false)}
                className="font-medium text-foreground underline underline-offset-2"
              >
                Privacy notice
              </Link>{" "}
              and{" "}
              <Link
                href="/cookies/"
                onClick={() => setModalOpen(false)}
                className="font-medium text-foreground underline underline-offset-2"
              >
                Cookie policy
              </Link>
              .
            </p>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => applyChoice(false)}
                className={buttonClasses("outline", "sm")}
              >
                {copy.rejectAllLabel}
              </button>
              <button
                type="button"
                onClick={() => applyChoice(true)}
                className={buttonClasses("secondary", "sm")}
              >
                {copy.acceptAllLabel}
              </button>
              <button
                type="button"
                onClick={() => applyChoice(analyticsDraft)}
                className={buttonClasses("primary", "sm")}
              >
                {copy.saveLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
