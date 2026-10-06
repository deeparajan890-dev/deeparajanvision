import { createFileRoute } from "@tanstack/react-router";
import { Layout, ReserveButton } from "@/components/Layout";
import { RESULTS } from "@/content";

export const Route = createFileRoute("/stories")({
  component: Stories,
  head: () => ({
    meta: [
      { title: "Success Stories | Deepa Rajan — BlueChip Circle Results" },
      {
        name: "description",
        content:
          "Real people. Meaningful momentum. Verified results from BlueChip Circle members coached by Deepa Rajan.",
      },
      { property: "og:title", content: "Success Stories | Deepa Rajan" },
      {
        property: "og:description",
        content: "Real people. Meaningful momentum. Verified results from BlueChip Circle members.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/stories" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/stories" }],
  }),
});

function Stories() {
  return (
    <Layout>
      <section className="navy-luxe text-cream">
        <div className="mx-auto max-w-[800px] px-4 py-20 text-center sm:px-6">
          <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
            Real people. Meaningful momentum.
          </h1>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1120px] px-4 py-20 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {RESULTS.map((r) => (
              <div
                key={r.name}
                className="rounded-lg border border-gold/30 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center gap-5">
                  <div className="img-slot h-20 w-20 shrink-0 rounded-full text-xs">Photo</div>
                  <div>
                    <p className="font-serif text-3xl font-bold text-berry">{r.result}</p>
                    <p className="mt-1 text-navy/70">{r.context}</p>
                  </div>
                </div>
                <p className="mt-5 font-semibold text-navy">{r.name}</p>
                {r.quote && <p className="mt-3 leading-relaxed text-navy/75">“{r.quote}”</p>}
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-xs text-navy/50">
            Individual results. Not typical. See disclaimer below.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-br from-navy via-navy-deep to-navy-card text-cream">
        <div className="mx-auto max-w-[800px] px-4 py-20 text-center sm:px-6">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">Your story could be next.</h2>
          <ReserveButton className="mt-8" />
        </div>
      </section>
    </Layout>
  );
}
