import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";

import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-display", weight: ["400", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: "ABUH GLOBAL LTD | Sourcing & business services, Bamenda, Cameroon",
  description:
    "ABUH GLOBAL LTD connects Cameroonian businesses to reliable suppliers, transparent landed costs and practical business services. People • Products • Possibilities.",
  keywords: ["ABUH Global", "sourcing agent Cameroon", "import export Bamenda", "business services Cameroon", "supplier sourcing"],
  openGraph: {
    title: "ABUH GLOBAL LTD",
    description: "Connecting Cameroonian enterprise to global opportunity.",
    type: "website",
    locale: "en_CM",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1628",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="overflow-x-clip">{children}</body>
    </html>
  );
}
