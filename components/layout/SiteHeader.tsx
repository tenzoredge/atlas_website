"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ExternalLink, Menu, X } from "lucide-react";
import { navigation } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/Button";
import { AtlasLogo } from "./BrandLogo";

function isActivePath(pathname: string, href: string): boolean {
  const normCurrent = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const normHref = href.endsWith("/") ? href : `${href}/`;
  return normCurrent === normHref;
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const solutionsRef = useRef<HTMLDivElement>(null);
  const loginRef = useRef<HTMLDivElement>(null);

  const solutionsActive = navigation.solutionsLinks.some((item) =>
    isActivePath(pathname, item.href)
  );

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setLoginOpen(false);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (solutionsRef.current && !solutionsRef.current.contains(target)) {
        setSolutionsOpen(false);
      }
      if (loginRef.current && !loginRef.current.contains(target)) {
        setLoginOpen(false);
      }
    }
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center rounded-md py-1"
        >
          <AtlasLogo
            tone="light"
            markSize={34}
            variant="endorsed"
            hideSubtitleOnMobile
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href="/features/"
            className={cn(
              "relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 hover:text-foreground",
              isActivePath(pathname, "/features/")
                ? "text-foreground"
                : "text-muted-foreground"
            )}
          >
            Features
            {isActivePath(pathname, "/features/") ? (
              <span
                className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-accent"
                aria-hidden="true"
              />
            ) : null}
          </Link>

          <div ref={solutionsRef} className="relative">
            <button
              type="button"
              aria-expanded={solutionsOpen}
              aria-haspopup="menu"
              onClick={() => {
                setSolutionsOpen((prev) => !prev);
                setLoginOpen(false);
              }}
              className={cn(
                "relative inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 hover:text-foreground cursor-pointer",
                solutionsActive ? "text-foreground" : "text-muted-foreground"
              )}
            >
              <span>{navigation.solutionsLabel}</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-150",
                  solutionsOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
              {solutionsActive ? (
                <span
                  className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
              ) : null}
            </button>

            {solutionsOpen ? (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-64 rounded-lg border border-border bg-card p-1.5 shadow-lg"
              >
                {navigation.solutionsLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setSolutionsOpen(false)}
                    className={cn(
                      "block rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted",
                      isActivePath(pathname, item.href)
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <Link
            href="/pricing/"
            className={cn(
              "relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 hover:text-foreground",
              isActivePath(pathname, "/pricing/")
                ? "text-foreground"
                : "text-muted-foreground"
            )}
          >
            Pricing
            {isActivePath(pathname, "/pricing/") ? (
              <span
                className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-accent"
                aria-hidden="true"
              />
            ) : null}
          </Link>

          <Link
            href="/demo/"
            className={cn(
              "relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 hover:text-foreground",
              isActivePath(pathname, "/demo/")
                ? "text-foreground"
                : "text-muted-foreground"
            )}
          >
            Demo
            {isActivePath(pathname, "/demo/") ? (
              <span
                className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-accent"
                aria-hidden="true"
              />
            ) : null}
          </Link>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <div ref={loginRef} className="relative flex items-center">
            <a
              href={navigation.loginMenu.primary.href}
              target="_blank"
              rel="noopener"
              className="rounded-l-md px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {navigation.loginMenu.label}
            </a>
            <button
              type="button"
              aria-label="More login options"
              aria-expanded={loginOpen}
              aria-haspopup="menu"
              onClick={() => {
                setLoginOpen((prev) => !prev);
                setSolutionsOpen(false);
              }}
              className="inline-flex h-9 w-7 items-center justify-center rounded-r-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
            >
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-150",
                  loginOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {loginOpen ? (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-72 rounded-lg border border-border bg-card p-1.5 shadow-lg"
              >
                <a
                  href={navigation.loginMenu.primary.href}
                  target="_blank"
                  rel="noopener"
                  role="menuitem"
                  onClick={() => setLoginOpen(false)}
                  className="flex items-start justify-between gap-2 rounded-md px-3 py-2.5 transition-colors hover:bg-muted"
                >
                  <span>
                    <span className="block text-sm font-semibold text-foreground">
                      {navigation.loginMenu.primary.label}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {navigation.loginMenu.primary.description}
                    </span>
                  </span>
                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                </a>
                <a
                  href={navigation.loginMenu.secondary.href}
                  target="_blank"
                  rel="noopener"
                  role="menuitem"
                  onClick={() => setLoginOpen(false)}
                  className="flex items-start justify-between gap-2 rounded-md px-3 py-2.5 transition-colors hover:bg-muted"
                >
                  <span>
                    <span className="block text-sm font-semibold text-foreground">
                      {navigation.loginMenu.secondary.label}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {navigation.loginMenu.secondary.description}
                    </span>
                  </span>
                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                </a>
                <div className="my-1 border-t border-border" />
                <Link
                  href={navigation.loginMenu.demoHint.href}
                  role="menuitem"
                  onClick={() => setLoginOpen(false)}
                  className="block rounded-md px-3 py-2 transition-colors hover:bg-muted"
                >
                  <span className="block text-sm font-semibold text-foreground">
                    {navigation.loginMenu.demoHint.label}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {navigation.loginMenu.demoHint.description}
                  </span>
                </Link>
              </div>
            ) : null}
          </div>

          <Link
            href={navigation.primaryCta.href}
            className={buttonClasses("primary", "default")}
          >
            {navigation.primaryCta.label}
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted cursor-pointer lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-border bg-card lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-site flex-col gap-1 px-4 py-4 sm:px-6"
          >
            <Link
              href="/features/"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "rounded-md px-3 py-2.5 text-base font-medium",
                isActivePath(pathname, "/features/")
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              Features
            </Link>

            <div className="px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-[0.12em] text-subtle-foreground">
              {navigation.solutionsLabel}
            </div>
            {navigation.solutionsLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2.5 text-base font-medium",
                  isActivePath(pathname, item.href)
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-1 border-t border-border pt-2">
              <Link
                href="/pricing/"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block rounded-md px-3 py-2.5 text-base font-medium",
                  isActivePath(pathname, "/pricing/")
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                Pricing
              </Link>
              <Link
                href="/demo/"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block rounded-md px-3 py-2.5 text-base font-medium",
                  isActivePath(pathname, "/demo/")
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                Demo
              </Link>
              <Link
                href="/contact/"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block rounded-md px-3 py-2.5 text-base font-medium",
                  isActivePath(pathname, "/contact/")
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                Contact / Book a demo
              </Link>
            </div>

            <div className="mt-3 flex flex-col gap-2 border-t border-border pt-4">
              <Link
                href={navigation.primaryCta.href}
                onClick={() => setMobileOpen(false)}
                className={buttonClasses("primary", "lg", "w-full")}
              >
                {navigation.primaryCta.label}
              </Link>
              <a
                href={navigation.loginMenu.primary.href}
                target="_blank"
                rel="noopener"
                onClick={() => setMobileOpen(false)}
                className={buttonClasses("outline", "lg", "w-full")}
              >
                {navigation.loginMenu.label}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={navigation.loginMenu.secondary.href}
                target="_blank"
                rel="noopener"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-md py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                {navigation.loginMenu.secondary.label}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
