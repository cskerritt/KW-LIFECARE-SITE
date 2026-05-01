import { useParams, Link, Navigate } from "react-router-dom";
import { ChevronRight, ArrowRight } from "lucide-react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { getPostBySlug, getRelatedPosts } from "@/data/insights";
import ContactCTA from "@/components/ContactCTA";
import SchemaOrg from "@/components/SchemaOrg";
import { blogPostingSchema } from "@/lib/schema";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const categoryColors: Record<string, string> = {
  Vocational: "bg-teal/10 text-teal",
  Legal: "bg-navy/10 text-navy",
  "Life Care Planning": "bg-forest/10 text-forest",
  Economics: "bg-amber/10 text-amber-dark",
};

export default function InsightPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const related = post ? getRelatedPosts(post.slug, post.category) : [];

  usePageMeta(
    post
      ? {
          title: `${post.title} | KW Life Care Planning Insights`,
          description: post.excerpt,
          canonical: `https://kwlifecareplanning.com/insights/${post.slug}`,
        }
      : { title: "Insights | KW Life Care Planning", description: "Insights and articles from KW Life Care Planning", canonical: "https://kwlifecareplanning.com/insights" }
  );

  if (!post) {
    return <Navigate to="/insights" replace />;
  }

  return (
    <>
      <SchemaOrg data={blogPostingSchema({
        title: post.title,
        description: post.excerpt,
        url: `https://kwlifecareplanning.com/insights/${post.slug}`,
        datePublished: post.publishedDate,
      })} />
      {/* Breadcrumbs */}
      <nav className="bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-1.5 text-sm text-neutral-500">
            <li>
              <Link to="/" className="hover:text-teal transition-colors">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-4 h-4" />
            </li>
            <li>
              <Link to="/insights" className="hover:text-teal transition-colors">
                Insights
              </Link>
            </li>
            <li>
              <ChevronRight className="w-4 h-4" />
            </li>
            <li className="text-navy font-medium truncate max-w-xs">{post.title}</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  categoryColors[post.category] ?? "bg-white/10 text-white"
                }`}
              >
                {post.category}
              </span>
              <span className="text-sm text-neutral-400 font-mono">
                {formatDate(post.publishedDate)}
              </span>
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-4">
              {post.title}
            </h1>
            <p className="text-lg text-neutral-300 leading-relaxed">{post.excerpt}</p>
          </div>
        </div>
      </section>

      {/* Article + Sidebar */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-12 items-start">
            {/* Article body */}
            <article>
              <div className="space-y-5">
                {post.content.split("\n\n").map((para, idx) => (
                  <p key={idx} className="text-neutral-700 leading-relaxed text-base md:text-lg">
                    {para.trim()}
                  </p>
                ))}
              </div>

              <div className="mt-12">
                <ContactCTA />
              </div>
            </article>

            {/* Sidebar */}
            <aside className="mt-12 lg:mt-0">
              <div className="sticky top-24 space-y-6">
                {/* Related posts */}
                {related.length > 0 && (
                  <div className="bg-white rounded-xl border border-neutral-200 p-6">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-4">
                      Related Articles
                    </h3>
                    <div className="space-y-4">
                      {related.map((rp) => (
                        <Link
                          key={rp.slug}
                          to={`/insights/${rp.slug}`}
                          className="block group"
                        >
                          <p className="text-sm font-medium text-navy group-hover:text-teal transition-colors leading-snug mb-1">
                            {rp.title}
                          </p>
                          <p className="text-xs text-neutral-400 font-mono">
                            {formatDate(rp.publishedDate)}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Back to all */}
                <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-5">
                  <Link
                    to="/insights"
                    className="text-sm text-teal hover:text-teal-dark font-medium transition-colors flex items-center gap-1"
                  >
                    &larr; All Insights
                  </Link>
                  <div className="mt-4 pt-4 border-t border-neutral-200">
                    <Link
                      to="/knowledge"
                      className="text-sm text-navy hover:text-teal font-medium transition-colors flex items-center gap-1"
                    >
                      Knowledge Center <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <p className="text-xs text-neutral-500 mt-1">
                      In-depth guides on vocational rehabilitation, life care planning, and
                      forensic economics.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
