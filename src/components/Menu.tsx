import { useMemo, useState } from 'react';
import { Flame, Leaf, Wheat, Drumstick } from 'lucide-react';
import { dishes, categories, type Dish } from '@/data/menu';

const tagIcon: Record<string, typeof Flame> = {
  Hot: Flame,
  Vegetarian: Leaf,
  Vegan: Leaf,
  'Tandoor': Flame,
  'Street Food': Wheat,
  Signature: Drumstick,
};

export default function Menu() {
  const [active, setActive] = useState<(typeof categories)[number]>('All');

  const filtered = useMemo<Dish[]>(() => {
    if (active === 'All') return dishes;
    return dishes.filter((d) => d.category === active);
  }, [active]);

  return (
    <section id="menu" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-spice-300">
            The Menu
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl text-balance">
            Built around fire, spice &amp; fresh ingredients.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-charcoal-100">
            Every plate can be tuned mild, medium or hot. Here are a few
            favorites to get you started.
          </p>
        </div>

        {/* Filter pills */}
        <div className="reveal mt-10 flex flex-wrap justify-center gap-2.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                active === c
                  ? 'bg-spice-500 text-charcoal-950 shadow-lg shadow-spice-600/30'
                  : 'border border-white/10 bg-white/[0.03] text-charcoal-200 hover:border-spice-400/40 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <article
              key={d.name}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 transition-all duration-300 hover:border-spice-400/30 hover:from-white/[0.07] hover:shadow-xl hover:shadow-black/30"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-spice-200">
                    {d.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-200">
                    {d.desc}
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-spice-500/15 px-2.5 py-1 font-display text-sm font-semibold text-spice-300">
                  {d.price}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {d.tags.map((t) => {
                  const Icon = tagIcon[t] ?? Flame;
                  return (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-charcoal-200"
                    >
                      <Icon className="h-3 w-3 text-spice-400" />
                      {t}
                    </span>
                  );
                })}
              </div>

              <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-spice-500/10 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </article>
          ))}
        </div>

        <p className="reveal mt-12 text-center text-sm text-charcoal-300">
          A taste of the full list — prices may vary.{' '}
          <a
            href="#contact"
            className="font-medium text-spice-300 underline-offset-4 hover:underline"
          >
            Call us
          </a>{' '}
          for the complete menu or catering.
        </p>
      </div>
    </section>
  );
}
