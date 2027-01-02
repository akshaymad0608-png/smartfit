import { Navigate, useParams, Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/motion/Reveal';
import { PageTransition } from '@/components/motion/PageTransition';
import { Seo } from '@/seo/Seo';
import { breadcrumbSchema, articleSchema, faqSchema } from '@/seo/schema';
import { blogPosts } from '@/data/content';
import { blogMeta, HEALTH_NOTE, IFCT_NOTE, lastChanged } from '@/data/blogMeta';
import { AffiliateBox } from '@/components/cards/AffiliateBox';
import type { BlogSection } from '@/types';

/** Scrolls sideways inside the card on a phone instead of widening the page. */
function ArticleTable({ caption, head, rows }: NonNullable<BlogSection['table']>) {
  return (
    <div
      className="mt-4 overflow-x-auto rounded-2xl border border-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      tabIndex={0}
      role="region"
      aria-label={caption}
    >
      <table className="w-full border-collapse text-left text-sm">
        <caption className="bg-surface-muted px-3 py-3 text-left font-semibold sm:px-4 text-heading">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-line">
            {head.map((h) => (
              <th key={h} scope="col" className="px-2.5 py-2.5 sm:px-4 font-semibold text-heading">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-line last:border-0">
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-2.5 py-2.5 sm:px-4 font-medium text-body">
                    {c}
                  </th>
                ) : (
                  <td key={i} className="px-2.5 py-2.5 sm:px-4 tabular-nums text-body">
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * A single article, given its own URL.
 *
 * BlogCard's link pointed every card at /blog#<slug> — a hash Blog.tsx never
 * read, so clicking any article just reloaded the same listing. Same shaped
 * bug as ProgramCard and WorkoutCard before it. Each post's `body` (section
 * heading + paragraphs) is the actual article; `excerpt` remains what feeds
 * the card preview, meta description and OG tags.
 */
export default function BlogDetail() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/blog" replace />;

  const format = (d: string) =>
    new Date(d).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    });
  const meta = blogMeta[post.slug];
  const usesFoodData = meta?.sources?.some((s) => s.url.includes('IFCT2017'));

  return (
    <PageTransition>
      <Seo
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        keywords={post.tags}
        type="article"
        image={`${location.origin}${post.image}`}
        schema={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          articleSchema({
            title: post.title,
            description: post.excerpt,
            path: `/blog/${post.slug}`,
            date: post.date,
            modified: lastChanged(post),
            author: post.author,
          }),
          ...(post.faqs ? [faqSchema(post.faqs)] : []),
        ]}
      />

      <PageHero
        eyebrow={post.category}
        title={post.title}
        subtitle={post.excerpt}
        crumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title }]}
      />

      <Section spacing="md">
        <Reveal>
          <Card className="overflow-hidden p-0">
            <div className="h-56 overflow-hidden bg-surface-muted sm:h-80">
              <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                <span className="font-semibold text-body">{post.author}</span>
                <span>·</span>
                <span>{format(post.date)}</span>
                {post.updated && (
                  <>
                    <span>·</span>
                    <span>Updated {format(post.updated)}</span>
                  </>
                )}
                <span>·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} /> {post.readMinutes} min read
                </span>
              </div>

              <p className="mt-6 text-lg leading-relaxed text-body">{post.excerpt}</p>

              {post.body && (
                <div className="mt-8 space-y-7">
                  {post.body.map((s) => (
                    <div key={s.heading}>
                      <h2 className="font-bold text-heading">{s.heading}</h2>
                      <div className="mt-2.5 space-y-3">
                        {s.paragraphs.map((p, i) => (
                          <p key={i} className="text-body">
                            {p}
                          </p>
                        ))}
                      </div>
                      {s.table && <ArticleTable {...s.table} />}
                    </div>
                  ))}
                </div>
              )}

              {post.faqs && (
                <div className="mt-8">
                  <h2 className="font-bold text-heading">Common questions</h2>
                  <dl className="mt-3 space-y-5">
                    {post.faqs.map((f) => (
                      <div key={f.question}>
                        <dt className="font-semibold text-heading">{f.question}</dt>
                        <dd className="mt-1.5 text-body">{f.answer}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <AffiliateBox slug={post.slug} />

              <div className="mt-8 rounded-2xl border border-line bg-surface-muted p-5 text-sm">
                {meta?.sources && (
                  <>
                    <h2 className="text-base font-bold text-heading">Sources</h2>
                    <ul className="mb-4 mt-2 list-disc space-y-1.5 pl-5 text-body">
                      {meta.sources.map((s) => (
                        <li key={s.url}>
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-2 hover:text-primary"
                          >
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                    {usesFoodData && <p className="mb-3 text-muted">{IFCT_NOTE}</p>}
                  </>
                )}
                <p className="text-muted">{HEALTH_NOTE}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <Badge key={t} tone="neutral">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </Reveal>

        <div className="mt-14">
          <h2 className="font-bold text-heading">Read or use next</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {(meta?.related ?? []).map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-line bg-card px-4 py-3 text-sm font-medium text-body transition-colors hover:border-primary hover:text-primary"
              >
                {l.label} <ArrowRight size={14} className="shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
