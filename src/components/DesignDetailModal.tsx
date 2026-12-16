"use client";

import { useEffect } from "react";
import {
  Check,
  Maximize2,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import {
  buildDemoUrl,
  formatRupiah,
  getWhatsAppUrl,
  ORDER_FLOW_CONFIG,
  WHATSAPP_CONFIG,
  type DesignItem,
} from "@/config/catalog";
import PhoneMockup from "./PhoneMockup";

interface DesignDetailModalProps {
  design: DesignItem | null;
  onClose: () => void;
}

export default function DesignDetailModal({
  design,
  onClose,
}: DesignDetailModalProps) {
  useEffect(() => {
    if (!design) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [design, onClose]);

  if (!design) return null;

  const personalizedDemoUrl = buildDemoUrl(design.demoUrl);
  const whatsappUrl = getWhatsAppUrl(
    WHATSAPP_CONFIG.buildOrderMessage(design)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-design-title"
    >
      <div
        className="relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail desain"
          className="absolute right-3 top-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm ring-1 ring-slate-200/80 backdrop-blur-sm transition-colors hover:bg-slate-100 hover:text-slate-900 sm:right-4 sm:top-4"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto overscroll-contain p-4 pb-8 sm:p-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
            {/* Left Column: Live Invitation Iframe inside Phone Mockup */}
            <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-slate-100 to-violet-50/70 p-4 sm:p-5 md:col-span-5">
              <PhoneMockup className="mx-auto !w-[216px] !max-w-none sm:!w-[264px]">
              <iframe
                src={personalizedDemoUrl}
                title={`Live Demo ${design.name}`}
                className="absolute left-0 top-0 h-[768px] w-[384px] origin-top-left scale-50 border-0 bg-white sm:scale-[0.625]"
              />
            </PhoneMockup>

            <a
              href={personalizedDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Buka Layar Penuh
            </a>
          </div>

          {/* Right Column: Details & Order */}
          <div className="flex flex-col justify-between md:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {design.category}
                </span>
                {design.badge && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                    <Sparkles className="h-3 w-3" />
                    {design.badge}
                  </span>
                )}
              </div>

              <h2
                id="modal-design-title"
                className="mt-3 text-2xl font-bold text-slate-800 sm:text-3xl"
              >
                {design.name}
              </h2>

              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="text-2xl font-bold text-violet-700">
                  {formatRupiah(design.price)}
                </span>
                {design.originalPrice &&
                  design.originalPrice > design.price && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatRupiah(design.originalPrice)}
                    </span>
                  )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {design.description}
              </p>

              {/* Features List */}
              <div className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Fitur Unggulan
                </h3>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {design.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA WhatsApp */}
            <div className="mt-6 border-t border-slate-100 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-slate-700 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition-all hover:opacity-95 active:scale-[0.99]"
              >
                <MessageCircle className="h-5 w-5" />
                {ORDER_FLOW_CONFIG.selectButtonText}
              </a>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
