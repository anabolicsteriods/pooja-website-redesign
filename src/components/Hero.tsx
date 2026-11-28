import { Star, ArrowDown, UtensilsCrossed } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      {/* Background image with slow zoom */}
      <div className="absolute inset-0">
        <img
          src="https://d1ph6a2qqb4pcd.cloudfront.net/fit-in/filters:format(webp):quality(85)/fit-in/filters:format(webp):/uploads/website/website/2026/11/17/043951908/banner_image/K77dIljf8LWkQMshGy1uzfpfHX5zIyZ33zvh7Ucp.webp"
          alt="Pooja Exotic Indian Cuisine dining room"
          className="h-full w-full object-cover animate-slow-zoom"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/80 via-charcoal-950/55 to-charcoal-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pt-28 pb-20 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-spice-400/30 bg-spice-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-spice-200 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-spice-400" />
            Serving Somerset since 1988
          </span>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white text-balance sm:text-6xl lg:text-7xl">
            Bold flavors,
            <span className="block bg-gradient-to-r from-spice-300 via-spice-400 to-curry-400 bg-clip-text text-transparent">
              rooted in tradition.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal-100">
            A modern Indian kitchen where clay-tandoor smoke meets fresh-ground
            spices. Dine in, take out, or let us bring the feast to you.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 rounded-full bg-spice-500 px-7 py-3.5 text-sm font-semibold text-charcoal-950 shadow-xl shadow-spice-600/30 transition-all hover:bg-spice-400 hover:shadow-spice-500/40"
            >
              Explore the Menu
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10"
            >
              <UtensilsCrossed className="h-4 w-4 text-spice-300" />
              Reserve a Table
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-curry-400 text-curry-400"
                  />
                ))}
              </div>
              <span className="text-sm text-charcoal-200">
                Loved by locals for 35+ years
              </span>
            </div>
            <div className="h-5 w-px bg-white/15" />
            <span className="text-sm text-charcoal-200">
              1075 Easton Ave, Somerset, NJ
            </span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-charcoal-300 sm:flex">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-1.5 w-1 animate-bounce rounded-full bg-spice-400" />
        </span>
      </div>
    </section>
  );
}
