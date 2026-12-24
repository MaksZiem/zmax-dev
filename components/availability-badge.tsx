import { useTranslations } from "next-intl";

export function AvailabilityBadge({ online, className = "" }: { online: boolean; className?: string }) {
  const t = useTranslations("projects.availability");

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 text-xs ${className}`}>
      <span className="relative flex h-1.5 w-1.5" aria-hidden>
        {online && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:animate-ping" />
        )}
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${online ? "bg-accent" : "bg-muted"}`} />
      </span>
      {t(online ? "online" : "offline")}
    </span>
  );
}
