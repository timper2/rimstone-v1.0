import { ArrowRight } from 'lucide-react';
import type { NavigateFn } from '@/lib/useRouter';
import ReviewButtons from '@/components/ReviewButtons';
import Testimonials from '@/components/Testimonials';
import { TESTIMONIALS } from '@/data/reviews';

export default function HomeReviews({ navigate }: { navigate: NavigateFn }) {
  const featured = TESTIMONIALS.slice(0, 3);

  return (
    <section id="reviews" aria-labelledby="home-reviews-heading" className="border-t border-white/10">
      <div className="mx-auto max-w-7xl container-px py-20 sm:py-24">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">
          Reviews
        </p>
        <h2
          id="home-reviews-heading"
          className="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          {featured.length > 0 ? 'From divers who keep coming back' : 'Trained with Tim? Leave a review'}
        </h2>

        <div className="mt-10">
          {featured.length > 0 ? <Testimonials items={featured} /> : <ReviewButtons />}
        </div>

        <a
          href="/reviews"
          onClick={(e) => {
            e.preventDefault();
            navigate('reviews');
          }}
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
        >
          {featured.length > 0 ? 'Read all reviews' : 'See the reviews page'}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
