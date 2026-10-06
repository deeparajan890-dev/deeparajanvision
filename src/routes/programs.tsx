import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LINKS, PROGRAMS, PROGRAMS_FAQ } from "@/content";

export const Route = createFileRoute("/programs")({
  component: Programs,
  head: () => ({
    meta: [
      { title: "Programs | Deepa Rajan — BlueChip Career Launchpad, Ascenders & Diamond Elite" },
      {
        name: "description",
        content:
          "Start with clarity. Build your foundation. Move faster with a system and a tribe. Explore the BlueChip Career Launchpad, BlueChip Ascenders and BlueChip Diamond Elite.",
      },
      { property: "og:title", content: "Programs | Deepa Rajan" },
      {
        property: "og:description",
        content: "Start with clarity. Build your foundation. Move faster with a system and a tribe.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/programs" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/programs" }],
  }),
});

const COMPARISON = {
  rows: ["Best for", "Format", "Support", "Next step"],
  cols: [
    ["Clarity on where you stand", "Live session", "Live Q&A", "BlueChip Ascenders"],
    ["Building a strong foundation", "Structured modules + community", "Community and workbooks", "Diamond Elite"],
    ["Faster implementation", "System, CareerOS + tribe", "Accountability and community", "Your next chapter"],
  ],
};

function Programs() {
  return (
    <Layout>
      {/* Hero */}
      <section className="jewel-stage min-h-[510px] text-cream">
        <div className="mx-auto max-w-[900px] px-4 pb-24 pt-32 text-center sm:px-6">
          <p className="gold-kicker justify-center"><span className="gold-kicker-line" />Programs<span className="gold-kicker-line" /></p>
          <h1 className="mt-7 font-serif text-4xl font-bold leading-tight sm:text-6xl">
            Your <span className="text-gold">Transformation</span> Journey
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pearl/65">
            Start with clarity. Build your foundation. Move faster with a system and a tribe.
          </p>
        </div>
      </section>

      {/* Ladder */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[900px] px-4 py-20 sm:px-6">
          <div className="grid gap-8">
            {PROGRAMS.map((p, i) => (
              <div
                key={p.name}
                className="premium-panel rounded-md p-8 transition-all hover:-translate-y-1 sm:p-10"
              >
                <div className="flex items-start gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold font-serif text-lg font-bold text-navy">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <h2 className="font-serif text-2xl font-bold text-navy sm:text-3xl">{p.name}</h2>
                    <p className="mt-2 text-berry">{p.tagline}</p>
                    <div className="mt-6 grid gap-5 sm:grid-cols-3">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-navy/50">Who it is for</h3>
                        <p className="mt-2 text-sm leading-relaxed text-navy/80">{p.who}</p>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-navy/50">What you get</h3>
                        <p className="mt-2 text-sm leading-relaxed text-navy/80">{p.gets}</p>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-navy/50">The outcome</h3>
                        <p className="mt-2 text-sm leading-relaxed text-navy/80">{p.outcome}</p>
                      </div>
                    </div>
                    {(LINKS[p.urlKey] || p.urlKey === "LAUNCHPAD_URL") && (
                      <a
                        href={LINKS[p.urlKey] || "/contact"}
                        className={`mt-7 inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 font-semibold transition-all hover:-translate-y-0.5 ${
                          p.urlKey === "LAUNCHPAD_URL"
                            ? "btn-gold btn-gold-hover"
                            : "border border-navy/30 text-navy hover:border-gold hover:text-berry"
                        }`}
                      >
                        {p.cta}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Career Documents */}
            <div className="rounded-md border border-dashed border-gold/45 bg-pearl p-8">
              <h2 className="font-serif text-xl font-bold text-navy">Career Documents</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy/75">
                ATS-ready resumes and LinkedIn strategy for professionals across geographies.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex min-h-12 items-center justify-center rounded-md border border-navy/30 px-5 py-2.5 text-sm font-medium text-navy transition-all hover:border-gold hover:text-berry"
              >
                Enquire
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="bg-pearl">
        <div className="mx-auto max-w-[1120px] px-4 py-20 sm:px-6">
          <h2 className="text-center font-serif text-3xl font-bold text-navy sm:text-4xl">Compare the ladder</h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse overflow-hidden rounded-md bg-cream text-left text-sm shadow-sm">
              <thead>
                <tr className="bg-navy text-cream">
                  <th className="p-4 font-serif" />
                  <th className="p-4 font-serif">Career Launchpad</th>
                  <th className="p-4 font-serif">Ascenders</th>
                  <th className="p-4 font-serif">Diamond Elite</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.rows.map((row, ri) => (
                  <tr key={row} className="border-t border-gold/20">
                    <th className="p-4 font-semibold text-berry">{row}</th>
                    {COMPARISON.cols.map((col, ci) => (
                      <td key={ci} className="p-4 text-navy/80">
                        {col[ri]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[800px] px-4 py-20 sm:px-6">
          <h2 className="text-center font-serif text-3xl font-bold text-navy sm:text-4xl">Questions, answered.</h2>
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
    </Layout>
  );
}
