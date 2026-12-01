"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/site/logo";
import { company, navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled ? "border-b border-white/10 bg-navy-950/85 py-3 shadow-lg shadow-navy-950/20 backdrop-blur-xl" : "py-5"
      )}
    >
      <div className="container flex items-center justify-between gap-6">
        <Link href="/" aria-label="ABUH Global home" className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={company.phoneHref} className="flex items-center gap-2 text-sm font-medium text-white/75 hover:text-white">
            <Phone className="h-4 w-4 text-gold-400" />
            {company.phoneDisplay}
          </a>
          <Button asChild variant="gold" size="sm" className="h-10 px-5">
            <Link href="/#contact">
              Start a brief <ArrowRight />
            </Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline-light" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="!size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
            <Logo />
            <nav aria-label="Mobile" className="mt-10 flex flex-col">
              {navLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <a
                    href={link.href}
                    className="border-b border-white/10 py-4 font-display text-xl font-semibold text-white/90 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto space-y-3">
              <SheetClose asChild>
                <Button asChild variant="gold" className="w-full">
                  <Link href="/#contact">
                    Start a brief <ArrowRight />
                  </Link>
                </Button>
              </SheetClose>
              <Button asChild variant="outline-light" className="w-full">
                <a href={company.phoneHref}>
                  <Phone /> {company.phoneDisplay}
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
