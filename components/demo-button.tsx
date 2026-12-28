"use client";

import { useTranslations } from "next-intl";
import { useId, useRef } from "react";
import { DEMO_ACCOUNT } from "@/lib/site";
import { CopyButton } from "./copy-button";
import { AppWindowIcon, ExternalIcon } from "./icons";

export function DemoButton({ href, title, className }: { href: string; title: string; className: string }) {
  const t = useTranslations("projects.demoDialog");
  const tCommon = useTranslations("common");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const close = () => dialogRef.current?.close();

  const credentials = [
    { label: t("login"), value: DEMO_ACCOUNT.email },
    { label: t("password"), value: DEMO_ACCOUNT.password },
  ];

  return (
    <>
      <button type="button" onClick={() => dialogRef.current?.showModal()} className={className}>
        <AppWindowIcon />
        {t("open")}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={headingId}
        className="demo-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        <h2 id={headingId} className="text-xl font-semibold tracking-tight">
          {t("title")}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{t("lead", { title })}</p>

        <dl className="mt-5 space-y-3">
          {credentials.map(({ label, value }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-3 rounded-lg border border-line bg-background px-4 py-3"
            >
              <div className="min-w-0">
                <dt className="text-xs text-muted">{label}</dt>
                <dd className="truncate font-mono text-sm">{value}</dd>
              </div>
              <CopyButton value={value} label={tCommon("copy")} doneLabel={tCommon("copied")} />
            </div>
          ))}
        </dl>

        <p className="mt-4 text-xs leading-relaxed text-muted">{t("note")}</p>

        <div className="mt-6 flex flex-wrap justify-end gap-3 text-sm">
          <button
            type="button"
            onClick={close}
            className="rounded-lg border border-line-strong px-4 py-2 font-medium hover:bg-background"
          >
            {t("close")}
          </button>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 font-medium text-background hover:opacity-90"
          >
            {t("go")}
            <ExternalIcon />
          </a>
        </div>
      </dialog>
    </>
  );
}
