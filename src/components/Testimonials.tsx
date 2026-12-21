import type { Testimonial } from '@/data/reviews';

export default function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <li key={`${t.name}-${t.since}`}>
          <figure className="flex h-full flex-col gap-5 rounded-2xl border border-white/10 bg-slate-900/40 p-6">
            <blockquote className="text-pretty text-base leading-relaxed text-slate-200">
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-auto border-t border-white/10 pt-4 text-sm">
              <p className="font-display font-semibold text-white">
                {t.name} <span className="font-normal text-slate-400">· {t.town}</span>
              </p>
              <p className="mt-1 text-slate-400">
                Student since {t.since} · {t.courses}
              </p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
