import { ArrowUpRight, Building2, Store, UsersRound } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { audiences } from "@/lib/site";

const icons = { retail: Store, sme: Building2, groups: UsersRound } as const;

export function Audiences() {
  return (
    <section id="clients" className="bg-ivory py-24 sm:py-28">
      <div className="container grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Who we serve"
            title="Built for the businesses that keep Cameroon trading"
            intro="We focus on Bamenda and nearby business networks in person, and work remotely with businesses across Cameroon wherever communication and documents can be handled well."
          />
          <div className="mt-8 rounded-2xl border border-navy-100 bg-white p-6">
            <p className="font-display text-4xl font-bold text-navy-950">443,524</p>
            <p className="mt-2 text-sm leading-relaxed text-navy-600">
              active SMEs estimated across Cameroon in 2024 by the Ministry of SMEs (MINPMEESA). Many need dependable
              suppliers, clear landed costs and correct documentation.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {audiences.map((a, i) => {
            const Icon = icons[a.key];
            return (
              <Reveal key={a.key} delay={i * 100}>
                <article className="group grid gap-6 rounded-3xl border border-navy-100 bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-xl hover:shadow-navy-900/5 sm:grid-cols-[auto_1fr] sm:p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-950 text-gold-400">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl font-bold text-navy-950">{a.title}</h3>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-navy-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-600" />
                    </div>
                    <p className="mt-2 text-[16px] leading-relaxed text-navy-600">{a.job}</p>
                    <p className="mt-4 inline-flex rounded-full bg-gold-50 px-3 py-1 text-[13px] font-semibold text-gold-700">
                      {a.offer}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
