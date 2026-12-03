import Image from "next/image";

interface HeroImageProps {
  src?: string;
  alt?: string;
  priority?: boolean;
  variant?: "purple" | "black" | "olive" | "rose" | "amber";
}

const gradients: Record<NonNullable<HeroImageProps["variant"]>, string> = {
  purple: "bg-gradient-to-br from-[#6C3473]/40 via-[#4a2150]/30 to-black/20",
  black: "bg-gradient-to-br from-black/80 via-black/60 to-black/40",
  olive: "bg-gradient-to-br from-[#6B7F3A]/50 via-[#4a5a28]/40 to-black/30",
  rose: "bg-gradient-to-br from-[#B0304A]/50 via-[#7a1f32]/40 to-black/30",
  amber: "bg-gradient-to-br from-[#D9822B]/50 via-[#a85e1a]/40 to-black/30",
};

export function HeroImage({ src, alt = "", priority = false, variant = "purple" }: HeroImageProps) {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {src ? (
        <>
          <Image src={src} alt={alt} fill priority={priority} className="object-cover" sizes="100vw" />
          <div className={`absolute inset-0 ${gradients[variant]}`} />
        </>
      ) : (
        <div className={`absolute inset-0 ${gradients[variant]}`} />
      )}
    </div>
  );
}