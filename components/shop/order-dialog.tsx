"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Clock, Minus, Phone, Plus, Send, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ProductArt } from "@/components/shop/product-art";
import { company } from "@/lib/site";
import { formatXAF, type Product } from "@/lib/products";

export function OrderDialog({ product, onOpenChange }: { product: Product | null; onOpenChange: (open: boolean) => void }) {
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    if (product) {
      setQty(product.minOrder);
      setError("");
    }
  }, [product]);

  if (!product) return null;

  const total = product.price !== null ? product.price * qty : null;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!product) return;
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const city = String(data.get("city") || "").trim();
    const note = String(data.get("note") || "").trim();
    if (!name || !phone) {
      setError("Please add your name and phone number so we can confirm your order.");
      return;
    }
    const lines = [
      "Hello ABUH Global, I would like to order:",
      `• ${product.name}`,
      `• Quantity: ${qty} ${product.unit}${qty > 1 ? "s" : ""}`,
      total !== null ? `• Estimated total: ${formatXAF(total)}` : "• Price: please send a quote",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      city ? `Delivery town: ${city}` : null,
      note ? `Note: ${note}` : null,
    ].filter((l) => l !== null);
    window.open(
      `https://wa.me/${company.shopWhatsapp}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
    onOpenChange(false);
  }

  return (
    <Dialog open={!!product} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>{product.description}</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-[96px_1fr] items-center gap-4 rounded-2xl bg-ivory p-3">
          <ProductArt product={product} compact className="h-24 w-24 rounded-xl" />
          <div className="space-y-1.5 text-sm">
            <p className="font-display text-lg font-bold text-navy-950">
              {product.price !== null ? formatXAF(product.price) : "Price on request"}
              <span className="ml-1 text-sm font-medium text-navy-500">/ {product.unit}</span>
            </p>
            <p className="flex items-center gap-2 text-navy-600">
              {product.availability === "ready" ? <Truck className="h-4 w-4 text-emerald-600" /> : <Clock className="h-4 w-4 text-gold-600" />}
              {product.leadTime}
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4" noValidate>
          <div className="flex items-center justify-between gap-4">
            <Label>Quantity</Label>
            <div className="flex items-center rounded-full border border-navy-200">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(product.minOrder, q - 1))}
                className="flex h-11 w-11 items-center justify-center rounded-full text-navy-700 hover:bg-navy-50 disabled:opacity-40"
                disabled={qty <= product.minOrder}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-display text-lg font-bold tabular-nums" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full text-navy-700 hover:bg-navy-50"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
          {product.minOrder > 1 ? <p className="-mt-2 text-xs text-navy-500">Minimum order: {product.minOrder} {product.unit}s</p> : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="o-name">Your name *</Label>
              <Input id="o-name" name="name" autoComplete="name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="o-phone">Phone / WhatsApp *</Label>
              <Input id="o-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="o-city">Delivery town</Label>
            <Input id="o-city" name="city" placeholder="e.g. Bamenda, Douala, Yaoundé" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="o-note">Note (optional)</Label>
            <Textarea id="o-note" name="note" className="min-h-[80px]" placeholder="Colour, size, delivery date…" />
          </div>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-navy-100 px-4 py-3">
            <span className="text-sm text-navy-600">Estimated total</span>
            <span className="whitespace-nowrap font-display text-xl font-bold text-navy-950">
              {total !== null ? formatXAF(total) : "We'll quote you"}
            </span>
          </div>

          <Button type="submit" variant="gold" size="lg" className="w-full">
            <Send /> Send order on WhatsApp
          </Button>
          <p className="text-center text-sm text-navy-500">
            Or call us at once:{" "}
            <a href={company.shopPhoneHref} className="inline-flex items-center gap-1 font-semibold text-navy-900 hover:text-gold-700">
              <Phone className="h-3.5 w-3.5" />
              {company.shopPhoneDisplay}
            </a>
          </p>
          <p className="text-center text-xs text-navy-400">
            We confirm stock, final price and delivery cost before you pay anything.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
