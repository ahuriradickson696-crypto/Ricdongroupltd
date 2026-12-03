import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "mark";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
  circular?: boolean;
}

const LOGO_SRC = "/logo.jpg";
const LOGO_ALT = "Ricdon Group";

const sizes = {
  sm: { box: "h-8 w-8", text: "text-base" },
  md: { box: "h-10 w-10", text: "text-lg" },
  lg: { box: "h-16 w-16", text: "text-2xl" },
};

export function Logo({
  variant = "full",
  size = "md",
  className,
  href = "/",
  circular = true,
}: LogoProps) {
  const s = sizes[size];

  const content = (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "relative shrink-0 overflow-hidden",
          s.box,
          circular ? "rounded-full ring-1 ring-black/10" : "rounded-md"
        )}
      >
        <Image
          src={LOGO_SRC}
          alt={LOGO_ALT}
          fill
          sizes={size === "lg" ? "64px" : size === "md" ? "40px" : "32px"}
          className="object-cover"
          priority
        />
      </div>
      {variant === "full" && (
        <div className="flex flex-col leading-none">
          <span className={cn("font-heading font-extrabold tracking-tight", s.text)}>
            RICDON GROUP
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-ricdon-slate">
            Limited Ãƒâ€šÃ‚Â· International
          </span>
        </div>
      )}
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}