import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/menu';

export default function Testimonials() {
  return (
    <section id="reviews" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-spice-300">
            Reviews
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl text-balance">
            Five stars, every time.
          </h2>
          <div className="mt-5 flex items-center justify-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-curry-400 text-curry-400" />
              ))}
            </div>
            <span className="text-sm text-charcoal-200">
              Rated by neighbors across New Jersey
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="reveal relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03] p-7 transition-all hover:border-spice-400/20"
            >
              <Quote className="absolute right-5 top-5 h-10 w-10 text-spice-500/15" />
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-curry-400 text-curry-400" />
                ))}
              </div>
              <blockquote className="mt-4 text-base leading-relaxed text-charcoal-100">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-spice-500 to-spice-700 font-display text-sm font-bold text-charcoal-950">
                  {t.name.charAt(0)}
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-white">{t.name}</span>
                  <span className="text-xs text-charcoal-300">{t.location}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
