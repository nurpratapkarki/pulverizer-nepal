import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Wrench, ShieldCheck, Truck, Gauge, Quote } from "lucide-react";

import heroMachine from "@/assets/hero-machine.jpg";
import { getCategories, getTestimonials } from "@/lib/api";

const categoriesQuery = {
  queryKey: ["categories"],
  queryFn: getCategories,
};
const testimonialsQuery = {
  queryKey: ["testimonials"],
  queryFn: getTestimonials,
};

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(categoriesQuery),
      context.queryClient.ensureQueryData(testimonialsQuery),
    ]);
  },
  head: () => ({
    meta: [
      { title: "Pulverizer Nepal — Aata & Masala Grinding Machines" },
      {
        name: "description",
        content:
          "Precision-engineered Aata and Masala pulverizer machines built in Nepal, 1 HP to 30 HP, with nationwide installation, spares and service.",
      },
      { property: "og:title", content: "Pulverizer Nepal — Aata & Masala Machines" },
      {
        property: "og:description",
        content:
          "Nepali-built flour and spice pulverizers from 1 HP to 30 HP, delivered and serviced across the country.",
      },
    ],
  }),
  component: Home,
});

const stats = [
  { value: "22", label: "Years in operation" },
  { value: "3,400+", label: "Machines delivered" },
  { value: "1–30", label: "HP range covered" },
  { value: "48 hr", label: "Spare part dispatch" },
];

const values = [
  {
    icon: Wrench,
    title: "Machined in our own workshop",
    body: "Rotors, chambers and frames are fabricated and balanced in Balaju — not assembled from imported kits.",
  },
  {
    icon: ShieldCheck,
    title: "Two-year structural warranty",
    body: "Frame, chamber and shaft are covered for two years. Wear parts stay honestly priced as consumables.",
  },
  {
    icon: Truck,
    title: "Delivered and installed nationwide",
    body: "From Jhapa to Kanchanpur, our team commissions the machine on site and trains your operators.",
  },
  {
    icon: Gauge,
    title: "Sized to your real output",
    body: "We quote against your daily kilograms and your actual power supply, not against a catalogue page.",
  },
];

function Home() {
  const { data: categories } = useSuspenseQuery(categoriesQuery);
  const { data: testimonials } = useSuspenseQuery(testimonialsQuery);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-deep text-primary-foreground">
        <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-28">
          <div className="max-w-xl">
            <p className="eyebrow text-gold">Manufactured in Nepal since 2004</p>
            <h1 className="mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Grinding machines built to run for fifteen years, not five.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
              Aata and Masala pulverizers engineered around balanced rotors, food-grade
              chambers and parts you can actually get hold of in Nepal.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-bold text-navy-deep transition-opacity hover:opacity-90"
              >
                Get a Quote <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground/85 underline-offset-8 hover:underline"
              >
                Browse all machines
              </Link>
            </div>
          </div>

          <div className="relative lg:-mr-16">
            <div className="absolute -inset-6 rounded-full bg-gold/10 blur-3xl" />
            <img
              src={heroMachine}
              alt="Stainless steel industrial pulverizer machine"
              width={1200}
              height={1200}
              className="relative w-full rotate-[-2deg] rounded-xl shadow-lift"
            />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-border bg-background">
        <div className="container-page grid grid-cols-2 gap-y-10 py-12 lg:grid-cols-4 lg:py-16">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl font-extrabold text-navy lg:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories showcase */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow text-navy-soft">Two product lines</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">
              One chassis philosophy, two very different jobs.
            </h2>
          </div>

          <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-10">
            {categories.map((c, i) => (
              <article key={c.id} className={i === 1 ? "lg:mt-16" : undefined}>
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full rounded-lg object-cover shadow-soft"
                />
                <span className="mt-6 inline-block rounded-full bg-gold/25 px-3 py-1 text-xs font-bold tracking-wide text-navy">
                  {c.hp_range}
                </span>
                <h3 className="mt-4 text-2xl text-navy sm:text-3xl">{c.name}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
                <Link
                  to="/products"
                  search={{ category: c.slug }}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy underline-offset-8 hover:underline"
                >
                  View {c.name} range <ArrowRight className="size-4 text-gold" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 lg:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-navy-soft">Why buyers stay with us</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">
              We are still the people you call in year eight.
            </h2>
          </div>
          <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title}>
                <v.icon className="size-7 text-gold" strokeWidth={1.6} />
                <h3 className="mt-5 text-lg text-navy">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials preview */}
      <section className="border-y border-border bg-cream py-20 lg:py-28">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-lg text-3xl sm:text-4xl">
              What owners say after a few thousand hours.
            </h2>
            <Link
              to="/testimonials"
              className="text-sm font-bold text-navy underline-offset-8 hover:underline"
            >
              All testimonials
            </Link>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <figure key={t.id}>
                <Quote className="size-8 text-gold" strokeWidth={1.5} />
                <blockquote className="mt-5 font-display text-lg font-semibold leading-snug text-navy">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-bold text-navy">{t.name}</span>
                  <span className="block text-muted-foreground">{t.company}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-navy py-16 text-primary-foreground lg:py-24">
        <div className="container-page flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl">Tell us what you grind. We'll size it.</h2>
            <p className="mt-4 text-primary-foreground/75">
              Send your daily output, material and power supply — we reply with a specific
              machine, a price and a delivery date.
            </p>
          </div>
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-bold text-navy-deep transition-opacity hover:opacity-90"
          >
            Request a Quote <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
