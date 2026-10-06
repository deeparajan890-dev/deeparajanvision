import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PROGRAMS_FAQ } from "@/content";
import { EventsSection, MethodologySection, ProgramShowcase } from "@/components/BlueChipJourney";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/programs")({
  component: Programs,
  head: () => ({
    meta: [
      { title: "BlueChip Programs & Events | Deepa Rajan — Ascenders & Apex Champions" },
      {
        name: "description",
        content:
          "Upskill yourself and become the top 10% in your industry. Explore BlueChip Ascenders, Apex Champions, the six-step career framework and upcoming events with Deepa Rajan.",
      },
      { property: "og:title", content: "BlueChip Transformation Journey | Deepa Rajan" },
      {
        property: "og:description",
        content: "Upskill yourself and become the top 10% in your industry — one proven step at a time.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/programs" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/programs" }],
  }),
});

function Programs() {
  return (
    <Layout>
      {/* Hero */}
      <section className="jewel-stage text-cream">
        <div className="mx-auto max-w-[900px] px-4 py-20 text-center sm:px-6">
          <p className="gold-kicker justify-center"><span className="gold-kicker-line" />Programs<span className="gold-kicker-line" /></p>
          <h1 className="mt-7 font-serif text-4xl font-bold leading-tight sm:text-6xl">
            Your <span className="text-gold">Transformation</span> Journey
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pearl/65">
            Upskill yourself and become the top 10% in your industry. The BlueChip journey moves you from where you are to career breakthrough — one proven step at a time.
          </p>
          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-2 text-sm text-pearl/70 sm:gap-4">
            <span className="rounded-full border border-gold/30 bg-ink/30 px-4 py-2">1. See where you stand</span>
            <span aria-hidden="true" className="text-gold/60">→</span>
            <span className="rounded-full border border-gold/30 bg-ink/30 px-4 py-2">2. Build your edge</span>
            <span aria-hidden="true" className="text-gold/60">→</span>
            <span className="rounded-full border border-gold/30 bg-ink/30 px-4 py-2">3. Accelerate with AI</span>
          </div>
        </div>
      </section>

      <MethodologySection />
      <ProgramShowcase />
      <EventsSection />

      {/* FAQ */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[800px] px-4 py-20 sm:px-6">
          <p className="gold-kicker"><span className="gold-kicker-line" />FAQ<span className="gold-kicker-line" /></p>
          <h2 className="mt-6 text-center font-serif text-3xl font-bold text-navy sm:text-4xl">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-10">
            {PROGRAMS_FAQ.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="border-gold/30">
                <AccordionTrigger className="min-h-12 text-left font-medium text-navy">{f.q}</AccordionTrigger>
                <AccordionContent className="leading-relaxed text-navy/75">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-pearl">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div><h2 className="font-serif text-2xl font-bold text-navy">Career Documents</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-navy/75">ATS-ready resumes and LinkedIn strategy for professionals across geographies.</p></div>
          <Button asChild variant="outline" className="h-auto min-h-12 border-gold/40 px-6 py-3 text-navy"><Link to="/contact">Enquire</Link></Button>
        </div>
      </section>
    </Layout>
  );
}
