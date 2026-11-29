import type { ReactNode } from "react";
import { Link } from "react-router";

interface CategoryItem {
  label: string;
  slug: string;
  icon: ReactNode;
}

const CATEGORIES: CategoryItem[] = [
  {
    label: "Property",
    slug: "property",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 14L16 5l11 9" />
        <path d="M8 12v14h16V12" />
        <path d="M12.5 26v-7h3v7" />
        <path d="M18.5 26v-9h2.5v9" />
      </svg>
    ),
  },
  {
    label: "Electronics",
    slug: "electronics",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="6" y="6" width="20" height="15" rx="2" />
        <path d="M11 26h10" />
        <path d="M16 21v5" />
        <path d="M10 11h4v5h-4z" />
        <path d="M18 11h4M18 14.5h3" />
      </svg>
    ),
  },
  {
    label: "Furniture",
    slug: "furniture",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 16v-3a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v3" />
        <path d="M4 17a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3h12v-3a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z" />
        <path d="M8 24v3M24 24v3" />
      </svg>
    ),
  },
  {
    label: "Fashion",
    slug: "fashion",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 7a5 5 0 0 0 10 0l5 3-2.5 5-3.5-1.5V26H12V13.5L8.5 15 6 10l5-3Z" />
      </svg>
    ),
  },
  {
    label: "Services",
    slug: "services",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14.7 6.3a4.5 4.5 0 0 0-5.4 5.4l-4 4a2 2 0 0 0 2.8 2.8l4-4a4.5 4.5 0 0 0 5.4-5.4l-2.1 2.1-2.8-2.8 2.1-2.1Z" />
        <path d="M17 15h8v10H17z" />
        <path d="M21 15v10M17 19h8" />
      </svg>
    ),
  },
];

export default function Category() {
  return (
    <section
      aria-label="Browse categories"
      className="relative overflow-hidden bg-gradient-to-b from-[#f6f9fe] to-[#eef4fc] py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 lg:gap-14">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/jobs?category=${encodeURIComponent(category.slug)}`}
              className="group flex flex-col items-center justify-center w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white/85 hover:bg-white shadow-[0_8px_28px_rgba(148,163,184,0.14)] hover:shadow-[0_12px_32px_rgba(14,165,233,0.16)] border border-white transition-all duration-200 hover:-translate-y-0.5"
            >
              <span className="text-[#4b8bb2] group-hover:text-sky-600 transition-colors mb-2">
                {category.icon}
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-800 group-hover:text-sky-700 transition-colors">
                {category.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Subtle decorative blue facet accent on the right */}
        <div
          className="hidden xl:block pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 drop-shadow-md"
          aria-hidden="true"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="category-gem"
                x1="4"
                y1="4"
                x2="28"
                y2="28"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#38BDF8" />
                <stop offset="1" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>
            <path
              d="M17.5 4.5C22.5 5 26 9.2 25.2 14.5C24.4 19.8 18.8 25.5 13 26.2C8.5 26.7 5.5 23.2 6.5 18.2C7.5 13.2 12.5 4 17.5 4.5Z"
              fill="url(#category-gem)"
            />
            <ellipse
              cx="15"
              cy="11"
              rx="3"
              ry="1.8"
              transform="rotate(-25 15 11)"
              fill="white"
              fillOpacity="0.35"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
