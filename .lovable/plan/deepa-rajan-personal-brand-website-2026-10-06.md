# Deepa Rajan — Personal Brand Website

A premium, editorial personal brand site for Deepa Rajan, AI Career Strategist & Coach (deeparajan.com). The site builds trust in under a minute and sends visitors to the **BlueChip Career Launchpad** (the entry program, replacing the earlier "Career Reset Masterclass" name everywhere).

## Pages (5 routes, one shared layout)

1. **Home (/)** — Hero with portrait and headline "Become the professional AI cannot replace.", the Human Intelligence + Artificial Intelligence = IRREPLACEABLE formula band, trust strip (20+ years, 3,000+ trained, 1,000+ community, Kelly OCG · Coca-Cola · Tata), "The shift" section, the BlueChip Method (Persona. Positioning. Power. + four framework chips), Human + AI section, program ladder, four verified results, Career Clarity Diagnosis CTA, Meet Deepa, FAQ, final CTA.
2. **About (/about)** — Recruiter-to-strategist story in four beats, career timeline (Kelly OCG, Coca-Cola, Tata), by-the-numbers, values (Family, Financial Freedom, Service), CTA.
3. **Programs (/programs)** — The ladder: BlueChip Career Launchpad → BlueChip Ascenders → BlueChip Diamond Elite (Apex), plus a small Career Documents card, comparison table, FAQ.
4. **Stories (/stories)** — Four verified result cards (225% hike in 32 days, 103% hike Oracle→JP Morgan, 56% hike + Director promotion, 3 interviews in 2 weeks) with disclaimer.
5. **Contact (/contact)** — WhatsApp button, email, enquiry form posting to a webhook.

## Design direction — premium and classy

- **Palette:** Deep navy `#0B1C2D` for dark sections, deep blue `#1B3A6B` cards, berry `#6B2D5E` accents, gold `#C9A24D` for buttons/lines/highlights, cream `#FDF6EC` and white for light sections.
- **Typography:** Playfair Display serif headlines, Inter body — confident editorial feel.
- **Details:** Gold buttons with navy text, ghost gold-border buttons on dark, generous whitespace, 1120px max width, soft hover lifts, subtle fade-in animations, sticky header with gold-underlined wordmark, mobile bottom "Reserve My Seat" bar, floating WhatsApp button.
- Portrait and member photos use elegant placeholder slots ready for real photos later.

## Naming rule

The entry program is called **BlueChip Career Launchpad** everywhere (hero CTAs, program ladder, programs page, FAQ, comparison table). Primary CTA stays "Reserve My Seat →". No other tier names appear.

## Structure and technical details

- TanStack Start + React + Tailwind + shadcn + lucide-react.
- All copy, links and settings live in one `src/content.ts` file — links (LAUNCHPAD_URL, DIAGNOSIS_URL, DIAMOND_URL, ASCENDERS_URL, WhatsApp, socials, Pixel ID, next session date) start as empty strings; any element with an empty value hides itself, so filling them in later is a one-line edit.
- No database or login. The contact form posts to a Google-Sheet-style webhook; if none is set it just shows the thank-you message.
- SEO: per-page titles/descriptions, Open Graph tags, Person JSON-LD, Meta Pixel placeholder with a CTA-click event.
- Compliance built in: results disclaimer in the footer, no income/job promises, no fake urgency, Privacy/Terms/Refund footer links, "not affiliated with Meta" line.
- Launchpad dates show only when a real date is filled in.
