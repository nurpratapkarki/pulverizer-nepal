import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, Boxes, MessageCircle, Ruler, Send, Zap } from "lucide-react";
import { useState } from "react";

import { getProductBySlug } from "@/lib/api";
import type { ProductSpecification } from "@/lib/types";

const productQuery = (slug: string) => ({
  queryKey: ["product", slug],
  queryFn: async () => {
    const product = await getProductBySlug(slug);
    if (!product) throw notFound();
    return product;
  },
});

export const Route = createFileRoute("/products/$slug")({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(productQuery(params.slug)),
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Machine unavailable — Pulverizer Nepal" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.name} — Pulverizer Nepal`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.short_description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.short_description },
      ],
    };
  },
  component: ProductDetail,
});

function SpecCard({
  icon: Icon,
  title,
  rows,
  tint,
}: {
  icon: typeof Zap;
  title: string;
  rows: ProductSpecification[];
  tint: string;
}) {
  return (
    <div className={`rounded-xl p-6 ${tint}`}>
      <Icon className="size-5 text-navy" strokeWidth={1.7} />
      <h3 className="mt-4 text-base uppercase tracking-[0.12em] text-navy">{title}</h3>
      <dl className="mt-5 space-y-3">
        {rows.map((r) => (
          <div
            key={r.label}
            className="flex justify-between gap-4 border-b border-navy/10 pb-3 last:border-0 last:pb-0"
          >
            <dt className="text-sm text-muted-foreground">{r.label}</dt>
            <dd className="text-right text-sm font-semibold text-navy">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ProductDetail() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(slug));
  const [active, setActive] = useState(0);

  return (
    <div className="container-page py-10 lg:py-16">
      <Link
        to="/products"
        search={{}}
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="size-4" /> All products
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="overflow-hidden rounded-xl bg-cream">
            <img
              src={product.images[active]}
              alt={product.name}
              width={1000}
              height={1000}
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={img + i}
                type="button"
                onClick={() => setActive(i)}
                className={`size-20 overflow-hidden rounded-md border-2 transition-colors ${
                  active === i ? "border-gold" : "border-transparent opacity-70"
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${i + 1}`}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </button>
            ))}
          </div>

          {product.video_url && (
            <div className="mt-10 rounded-xl bg-navy-deep p-5">
              <p className="eyebrow text-gold">Machine in operation</p>
              <div className="mt-4 aspect-video w-full overflow-hidden rounded-lg">
                <iframe
                  src={product.video_url}
                  title={`${product.name} demonstration video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="size-full"
                />
              </div>
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <p className="eyebrow text-gold">{product.category_name}</p>
          <h1 className="mt-4 text-3xl sm:text-4xl">{product.name}</h1>
          <p className="mt-3 font-display text-lg font-semibold text-navy-soft">
            Model {product.model} · {product.capacity} · {product.hp}
          </p>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <h2 className="mt-12 text-xl text-navy">Technical specifications</h2>
          <div className="mt-6 grid gap-5">
            <SpecCard
              icon={Zap}
              title="Power"
              rows={product.specifications.power}
              tint="bg-cream"
            />
            <SpecCard
              icon={Boxes}
              title="Build"
              rows={product.specifications.build}
              tint="bg-gold/15"
            />
            <SpecCard
              icon={Ruler}
              title="Dimensions"
              rows={product.specifications.dimensions}
              tint="bg-muted"
            />
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={`https://wa.me/9779801234567?text=${encodeURIComponent(
                `Hello Pulverizer Nepal, I am interested in the ${product.name} (${product.model}).`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-8 py-4 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <MessageCircle className="size-5" /> WhatsApp us
            </a>
            <Link
              to="/quote"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-navy px-8 py-4 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-primary-foreground"
            >
              <Send className="size-4" /> Send Inquiry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
