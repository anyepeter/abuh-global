import Link from "next/link";
import { ArrowRight, Check, FileText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Globe } from "@/components/site/globe";
import { company, heroCommitments } from "@/lib/site";

const costLines = ["Goods", "Freight", "Duties & taxes", "Clearing"];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-32 text-white sm:pt-36 lg:pb-28">
      {/* Background atmosphere */}
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -right-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-navy-700/50 blur-3xl" />
      <div className="absolute -left-32 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <Badge variant="glass" className="mb-7 px-4 py-1.5 text-[13px]">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            Import, export & business services from Bamenda, Cameroon
          </Badge>

          <h1 className="text-[2.6rem] font-extrabold leading-[1.04] sm:text-[3.4rem] lg:text-[3.9rem]">
            Connecting Cameroonian enterprise to <span className="text-gradient-gold">global opportunity</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            {company.name} helps local businesses find reliable products, compare suppliers with real evidence and get
            practical support to compete beyond their home market, with one accountable partner from brief to delivery.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link href="/#contact">
                Start a sourcing brief <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline-light" size="lg">
              <Link href="/#services">Explore our services</Link>
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
            {heroCommitments.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="font-display text-3xl font-bold text-white">{item.value}</span>{" "}
                  <span className="text-sm font-semibold text-gold-300">{item.unit}</span>
                  <p className="mt-1 text-sm leading-snug text-white/55">{item.label}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[540px] animate-in fade-in zoom-in-95 duration-1000">
          <Globe />

          {/* Floating card: transparent landed cost */}
          <div className="absolute -left-2 bottom-4 w-[230px] animate-float rounded-2xl border border-white/10 bg-navy-900/80 p-4 shadow-2xl shadow-navy-950/60 backdrop-blur-xl sm:-left-6 sm:w-[250px]">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-gold-300">
              <FileText className="h-4 w-4" /> Landed-cost estimate
            </div>
            <ul className="space-y-2 text-[13px]">
              {costLines.map((line) => (
                <li key={line} className="flex items-center justify-between text-white/75">
                  {line}
                  <Check className="h-3.5 w-3.5 text-gold-400" />
                </li>
              ))}
              <li className="flex items-center justify-between rounded-lg bg-gold-500/15 px-2 py-1.5 font-semibold text-gold-200">
                ABUH fee
                <span className="text-[11px] font-medium text-gold-300">shown separately</span>
              </li>
            </ul>
          </div>

          {/* Floating chip: approval */}
          <div
            className="absolute right-0 top-8 flex animate-float items-center gap-3 rounded-full border border-white/10 bg-navy-900/80 py-2 pl-2 pr-4 shadow-xl backdrop-blur-xl sm:right-2"
            style={{ animationDelay: "-3s" }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-navy-950">
              <Check className="h-4 w-4" />
            </span>
            <span className="text-[13px] font-semibold leading-tight">
              Your approval
              <span className="block text-[11px] font-medium text-white/55">before any purchase</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
