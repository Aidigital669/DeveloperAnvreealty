"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Business Verticals", href: "/#capabilities" },
  { label: "Projects", href: "/#gallery" },
  { label: "Investor Corridor", href: "/#investor-corridor" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
  }, [pathname]);

  if (isAdmin) return null;

  const isSolid = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-colors duration-300 ${
        isSolid
          ? "bg-[#EFE8DC]/96 backdrop-blur-md border-b border-[#1E4D42]/15 shadow-[0_8px_30px_rgba(30,77,66,0.12)]"
          : "bg-[#EFE8DC]/92 backdrop-blur-md border-b border-[#1E4D42]/10"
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
          <span className="text-[7px] sm:text-[8px] font-medium uppercase tracking-[0.12em] text-black leading-none mt-1 whitespace-nowrap">
            INTEGRATED REAL ESTATE DEVELOPMENT, INVESTMENT
          </span>
        </Link>

        {/* Desktop Single-Page Navigation */}
        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-7"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[11px] font-medium uppercase tracking-[0.12em] py-2 whitespace-nowrap shrink-0 text-[#1E4D42] hover:text-[#B9974F] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Primary Header CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/#investor-corridor"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#B9974F] text-[#1E4D42] text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap hover:bg-[#A4843F] transition-colors"
          >
            Explore Investment Opportunities
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[#1E4D42] hover:text-[#B9974F] transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-[72px] left-0 right-0 bg-[#EFE8DC] border-t border-[#1E4D42]/15 max-h-[calc(100dvh-72px)] overflow-y-auto shadow-2xl">
          <div className="px-6 py-6 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <div
                key={item.label}
                className="border-b border-[#1E4D42]/10 py-2"
              >
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm font-medium uppercase tracking-[0.12em] text-[#1E4D42] hover:text-[#B9974F]"
                >
                  {item.label}
                </Link>
              </div>
            ))}
            <div className="pt-5">
              <Link
                href="/#investor-corridor"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#B9974F] text-[#1E4D42] text-xs font-semibold uppercase tracking-[0.12em]"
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
