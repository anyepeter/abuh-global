import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, CheckCircle2, GraduationCap, PackageSearch } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons = { sourcing: PackageSearch, business: BriefcaseBusiness, knowledge: GraduationCap } as const;

export function Services() {
  return (
    <section id="services" className="bg-white py-24 sm:py-28">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title="Three ways we help your business buy smarter and grow further"
            intro="Every engagement starts with a written scope and a clear fee. You always know what you are getting, what it costs and when it will be done."
          />
          <Button asChild variant="outline" className="shrink-0 self-start lg:self-auto">
            <Link href="/#contact">
              Discuss your needs <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.key];
            const featured = i === 0;
            return (
              <Reveal key={service.key} delay={i * 120} className="h-full">
                <Card
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl",
                    featured
                      ? "border-navy-900 bg-navy-950 text-white hover:shadow-navy-950/30"
                      : "border-navy-100 bg-white hover:border-gold-300 hover:shadow-navy-900/10"
                  )}
                >
                  {featured ? (
                    <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold-500/15 blur-3xl" />
                  ) : null}
                  <CardHeader className="p-7 pb-4">
                    <div className="mb-6 flex items-center justify-between">
                      <div
                        className={cn(
                          "flex h-14 w-14 items-center justify-center rounded-2xl",
                          featured ? "bg-gold-500 text-navy-950" : "bg-navy-50 text-navy-800"
                        )}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant={service.status === "Available now" ? (featured ? "glass" : "gold") : "outline"}>
                        {service.status}
                      </Badge>
                    </div>
                    <CardTitle className={cn("text-2xl", featured ? "text-white" : "text-navy-950")}>{service.title}</CardTitle>
                    <p className={cn("pt-2 text-[15px] leading-relaxed", featured ? "text-white/70" : "text-navy-600")}>
                      {service.summary}
                    </p>
                  </CardHeader>
                  <CardContent className="flex-1 px-7">
                    <ul className={cn("space-y-3 border-t border-dashed pt-5 text-[15px]", featured ? "border-white/15" : "border-navy-100")}>
                      {service.deliverables.map((d) => (
                        <li key={d} className="flex gap-3">
                          <CheckCircle2 className={cn("mt-0.5 h-[18px] w-[18px] shrink-0", featured ? "text-gold-400" : "text-gold-600")} />
                          <span className={featured ? "text-white/85" : "text-navy-800"}>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="px-7 pb-7">
                    <p
                      className={cn(
                        "w-full rounded-xl px-4 py-3 text-[13px] leading-snug",
                        featured ? "bg-white/5 text-gold-200" : "bg-ivory text-navy-600"
                      )}
                    >
                      {service.note}
                    </p>
                  </CardFooter>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
