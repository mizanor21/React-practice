import { useState, type ReactNode } from "react";
import { Link } from "react-router";

type FilterTab = "Best" | "Featured" | "Business Listings";

interface FeaturedListing {
  id: string;
  title: string;
  category: string;
  location: string;
  priceWhole: string;
  priceCents: string;
  badgeText: string;
  badgeClass: string;
  tab: FilterTab[];
  illustration: ReactNode;
}

const FILTER_TABS: FilterTab[] = ["Best", "Featured", "Business Listings"];

const LISTINGS: FeaturedListing[] = [
  {
    id: "compact-suv",
    title: "2024 Compact SUV",
    category: "Motors • Vehicles",
    location: "Austin, TX",
    priceWhole: "$33,070",
    priceCents: "00",
    badgeText: "4.9",
    badgeClass: "bg-cyan-400 text-white",
    tab: ["Best", "Featured"],
    illustration: (
      <svg viewBox="0 0 200 130" className="w-40 h-28" aria-hidden="true">
        <ellipse cx="100" cy="108" rx="68" ry="8" fill="#CBD5E1" fillOpacity="0.65" />
        <path
          d="M34 84l8-24c2-6 8-12 16-14l38-4c14-1 26 3 38 14l22 6c8 2 12 8 12 16v12H32V88c0-2 1-4 2-4Z"
          fill="#334155"
        />
        <path
          d="M58 50l34-3c11 0 21 4 29 12H54l4-9Z"
          fill="#94A3B8"
          fillOpacity="0.85"
        />
        <rect x="148" y="72" width="14" height="6" rx="2" fill="#E0F2FE" />
        <circle cx="62" cy="94" r="14" fill="#1E293B" />
        <circle cx="62" cy="94" r="7" fill="#CBD5E1" />
        <circle cx="142" cy="94" r="14" fill="#1E293B" />
        <circle cx="142" cy="94" r="7" fill="#CBD5E1" />
      </svg>
    ),
  },
  {
    id: "utility-buggy",
    title: "Electric Utility Cart",
    category: "Motors • Off-Road",
    location: "Denver, CO",
    priceWhole: "$14,000",
    priceCents: "00",
    badgeText: "5.0",
    badgeClass: "bg-lime-500 text-white",
    tab: ["Featured", "Business Listings"],
    illustration: (
      <svg viewBox="0 0 200 130" className="w-40 h-28" aria-hidden="true">
        <ellipse cx="100" cy="108" rx="60" ry="8" fill="#CBD5E1" fillOpacity="0.65" />
        <path
          d="M62 84V34h58l14 26v24H62Z"
          fill="none"
          stroke="#334155"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M46 76h98l10 14H42l4-14Z" fill="#1E293B" />
        <rect x="74" y="64" width="26" height="14" rx="3" fill="#475569" />
        <circle cx="64" cy="94" r="14" fill="#0F172A" />
        <circle cx="64" cy="94" r="6" fill="#94A3B8" />
        <circle cx="136" cy="94" r="14" fill="#0F172A" />
        <circle cx="136" cy="94" r="6" fill="#94A3B8" />
      </svg>
    ),
  },
  {
    id: "electric-sedan",
    title: "Coupe GT Electric",
    category: "Motors • Sedans",
    location: "San Jose, CA",
    priceWhole: "$19,960",
    priceCents: "00",
    badgeText: "4.8",
    badgeClass: "bg-sky-400 text-white",
    tab: ["Best", "Featured"],
    illustration: (
      <svg viewBox="0 0 200 130" className="w-40 h-28" aria-hidden="true">
        <ellipse cx="100" cy="106" rx="70" ry="7" fill="#CBD5E1" fillOpacity="0.65" />
        <path
          d="M28 84c2-10 10-16 24-18l28-14c14-6 36-6 52 2l26 12c10 4 14 10 14 18v8H28v-8Z"
          fill="#6488AA"
        />
        <path
          d="M66 64l20-10c12-4 28-4 40 2l14 8H66Z"
          fill="#E2E8F0"
          fillOpacity="0.8"
        />
        <circle cx="58" cy="92" r="13" fill="#1E293B" />
        <circle cx="58" cy="92" r="6" fill="#E2E8F0" />
        <circle cx="144" cy="92" r="13" fill="#1E293B" />
        <circle cx="144" cy="92" r="6" fill="#E2E8F0" />
      </svg>
    ),
  },
  {
    id: "studio-apparel",
    title: "Studio Denim Bundle",
    category: "Fashion • Apparel",
    location: "Brooklyn, NY",
    priceWhole: "$12,700",
    priceCents: "00",
    badgeText: "4.6",
    badgeClass: "bg-amber-400 text-white",
    tab: ["Featured", "Business Listings"],
    illustration: (
      <svg viewBox="0 0 200 130" className="w-40 h-28" aria-hidden="true">
        <ellipse cx="100" cy="108" rx="58" ry="7" fill="#CBD5E1" fillOpacity="0.65" />
        <path
          d="M84 36l16 6 16-6 18 14-10 14-8-4v22H84V60l-8 4-10-14 18-14Z"
          fill="#E11D48"
          fillOpacity="0.85"
        />
        <path
          d="M84 82h32l18 24h-22l-12-16-12 16H66l18-24Z"
          fill="#2563EB"
        />
      </svg>
    ),
  },
  {
    id: "minimalist-art",
    title: "Minimalist Art & Decor",
    category: "Furniture • Decor",
    location: "Seattle, WA",
    priceWhole: "$15,000",
    priceCents: "00",
    badgeText: "4.9",
    badgeClass: "bg-amber-400 text-white",
    tab: ["Best", "Featured"],
    illustration: (
      <svg viewBox="0 0 200 130" className="w-40 h-28" aria-hidden="true">
        <ellipse cx="100" cy="108" rx="64" ry="7" fill="#CBD5E1" fillOpacity="0.65" />
        <path d="M88 98L100 38l12 60" stroke="#94A3B8" strokeWidth="3" fill="none" />
        <rect x="78" y="34" width="44" height="36" rx="3" fill="#1E293B" stroke="#E2E8F0" strokeWidth="3" />
        <circle cx="100" cy="52" r="9" fill="#94A3B8" fillOpacity="0.45" />
        <rect x="52" y="72" width="14" height="30" rx="2" fill="#EAB308" />
        <rect x="134" y="84" width="16" height="18" rx="3" fill="#F8FAFC" stroke="#CBD5E1" />
        <path d="M142 84c-4-10-10-14-14-14 2 8 6 12 14 14Zm0 0c4-12 10-16 14-14-2 8-6 12-14 14Z" fill="#22C55E" />
      </svg>
    ),
  },
  {
    id: "velvet-armchair",
    title: "Nordic Velvet Armchair",
    category: "Furniture • Living",
    location: "Chicago, IL",
    priceWhole: "$19,900",
    priceCents: "00",
    badgeText: "4.7",
    badgeClass: "bg-amber-400 text-white",
    tab: ["Featured", "Business Listings"],
    illustration: (
      <svg viewBox="0 0 200 130" className="w-40 h-28" aria-hidden="true">
        <ellipse cx="100" cy="108" rx="54" ry="7" fill="#CBD5E1" fillOpacity="0.65" />
        <path d="M74 96l-6 12M126 96l6 12" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M60 66c0-20 14-32 40-32s40 12 40 32v24c0 6-6 10-14 10H74c-8 0-14-4-14-10V66Z"
          fill="#3B5998"
        />
        <rect x="68" y="72" width="64" height="18" rx="6" fill="#64748B" fillOpacity="0.45" />
      </svg>
    ),
  },
  {
    id: "tailored-shirt",
    title: "Classic Linen Tailoring",
    category: "Fashion • Menswear",
    location: "Miami, FL",
    priceWhole: "$38,900",
    priceCents: "00",
    badgeText: "4.9",
    badgeClass: "bg-cyan-400 text-white",
    tab: ["Best", "Featured", "Business Listings"],
    illustration: (
      <svg viewBox="0 0 200 130" className="w-40 h-28" aria-hidden="true">
        <ellipse cx="100" cy="108" rx="52" ry="7" fill="#CBD5E1" fillOpacity="0.65" />
        <path
          d="M78 38l22 10 22-10 20 16-10 18-10-4v32H78V68l-10 4-10-18 20-16Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <path d="M100 48v52" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="100" cy="60" r="1.5" fill="#94A3B8" />
        <circle cx="100" cy="72" r="1.5" fill="#94A3B8" />
        <circle cx="100" cy="84" r="1.5" fill="#94A3B8" />
      </svg>
    ),
  },
  {
    id: "studio-pod",
    title: "Ergonomic Pod & Shelf",
    category: "Furniture • Office",
    location: "Boston, MA",
    priceWhole: "$30,900",
    priceCents: "00",
    badgeText: "4.8",
    badgeClass: "bg-amber-400 text-white",
    tab: ["Featured", "Business Listings"],
    illustration: (
      <svg viewBox="0 0 200 130" className="w-40 h-28" aria-hidden="true">
        <ellipse cx="100" cy="108" rx="60" ry="7" fill="#CBD5E1" fillOpacity="0.65" />
        <rect x="64" y="28" width="72" height="44" rx="2" fill="none" stroke="#475569" strokeWidth="3" />
        <path d="M100 28v44M64 50h72" stroke="#475569" strokeWidth="2" />
        <path
          d="M66 86c0-18 14-28 34-28s34 10 34 28l-8 16H74l-8-16Z"
          fill="#DC2626"
        />
        <path d="M84 74h32v14H84z" fill="#991B1B" fillOpacity="0.5" />
      </svg>
    ),
  },
];

