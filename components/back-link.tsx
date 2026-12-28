import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftIcon } from "./icons";

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-background py-1 pl-1 pr-4 text-sm font-medium transition-colors hover:bg-surface"
    >
      <span className="grid size-7 place-items-center rounded-full bg-surface-strong transition-colors duration-300 group-hover:bg-accent group-hover:text-background">
        <ArrowLeftIcon className="transition-transform duration-300 group-hover:-translate-x-0.5 motion-reduce:transition-none" />
      </span>
      {children}
    </Link>
  );
}
