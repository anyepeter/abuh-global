import { ArrowRight, X } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { comparisons, landedCost } from "@/lib/site";
import { cn } from "@/lib/utils";

const barColors = ["bg-navy-800", "bg-navy-600", "bg-navy-400", "bg-navy-200", "bg-gold-500"];

export function Why() {
  return (
    <section id="why" className="bg-white py-24 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Why ABUH"
          title="Our fee never hides inside the price of your goods"
          intro="Most surprises in importing come from costs nobody explained. We break the landed cost into its parts and show our own fee on its own line, so you can judge every decision on the full picture."
        />

        <Reveal className="mt-12 rounded-3xl border border-navy-100 bg-ivory p-6 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold text-navy-950">How a landed-cost estimate reads</h3>
            <p className="text-xs text-navy-500">Illustration only. Real shares depend on product, route and supplier.</p>
          </div>
          <div className="mt-6 flex h-14 w-full overflow-hidden rounded-xl" role="img" aria-label="Illustrative landed cost split into goods, freight, duties and taxes, clearing, and the ABUH fee shown separately">
            {landedCost.map((part, i) => (
              <div
                key={part.label}
                className={cn("h-full border-r-2 border-ivory last:border-r-0", barColors[i])}
                style={{ width: `${part.share}%` }}
              />
            ))}
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            {landedCost.map((part, i) => (
              <li key={part.label} className={cn("flex items-center gap-2 text-sm", "highlight" in part ? "font-bold text-gold-700" : "text-navy-700")}>
                <span className={cn("h-3 w-3 rounded-sm", barColors[i])} />
                {part.label}
                {"highlight" in part ? <span className="font-medium text-navy-500">(quoted separately)</span> : null}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {comparisons.map((c, i) => (
            <Reveal key={c.instead} delay={(i % 2) * 120}>
              <article className="h-full overflow-hidden rounded-3xl border border-navy-100 transition-shadow duration-300 hover:shadow-xl hover:shadow-navy-900/5">
                <div className="flex items-start gap-3 bg-navy-50/60 p-6">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-200 text-navy-700">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy-500">Instead of {c.instead.toLowerCase()}</p>
                    <p className="mt-1 text-[15px] text-navy-700">{c.risk}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-6">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gold-700">With ABUH</p>
                    <p className="mt-1 text-[16px] font-medium leading-relaxed text-navy-950">{c.abuh}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
