import { BadgeCheck, CalendarRange, FileSignature, Landmark, Lock, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { standards } from "@/lib/site";

const icons = [BadgeCheck, FileSignature, Landmark, ShieldCheck, CalendarRange, Lock];

export function Standards() {
  return (
    <section id="standards" className="relative isolate overflow-hidden bg-navy-900 py-24 text-white sm:py-28">
      <div className="absolute -right-48 top-10 -z-10 h-[520px] w-[520px] rounded-full border border-gold-500/20" />
      <div className="absolute -right-24 top-36 -z-10 h-[270px] w-[270px] rounded-full border border-gold-500/20" />

      <div className="container">
        <SectionHeading
          light
          eyebrow="Our standards"
          title="Controls you would expect from a much larger firm"
          intro="Trust is earned on paper as well as in person. These are the rules we follow on every engagement."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {standards.map((s, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={s.title} delay={(i % 3) * 100} className="bg-navy-900">
                <div className="h-full p-8 transition-colors duration-300 hover:bg-navy-800/70">
                  <Icon className="h-7 w-7 text-gold-400" />
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
