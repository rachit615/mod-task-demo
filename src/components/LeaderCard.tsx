import Image from "next/image";
import Link from "next/link";
import { Building2, ChevronRight, Landmark, Phone, User } from "lucide-react";
import type { Leader } from "@/lib/leadership";

export default function LeaderCard({ leader }: { leader: Leader }) {
  if (leader.tier === 1) {
    return (
      <div className="relative w-full max-w-[19rem] rounded-sm border border-gold-300/60 bg-white p-6 text-center shadow-lg ring-4 ring-gold-100/60">
        {leader.badge && (
          <span className="absolute -top-3 right-4 rounded-full bg-gold-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-navy-900 shadow-sm">
            {leader.badge}
          </span>
        )}
        <div className="mx-auto mb-4 h-28 w-28 overflow-hidden rounded-2xl border-4 border-white shadow-md ring-1 ring-navy-800/10">
          <Image
            src={leader.image!}
            alt={`Portrait of ${leader.name}`}
            width={112}
            height={112}
            className="h-full w-full object-cover"
          />
        </div>
        <h3 className="text-lg font-bold text-navy-900">{leader.name}</h3>
        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gold-600">
          {leader.role}
        </p>
        <Link
          href={leader.href}
          className="group inline-flex items-center text-sm font-semibold text-navy-800 hover:text-gold-600"
        >
          Full Profile
          <ChevronRight
            className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </Link>
      </div>
    );
  }

  if (leader.tier === 2) {
    return (
      <div className="w-full max-w-[17rem] rounded-sm border border-slate-100 bg-white p-5 text-center shadow-md">
        <div className="mx-auto mb-3 h-20 w-20 overflow-hidden rounded-full border-2 border-white shadow-sm ring-1 ring-navy-800/10">
          <Image
            src={leader.image!}
            alt={`Portrait of ${leader.name}`}
            width={80}
            height={80}
            className="h-full w-full object-cover"
          />
        </div>
        <h3 className="text-base font-bold text-navy-900">{leader.name}</h3>
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">
          {leader.role}
        </p>
        <Link
          href={leader.href}
          className="group inline-flex items-center text-sm font-semibold text-navy-800 hover:text-gold-600"
        >
          Profile
          <ChevronRight
            className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </Link>
      </div>
    );
  }

  if (leader.tier === 3) {
    return (
      <div className="flex w-full max-w-[26rem] items-start gap-5 rounded-sm border-t-4 border-navy-800 bg-white p-6 shadow-lg">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-navy-050 text-navy-800">
          <Landmark className="h-8 w-8" aria-hidden />
        </div>
        <div className="text-left">
          <h3 className="font-bold leading-tight text-navy-900">
            {leader.name}
          </h3>
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">
            {leader.role}
          </p>
          <div className="space-y-1.5 text-sm text-slate-600">
            {leader.details?.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                {d.icon === "domain" ? (
                  <Building2
                    className="h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden
                  />
                ) : (
                  <Phone
                    className="h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden
                  />
                )}
                <span>{d.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (leader.tier === 4) {
    return (
      <div className="w-full max-w-[17rem] rounded-sm border border-slate-100 bg-white p-5 shadow-md">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-050">
            <User className="h-5 w-5 text-navy-800" aria-hidden />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-bold uppercase tracking-widest text-navy-800">
              {leader.role}
            </p>
            <h4 className="text-sm font-bold text-slate-900">{leader.name}</h4>
          </div>
        </div>
        <Link
          href={leader.href}
          className="block w-full rounded-sm border border-navy-800/20 bg-navy-050/60 py-2 text-center text-xs font-bold text-navy-800 transition-colors hover:bg-navy-800 hover:text-white"
        >
          Contact Office
        </Link>
      </div>
    );
  }

  // tier 5 — compact joint secretary card
  return (
    <div className="w-full max-w-[13rem] rounded-sm border border-slate-100 bg-white p-4 text-center shadow-sm">
      <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-050">
        <User className="h-5 w-5 text-navy-800" aria-hidden />
      </div>
      <p className="mb-1 text-[10px] font-bold uppercase tracking-tight text-slate-500">
        {leader.role}
      </p>
      <p className="text-sm font-bold leading-tight text-navy-900">
        {leader.name}
      </p>
    </div>
  );
}
