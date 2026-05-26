"use client";

import { useEffect, useRef, useState } from "react";

/* ─────────────────────────── data ─────────────────────────── */

const PHONE = "(619) 231-6201";
const PHONE_HREF = "tel:+16192316201";
const ADDRESS = "405 16th St, San Diego, CA 92101";
const FB = "https://www.facebook.com/losreyestireshop/";
const MAPS_EMBED =
  "https://maps.google.com/maps?q=405%2016th%20St%20San%20Diego%20CA%2092101&output=embed";
const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=405+16th+St+San+Diego+CA+92101";

const receipts = [
  { big: "15", unit: "MIN", label: "Three tires mounted and out the door — start to finish." },
  { big: "$40", unit: "ISH", label: "A solid used tire with real tread, plus a rotation." },
  { big: "20", unit: "MIN", label: "Used tire fitted and rotated while you wait." },
];

const services = [
  { no: "01", title: "New Tires", detail: "Every major brand and size in stock or ordered fast — economy to performance. Honest pricing with no pressure to buy more tire than your car needs." },
  { no: "02", title: "Used Tires", detail: "Quality used tires with real, inspected tread for a fraction of new. The budget option that actually keeps you safe on the road." },
  { no: "03", title: "Mount & Balance", detail: "Professional mounting and balancing done fast and done right. The reason customers say they were in and out in fifteen minutes." },
  { no: "04", title: "Rotation & Flat Repair", detail: "Tire rotation to even out your wear and proper flat repairs — quick, affordable, and often while you wait." },
  { no: "05", title: "Wheel Services", detail: "Basic wheel work to round out the job, so you leave with everything sorted in a single stop." },
  { no: "06", title: "Honest Advice", detail: "Staff like Alberto will tell you straight what you need and what you don't. No overcharging — that's the whole reputation." },
];

const steps = [
  { n: "1", h: "Roll in", p: "Drive up — no appointment needed. We're open seven days a week, including Sunday." },
  { n: "2", h: "We size it up", p: "Tell us the car or the size; we find the right new or used tire at a fair price and quote it on the spot." },
  { n: "3", h: "Mounted & balanced", p: "Fitted, balanced and checked by hand. Most jobs are done in fifteen to twenty minutes." },
  { n: "4", h: "Back on the road", p: "You pay a fair price, not a padded one, and you're rolling — usually faster than you expected." },
];

const testimonials = [
  { quote: "Needed three tires and was seen the moment I pulled up. All done within fifteen minutes. I've never had a tire shop move that fast.", who: "Walk-in customer", where: "Downtown San Diego" },
  { quote: "Got a used tire with solid tread plus a rotation for around forty bucks, finished in about twenty minutes. Fair price, no games.", who: "Budget repair", where: "San Diego, 92101" },
  { quote: "Alberto was kind and friendly and didn't try to overcharge me for anything. That's rare. I'll be sending my whole family here.", who: "Repeat customer", where: "16th Street" },
  { quote: "Honest shop, fast service, open on a Sunday when I was stuck. Exactly what you want when you've got a bad tire and a busy week.", who: "Sunday walk-in", where: "Downtown San Diego" },
];

const hours = [
  ["Mon – Fri", "7:00 AM – 6:00 PM"],
  ["Saturday", "8:00 AM – 6:00 PM"],
  ["Sunday", "8:00 AM – 4:00 PM"],
];

