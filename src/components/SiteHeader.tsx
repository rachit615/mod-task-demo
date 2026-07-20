"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import { navigation } from "@/lib/data";
import TopBar from "./TopBar";

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <TopBar />

      <div className="border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-2.5 py-2 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Emblem_of_India.svg"
              alt="Emblem of India"
              width={44}
              height={44}
              className="h-11 w-11 shrink-0"
            />
            <span className="leading-tight">
              <span className="block text-xs font-medium text-slate-500 whitespace-nowrap">
                Government of India · Ministry of Defence
              </span>
              <span className="block text-xs font-bold text-navy-800 sm:text-lg whitespace-nowrap">
                Department of Defence Production
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="flex items-center gap-2 rounded-sm border border-slate-300 px-3 py-1.5">
              <Search className="h-4 w-4 text-slate-500" aria-hidden />
              <input
                type="search"
                placeholder="Search the portal"
                aria-label="Search the portal"
                className="w-48 text-sm text-slate-700 placeholder:text-slate-500 focus:outline-none"
              />
            </div>
            <a
              href="https://makeinindiadefence.gov.in/"
              className="rounded-sm bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
            >
              Make in India Defence
            </a>
          </div>

          <button
            className="inline-flex items-center justify-center rounded-sm border border-slate-300 p-2 lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop nav */}
      <nav aria-label="Primary" className="hidden bg-navy-800 lg:block">
        <ul className="mx-auto flex max-w-7xl items-stretch px-4 sm:px-6 lg:px-8">
          <li>
            <Link
              href="/"
              className="flex h-full items-center px-4 py-3 text-sm font-semibold text-white hover:bg-navy-700"
            >
              Home
            </Link>
          </li>
          {navigation.map((menu) => (
            <li
              key={menu.label}
              className="relative"
              onMouseEnter={() => setOpenMenu(menu.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                className="flex h-full cursor-pointer items-center gap-1 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-700"
                aria-expanded={openMenu === menu.label}
                onClick={() => {
                  setOpenMenu((m) => (m === menu.label ? null : menu.label));
                }}
              >
                {menu.label}
                <ChevronDown className="h-3.5 w-3.5" aria-hidden />
              </button>
              {openMenu === menu.label && (
                <ul className="absolute left-0 top-full z-30 min-w-56 border-t-2 border-gold-500 bg-white py-2 shadow-lg">
                  {menu.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-navy-050 hover:text-navy-800"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li>
            <Link
              href="#"
              className="flex h-full items-center px-4 py-3 text-sm font-semibold text-gold-300 hover:bg-navy-700"
            >
              Departmental Summit
            </Link>
          </li>
        </ul>
      </nav>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav
          aria-label="Primary"
          className="border-t border-slate-100 bg-white lg:hidden"
        >
          <div className="px-4 py-3">
            <div className="mb-3 flex items-center gap-2 rounded-sm border border-slate-300 px-3 py-2">
              <Search className="h-4 w-4 text-slate-500" aria-hidden />
              <input
                type="search"
                placeholder="Search the portal"
                aria-label="Search the portal"
                className="w-full text-sm text-slate-700 placeholder:text-slate-500 focus:outline-none"
              />
            </div>
            <ul className="divide-y divide-slate-100">
              <li>
                <Link
                  href="/"
                  className="block py-2.5 text-sm font-semibold text-navy-800"
                >
                  Home
                </Link>
              </li>
              {navigation.map((menu) => (
                <li key={menu.label}>
                  <button
                    className="flex w-full items-center justify-between py-2.5 text-sm font-semibold text-navy-800"
                    aria-expanded={openMenu === menu.label}
                    onClick={() =>
                      setOpenMenu((m) => (m === menu.label ? null : menu.label))
                    }
                  >
                    {menu.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openMenu === menu.label ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    />
                  </button>
                  {openMenu === menu.label && (
                    <ul className="pb-2 pl-3">
                      {menu.items.map((item) => (
                        <li
                          key={item.label}
                          onClick={() => {
                            setMobileOpen(false);
                            setOpenMenu(null);
                          }}
                        >
                          <Link
                            href={item.href}
                            className="block py-2 text-sm text-slate-700"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
