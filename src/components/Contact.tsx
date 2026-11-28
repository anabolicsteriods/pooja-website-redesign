import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';

const hours = [
  { day: 'Monday', time: '11:00 AM – 10:00 PM' },
  { day: 'Tuesday', time: '11:00 AM – 10:00 PM' },
  { day: 'Wednesday', time: '11:00 AM – 10:00 PM' },
  { day: 'Thursday', time: '11:00 AM – 10:00 PM' },
  { day: 'Friday', time: '11:00 AM – 10:30 PM' },
  { day: 'Saturday', time: '11:00 AM – 10:30 PM' },
  { day: 'Sunday', time: '12:00 PM – 10:00 PM' },
];

const todayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-spice-300">
            Visit Us
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl text-balance">
            Come hungry. Leave happy.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {/* Info cards */}
          <div className="reveal space-y-4">
            <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6">
              <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-spice-500/15 text-spice-300">
                <MapPin className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                Location
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal-200">
                1075 Easton Avenue
                <br />
                Somerset, NJ 08873
              </p>
              <a
                href="https://maps.google.com/?q=1075+Easton+Avenue+Somerset+NJ+08873"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-medium text-spice-300 underline-offset-4 hover:underline"
              >
                Get directions →
              </a>
            </div>

            <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6">
              <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-spice-500/15 text-spice-300">
                <Phone className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                Phone
              </h3>
              <a
                href="tel:+17328744900"
                className="mt-1.5 block text-sm font-medium text-charcoal-100 hover:text-white"
              >
                (732) 874-4900
              </a>
            </div>

            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/pooja.restaurant_somerset"
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/5 bg-white/[0.03] py-3.5 text-sm font-medium text-white transition-colors hover:border-spice-400/30 hover:bg-white/[0.06]"
              >
                <Instagram className="h-4 w-4 text-spice-300" /> Instagram
              </a>
              <a
                href="https://www.facebook.com/poojaindiancuisine"
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/5 bg-white/[0.03] py-3.5 text-sm font-medium text-white transition-colors hover:border-spice-400/30 hover:bg-white/[0.06]"
              >
                <Facebook className="h-4 w-4 text-spice-300" /> Facebook
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="reveal rounded-2xl border border-white/5 bg-white/[0.03] p-6">
            <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-spice-500/15 text-spice-300">
              <Clock className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-white">
              Hours
            </h3>
            <ul className="mt-4 space-y-2.5">
              {hours.map((h, i) => (
                <li
                  key={h.day}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ${
                    i === todayIdx
                      ? 'bg-spice-500/10 text-white'
                      : 'text-charcoal-200'
                  }`}
                >
                  <span className="font-medium">{h.day}</span>
                  <span className={i === todayIdx ? 'text-spice-300' : ''}>
                    {h.time}
                    {i === todayIdx && (
                      <span className="ml-2 rounded-full bg-spice-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-spice-200">
                        Today
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href="#menu"
              className="mt-6 flex w-full items-center justify-center rounded-full bg-spice-500 py-3 text-sm font-semibold text-charcoal-950 shadow-lg shadow-spice-600/30 transition-all hover:bg-spice-400"
            >
              Order Now
            </a>
          </div>

          {/* Map */}
          <div className="reveal overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03]">
            <iframe
              title="Pooja Exotic Indian Cuisine map"
              src="https://www.google.com/maps?q=1075+Easton+Avenue+Somerset+NJ+08873&output=embed"
              className="h-full min-h-[300px] w-full grayscale-[0.3] contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
