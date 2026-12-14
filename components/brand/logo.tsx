import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ onDark, className }: { onDark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="TyreConnect SA home" className={cn("inline-flex items-center gap-2.5", className)}>
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="13" stroke="#2563EB" strokeWidth="5" />
        <circle cx="16" cy="16" r="4" fill="#F97316" />
        <path d="M16 12V6M20 16h6M16 20v6M12 16H6" stroke={onDark ? "#fff" : "#101B33"} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className={cn("font-display text-lg font-extrabold tracking-tight", onDark ? "text-white" : "text-navy-900")}>
        TyreConnect <span className="font-semibold text-brand-600">SA</span>
      </span>
    </Link>
  );
}
