"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

const BUSINESS_DROPDOWN = [
  { label: "Our Business Overview", href: "/business" },
  { label: "Real Estate Development", href: "/business/development" },
  { label: "Strategic Investments", href: "/business/investments" },
  { label: "Asset Aggregation", href: "/business/asset-aggregation" },
  { label: "Industrial & Logistics", href: "/industrial-logistics" },
  { label: "Healthcare Real Estate", href: "/healthcare-real-estate" },
  { label: "Redevelopment", href: "/redevelopment" },
  { label: "Land & Plotting", href: "/land-plotting" },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Business", href: "/business", hasDropdown: true },
  { label: "Projects", href: "/projects" },
  { label: "Investor Corridor", href: "/investor-corridor" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(false);

  const isHome = pathname === "/";
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setBusinessOpen(false);
  }, [pathname]);

  if (isAdmin) return null;

  const isSolid = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-colors duration-300 ${
        isSolid
          ? "bg-[#17211E]/96 backdrop-blur-md border-b border-[#D8D2C6]/15 shadow-[0_8px_30px_rgba(0,0,0,0.16)]"
          : "bg-[#17211E]/92 backdrop-blur-md border-b border-[#D8D2C6]/10"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-8 xl:px-10 w-full flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex flex-col items-start shrink-0"
          aria-label="ANV REEALTY Home"
        >
          <Image
            src="/LogoAnv-original.png"
            alt="ANV REEALTY"
            width={180}
            height={58}
            priority
            className="h-8 sm:h-9 xl:h-10 w-auto object-contain"
          />
          <span className="text-[7px] sm:text-[8px] uppercase tracking-[0.12em] text-[#D8D2C6]/85 leading-none mt-1 whitespace-nowrap">
            INTEGRATED REAL ESTATE DEVELOPMENT, INVESTMENT
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-6"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  className="relative shrink-0"
                  onMouseEnter={() => setBusinessOpen(true)}
                  onMouseLeave={() => setBusinessOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setBusinessOpen((prev) => !prev)}
                    className={`flex items-center gap-1 text-[10.5px] xl:text-[11px] uppercase tracking-[0.1em] xl:tracking-[0.12em] py-2 whitespace-nowrap transition-colors ${
                      active
                        ? "text-[#B9974F]"
                        : "text-[#F5F2EA]/90 hover:text-[#B9974F]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                  </button>

                  {businessOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72">
                      <div className="bg-[#17211E] border border-[#D8D2C6]/20 shadow-2xl py-2">
                        {BUSINESS_DROPDOWN.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block px-5 py-2.5 text-xs tracking-[0.06em] transition-colors ${
                              pathname === sub.href
                                ? "text-[#B9974F] bg-[#26332E]/60"
                                : "text-[#F5F2EA]/85 hover:text-[#B9974F] hover:bg-[#26332E]/40"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-[10.5px] xl:text-[11px] uppercase tracking-[0.1em] xl:tracking-[0.12em] py-2 whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? "text-[#B9974F]"
                    : "text-[#F5F2EA]/90 hover:text-[#B9974F]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Primary Header CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/investor-corridor#enquire"
            className="inline-flex items-center gap-1.5 px-3.5 xl:px-4 py-2 xl:py-2.5 bg-[#B29432] text-[#17211E] text-[10.5px] xl:text-[11px] font-semibold uppercase tracking-[0.08em] xl:tracking-[0.1em] whitespace-nowrap hover:bg-[#C6A746] transition-colors"
          >
            Explore Investment Opportunities
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[#F5F2EA] hover:text-[#B9974F] transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-[72px] left-0 right-0 bg-[#17211E] border-t border-[#D8D2C6]/15 max-h-[calc(100dvh-72px)] overflow-y-auto shadow-2xl">
          <div className="px-6 py-6 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <div key={item.label} className="border-b border-[#D8D2C6]/10 py-2">
                {item.hasDropdown ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => setBusinessOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between py-2 text-sm uppercase tracking-[0.12em] text-[#F5F2EA]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          businessOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {businessOpen && (
                      <div className="pl-4 pb-2 flex flex-col gap-1.5">
                        {BUSINESS_DROPDOWN.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="py-1.5 text-xs text-[#D8D2C6]/85 hover:text-[#B9974F]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-2 text-sm uppercase tracking-[0.12em] text-[#F5F2EA] hover:text-[#B9974F]"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-5">
              <Link
                href="/investor-corridor#enquire"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#B9974F] text-[#17211E] text-xs font-semibold uppercase tracking-[0.12em]"
              >
                Explore Investment Opportunities
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
