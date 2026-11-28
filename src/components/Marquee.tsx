const phrases = [
  'Butter Chicken',
  'Paneer Tikka',
  'Garlic Naan',
  'Chicken Biryani',
  'Pani Puri',
  'Lamb Vindaloo',
  'Malai Kofta',
  'Samosa',
  'Tandoori Prawns',
  'Mango Lassi',
];

export default function Marquee() {
  return (
    <div className="relative border-y border-white/5 bg-charcoal-900/40 py-5">
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
          {phrases.concat(phrases).map((p, i) => (
            <span
              key={i}
              className="flex items-center gap-8 whitespace-nowrap font-display text-2xl font-medium text-charcoal-300 sm:text-3xl"
            >
              {p}
              <span className="text-spice-500">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
