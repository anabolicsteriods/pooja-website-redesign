import { Flame, Leaf, Clock, Users } from 'lucide-react';

const pillars = [
  {
    icon: Flame,
    title: 'Clay Tandoor',
    text: 'Char-grilled kebabs and breads straight from a live-fire tandoor.',
  },
  {
    icon: Leaf,
    title: 'Fresh Ground',
    text: 'Whole spices milled in-house daily for depth you can taste.',
  },
  {
    icon: Clock,
    title: 'Since 1988',
    text: 'Three decades of family recipes perfected on Easton Avenue.',
  },
  {
    icon: Users,
    title: 'For Everyone',
    text: 'Vegan, vegetarian and heat-adjustable plates for every table.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Image stack */}
          <div className="reveal relative">
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/40">
              <img
                src="https://d1ph6a2qqb4pcd.cloudfront.net/fit-in/725x480/filters:format(webp):quality(72)/fit-in/filters:format(webp):/uploads/website/website/2026/11/17/044234960/specialities_image/Bxs4Hoh01sn2uWvHTu14KfqUt24jAxTE4YIpv0lS.webp"
                alt="A spread of Pooja Indian dishes"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden rounded-2xl border border-white/10 bg-charcoal-900/90 px-6 py-5 shadow-xl backdrop-blur-md sm:block">
              <p className="font-display text-4xl font-semibold text-spice-400">
                35+
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-charcoal-200">
                years on Easton Ave
              </p>
            </div>
            <div className="absolute -left-3 -top-3 hidden h-24 w-24 rounded-2xl border border-spice-400/30 bg-spice-500/10 backdrop-blur-md sm:block" />
          </div>

          {/* Copy */}
          <div className="reveal">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-spice-300">
              Our Story
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl text-balance">
              A feast for the senses, made the way it&apos;s always been.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal-100">
              Pooja Exotic Indian Cuisine was born from a simple belief: real
              flavor comes from real ingredients, treated with respect. Since
              1988 we&apos;ve been grinding our own spices, firing our own
              tandoor, and feeding Somerset one generous plate at a time.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-200">
              From street-style chaat to slow-simmered curries, every dish is
              tuned to your heat preference and served in a space that feels
              like home — only a little more vibrant.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="group rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition-all hover:border-spice-400/30 hover:bg-white/[0.06]"
                >
                  <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-spice-500/15 text-spice-300 transition-colors group-hover:bg-spice-500/25">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal-200">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
