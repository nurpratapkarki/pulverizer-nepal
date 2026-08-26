import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Star } from "lucide-react";

import { getTestimonials } from "@/lib/api";

const testimonialsQuery = { queryKey: ["testimonials"], queryFn: getTestimonials };

export const Route = createFileRoute("/testimonials")({
  loader: ({ context }) => context.queryClient.ensureQueryData(testimonialsQuery),
  head: () => ({
    meta: [
      { title: "Customer Testimonials — Pulverizer Nepal" },
      {
        name: "description",
        content:
          "Flour mill and masala unit owners across Nepal on running Pulverizer Nepal machines year after year.",
      },
      { property: "og:title", content: "Customer Testimonials — Pulverizer Nepal" },
      {
        property: "og:description",
        content: "Owners from Butwal to Biratnagar on our machines and service.",
      },
    ],
  }),
  component: TestimonialsPage,
});

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={i < rating ? "size-4 fill-gold text-gold" : "size-4 text-border"}
        />
      ))}
    </div>
  );
}

function TestimonialsPage() {
  const { data: testimonials } = useSuspenseQuery(testimonialsQuery);

  return (
    <div className="bg-cream">
      <div className="container-page py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow text-navy-soft">Testimonials</p>
          <h1 className="mt-4 text-4xl sm:text-5xl">
            Twenty-two years of machines still running.
          </h1>
        </div>

        <div className="mt-16 grid gap-x-14 gap-y-16 lg:grid-cols-2">
          {testimonials.map((t, i) => (
            <figure
              key={t.id}
              className={`max-w-xl ${i % 2 === 1 ? "lg:mt-16" : ""} ${
                i % 3 === 0 ? "" : "lg:ml-6"
              }`}
            >
              <span
                aria-hidden
                className="block font-display text-7xl leading-none text-gold"
              >
                “
              </span>
              <blockquote className="-mt-4 font-display text-xl font-semibold leading-snug text-navy sm:text-2xl">
                {t.quote}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-primary-foreground">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <span>
                  <span className="block font-display font-bold text-navy">{t.name}</span>
                  <span className="block text-sm text-muted-foreground">{t.company}</span>
                  <span className="mt-1.5 block">
                    <Stars rating={t.rating} />
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-24 border-t border-border pt-12">
          <h2 className="text-2xl text-navy">Want to speak to an owner near you?</h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            Ask us for a reference in your district. We will connect you with someone
            running the machine you are considering.
          </p>
          <Link
            to="/quote"
            className="mt-7 inline-flex rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-primary-foreground"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}
