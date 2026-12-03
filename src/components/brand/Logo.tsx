import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "mark";
  className?: string;
  href?: string;
}

export function Logo({ variant = "full", className, href = "/" }: LogoProps) {
  const content = (
    <div className={cn("flex items-center gap-3", className)}>
      <ButterflyMark className="h-9 w-9 text-ricdon-purple" />
      {variant === "full" && (
        <div className="flex flex-col leading-none">
          <span className="font-heading text-lg font-extrabold tracking-tight">
            RICDON GROUP
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-ricdon-slate">
            Limited · Uganda
          </span>
        </div>
      )}
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}

function ButterflyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden>
      <path d="M20 20C20 20 8 8 6 14c-2 6 8 10 14 6z" fill="currentColor" opacity="0.9" />
      <path d="M20 20C20 20 32 8 34 14c2 6-8 10-14 6z" fill="currentColor" opacity="0.9" />
      <path d="M20 20C20 20 10 30 12 33c2 3 8-4 8-13z" fill="currentColor" opacity="0.6" />
      <path d="M20 20C20 20 30 30 28 33c-2 3-8-4-8-13z" fill="currentColor" opacity="0.6" />
      <rect x="19" y="12" width="2" height="16" rx="1" fill="currentColor" />
    </svg>
  );
}
