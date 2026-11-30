import { ArrowRight, Clock, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProductArt } from "@/components/shop/product-art";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { formatXAF, products } from "@/lib/products";

export function ShopTeaser() {
  const featured = products.slice(0, 3);
  if (!featured.length) return null;

  return (
    <section id="shop" className="bg-white pb-24 sm:pb-28">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="ABUH Shop"
            title="Already sourced and ready to order"
            intro="Need it now? Order products we have already found and checked, ready to ship or on short order."
          />
          <Button asChild variant="default" className="shrink-0 self-start lg:self-auto">
            <a href="/shop">
              Visit the shop <ArrowRight />
            </a>
          </Button>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <a
                href="/shop"
                className="group block overflow-hidden rounded-3xl border border-navy-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-2xl hover:shadow-navy-900/10"
              >
                <ProductArt product={p} className="aspect-[16/10]" />
                <div className="flex items-end justify-between gap-4 p-6">
                  <div>
                    <h3 className="text-lg font-bold text-navy-950">{p.name}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-navy-500">
                      {p.availability === "ready" ? <Truck className="h-4 w-4 text-emerald-600" /> : <Clock className="h-4 w-4" />}
                      {p.leadTime}
                    </p>
                  </div>
                  <p className="whitespace-nowrap font-display font-bold text-navy-950">
                    {p.price !== null ? formatXAF(p.price) : "On request"}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
