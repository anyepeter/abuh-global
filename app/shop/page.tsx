import type { Metadata } from "next";
import { BadgeCheck, MessageCircle, Phone, ShieldCheck, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { ShopCatalogue } from "@/components/shop/shop-catalogue";
import { company } from "@/lib/site";
import { SAMPLE_CATALOGUE } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop | ABUH GLOBAL LTD",
  description:
    "Order products ABUH Global has already sourced, from solar kits to packaging. Ready to ship from Bamenda or on short order. Order on WhatsApp or call +852 9711 1217.",
};

const perks = [
  { icon: BadgeCheck, title: "Already sourced", text: "Supplier checked, specs confirmed" },
  { icon: Truck, title: "Ready or on order", text: "Clear lead time on every item" },
  { icon: ShieldCheck, title: "Confirm before you pay", text: "Stock, price and delivery agreed first" },
];

export default function ShopPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-16 pt-32 text-white sm:pt-36">
          <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-navy-700/50 blur-3xl" />
          <div className="absolute -left-20 bottom-0 -z-10 h-[300px] w-[300px] rounded-full bg-gold-500/10 blur-3xl" />

          <div className="container">
            <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="mb-4 inline-flex items-center gap-3 text-sm font-semibold text-gold-300">
                  <span className="h-px w-8 bg-current" />
                  ABUH Shop
                </p>
                <h1 className="text-[2.5rem] font-extrabold leading-[1.05] sm:text-[3.3rem]">
                  Sourced, checked and <span className="text-gradient-gold">ready to order</span>
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
                  Products we have already found and verified. Pick what you need, choose a quantity and send your order on
                  WhatsApp, or call us at once.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <p className="text-sm text-white/60">Orders & quick questions</p>
                <a href={company.shopPhoneHref} className="mt-1 block font-display text-3xl font-bold hover:text-gold-300">
                  {company.shopPhoneDisplay}
                </a>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Button asChild variant="gold" className="flex-1">
                    <a href={`https://wa.me/${company.shopWhatsapp}`} target="_blank" rel="noopener noreferrer">
                      <MessageCircle /> WhatsApp
                    </a>
                  </Button>
                  <Button asChild variant="outline-light" className="flex-1">
                    <a href={company.shopPhoneHref}>
                      <Phone /> Call now
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <ul className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
              {perks.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="text-sm text-white/55">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>


        <ShopCatalogue />
      </main>
      <Footer />
    </>
  );
}
