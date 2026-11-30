import { About } from "@/components/site/about";
import { Audiences } from "@/components/site/audiences";
import { Contact } from "@/components/site/contact";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import { Pillars } from "@/components/site/pillars";
import { Process } from "@/components/site/process";
import { Services } from "@/components/site/services";
import { ShopTeaser } from "@/components/site/shop-teaser";
import { Standards } from "@/components/site/standards";
import { Why } from "@/components/site/why";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <Services />
        <ShopTeaser />
        <Process />
        <Audiences />
        <Why />
        <Standards />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