const faqs = [
  { q: "Do you sell both new and used tires?", a: "Yes — new tires in every major brand and size, plus quality used tires with inspected tread for a fraction of the price. We help you pick whichever fits your budget and your car." },
  { q: "How fast is the service, really?", a: "Fast. Customers regularly report three tires mounted in about fifteen minutes, and a used tire plus rotation done in roughly twenty. Pull up and we get to work — no all-day wait." },
  { q: "Are you open on weekends?", a: "Seven days a week. Monday through Friday 7 AM to 6 PM, Saturday 8 AM to 6 PM, and Sunday 8 AM to 4 PM — so a bad tire doesn't have to wreck your week." },
  { q: "How much does a used tire cost?", a: "It depends on the size and tread, but our used tires are priced to be the honest budget choice — customers mention deals around forty dollars for a good used tire with a rotation included. We'll quote you before anything goes on the car." },
  { q: "Do I need an appointment?", a: "No. Los Reyes is a drive-up tire shop in downtown San Diego at 405 16th Street. Come by during open hours and we'll take care of you." },
  { q: "Why do customers trust Los Reyes?", a: "Fair prices, fast turnaround, and staff like Alberto who tell you what you actually need instead of upselling. That reputation is why we hold 4.7 stars across 120 reviews." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TireShop",
  name: "Los Reyes Tire Shop",
  description:
    "New and used tire dealer in downtown San Diego — fast mounting, balancing, rotation and flat repair at honest prices. Open 7 days.",
  telephone: PHONE,
  address: {
    "@type": "PostalAddress",
    streetAddress: "405 16th St",
    addressLocality: "San Diego",
    addressRegion: "CA",
    postalCode: "92101",
    addressCountry: "US",
  },
  areaServed: "San Diego",
  sameAs: [FB],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.7", reviewCount: "120" },
};

/* ─────────────────────────── helpers ─────────────────────────── */

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, cls: shown ? "lr-reveal" : "opacity-0" };
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, cls } = useReveal();
  return (
    <div ref={ref} className={`${cls} ${className}`}>
      {children}
    </div>
  );
}

function Crown({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3 7l3.5 3L12 4l5.5 6L21 7l-1.6 11H4.6L3 7z" />
    </svg>
  );
}

/* ─────────────────────────── page ─────────────────────────── */

