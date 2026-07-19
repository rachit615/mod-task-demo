"use client";

import { useState } from "react";
import { Megaphone, Pause, Play } from "lucide-react";
import { announcements } from "@/lib/data";

export default function AnnouncementsTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="border-b border-navy-900/10 bg-gold-100">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <span className="flex shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-navy-800">
          <Megaphone className="h-4 w-4" aria-hidden />
          Announcements
        </span>
        <div
          className="group relative flex-1 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex w-max gap-16 whitespace-nowrap [animation:marquee_38s_linear_infinite]"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          >
            {[...announcements, ...announcements].map((a, i) => (
              <a
                key={i}
                href={a.href}
                className="text-sm text-slate-700 underline-offset-2 hover:text-navy-800 hover:underline"
              >
                {a.text}
              </a>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume announcements" : "Pause announcements"}
          className="shrink-0 rounded-full p-1.5 text-navy-800 hover:bg-navy-800/10"
        >
          {paused ? <Play className="h-3.5 w-3.5" aria-hidden /> : <Pause className="h-3.5 w-3.5" aria-hidden />}
        </button>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .\\[animation\\:marquee_38s_linear_infinite\\] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
