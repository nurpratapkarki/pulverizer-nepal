import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";

import { getBlogPostBySlug } from "@/lib/api";

const postQuery = (slug: string) => ({
  queryKey: ["blog", slug],
  queryFn: async () => {
    const post = await getBlogPostBySlug(slug);
    if (!post) throw notFound();
    return post;
  },
});

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(postQuery(params.slug)),
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Article unavailable — Pulverizer Nepal" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.title} — Pulverizer Nepal`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.excerpt },
      ],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { slug } = Route.useParams();
  const { data: post } = useSuspenseQuery(postQuery(slug));

  return (
    <article>
      <img
        src={post.cover_image}
        alt={post.title}
        width={1200}
        height={800}
        className="h-[38vh] w-full object-cover lg:h-[52vh]"
      />
      <div className="container-page py-14 lg:py-20">
        <div className="mx-auto max-w-2xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-navy"
          >
            <ArrowLeft className="size-4" /> All articles
          </Link>
          <h1 className="mt-6 text-3xl leading-tight sm:text-4xl">{post.title}</h1>
          <p className="mt-5 text-sm text-muted-foreground">
            <span className="font-semibold text-navy">{post.author}</span> ·{" "}
            {new Date(post.published_at).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}{" "}
            · {post.read_time}
          </p>
          <div className="mt-10 space-y-6">
            {post.content.map((para, i) => (
              <p key={i} className="text-lg leading-relaxed text-navy-soft">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
