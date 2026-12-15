"use client";

import { ExternalLink, MessageCircle, Sparkles } from "lucide-react";
import {
  buildDemoUrl,
  formatRupiah,
  getWhatsAppUrl,
  ORDER_FLOW_CONFIG,
  WHATSAPP_CONFIG,
  type DesignItem,
} from "@/config/catalog";
import PhoneMockup from "./PhoneMockup";

interface DesignCardProps {
  design: DesignItem;
  onOpenDetail: (design: DesignItem) => void;
}

export default function DesignCard({ design, onOpenDetail }: DesignCardProps) {
  const personalizedDemoUrl = buildDemoUrl(design.demoUrl);
  const whatsappUrl = getWhatsAppUrl(
    WHATSAPP_CONFIG.buildOrderMessage(design)
  );

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3 sm:p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-slate-200/70 active:scale-[0.99]">
      <div>
        {/* Thumbnail Cover dalam Bingkai HP (klik untuk buka modal preview iframe & detail) */}
        <div
          onClick={() => onOpenDetail(design)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenDetail(design);
            }
          }}
          aria-label={`Lihat detail dan preview ${design.name}`}
          className="relative mb-3.5 cursor-pointer overflow-hidden rounded-xl bg-gradient-to-b from-slate-100 via-slate-50 to-violet-50/70 px-3 pt-4 pb-2 transition-colors group-hover:from-slate-100 group-hover:to-violet-100/60"
        >
          {design.badge && (
            <span
              className={`absolute left-2.5 top-2.5 z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide shadow-sm sm:text-xs ${
                design.badge === "Terlaris"
                  ? "bg-violet-600 text-white"
                  : "bg-slate-700 text-white"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              {design.badge}
            </span>
          )}

          <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <PhoneMockup
              imageSrc={design.thumbnail}
              imageAlt={`Cover undangan ${design.name}`}
              className="max-w-[140px] sm:max-w-[165px]"
            />
          </div>
        </div>

        {/* Category & Title */}
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            {design.category}
          </span>
        </div>

        <h3
          onClick={() => onOpenDetail(design)}
          className="cursor-pointer line-clamp-1 text-sm font-semibold text-slate-800 transition-colors hover:text-violet-700 sm:text-base"
        >
          {design.name}
        </h3>

        {/* Price */}
        <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-sm font-bold text-slate-800 sm:text-base">
            {formatRupiah(design.price)}
          </span>
          {design.originalPrice && design.originalPrice > design.price && (
            <span className="text-xs text-slate-400 line-through">
              {formatRupiah(design.originalPrice)}
            </span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <a
          href={personalizedDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Lihat Demo
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-700 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-600"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {ORDER_FLOW_CONFIG.selectButtonText}
        </a>
      </div>
    </article>
  );
}
