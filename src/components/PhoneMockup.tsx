import Image from "next/image";
import type { ReactNode } from "react";

interface PhoneMockupProps {
  imageSrc?: string;
  imageAlt?: string;
  priority?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function PhoneMockup({
  imageSrc,
  imageAlt = "Preview desain undangan digital",
  priority = false,
  className = "",
  children,
}: PhoneMockupProps) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[240px] rounded-[2.2rem] border-[6px] border-slate-800 bg-slate-900 p-1.5 shadow-xl shadow-slate-300/60 ${className}`}
    >
      {/* Speaker / Dynamic Island */}
      <div className="pointer-events-none absolute left-1/2 top-2.5 z-20 h-3.5 w-16 -translate-x-1/2 rounded-full bg-slate-900/95 ring-1 ring-slate-700/60" />

      {/* Screen */}
      <div className="relative aspect-[9/18] w-full overflow-hidden rounded-[1.7rem] bg-white">
        {children ? (
          children
        ) : imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 240px"
            className="object-cover"
          />
        ) : null}
      </div>
    </div>
  );
}
