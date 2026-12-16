"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpDown,
  ChevronDown,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import {
  CATEGORIES,
  DESIGNS,
  PRICE_RANGES,
  SORT_OPTIONS,
  type DesignCategory,
  type DesignItem,
} from "@/config/catalog";
import DesignCard from "./DesignCard";
import DesignDetailModal from "./DesignDetailModal";

export default function CatalogSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<DesignCategory>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRangeId, setPriceRangeId] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [activeDesign, setActiveDesign] = useState<DesignItem | null>(null);

  const filteredDesigns = useMemo(() => {
    const selectedRange =
      PRICE_RANGES.find((r) => r.id === priceRangeId) ?? PRICE_RANGES[0];

    const filtered = DESIGNS.filter((item) => {
      const matchesCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      const matchesPrice =
        item.price >= selectedRange.min && item.price <= selectedRange.max;
      return matchesCategory && matchesSearch && matchesPrice;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return b.popularity - a.popularity;
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "newest":
        default:
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
      }
    });
  }, [selectedCategory, searchQuery, priceRangeId, sortBy]);

  const handleReset = () => {
    setSelectedCategory("Semua");
    setSearchQuery("");
    setPriceRangeId("all");
    setSortBy("newest");
  };

  // Menjaga grid tetap rapi & proporsional saat 1-2 produk (tidak melebar di desktop)
  const gridContainerClass =
    filteredDesigns.length === 1
      ? "mx-auto mt-5 grid max-w-xs grid-cols-1 gap-4"
      : filteredDesigns.length === 2
        ? "mx-auto mt-5 grid max-w-2xl grid-cols-2 gap-3.5 sm:gap-6"
        : "mt-5 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4";

  return (
    <section id="katalog" className="scroll-mt-14 py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-violet-100/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-700">
            Koleksi Pilihan
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
            Temukan Desain Impian Anda
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Pilih tema yang paling sesuai dengan karakter acara pernikahan Anda.
            Semua desain tampil responsif di setiap perangkat.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-6 space-y-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:mt-8 sm:space-y-4 sm:rounded-3xl sm:p-5">
          {/* Category Pills */}
          <div className="-mx-0.5 flex flex-nowrap items-center gap-1.5 overflow-x-auto px-0.5 py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:p-0">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-all sm:px-4 sm:text-sm ${
                    active
                      ? "bg-slate-700 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search, Price Range & Sort */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-12 sm:gap-3">
            {/* Search */}
            <div className="relative col-span-2 sm:col-span-6">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 sm:left-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama desain..."
                aria-label="Cari nama desain"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-100 sm:py-2.5 sm:pl-10 sm:pr-4 sm:text-sm"
              />
            </div>

            {/* Price Filter */}
            <div className="relative col-span-1 sm:col-span-3">
              <SlidersHorizontal className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 sm:left-3.5 sm:h-4 sm:w-4" />
              <select
                value={priceRangeId}
                onChange={(e) => setPriceRangeId(e.target.value)}
                aria-label="Filter rentang harga"
                className="w-full appearance-none truncate rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-7 text-xs text-slate-700 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-100 sm:py-2.5 sm:pl-10 sm:pr-8 sm:text-sm"
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range.id} value={range.id}>
                    {range.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 sm:right-3" />
            </div>

            {/* Sort */}
            <div className="relative col-span-1 sm:col-span-3">
              <ArrowUpDown className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 sm:left-3.5 sm:h-4 sm:w-4" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Urutkan desain"
                className="w-full appearance-none truncate rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-7 text-xs text-slate-700 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-100 sm:py-2.5 sm:pl-10 sm:pr-8 sm:text-sm"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 sm:right-3" />
            </div>
          </div>
        </div>

        {/* Result Count */}
        <div className="mt-5 flex items-center justify-between text-xs text-slate-500 sm:text-sm">
          <span>
            Menampilkan{" "}
            <strong className="font-semibold text-slate-700">
              {filteredDesigns.length}
            </strong>{" "}
            desain
          </span>
          {(selectedCategory !== "Semua" ||
            searchQuery !== "" ||
            priceRangeId !== "all") && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 font-medium text-violet-700 hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filter
            </button>
          )}
        </div>

        {/* Grid Kartu Desain */}
        {filteredDesigns.length > 0 ? (
          <div className={gridContainerClass}>
            {filteredDesigns.map((design) => (
              <DesignCard
                key={design.id}
                design={design}
                onOpenDetail={setActiveDesign}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <p className="text-base font-semibold text-slate-700">
              Belum ada desain
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Coba ubah kata kunci pencarian atau reset filter kategori &amp;
              harga.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-700 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-600"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Tampilkan Semua Desain
            </button>
          </div>
        )}
      </div>

      {/* Modal Detail Desain */}
      <DesignDetailModal
        design={activeDesign}
        onClose={() => setActiveDesign(null)}
      />
    </section>
  );
}
