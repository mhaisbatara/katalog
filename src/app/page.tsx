import {
  ArrowDown,
  Heart,
  Instagram,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import CatalogSection from "@/components/CatalogSection";
import FaqAccordion from "@/components/FaqAccordion";
import HeroPhoneCarousel from "@/components/HeroPhoneCarousel";
import RevealOnScroll from "@/components/RevealOnScroll";
import {
  DESIGNS,
  FAQ_ITEMS,
  getWhatsAppUrl,
  ORDER_FLOW_CONFIG,
  ORDER_STEPS,
  SITE_CONFIG,
  WHATSAPP_CONFIG,
} from "@/config/catalog";

export default function HomePage() {
  const generalWaUrl = getWhatsAppUrl(WHATSAPP_CONFIG.generalMessage);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      {/* 1. HEADER STICKY */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#"
            className="flex items-center gap-2 text-slate-800 transition-opacity hover:opacity-85"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-slate-600 to-violet-500 text-white shadow-sm">
              <Heart className="h-4 w-4 fill-white" />
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight leading-none text-slate-800">
              {SITE_CONFIG.brandName}
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#katalog" className="transition-colors hover:text-violet-700">
              Katalog Desain
            </a>
            <a href="#cara-pesan" className="transition-colors hover:text-violet-700">
              Cara Pesan
            </a>
            <a href="#faq" className="transition-colors hover:text-violet-700">
              FAQ
            </a>
          </nav>

          <a
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-slate-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-violet-600 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Pesan via WhatsApp</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-violet-50/40 pt-10 pb-14 sm:pt-16 sm:pb-24">
          {/* Decorative Soft Blobs */}
          <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-slate-200/50 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
            <div className="text-center md:col-span-7 md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 text-xs font-semibold text-violet-700">
                <Sparkles className="h-3.5 w-3.5" />
                {ORDER_FLOW_CONFIG.heroEyebrow}
              </span>

              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.15] tracking-tight text-slate-800 sm:text-5xl lg:text-6xl">
                {ORDER_FLOW_CONFIG.heroHeadline}
              </h1>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base md:mx-0">
                Bagikan momen bahagia Anda dengan desain undangan digital yang
                estetik, interaktif, dan praktis dikirim ke seluruh tamu melalui
                WhatsApp.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row md:justify-start">
                <a
                  href="#katalog"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-slate-700 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition-all hover:opacity-95 active:scale-[0.99] sm:w-auto"
                >
                  Lihat Pilihan Desain
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="#cara-pesan"
                  className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700 sm:w-auto"
                >
                  Cara Pemesanan
                </a>
              </div>
              <p className="mt-3 text-xs font-medium text-slate-500 sm:text-sm md:text-left">
                {ORDER_FLOW_CONFIG.heroPaymentNote}
              </p>
            </div>

            {/* Hero Phone Mockup (Auto-cycling all designs) */}
            <div className="md:col-span-5">
              <RevealOnScroll>
                <HeroPhoneCarousel designs={DESIGNS} />
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* 3, 4 & 5. FILTER, GRID DESAIN & MODAL DETAIL */}
        <CatalogSection />

        {/* 6. CARA PEMESANAN */}
        <section
          id="cara-pesan"
          className="bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-violet-100/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-700">
                {ORDER_FLOW_CONFIG.badgeText}
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
                {ORDER_FLOW_CONFIG.sectionTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                {ORDER_FLOW_CONFIG.sectionSubtitle}
              </p>
            </RevealOnScroll>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ORDER_STEPS.map((item, idx) => (
                <RevealOnScroll key={item.step} delayMs={idx * 90}>
                  <div className="h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-700 to-violet-600 text-sm font-bold text-white shadow-sm">
                      0{item.step}
                    </span>
                    <h3 className="mt-4 text-base font-bold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section
          id="faq"
          className="bg-gradient-to-b from-slate-50 to-violet-50/40 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll className="text-center">
              <span className="inline-block rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
                Tanya Jawab
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
                Pertanyaan Umum
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Informasi seputar proses pengerjaan, revisi, hingga cara
                membagikan undangan.
              </p>
            </RevealOnScroll>

            <RevealOnScroll className="mt-8">
              <FaqAccordion items={FAQ_ITEMS} />
            </RevealOnScroll>
          </div>
        </section>
      </main>

      {/* 9. FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-800 text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-white">
              {SITE_CONFIG.brandName}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {SITE_CONFIG.brandTagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-violet-600"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Admin
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-violet-600"
            >
              <Instagram className="h-4 w-4" />
              {SITE_CONFIG.instagramHandle}
            </a>
          </div>

          <p className="text-xs text-slate-400">
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All
            rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
