import Link from "next/link";
import {
  User,
  Rocket,
  Shield,
  FlaskConical,
  Factory,
  Camera,
} from "lucide-react";
import { personas } from "@/lib/data";

const icons = [User, Rocket, Shield, FlaskConical, Factory, Camera];

export default function Personas() {
  return (
    <section aria-labelledby="personas-heading" className="bg-navy-900 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="personas-heading"
          className="mb-8 text-2xl font-bold text-white sm:text-3xl"
        >
          Explore by Who You Are
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {personas.map((persona, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Link
                key={persona.label}
                href={persona.href}
                className="group flex flex-col items-center gap-3 rounded-sm border border-white/10 bg-white/5 px-4 py-7 text-center transition-colors hover:border-gold-500 hover:bg-white/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15 text-gold-300 group-hover:bg-gold-500 group-hover:text-navy-900">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <span className="text-sm font-semibold text-white">
                  {persona.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
