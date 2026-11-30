"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { company, serviceOptions } from "@/lib/site";

type Errors = Partial<Record<"name" | "phone" | "message", string>>;

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const business = String(data.get("business") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "");
    const message = String(data.get("message") || "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!phone) next.phone = "Please add a phone or WhatsApp number.";
    if (message.length < 10) next.message = "Please describe what you need in a sentence or two.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const text = [
      "Hello ABUH Global, I'd like to start a brief.",
      `Name: ${name}`,
      business ? `Business: ${business}` : null,
      `Phone: ${phone}`,
      `Service: ${service}`,
      "",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-28">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_70%)]" />
      <div className="absolute -bottom-40 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-3 text-sm font-semibold text-gold-300">
            <span className="h-px w-8 bg-current" />
            Start a brief
          </p>
          <h2 className="text-[2.2rem] font-bold leading-[1.06] sm:text-[3rem]">
            Tell us what you need. <span className="text-gradient-gold">We&apos;ll take it from there.</span>
          </h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/70">
            Share the product or result you are after, your budget and timing. We reply to every eligible enquiry within
            two working days.
          </p>

          <ul className="mt-10 space-y-5">
            <li>
              <a href={company.phoneHref} className="group flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-white/50">Call or WhatsApp</span>
                  <span className="font-display text-lg font-semibold">{company.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gold-400">
                <MapPin className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm text-white/50">Visit us</span>
                <span className="font-display text-lg font-semibold">
                  {company.location}, {company.region}
                </span>
              </span>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gold-400">
                <Clock className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm text-white/50">Our promise</span>
                <span className="font-display text-lg font-semibold">Reply in 2 days, proposal in 5</span>
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-white p-6 text-navy-950 shadow-2xl shadow-black/30 sm:p-10">
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                <MessageCircle className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-2xl font-bold">Your brief is ready in WhatsApp</h3>
              <p className="mt-3 max-w-sm text-navy-600">
                Press send in WhatsApp to deliver it. If WhatsApp didn&apos;t open, call or message us on{" "}
                <strong className="whitespace-nowrap">{company.phoneDisplay}</strong>.
              </p>
              <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>
                Write another brief
              </Button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Your name *</Label>
                <Input id="name" name="name" autoComplete="name" placeholder="Full name" aria-invalid={!!errors.name} />
                {errors.name ? <p className="text-sm text-red-600">{errors.name}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="business">Business name</Label>
                <Input id="business" name="business" autoComplete="organization" placeholder="Optional" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone / WhatsApp *</Label>
                <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+237 6XX XXX XXX" aria-invalid={!!errors.phone} />
                {errors.phone ? <p className="text-sm text-red-600">{errors.phone}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="service">I&apos;m interested in</Label>
                <select
                  id="service"
                  name="service"
                  defaultValue={serviceOptions[0]}
                  className="flex h-12 w-full appearance-none rounded-xl border border-input bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2326466f%22 stroke-width=%222.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat px-4 pr-10 text-base text-navy-950 shadow-sm focus-visible:border-gold-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500/30"
                >
                  {serviceOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="message">What do you need? *</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="The product or result you need, quantities, budget, timing and who makes the final decision."
                  aria-invalid={!!errors.message}
                />
                {errors.message ? <p className="text-sm text-red-600">{errors.message}</p> : null}
              </div>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[13px] leading-snug text-navy-500">
                  Sends your brief to us on WhatsApp. We never share your details without permission.
                </p>
                <Button type="submit" variant="gold" size="lg" className="shrink-0">
                  Send brief <ArrowRight />
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