export default function Page() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<number | null>(0);

  const nav: [string, string][] = [
    ["Services", "#services"],
    ["How it works", "#process"],
    ["Reviews", "#reviews"],
    ["Visit", "#contact"],
  ];

  return (
    <main className="relative overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── nav ── */}
      <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#top" className="flex items-center gap-2 font-display text-xl font-bold text-ink">
            <Crown className="h-5 w-5 text-copper" />
            Los Reyes
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-medium text-ink-soft transition-colors duration-200 hover:text-copper">
                {label}
              </a>
            ))}
          </nav>
          <a href={PHONE_HREF} className="hidden rounded-lg bg-ink px-4 py-2 font-mono text-xs font-medium tracking-tight text-cream transition-colors duration-200 hover:bg-copper-deep md:block tabnum">
            {PHONE}
          </a>
          <button aria-label="Toggle menu" onClick={() => setMenu((m) => !m)} className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden">
            <span className={`h-0.5 w-6 bg-ink transition-all duration-300 ${menu ? "translate-y-[4px] rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-ink transition-all duration-300 ${menu ? "-translate-y-[4px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-7 bg-cream/97 md:hidden">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenu(false)} className="font-display text-3xl font-semibold text-ink">
              {label}
            </a>
          ))}
          <a href={PHONE_HREF} onClick={() => setMenu(false)} className="mt-2 rounded-lg bg-ink px-7 py-3 font-mono text-sm text-cream tabnum">
            {PHONE}
          </a>
        </div>
      )}

      {/* ── hero ── */}
      <section id="top" className="relative mx-auto max-w-6xl px-4 pt-16 pb-12 md:pt-24">
        <Reveal className="flex items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bone px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-copper-deep">
            <Crown className="h-3.5 w-3.5" />
            Downtown San Diego · Open 7 Days
          </span>
        </Reveal>

        <div className="mt-7 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <h1 className="font-display text-[clamp(2.8rem,8.5vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.01em] text-ink">
              New &amp; used tires.
              <br />
              <span className="text-copper">In and out</span> fast.
            </h1>
          </div>
          <div className="flex flex-col justify-end md:col-span-4">
            <p className="font-body text-lg leading-relaxed text-ink-soft">
              The honest tire shop on 16th Street. Every brand and size, fair prices, and the kind of
              speed that puts you back on the road in minutes — not the better part of a day.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={PHONE_HREF} className="group flex items-center gap-2 rounded-lg bg-copper px-5 py-3 font-display text-lg font-semibold text-cream transition-colors duration-200 hover:bg-copper-deep">
                Call the shop
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
              <a href="#services" className="rounded-lg border border-ink/25 px-5 py-3 font-display text-lg font-semibold text-ink transition-colors duration-200 hover:border-copper hover:text-copper">
                See services
              </a>
            </div>
          </div>
        </div>

        {/* stat strip */}
        <div className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-line md:grid-cols-4">
          {[
            ["4.7", "Star rating"],
            ["120", "Google reviews"],
            ["7", "Days a week"],
            ["1", "Quick stop"],
          ].map(([big, small], i) => (
            <div key={small} className={`bg-bone px-6 py-7 ${i < 3 ? "md:border-r md:border-line" : ""} ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line md:border-b-0" : ""}`}>
              <div className="font-display text-4xl font-bold text-ink tabnum md:text-5xl">{big}</div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">{small}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── marquee ── */}
      <div className="border-y border-line bg-ink py-3 text-cream">
        <div className="flex whitespace-nowrap">
          <div className="lr-marquee flex shrink-0">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="flex items-center">
                {["NEW TIRES", "USED TIRES", "MOUNT & BALANCE", "FLAT REPAIR", "OPEN 7 DAYS", "FAIR PRICES"].map((w) => (
                  <span key={w} className="flex items-center font-display text-base font-semibold uppercase tracking-wide">
                    <span className="px-6">{w}</span>
                    <Crown className="h-3.5 w-3.5 text-copper" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── the receipts ── */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <Reveal className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper-deep">The receipts</span>
          <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.02] text-ink">
            Customers keep mentioning the same thing: speed and a fair price.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {receipts.map((r) => (
            <Reveal key={r.label}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-bone p-8">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-6xl font-bold text-copper tabnum">{r.big}</span>
                  <span className="font-mono text-sm uppercase tracking-[0.12em] text-ink-soft">{r.unit}</span>
                </div>
                <p className="mt-4 font-body text-base leading-relaxed text-ink-soft">{r.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft/70">
          * Figures reflect times and prices described in public customer reviews; your job may vary.
        </p>
      </section>

      {/* ── services ── */}
      <section id="services" className="border-y border-line bg-bone py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.0] text-ink">
              What we do
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper-deep">Tires & wheel service</span>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Reveal key={s.no}>
                <article className="group h-full rounded-2xl border border-line bg-cream p-7 transition-colors duration-300 hover:border-copper">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-copper-deep tabnum">{s.no}</span>
                    <Crown className="h-4 w-4 text-line transition-colors duration-300 group-hover:text-copper" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{s.title}</h3>
                  <p className="mt-3 font-body text-base leading-relaxed text-ink-soft">{s.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── process ── */}
      <section id="process" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <Reveal className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper-deep">How it works</span>
          <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.02] text-ink">
            Four stops from curb to road.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {steps.map((s) => (
            <Reveal key={s.n}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-bone p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-lg font-bold text-cream tabnum">{s.n}</span>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink">{s.h}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">{s.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── about / named staff ── */}
      <section className="bg-ink py-20 text-cream md:py-32">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-terra">The shop</span>
            <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.0]">
              Treated like a regular, priced like a friend.
            </h2>
          </Reveal>
          <Reveal className="space-y-5 font-body text-lg leading-relaxed text-cream/75 md:col-span-7">
            <p>
              Los Reyes Tire Shop sits on 16th Street in downtown San Diego, and the reputation is
              simple: honest prices, quick work, and people who don&apos;t talk down to you. New or
              used, one tire or four, you get a straight answer and a fair number.
            </p>
            <p>
              Customers call out staff like <span className="text-terra">Alberto</span> by name —
              kind, friendly, and never pushing tires you don&apos;t need. That word-of-mouth is how
              a downtown tire shop earns 4.7 stars across 120 reviews and a base of regulars who send
              their whole family in.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-cream/60">
              <span className="rounded-full border border-cream/20 px-3 py-1">All brands &amp; sizes</span>
              <span className="rounded-full border border-cream/20 px-3 py-1">New &amp; used</span>
              <span className="rounded-full border border-cream/20 px-3 py-1">Open Sundays</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── reviews ── */}
      <section id="reviews" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper-deep">From the customers</span>
            <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.02] text-ink">
              4.7 stars, 120 reviews.
            </h2>
          </div>
          <div className="font-display text-2xl text-copper">★★★★★</div>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={i}>
              <figure className={`flex h-full flex-col justify-between rounded-2xl border border-line p-8 ${i === 0 ? "bg-copper text-cream" : "bg-bone"}`}>
                <blockquote className={`font-display text-xl font-medium leading-snug md:text-2xl ${i === 0 ? "text-cream" : "text-ink"}`}>
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-7 flex items-center justify-between">
                  <span className={`font-display text-base font-semibold ${i === 0 ? "text-cream" : "text-ink"}`}>{t.who}</span>
                  <span className={`font-mono text-[10px] uppercase tracking-[0.12em] ${i === 0 ? "text-cream/75" : "text-ink-soft"}`}>{t.where}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft/70">
          * Comments paraphrased from public review themes; individual names withheld for privacy.
        </p>
      </section>

      {/* ── faq ── */}
      <section className="border-y border-line bg-bone py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper-deep">Good to know</span>
            <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.02] text-ink">
              Questions, answered.
            </h2>
          </Reveal>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f, i) => (
              <div key={i}>
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i}>
                  <span className="font-display text-lg font-semibold text-ink md:text-xl">{f.q}</span>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-copper transition-transform duration-300 ${open === i ? "rotate-45 bg-copper text-cream" : ""}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
                  </span>
                </button>
                <div className="grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <p className="pb-7 font-body text-base leading-relaxed text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── contact ── */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper-deep">Come by</span>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,6vw,4rem)] font-bold leading-[0.98] text-ink">
              Drive up.
              <br />
              We&apos;ll handle it.
            </h2>
            <a href={PHONE_HREF} className="mt-7 block font-display text-4xl font-bold text-copper tabnum transition-colors duration-200 hover:text-copper-deep md:text-5xl">
              {PHONE}
            </a>
            <div className="mt-8 space-y-5 font-body text-base text-ink">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">Address</div>
                <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="mt-1 block hover:text-copper">{ADDRESS}</a>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">Hours</div>
                <dl className="mt-2 overflow-hidden rounded-xl border border-line">
                  {hours.map(([d, h], i) => (
                    <div key={d} className={`flex items-center justify-between bg-bone px-4 py-2.5 ${i < hours.length - 1 ? "border-b border-line" : ""}`}>
                      <dt className="font-display text-sm font-semibold text-ink">{d}</dt>
                      <dd className="font-mono text-sm text-ink-soft tabnum">{h}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <a href={FB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-copper">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" /></svg>
                Find us on Facebook
              </a>
            </div>
          </Reveal>
          <Reveal className="md:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-line bg-bone p-1.5">
              <iframe
                title="Los Reyes Tire Shop location"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full rounded-xl md:h-[460px]"
                style={{ filter: "grayscale(0.3) sepia(0.12) contrast(1.04)" }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── footer ── */}
      <footer className="border-t border-line bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 font-display text-3xl font-bold">
                <Crown className="h-6 w-6 text-terra" />
                Los Reyes Tire Shop
              </div>
              <p className="mt-3 max-w-sm font-body text-sm leading-relaxed text-cream/60">
                New &amp; used tires in downtown San Diego. Fast, fair, and open seven days a week.
              </p>
            </div>
            <a href={PHONE_HREF} className="group flex w-max items-center gap-2 rounded-lg bg-terra px-5 py-3 font-display text-base font-semibold text-ink transition-colors duration-200 hover:bg-copper">
              {PHONE}
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/50 md:flex-row">
            <span>© {new Date().getFullYear()} Los Reyes Tire Shop</span>
            <span>405 16th St, San Diego, CA 92101</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
