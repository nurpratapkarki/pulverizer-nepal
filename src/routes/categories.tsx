import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";

import { getCategories } from "@/lib/api";

const categoriesQuery = { queryKey: ["categories"], queryFn: getCategories };

export const Route = createFileRoute("/categories")({
  loader: ({ context }) => context.queryClient.ensureQueryData(categoriesQuery),
  head: () => ({
    meta: [
      { title: "Machine Categories — Pulverizer Nepal" },
      {
        name: "description",
        content:
          "Browse Pulverizer Nepal machine categories: Aata flour pulverizers and Masala spice pulverizers, from 1 HP to 30 HP.",
      },
      { property: "og:title", content: "Machine Categories — Pulverizer Nepal" },
      {
        property: "og:description",
        content: "Aata and Masala pulverizer ranges, with HP coverage for every scale.",
      },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const { data: categories } = useSuspenseQuery(categoriesQuery);
  const [query, setQuery] = useState("");

  const results = categories.filter((c) =>
    `${c.name} ${c.description} ${c.hp_range}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <section className="container-page pt-16 lg:pt-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow text-navy-soft">Categories</p>
            <h1 className="mt-4 text-4xl sm:text-5xl">
              Find the range that matches your material.
            </h1>
          </div>
          <label className="group flex w-full items-center gap-3 border-b-2 border-border pb-3 transition-colors focus-within:border-gold lg:max-w-sm">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search categories"
              className="w-full bg-transparent text-base text-navy outline-none placeholder:text-muted-foreground"
            />
          </label>
        </div>
      </section>

      <section className="container-page py-16 lg:py-24">
        {results.length === 0 && (
          <p className="text-muted-foreground">No categories match “{query}”.</p>
        )}

        <div className="space-y-20 lg:space-y-32">
          {results.map((c, i) => (
            <article
              key={c.id}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                width={1200}
                height={900}
                className={`aspect-[5/4] w-full rounded-lg object-cover shadow-soft ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              />
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <p className="eyebrow text-gold">{c.hp_range}</p>
                <h2 className="mt-4 text-3xl text-navy sm:text-4xl">{c.name}</h2>
                <p className="mt-2 font-display text-lg font-semibold text-navy-soft">
                  {c.tagline}
                </p>
                <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
                <p className="mt-6 text-sm text-muted-foreground">
                  {c.product_count} machines in this range
                </p>
                <Link
                  to="/products"
                  search={{ category: c.slug }}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy underline-offset-8 hover:underline"
                >
                  View Products <ArrowRight className="size-4 text-gold" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
