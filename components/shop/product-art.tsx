import Image from "next/image";
import { Boxes, Hammer, Package, Smartphone, Sparkles, SunMedium, UtensilsCrossed } from "lucide-react";

import type { CategoryKey, Product } from "@/lib/products";
import { cn } from "@/lib/utils";

const icons: Record<CategoryKey, typeof Package> = {
  energy: SunMedium,
  electronics: Smartphone,
  kitchen: UtensilsCrossed,
  packaging: Boxes,
  building: Hammer,
  beauty: Sparkles,
};

export function ProductArt({ product, className, compact = false }: { product: Product; className?: string; compact?: boolean }) {
  if (product.image) {
    return (
      <div className={cn("relative overflow-hidden bg-ivory", className)}>
        <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" unoptimized={product.image.endsWith(".svg")} className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
    );
  }
  const Icon = icons[product.category] ?? Package;
  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950", className)}>
      <svg viewBox="0 0 200 200" className="absolute -right-10 -top-10 h-48 w-48 text-gold-500/15" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="100" r="55" stroke="currentColor" strokeWidth="2" />
        <path d="M10 100h180M100 10v180" stroke="currentColor" strokeWidth="2" />
      </svg>
      <div className="absolute bottom-0 left-1/2 h-24 w-48 -translate-x-1/2 rounded-full bg-gold-500/20 blur-2xl" />
      <span
        className={cn(
          "relative flex items-center justify-center border border-white/10 bg-white/5 text-gold-300 shadow-2xl backdrop-blur transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105",
          compact ? "h-12 w-12 rounded-2xl" : "h-20 w-20 rounded-3xl"
        )}
      >
        <Icon className={compact ? "h-6 w-6" : "h-9 w-9"} strokeWidth={1.6} />
      </span>
    </div>
  );
}
