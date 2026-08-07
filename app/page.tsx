import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { GateTypeSelector } from "@/components/home/GateTypeSelector";
import { BestSellers } from "@/components/home/BestSellers";
import { FastLine } from "@/components/home/FastLine";
import { HomeSecurity } from "@/components/home/HomeSecurity";
import { TrustBadges } from "@/components/ui/TrustBadges";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { generalFaqs } from "@/lib/faqs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <GateTypeSelector />
      <BestSellers />
      <FastLine />
      <HomeSecurity />

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" align="center" />
        <FaqAccordion items={generalFaqs.slice(0, 4)} />
        <div className="mt-6 text-center">
          <Link href="/faq" className="text-sm font-semibold text-brand hover:underline">
            Ver todas as perguntas frequentes →
          </Link>
        </div>
      </section>
    </>
  );
}
