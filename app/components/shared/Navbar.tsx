import { useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Jobs", to: "/jobs" },
  { label: "Locations", to: "/locations" },
  { label: "Pricing", to: "/pricing" },
  { label: "Category", to: "/category" },
];

function BrandLogo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 shrink-0 focus:outline-none group"
      aria-label="ClassiAds Home"
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <rect x="6" y="4" width="12" height="8" rx="1.5" fill="#FACC15" />
        <rect x="3" y="9" width="8" height="10" rx="1.5" fill="#22C55E" />
        <rect x="7" y="17" width="10" height="9" rx="1.5" fill="#0EA5E9" />
        <rect x="13" y="10" width="9" height="9" rx="1.5" fill="#FB923C" />
        <rect x="18" y="13" width="8" height="8" rx="1.5" fill="#EF4444" />
        <rect x="22" y="14" width="6" height="7" rx="1.5" fill="#8B5CF6" />
      </svg>
      <span className="text-[22px] font-normal tracking-tight text-gray-800">
        ClassiAds
      </span>
    </Link>
  );
}

interface SearchPillProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  className?: string;
  inputClassName?: string;
}

function SearchPill({
  value,
  onChange,
  onSubmit,
  className = "",
  inputClassName = "",
}: SearchPillProps) {
  return (
    <form
      onSubmit={onSubmit}
      className={`flex items-center rounded-full border border-gray-300 bg-white pl-4 pr-3 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/15 transition-all ${className}`}
    >
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search..."
        aria-label="Search classifieds"
        className={`text-sm text-gray-700 placeholder:text-gray-400 bg-transparent focus:outline-none ${inputClassName}`}
      />
      <span
        className="h-4 w-px bg-gray-200 mx-2.5 shrink-0"
        aria-hidden="true"
      />
      <button
        type="submit"
        aria-label="Submit search"
        className="text-sky-600 hover:text-sky-700 transition-colors cursor-pointer flex items-center justify-center"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>
    </form>
  );
}

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    navigate(`/jobs?q=${encodeURIComponent(trimmed)}`);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-7 lg:gap-9"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-sky-600"
                    : "text-gray-700 hover:text-sky-600"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Search Pill */}
        <SearchPill
          value={searchQuery}
          onChange={setSearchQuery}
          onSubmit={handleSearchSubmit}
          className="hidden md:flex py-1.5"
          inputClassName="w-28 lg:w-36"
        />

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {mobileMenuOpen ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-4">
          <SearchPill
            value={searchQuery}
            onChange={setSearchQuery}
            onSubmit={handleSearchSubmit}
            className="py-2"
            inputClassName="flex-1"
          />

          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-sky-50 text-sky-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-sky-600"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
