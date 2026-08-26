import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { getBlogPosts } from "@/lib/api";

const blogQuery = { queryKey: ["blog"], queryFn: getBlogPosts };

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const Route = createFileRoute("/blog/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(blogQuery),
  head: () => ({
    meta: [
      { title: "Field Notes — Pulverizer Nepal" },
      {
        name: "description",
        content:
          "Practical notes on sizing, maintaining and installing flour and spice pulverizer machines in Nepal.",
      },
      { property: "og:title", content: "Field Notes — Pulverizer Nepal" },
      {
        property: "og:description",
        content: "Sizing, maintenance and installation guidance from our workshop floor.",
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { data: posts } = useSuspenseQuery(blogQuery);
  const [featured, ...rest] = posts;

  return (
    <div className="container-page py-16 lg:py-24">
      <div className="max-w-xl">
        <p className="eyebrow text-navy-soft">Field notes</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">
          What we've learned installing machines across Nepal.
        </h1>
      </div>

      {featured && (
        <Link
          to="/blog/$slug"
          params={{ slug: featured.slug }}
          className="group mt-14 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14"
        >
          <img
            src={featured.cover_image}
            alt={featured.title}
            width={1200}
            height={800}
            className="aspect-[3/2] w-full rounded-xl object-cover shadow-soft"
          />
          <div>
            <p className="eyebrow text-gold">Latest</p>
            <h2 className="mt-4 text-3xl text-navy sm:text-4xl group-hover:underline underline-offset-8">
              {featured.title}
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{featured.excerpt}</p>
            <p className="mt-6 text-sm text-muted-foreground">
              <span className="font-semibold text-navy">{featured.author}</span> ·{" "}
              {formatDate(featured.published_at)} · {featured.read_time}
            </p>
          </div>
        </Link>
      )}

      <div className="mt-20 grid gap-x-8 gap-y-14 border-t border-border pt-14 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <Link
            key={post.id}
            to="/blog/$slug"
            params={{ slug: post.slug }}
            className="group block"
          >
            <img
              src={post.cover_image}
              alt={post.title}
              loading="lazy"
              width={1200}
              height={800}
              className="aspect-[3/2] w-full rounded-lg object-cover"
            />
            <h3 className="mt-5 text-xl text-navy underline-offset-8 group-hover:underline">
              {post.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              <span className="font-semibold text-navy">{post.author}</span> ·{" "}
              {formatDate(post.published_at)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
