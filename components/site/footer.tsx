import { Logo } from "@/components/site/logo";
import { company, navLinks } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-white">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/55">
            Connecting Cameroonian enterprise to global opportunity through trusted sourcing, practical business
            services and international knowledge.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-gold-300">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[15px] text-white/65 transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-gold-300">Contact</p>
          <ul className="mt-4 space-y-2.5 text-[15px] text-white/65">
            <li>
              <a href={company.phoneHref} className="hover:text-white">
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={company.shopPhoneHref} className="hover:text-white">
                Shop orders: {company.shopPhoneDisplay}
              </a>
            </li>
            <li>{company.location}</li>
            <li>{company.region}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 text-[13px] text-white/45 sm:flex-row sm:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>Bamenda, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
