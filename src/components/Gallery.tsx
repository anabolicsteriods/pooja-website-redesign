const images = [
  'https://d1ph6a2qqb4pcd.cloudfront.net/fit-in/612x612/filters:format(webp):quality(80)/fit-in/filters:format(webp):/uploads/website/website/2026/11/17/044444972/website_gallery/tXrEw9qcC1JrvgPk4fNmhIAXULp5VM0vo9dNEX81.webp',
  'https://d1ph6a2qqb4pcd.cloudfront.net/fit-in/612x612/filters:format(webp):quality(80)/fit-in/filters:format(webp):/uploads/website/website/2026/11/17/044444972/website_gallery/je0IPJEB6cQBVzielS7R7HBFiqEweHIZJSJqwU9Z.webp',
  'https://d1ph6a2qqb4pcd.cloudfront.net/fit-in/612x612/filters:format(webp):quality(80)/fit-in/filters:format(webp):/uploads/website/website/2026/11/17/044444972/website_gallery/scLXikVJiY2BFBNCGk0P0ve1eEMxlm6GQH6tCThN.webp',
  'https://d1ph6a2qqb4pcd.cloudfront.net/fit-in/612x612/filters:format(webp):quality(80)/fit-in/filters:format(webp):/uploads/website/website/2026/11/17/044444972/website_gallery/xZpMw9sAqIizfcysU6V0GF1EtLQJCZKxe45hdoZk.webp',
  'https://d1ph6a2qqb4pcd.cloudfront.net/fit-in/612x612/filters:format(webp):quality(80)/fit-in/filters:format(webp):/uploads/website/website/2026/11/17/044444972/website_gallery/laBm9jQdGwqBeL6eRysluzpPnF1PxxHschLQTSqr.webp',
  'https://d1ph6a2qqb4pcd.cloudfront.net/fit-in/612x612/filters:format(webp):quality(80)/fit-in/filters:format(webp):/uploads/website/website/2026/11/17/044444972/website_gallery/xJca7p26zQCT9qIVJ0WQTWN1IcHPU5X2B70CSEE4.webp',
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal flex flex-col items-end justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-spice-300">
              A Feast for the Eyes
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl text-balance">
              Straight from the pass to your feed.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-charcoal-200">
            Every plate is plated like it matters — because it does. Tag us
            <span className="text-spice-300"> @pooja.restaurant_somerset</span>.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((src, i) => (
            <div
              key={src}
              className={`reveal group relative overflow-hidden rounded-2xl border border-white/5 ${
                i === 0 ? 'col-span-2 row-span-2 sm:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <img
                src={src}
                alt={`Pooja gallery ${i + 1}`}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  i === 0 ? 'aspect-square h-full' : 'aspect-square'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