export default function Feature() {
  const [activeTab, setActiveTab] = useState<FilterTab>("Featured");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const visibleListings = LISTINGS.filter((item) =>
    item.tab.includes(activeTab)
  );

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f6fc] via-[#f6f8fd] to-[#edf2fb] py-16 sm:py-20">
      {/* Subtle Decorative Glossy Blue Spheres */}
      <div
        className="hidden md:block pointer-events-none absolute top-8 left-12 w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-blue-700 shadow-lg opacity-90"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block pointer-events-none absolute top-1/2 -left-6 w-14 h-14 rounded-full bg-gradient-to-br from-sky-400 to-blue-700 shadow-xl opacity-85"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block pointer-events-none absolute bottom-10 -right-8 w-20 h-20 rounded-full bg-gradient-to-br from-sky-200 to-blue-400/70 blur-[1px] opacity-75"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Featured
          </h2>
          <div className="w-6 h-[1.5px] bg-slate-300 mx-auto mt-3 mb-5" />

          {/* Filter Pills */}
          <div
            className="inline-flex flex-wrap items-center justify-center gap-2.5 mb-10"
            role="tablist"
            aria-label="Filter featured listings"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0a74da] text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-sky-400 hover:text-sky-600"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleListings.map((item) => {
            const isFav = Boolean(favorites[item.id]);
            return (
              <article
                key={item.id}
                className="group rounded-2xl bg-white border border-slate-200/70 shadow-[0_12px_30px_rgba(15,23,42,0.10),0_4px_12px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_40px_rgba(15,23,42,0.15),0_8px_16px_rgba(14,165,233,0.12)] hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col"
              >
                {/* Studio Thumbnail */}
                <Link
                  to={`/jobs?item=${encodeURIComponent(item.id)}`}
                  className="relative h-44 bg-[#f1f3f7] flex items-center justify-center p-4 overflow-hidden"
                >
                  <span
                    className={`absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold shadow-xs ${item.badgeClass}`}
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    {item.badgeText}
                  </span>

                  <div className="transition-transform duration-300 group-hover:scale-105">
                    {item.illustration}
                  </div>
                </Link>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/jobs?item=${encodeURIComponent(item.id)}`}
                        className="text-sm font-semibold text-slate-900 hover:text-sky-600 transition-colors truncate"
                      >
                        {item.title}
                      </Link>
                      <Link
                        to={`/jobs?item=${encodeURIComponent(item.id)}`}
                        aria-label={`More options for ${item.title}`}
                        className="text-slate-400 hover:text-slate-600 shrink-0 px-0.5"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="5" r="1.8" />
                          <circle cx="12" cy="12" r="1.8" />
                          <circle cx="12" cy="19" r="1.8" />
                        </svg>
                      </Link>
                    </div>

                    <p className="text-[11px] text-slate-400 mt-1">
                      {item.category}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {item.location} &bull; Verified
                    </p>
                  </div>

                  {/* Price & Favorite Star */}
                  <div className="mt-3.5 pt-2 flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900">
                      {item.priceWhole}
                      <span className="text-amber-500 font-semibold ml-0.5">
                        .{item.priceCents}
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(item.id)}
                      aria-label={
                        isFav
                          ? `Remove ${item.title} from favorites`
                          : `Add ${item.title} to favorites`
                      }
                      aria-pressed={isFav}
                      className={`p-1 rounded-full transition-transform hover:scale-110 cursor-pointer ${
                        isFav
                          ? "text-amber-500"
                          : "text-amber-400/80 hover:text-amber-500"
                      }`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
