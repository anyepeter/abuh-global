/**
 * SHOP CATALOGUE
 * ---------------------------------------------------------------
 * These are SAMPLE products so you can see how the shop looks.
 * Replace them with your real, already-sourced products, then set
 * SAMPLE_CATALOGUE to false to hide the "sample products" notice.
 *
 * Photos: put images in /public/products/ and set `image`, e.g.
 *   image: "/products/solar-kit.jpg"
 * Without a photo, a branded tile with the category icon is shown.
 *
 * Price: a number in XAF, or null to show "Price on request".
 */

export const SAMPLE_CATALOGUE = true;

export type CategoryKey = "energy" | "electronics" | "kitchen" | "packaging" | "building" | "beauty";

export const categories: { key: CategoryKey; label: string }[] = [
  { key: "energy", label: "Solar & power" },
  { key: "electronics", label: "Phones & electronics" },
  { key: "kitchen", label: "Food & kitchen equipment" },
  { key: "packaging", label: "Packaging" },
  { key: "building", label: "Building & hardware" },
  { key: "beauty", label: "Beauty & hair" },
];

export type Availability = "ready" | "order";

export interface Product {
  id: string;
  name: string;
  category: CategoryKey;
  description: string;
  highlights: string[];
  price: number | null;
  unit: string;
  minOrder: number;
  availability: Availability;
  leadTime: string;
  image?: string;
}

export const products: Product[] = [
  {
    id: "solar-home-kit-300w",
    name: "300W solar home kit",
    category: "energy",
    description: "Panel, charge controller, battery and LED bulbs to power a small home or shop.",
    highlights: ["300W mono panel", "12V 100Ah gel battery", "Charge controller + LED bulbs"],
    price: 285000,
    unit: "kit",
    minOrder: 1,
    availability: "ready",
    leadTime: "Ready in Bamenda",
    image: "/products/solar-kit.svg",
  },
  {
    id: "commercial-blender",
    name: "Commercial blender 2L",
    category: "kitchen",
    description: "Heavy-duty blender for juice bars, restaurants and small food processors.",
    highlights: ["2,200W copper motor", "2L BPA-free jug", "Variable speed dial"],
    price: 75000,
    unit: "unit",
    minOrder: 1,
    availability: "ready",
    leadTime: "Ready in Bamenda",
    image: "/products/blender.svg",
  },
  {
    id: "stand-up-pouches",
    name: "Kraft stand-up pouches",
    category: "packaging",
    description: "Resealable pouches with a clear window for coffee, spices, snacks and flour.",
    highlights: ["Zip lock + window", "250g and 500g sizes", "Food-grade lining"],
    price: 45000,
    unit: "pack of 1,000",
    minOrder: 1,
    availability: "order",
    leadTime: "3–4 weeks",
    image: "/products/pouches.svg",
  },
];

export function formatXAF(amount: number) {
  return `XAF ${amount.toLocaleString("en-US")}`;
}
