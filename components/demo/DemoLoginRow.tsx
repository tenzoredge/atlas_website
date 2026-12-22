import React from "react";
import { ExternalLink } from "lucide-react";
import { demoContent, type DemoAccount } from "@/content/demo";
import { buttonClasses } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";

export function DemoLoginRow({ account }: { account: DemoAccount }) {
  return (
    <li className="py-3 lg:py-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <h2 className="font-heading text-lg font-semibold text-foreground lg:text-xl">
            {account.role}
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground lg:text-base">
            Try: {account.tryThis}
          </p>
        </div>
        <a
          href={account.loginUrl}
          target="_blank"
          rel="noopener"
          aria-label={`${account.buttonLabel} (opens in a new tab)`}
          className={buttonClasses("primary", "default", "order-last shrink-0 sm:order-none")}
        >
          Open login
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
        <div className="flex items-center justify-between gap-2 sm:hidden">
          <code className="min-w-0 truncate font-mono text-sm text-foreground">{account.email}</code>
          <CopyButton
            value={account.email}
            label={demoContent.copyEmailLabel}
            copiedLabel={demoContent.copiedLabel}
          />
        </div>
      </div>
      <div className="mt-2 hidden items-center gap-3 sm:flex">
        <code className="font-mono text-base text-foreground">{account.email}</code>
        <CopyButton
          value={account.email}
          label={demoContent.copyEmailLabel}
          copiedLabel={demoContent.copiedLabel}
        />
      </div>
    </li>
  );
}
