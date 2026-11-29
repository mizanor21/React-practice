import { Link } from "react-router";

interface FooterLink {
  label: string;
  to: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Featured Listings",
    links: [
      { label: "Web & Local Ads", to: "/jobs" },
      { label: "Trending Offers", to: "/jobs" },
      { label: "Top Locations", to: "/locations" },
      { label: "Latest Updates", to: "/jobs" },
    ],
  },
  {
    title: "New",
    links: [
      { label: "Auto & Motors", to: "/category" },
      { label: "Real Estate", to: "/category" },
      { label: "Home & Garden", to: "/category" },
      { label: "Jobs & Services", to: "/jobs" },
      { label: "Community Help", to: "/category" },
    ],
  },
  {
    title: "Post Ad",
    links: [
      { label: "Home", to: "/" },
      { label: "Jobs", to: "/jobs" },
      { label: "Pricing", to: "/pricing" },
      { label: "Deals", to: "/category" },
      { label: "News", to: "/locations" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", to: "/pricing" },
      { label: "Safety Guide", to: "/locations" },
      { label: "Privacy", to: "/pricing" },
      { label: "Terms", to: "/pricing" },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "#instagram",
    bgClass: "bg-rose-400 hover:bg-rose-500",
    icon: (
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#facebook",
    bgClass: "bg-sky-500 hover:bg-sky-600",
    icon: (
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
      </svg>
    ),
  },
  {
    label: "Website",
    href: "#website",
    bgClass: "bg-slate-600 hover:bg-slate-700",
    icon: (
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#youtube",
    bgClass: "bg-orange-600 hover:bg-orange-700",
    icon: (
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M10 15.5v-7l6 3.5-6 3.5Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-r from-[#dfe7fb] via-[#e8effd] to-[#dceefb] border-t border-blue-200/50 text-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-slate-800 mb-4">
                {column.title}
              </h3>
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-xs text-slate-600 hover:text-sky-700 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Right Highlight / Account & Social Column */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-sm font-semibold text-sky-700 mb-4">
              Connected
            </h3>

            <div className="space-y-3">
              <Link
                to="/category"
                className="flex items-center gap-2.5 text-sm font-medium text-slate-800 hover:text-sky-700 transition-colors"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-amber-400/90 text-white shadow-xs">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 5l5 5-9 9-5-5 9-9z" />
                    <path d="M3 21h7" />
                  </svg>
                </span>
                <span>Auction</span>
              </Link>

              <Link
                to="/category"
                className="flex items-center gap-2.5 text-sm font-medium text-slate-800 hover:text-sky-700 transition-colors"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-500 text-white shadow-xs">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                </span>
                <span>Category</span>
              </Link>
            </div>

            <div className="border-t border-slate-300/70 my-4" />

            <div className="flex items-center justify-between gap-3 flex-wrap">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-sky-700 transition-colors"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-sky-600 text-white">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <polyline points="10 17 15 12 10 7" />
                    <line x1="15" y1="12" x2="3" y2="12" />
                  </svg>
                </span>
                <span>Login</span>
              </Link>

              <div className="flex items-center gap-1.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-white transition-colors ${social.bgClass}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
