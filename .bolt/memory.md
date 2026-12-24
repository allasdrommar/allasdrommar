# Project memory

## Product intent & audience

- Multi-page Swedish website for nonprofit charitable association "Allas Drömmar", supporting people living with rare diagnoses (sällsynta diagnoser) and their relatives.
- Audience: donors, members, people affected by rare diagnoses, and the general public.
- Founded 2026 by four high school students; organization aims for concrete, long-term action.

## Brand personality & voice

- Elegant, sophisticated, trustworthy, professional; not generic "AI website" aesthetics.
- All supplied Swedish copy is authoritative — preserve verbatim, do not invent legal/payment facts.
- Pillars: Stöd i vardagen, Utbildning, Forskning.

## Visual design & UX direction

- Vite + React + React Router + plain CSS (no Tailwind, no external UI/icon libs).
- Colors: gold #C9A34A (primary accent), light blue #BBDDF2, navy #092B55; supporting deep navy #061D38, off-white #F5F2E9, white.
- Typography: Playfair Display (headings), Lato (body).
- Navy hero with refined gold details; numbered focus sections (01/02/03); navy panel blocks for vision and donation CTA.
- Privacy page: legal document layout with clickable table of contents.
- Consistent header on all pages with gold membership button (external Tally link, opens in new tab, plain anchor); mobile hamburger menu, accessible.
- Footer: logo, description, nav links, email + org number placeholders, © 2026 Allas Drömmar. Alla rättigheter förbehållna.
- Responsive across desktop/tablet/mobile; subtle styling, no complex animations.

## Decisions, constraints & rationale

- Prioritize a reliably rendering app; verified build passes and all four routes render.
- External links as plain `<a>` (not React Router `Link`).
- Tailwind leftovers removed in favor of the plain CSS design system.
- Membership URL: https://tally.so/r/Z9JvZ0 (Tally form).
- Donation button uses literal placeholder `[DONATIONSLÄNK]`; no payment details invented.
- Privacy policy sections (Personuppgiftsansvarig, …, Kontaktuppgifter) use editable placeholders for unknown legal info.

## Open questions & assumptions

- Donation link (`[DONATIONSLÄNK]`) pending from user — currently placeholder.
- Legal/contact details (personuppgiftsansvarig, email, organisation number, retention periods) pending — placeholders shown in UI.
- `.bolt/prompt` contains global styling/tooling instructions (JSX, Tailwind classes, lucide-react, `@/` alias); user explicitly overrode these for this project with plain CSS, so plain CSS wins here.