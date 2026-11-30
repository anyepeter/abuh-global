import { Handshake, PackageCheck, Sparkles } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { pillars } from "@/lib/site";

const icons = { people: Handshake, products: PackageCheck, possibilities: Sparkles } as const;

export function Pillars() {
  return (
    <section aria-label="Our promise" className="relative bg-ivory">
      <div className="container -mt-px grid gap-px overflow-hidden py-0 md:grid-cols-3">
        {pillars.map((pillar, i) => {
          const Icon = icons[pillar.key];
          return (
            <Reveal key={pillar.key} delay={i * 120} className="group relative px-2 py-14 md:px-8 lg:px-10">
              {i > 0 ? <span className="absolute left-0 top-14 hidden h-[calc(100%-7rem)] w-px bg-navy-100 md:block" /> : null}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-950 text-gold-400 shadow-lg shadow-navy-950/15 transition-transform duration-300 group-hover:-translate-y-1">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-navy-950">{pillar.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-navy-600">{pillar.text}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
