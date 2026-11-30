import { Compass, Target } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { LogoMark } from "@/components/site/logo";
import { company, companyFacts } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="bg-ivory py-24 sm:py-28">
      <div className="container grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="About ABUH Global"
            title="A Cameroonian company with a global outlook"
            intro={`${company.name} is a Cameroonian company based in Bamenda. We exist to help local entrepreneurs find reliable products, practical business support and useful international knowledge.`}
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <Reveal className="rounded-2xl bg-white p-6 shadow-sm">
              <Target className="h-6 w-6 text-gold-600" />
              <h3 className="mt-4 text-lg font-bold text-navy-950">Our mission</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-600">
                Connect Cameroonian businesses and professionals to credible products, practical services and knowledge
                that helps them compete beyond their immediate market.
              </p>
            </Reveal>
            <Reveal delay={120} className="rounded-2xl bg-white p-6 shadow-sm">
              <Compass className="h-6 w-6 text-gold-600" />
              <h3 className="mt-4 text-lg font-bold text-navy-950">Our vision</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-600">
                A stronger Cameroonian business community that sources confidently, operates professionally and turns
                global connections into local growth.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={150}>
          <div className="relative overflow-hidden rounded-3xl bg-navy-950 p-8 text-white shadow-2xl shadow-navy-950/20 sm:p-10">
            <LogoMark className="absolute -right-16 -top-16 h-64 w-64 text-gold-500/10" />

            <div className="relative flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 font-display text-2xl font-bold text-navy-950">
                CD
              </div>
              <div>
                <p className="text-sm font-semibold text-gold-300">Founder</p>
                <p className="font-display text-2xl font-bold">{company.manager}</p>
              </div>
            </div>
            <p className="relative mt-6 text-[15px] leading-relaxed text-white/70">
              Chi Desmond Che founded ABUH Global and personally leads every client engagement, from the first brief to final
              delivery. Trusted specialists join projects where extra expertise is needed.
            </p>

            <dl className="relative mt-8 divide-y divide-white/10 border-t border-white/10">
              {companyFacts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[minmax(0,8.5rem)_1fr] gap-4 py-3.5 text-[14px]">
                  <dt className="text-white/50">{fact.label}</dt>
                  <dd className="font-semibold text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
