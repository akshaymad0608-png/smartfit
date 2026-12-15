import { ExternalLink, ShieldCheck } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import {
  AFFILIATE_DISCLOSURE,
  AMAZON_IN_TAG,
  affiliateGuides,
  amazonSearchUrl,
} from '@/config/affiliate';

/**
 * Buying checklist and, once an Amazon tracking ID is configured, shopping
 * links under an article. Renders nothing for posts without a guide.
 * The shopping links and the disclosure only appear together.
 */
export function AffiliateBox({ slug }: { slug: string }) {
  const guide = affiliateGuides[slug];
  if (!guide) return null;
  const linksOn = AMAZON_IN_TAG.trim().length > 0;

  return (
    <Card className="mt-8 border-primary/20 bg-surface-muted p-5 sm:p-6" aria-label={guide.title}>
      <div className="flex items-center gap-2 font-bold text-heading">
        <ShieldCheck size={18} className="text-primary" aria-hidden="true" />
        {guide.title}
      </div>
      <p className="mt-2 text-sm text-body">{guide.intro}</p>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-body">
        {guide.checklist.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      {linksOn && (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {guide.searches.map((s) => (
              <a
                key={s.query}
                href={amazonSearchUrl(s.query)}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-line bg-card px-4 py-2 text-sm font-medium text-body transition-colors hover:border-primary hover:text-primary"
              >
                {s.label} on Amazon.in <ExternalLink size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">{AFFILIATE_DISCLOSURE}</p>
        </>
      )}
    </Card>
  );
}
