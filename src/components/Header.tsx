"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isHome = pathname === "/";
  const isServices = pathname === "/services";
  const isAbout = pathname === "/about";
  const isTransparent = isHome || isServices || isAbout;

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`absolute left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? "top-0 bg-transparent border-b border-white/10 text-white"
          : "sticky top-0 bg-surface-white/90 backdrop-blur-md border-b border-outline-variant/30 text-on-surface"
      }`}
    >
      <nav className="flex justify-between items-center px-gutter py-4 w-full max-w-[1200px] mx-auto z-50">
        <Link href="/" className="flex items-center gap-2 font-headline-md text-headline-md font-bold tracking-tight">
          <svg
            className={`w-6 h-6 fill-current ${isTransparent ? "text-white" : "text-primary"}`}
            viewBox="0 0 24 24"
          >
            <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
          </svg>
          <span className={isTransparent ? "text-white" : "text-primary"}>demo</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`${
                isActive(item.href)
                  ? isTransparent
                    ? "text-white border-b-2 border-white pb-1 font-label-md text-label-md font-bold"
                    : "text-primary border-b-2 border-primary pb-1 font-label-md text-label-md font-bold"
                  : isTransparent
                  ? "text-white/80 hover:text-white transition-colors font-label-md text-label-md"
                  : "text-secondary hover:text-primary transition-colors font-label-md text-label-md"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/appointment" className="hidden md:block">
            <button
              className={`px-6 py-3 rounded-full font-label-md text-label-md hover:scale-102 active:scale-98 transition-all duration-200 font-bold flex items-center gap-2 cursor-pointer shadow-sm ${
                isTransparent
                  ? "bg-white text-deep-forest-text"
                  : "bg-primary text-on-primary"
              }`}
            >
              Get Appointment
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] leading-none ${
                  isTransparent ? "bg-deep-forest-text text-white" : "bg-white text-primary"
                }`}
              >
                <span className="material-symbols-outlined text-[12px] font-bold">
                  north_east
                </span>
              </span>
            </button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden focus:outline-none p-1 cursor-pointer ${
              isTransparent ? "text-white hover:text-white/85" : "text-secondary hover:text-primary"
            }`}
            aria-label="Toggle navigation"
          >
            <span className="material-symbols-outlined text-3xl">
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          className={`md:hidden border-t py-4 px-gutter flex flex-col gap-4 animate-in slide-in-from-top-5 duration-200 ${
            isTransparent
              ? "bg-deep-forest-text/95 border-white/10 text-white"
              : "bg-surface-white border-outline-variant/30 text-on-surface"
          }`}
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`${
                isActive(item.href)
                  ? isTransparent
                    ? "text-white font-bold text-label-md border-l-2 border-white pl-2"
                    : "text-primary font-bold text-label-md border-l-2 border-primary pl-2"
                  : isTransparent
                  ? "text-white/75 hover:text-white font-label-md pl-2"
                  : "text-secondary hover:text-primary font-label-md pl-2"
              } py-2 block`}
            >
              {item.name}
            </Link>
          ))}
          {/* Mobile dropdown button */}
          <div className="pt-2 border-t border-outline-variant/20">
            <Link href="/appointment" onClick={() => setIsOpen(false)}>
              <button
                className={`w-full px-6 py-3 rounded-full font-label-md text-label-md font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                  isTransparent
                    ? "bg-white text-deep-forest-text"
                    : "bg-primary text-on-primary"
                }`}
              >
                Get Appointment
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] leading-none ${
                    isTransparent ? "bg-deep-forest-text text-white" : "bg-white text-primary"
                  }`}
                >
                  <span className="material-symbols-outlined text-[12px] font-bold">
                    north_east
                  </span>
                </span>
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
