"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, PackageSearch, Phone, Search, ShoppingBag, Truck, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OrderDialog } from "@/components/shop/order-dialog";
import { ProductArt } from "@/components/shop/product-art";
import { company } from "@/lib/site";
import { categories, formatXAF, products, type CategoryKey, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

type Filter = CategoryKey | "all";
type Stock = "all" | "ready";

export function ShopCatalogue() {
  const [filter, setFilter] = useState<Filter>("all");
  const [stock, setStock] = useState<Stock>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (filter === "all" || p.category === filter) &&
        (stock === "all" || p.availability === "ready") &&
        (!q || `${p.name} ${p.description} ${p.highlights.join(" ")}`.toLowerCase().includes(q))
    );
  }, [filter, stock, query]);

  const usedCategories = categories.filter((c) => products.some((p) => p.category === c.key));

  return (
    <section className="bg-ivory pb-24 pt-10">
      <div className="container">
        {/* Filters */}
        <div className="min-w-0 rounded-3xl border border-navy-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search solar kits, packaging, blenders…"
                aria-label="Search products"
                className="h-12 rounded-full border-navy-100 bg-ivory pl-11 pr-11 shadow-none"
              />
              {query ? (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-navy-400 hover:bg-navy-50"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={stock === "ready"}
              onClick={() => setStock(stock === "ready" ? "all" : "ready")}
              className={cn(
                "inline-flex h-12 shrink-0 items-center justify-center gap-3 rounded-full border px-5 text-sm font-semibold transition-colors",
                stock === "ready"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-navy-100 bg-white text-navy-700 hover:bg-navy-50"
              )}
            >
              <span
                className={cn(
                  "relative h-5 w-9 rounded-full transition-colors",
                  stock === "ready" ? "bg-emerald-500" : "bg-navy-200"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all",
                    stock === "ready" ? "left-[18px]" : "left-0.5"
                  )}
                />
              </span>
              <Truck className="h-4 w-4" /> Ready to ship only
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-navy-100 pt-4" role="tablist" aria-label="Categories">
            {[{ key: "all" as Filter, label: "All products" }, ...usedCategories].map((c) => {
              const count = c.key === "all" ? products.length : products.filter((p) => p.category === c.key).length;
              const active = filter === c.key;
              return (
                <button
                  key={c.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(c.key)}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
                    active
                      ? "border-navy-950 bg-navy-950 text-white"
                      : "border-navy-100 bg-white text-navy-700 hover:border-gold-300 hover:text-navy-950"
                  )}
                >
                  {c.label}
                  <span
                    className={cn(
                      "rounded-full px-1.5 text-[11px] font-bold tabular-nums",
                      active ? "bg-gold-500 text-navy-950" : "bg-navy-50 text-navy-500"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-sm font-medium text-navy-500" aria-live="polite">
          Showing {visible.length} of {products.length} products
        </p>

        {visible.length ? (
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
            {visible.map((p) => (
              <article
                key={p.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-2xl hover:shadow-navy-900/10"
              >
                <div className="relative">
                  <ProductArt product={p} className="aspect-[4/3]" />
                  <Badge
                    variant={p.availability === "ready" ? "success" : "gold"}
                    className="absolute left-4 top-4 shadow-sm"
                  >
                    {p.availability === "ready" ? <Truck className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                    {p.availability === "ready" ? "Ready to ship" : `Order • ${p.leadTime}`}
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-gold-700">
                    {categories.find((c) => c.key === p.category)?.label}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-navy-950">{p.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-navy-600">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="rounded-full bg-ivory px-3 py-1 text-xs font-medium text-navy-700">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6" />
                  <div className="flex items-end justify-between gap-4 border-t border-navy-100 pt-5">
                    <div>
                      <p className="whitespace-nowrap font-display text-xl font-bold text-navy-950">
                        {p.price !== null ? formatXAF(p.price) : "Price on request"}
                      </p>
                      <p className="text-xs text-navy-500">per {p.unit}</p>
                    </div>
                    <Button variant="gold" size="sm" className="h-11 px-5" onClick={() => setSelected(p)}>
                      <ShoppingBag /> Order
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-navy-200 bg-white p-12 text-center">
            <PackageSearch className="mx-auto h-10 w-10 text-navy-300" />
            <h3 className="mt-4 text-xl font-bold text-navy-950">No product matches that yet</h3>
            <p className="mx-auto mt-2 max-w-md text-navy-600">
              We can source it for you. Send us a brief and we&apos;ll come back with supplier options.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button variant="outline" onClick={() => { setQuery(""); setFilter("all"); setStock("all"); }}>
                Clear filters
              </Button>
              <Button asChild variant="default">
                <Link href="/#contact">
                  Request sourcing <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-navy-950 p-8 text-white sm:p-12">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-[1.8rem] font-bold leading-tight sm:text-[2.2rem]">Don&apos;t see what you need?</h2>
              <p className="mt-3 text-white/70">
                The shop shows products we have already sourced. If yours isn&apos;t listed, we&apos;ll find it, check the
                supplier and give you a full landed-cost estimate.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="gold" size="lg">
                <Link href="/#contact">
                  Request sourcing <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <a href={company.shopPhoneHref}>
                  <Phone /> {company.shopPhoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <OrderDialog product={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </section>
  );
}
