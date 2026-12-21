import { Facebook, Mail, Star } from 'lucide-react';
import { EMAIL_REVIEW_URL, FACEBOOK_REVIEW_URL, GOOGLE_REVIEW_URL } from '@/data/reviews';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function ReviewButtons() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={GOOGLE_REVIEW_URL}
          {...external}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-accent-soft"
        >
          <Star className="h-4 w-4" aria-hidden="true" />
          Review on Google (recommended)
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href={FACEBOOK_REVIEW_URL}
          {...external}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
        >
          <Facebook className="h-4 w-4" aria-hidden="true" />
          Recommend on Facebook
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href={EMAIL_REVIEW_URL}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          No account? Just email me
        </a>
      </div>
      <p className="text-sm leading-relaxed text-slate-400">
        You don&apos;t need Gmail to leave a Google review. Any email address works to sign in.
      </p>
    </div>
  );
}
