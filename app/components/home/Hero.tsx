import { useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";

const QUICK_LINKS = [
  { label: "Featured", to: "/jobs" },
  { label: "Phones", to: "/category" },
  { label: "Pricing", to: "/pricing" },
];

function StarburstAccent() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="inline-block mx-1.5 -mt-1 align-middle"
      aria-hidden="true"
    >
      <path d="M14 2L16.5 11.5L14 14L11.5 11.5L14 2Z" fill="#0EA5E9" />
      <path d="M26 14L16.5 16.5L14 14L16.5 11.5L26 14Z" fill="#EC4899" />
      <path d="M14 26L11.5 16.5L14 14L16.5 16.5L14 26Z" fill="#FACC15" />
      <path d="M2 14L11.5 11.5L14 14L11.5 16.5L2 14Z" fill="#6366F1" />
      <circle cx="14" cy="14" r="2.2" fill="#0F172A" />
    </svg>
  );
}

export default function Hero() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/jobs?q=${encodeURIComponent(trimmed)}` : "/jobs");
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 min-h-[520px] py-12 lg:py-16">
          {/* Left Column */}
          <div className="lg:col-span-6 relative z-10 max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-amber-500 mb-3">
              Search ads
            </p>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
              <span className="block">Classified Ads</span>
              <span className="block mt-1">
                classified
                <StarburstAccent />
                Ads
              </span>
            </h1>

            <div className="w-56 h-[1.5px] bg-amber-300/90 my-5" />

            <p className="text-sm text-slate-500 max-w-md leading-relaxed mb-7">
              Browse verified local listings, jobs, electronics, and rentals in
              one clean marketplace designed to connect buyers and sellers fast.
            </p>

            {/* Search Input Pill + Circular Arrow Button */}
            <form
              onSubmit={handleSearch}
              className="flex items-center gap-3 mb-5"
            >
              <div className="flex items-center w-full max-w-[270px] rounded-full border border-slate-300 bg-white px-4 py-2.5 shadow-xs focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/15 transition-all">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 mr-2.5"
                  aria-hidden="true"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="6.5"
                    stroke="#0EA5E9"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M16 16l4 4"
                    stroke="#F59E0B"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search listings..."
                  aria-label="Search listings"
                  className="w-full text-sm text-slate-700 placeholder:text-slate-400 bg-transparent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                aria-label="Go to search results"
                className="w-10 h-10 shrink-0 rounded-full border border-slate-200 bg-white text-slate-500 hover:border-sky-500 hover:text-sky-600 flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
            </form>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-7">
              <Link
                to="/jobs"
                className="inline-flex items-center justify-center rounded-full bg-[#0a74da] hover:bg-[#0862b8] text-white px-8 py-2.5 text-sm font-medium shadow-sm transition-colors"
              >
                Post Ad
              </Link>
              <button
                type="button"
                onClick={() => inputRef.current?.focus()}
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white hover:border-sky-600 hover:text-sky-600 text-slate-700 px-8 py-2.5 text-sm font-medium transition-colors cursor-pointer"
              >
                Search
              </button>
            </div>

            {/* Bottom Breadcrumb Quick Links */}
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-slate-400 shrink-0"
                aria-hidden="true"
              >
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {QUICK_LINKS.map((item, idx) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span className="text-slate-300" aria-hidden="true">
                      &rsaquo;
                    </span>
                  )}
                  <Link
                    to={item.to}
                    className="hover:text-sky-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                </span>
              ))}
            </div>
          </div>

          {/* Right Column Showcase Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl lg:rounded-none overflow-hidden">
              <img
                src="/images/hero-showcase.jpg"
                alt="Modern living room showcase featuring Classified Ads listing interface"
                className="w-full h-auto object-cover select-none"
              />
              {/* Soft fade on left edge so image blends seamlessly into white hero background */}
              <div
                className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
