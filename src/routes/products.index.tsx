import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { getCategories, getProducts } from "@/lib/api";

const productsQuery = { queryKey: ["products"], queryFn: () => getProducts() };
const categoriesQuery = { queryKey: ["categories"], queryFn: getCategories };

type ProductSearch = { category?: string | undefined };

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>): ProductSearch => {
    const raw = search["category"];
    return { category: typeof raw === "string" ? raw : undefined };
  },
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(productsQuery),
      context.queryClient.ensureQueryData(categoriesQuery),
    ]);
  },
  head: () => ({
    meta: [
      { title: "Pulverizer Machines — Pulverizer Nepal" },
      {
        name: "description",
        content:
          "Full range of Aata and Masala pulverizer machines from 3 HP to 25 HP, with models, capacity and specifications.",
      },
      { property: "og:title", content: "Pulverizer Machines — Pulverizer Nepal" },
      {
        property: "og:description",
        content: "Flour and spice grinding machines with capacity and HP for every scale.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { category } = Route.useSearch();
  const { data: products } = useSuspenseQuery(productsQuery);
  const { data: categories } = useSuspenseQuery(categoriesQuery);

  const filtered = category ? products.filter((p) => p.category === category) : products;

  return (
    <section className="container-page py-16 lg:py-24">
      <div className="max-w-xl">
        <p className="eyebrow text-navy-soft">Machines</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">Every machine we build.</h1>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        <Link
          to="/products"
          search={{}}
          className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
            !category
              ? "bg-navy text-primary-foreground"
              : "border border-border text-navy-soft hover:border-navy"
          }`}
        >
          All machines
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            to="/products"
            search={{ category: c.slug }}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              category === c.slug
                ? "bg-navy text-primary-foreground"
                : "border border-border text-navy-soft hover:border-navy"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <Link
            key={p.id}
            to="/products/$slug"
            params={{ slug: p.slug }}
            className="group block transition-transform duration-300 hover:-translate-y-1.5"
          >
            <div className="overflow-hidden rounded-lg bg-cream">
              <img
                src={p.images[0]}
                alt={p.name}
                loading="lazy"
                width={1000}
                height={1000}
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-gold">
              {p.hp} · {p.capacity}
            </p>
            <h2 className="mt-2 text-lg text-navy">{p.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">Model {p.model}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
