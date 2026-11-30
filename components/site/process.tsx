import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { processSteps } from "@/lib/site";

export function Process() {
  return (
    <section id="process" className="relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-28">
      <div className="absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-navy-700/40 blur-3xl" />

      <div className="container">
        <SectionHeading
          light
          align="center"
          eyebrow="How it works"
          title="A documented path from your first message to delivery"
          intro="No guesswork and no hidden steps. You approve in writing before we commit to any supplier, and every quote, invoice and delivery record is kept on file."
        />

        <ol className="relative mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={(i % 3) * 120} className="group relative">
              <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition-all duration-300 hover:border-gold-500/40 hover:bg-white/[0.06]">
                <div className="mb-5 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/50 bg-gold-500/10 font-display text-lg font-bold text-gold-300 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                    {i + 1}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-gold-500/40 to-transparent" />
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
