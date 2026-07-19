"use client";

import Link from "next/link";
import {
  FacebookIcon,
  XIcon,
  InstagramIcon,
  YoutubeIcon,
} from "./icons/SocialIcons";

const usefulLinks = [
  "Archives",
  "Website Policies",
  "Help",
  "Contact Us",
  "Related Links",
  "Feedback",
  "Terms and Conditions",
  "Site Map",
  "Accessibility",
];

export default function SiteFooter() {
  return (
    <footer className="mt-auto bg-navy-900 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <p className="text-sm font-bold text-white">
              Department of Defence Production
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Ministry of Defence, Government of India
            </p>
            <div className="mt-4 flex items-center gap-3">
              {[FacebookIcon, XIcon, InstagramIcon, YoutubeIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Follow us on social media"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold-500 hover:bg-gold-500 hover:text-navy-900"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-white">Useful Links</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
              {usefulLinks.map((label) => (
                <li key={label}>
                  <Link href="#" className="text-sm text-slate-300 hover:text-gold-300 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-white">Subscribe for Updates</p>
            <form className="mt-3 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-sm border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus-visible:outline-2 focus-visible:outline-gold-500"
              />
              <button
                type="submit"
                className="shrink-0 rounded-sm bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-gold-300"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-4 text-xs text-slate-400">
              This website belongs to the Department of Defence Production,
              Ministry of Defence, Government of India.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© Department of Defence Production. All rights reserved.</p>
          <p>Content managed by DPIT · Last updated 16-07-2026</p>
        </div>
      </div>
    </footer>
  );
}
