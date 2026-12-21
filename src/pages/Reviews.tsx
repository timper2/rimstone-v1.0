import { MapPin } from 'lucide-react';
import ReviewButtons from '@/components/ReviewButtons';
import Testimonials from '@/components/Testimonials';
import { TESTIMONIALS } from '@/data/reviews';

export default function Reviews() {
  return (
    <div className="animate-fade-in">
      <section className="mx-auto max-w-4xl container-px pb-16 pt-36 sm:pt-44">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">
          Reviews
        </p>
        <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
          What divers say about training with Tim
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-300">
          Rimstone Technical Diving is the new name for Tim Perrault&apos;s cave, CCR, sidemount and
          technical diving instruction in Fort White, Florida. Many of these divers have trained
          with Tim for years, in the North Florida springs and the Riviera Maya cenotes.
        </p>
      </section>

      <section aria-labelledby="leave-review-heading" className="border-y border-white/10 bg-slate-900/40">
        <div className="mx-auto max-w-4xl container-px py-12">
          <h2 id="leave-review-heading" className="font-display text-2xl font-bold text-white">
            Trained with Tim? Leave a review
          </h2>
          <p className="mt-3 mb-6 max-w-2xl text-base leading-relaxed text-slate-300">
            A few honest lines help other divers find the right instructor. Mention the course you
            took, where you dived and how long you&apos;ve trained with Tim, if you like.
          </p>
          <ReviewButtons />
        </div>
      </section>

      <section aria-labelledby="testimonials-heading" className="mx-auto max-w-7xl container-px py-20">
        <h2 id="testimonials-heading" className="font-display text-2xl font-bold text-white sm:text-3xl">
          Testimonials
        </h2>
        <div className="mt-8">
          {TESTIMONIALS.length > 0 ? (
            <Testimonials items={TESTIMONIALS} />
          ) : (
            <p className="max-w-2xl text-base leading-relaxed text-slate-400">
              Testimonials from long-time students are being collected and will appear here soon.
              In the meantime, read reviews on Google and Facebook.
            </p>
          )}
        </div>
        <div className="mt-12 flex items-center gap-2 text-sm text-slate-400">
          <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
          Fort White, Florida
        </div>
      </section>
    </div>
  );
}
