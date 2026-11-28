import { Instagram, Facebook, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-charcoal-950">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-spice-500 to-spice-700 font-display text-xl font-bold text-charcoal-950">
                P
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold text-white">
                  Pooja
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-spice-300">
                  Exotic Indian Cuisine
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-charcoal-300">
              Authentic Indian flavors crafted from fresh ingredients since
              1988. Dine-in, takeout &amp; delivery in Somerset, NJ.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.instagram.com/pooja.restaurant_somerset"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-charcoal-200 transition-colors hover:border-spice-400/40 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/poojaindiancuisine"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-charcoal-200 transition-colors hover:border-spice-400/40 hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="tel:+17328744900"
                aria-label="Phone"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-charcoal-200 transition-colors hover:border-spice-400/40 hover:text-white"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-400">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { l: 'About', h: '#about' },
                { l: 'Menu', h: '#menu' },
                { l: 'Gallery', h: '#gallery' },
                { l: 'Reviews', h: '#reviews' },
                { l: 'FAQ', h: '#faq' },
              ].map((i) => (
                <li key={i.h}>
                  <a
                    href={i.h}
                    className="text-charcoal-300 transition-colors hover:text-spice-300"
                  >
                    {i.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-400">
              Find Us
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal-300">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-spice-400" />
                1075 Easton Avenue,
                <br /> Somerset, NJ 08873
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-spice-400" />
                <a href="tel:+17328744900" className="hover:text-white">
                  (732) 874-4900
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-charcoal-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Pooja Exotic Indian Cuisine. All rights reserved.</p>
          <p>Crafted with care in Somerset, NJ.</p>
        </div>
      </div>
    </footer>
  );
}
