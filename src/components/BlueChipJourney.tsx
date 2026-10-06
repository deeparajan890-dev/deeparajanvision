import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Check, Crown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EVENTS, LINKS, METHODOLOGY_STEPS, PROGRAMS, trackCTA } from "@/content";

export function ProgramShowcase() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1120px] px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="gold-kicker">The BlueChip journey</p>
          <h2 className="mt-5 font-serif text-4xl font-bold text-navy sm:text-5xl">Two paths. <span className="text-berry">One stronger you.</span></h2>
        </div>
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {PROGRAMS.map((program, i) => {
            const Icon = i === 0 ? TrendingUp : Crown;
            return (
              <article key={program.name} className={`flex flex-col rounded-md border p-7 sm:p-10 ${i === 0 ? "premium-panel text-navy" : "dark-panel bg-navy-deep text-cream"}`}>
                <div className="flex items-center justify-between border-b border-gold/25 pb-6">
                  <p className="text-xs font-semibold uppercase text-gold">{i === 0 ? "01 / Build your foundation" : "02 / Accelerate your growth"}</p>
                  <Icon className="shrink-0 text-gold" size={28} />
                </div>
                <h3 className="mt-7 font-serif text-3xl font-bold">{program.name}</h3>
                <p className={`mt-4 leading-relaxed ${i === 0 ? "text-navy/75" : "text-pearl/70"}`}>{program.tagline}</p>
                <dl className="my-8 grid gap-6">
                  {[["Who it is for", program.who], ["What you get", program.gets], ["Your next chapter", program.outcome]].map(([label, text]) => (
                    <div key={label} className="flex gap-3">
                      <Check className="mt-1 shrink-0 text-gold" size={17} />
                      <div><dt className={`text-xs font-semibold uppercase ${i === 0 ? "text-berry" : "text-gold"}`}>{label}</dt><dd className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-navy/75" : "text-pearl/70"}`}>{text}</dd></div>
                    </div>
                  ))}
                </dl>
                <Button asChild className="btn-gold btn-gold-hover mt-auto h-auto min-h-12 whitespace-normal px-5 py-3">
                  {LINKS[program.urlKey] ? <a href={LINKS[program.urlKey]} onClick={() => trackCTA(program.name)}>{program.cta}<ArrowRight /></a> : <Link to="/contact">Enquire about Ascenders<ArrowRight /></Link>}
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function MethodologySection() {
  return (
    <section className="jewel-stage text-cream">
      <div className="mx-auto max-w-[1120px] px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="gold-kicker"><span className="gold-kicker-line" />The methodology<span className="gold-kicker-line" /></p>
          <h2 className="mt-6 font-serif text-4xl font-bold sm:text-5xl">The 6-Step <span className="text-gold">BlueChip Career</span> Framework</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-pearl/65">From rediscovering your strengths to confidently negotiating your next opportunity.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {METHODOLOGY_STEPS.map(step => <article key={step.number} className="dark-panel rounded-md p-7"><p className="font-serif text-4xl text-gold/50">{step.number}</p><h3 className="mt-5 font-serif text-2xl font-bold">{step.title}</h3><p className="mt-4 text-sm leading-relaxed text-pearl/65">{step.text}</p></article>)}
        </div>
        <p className="mt-9 text-center text-sm text-gold-soft">Persona · Positioning · Power</p>
      </div>
    </section>
  );
}

export function EventsSection() {
  return (
    <section id="events" className="bg-ink text-cream">
      <div className="mx-auto max-w-[1120px] px-4 py-20 sm:px-6">
        <p className="gold-kicker"><span className="gold-kicker-line" />Events<span className="gold-kicker-line" /></p>
        <h2 className="mt-7 text-center font-serif text-4xl font-bold sm:text-5xl">Upcoming <span className="text-gold">Events</span></h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map(event => <article key={event.name} className="dark-panel rounded-md p-7"><CalendarDays className="text-gold" size={26} /><h3 className="mt-5 font-serif text-2xl font-bold">{event.name}</h3><p className="mt-4 text-sm leading-relaxed text-pearl/65">{event.text}</p><dl className="mt-5 grid gap-2 text-sm">{[["Next event", event.date || "Dates to be announced"], ["Frequency", event.frequency], ["Duration", event.duration], ["Mode", event.mode], ["For", event.audience]].filter(([,value]) => value).map(([label,value]) => <div key={label}><dt className="inline font-semibold text-gold">{label}: </dt><dd className="inline text-pearl/65">{value}</dd></div>)}</dl><Button asChild variant="link" className="mt-5 h-auto px-0 text-gold">{event.url ? <a href={event.url} onClick={() => trackCTA(event.name)}>Reserve my seat<ArrowRight /></a> : <Link to="/contact">Enquire about this event<ArrowRight /></Link>}</Button></article>)}
        </div>
      </div>
    </section>
  );
}