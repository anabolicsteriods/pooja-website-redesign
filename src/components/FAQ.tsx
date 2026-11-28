import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '@/data/menu';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="reveal text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-spice-300">
            FAQ
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl text-balance">
            Everything you need to know.
          </h2>
          <p className="mt-5 text-charcoal-100">
            Can&apos;t find an answer?{' '}
            <a
              href="#contact"
              className="font-medium text-spice-300 underline-offset-4 hover:underline"
            >
              Reach out
            </a>{' '}
            and we&apos;ll help.
          </p>
        </div>

        <div className="reveal mt-10 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-spice-400/30 bg-white/[0.05]'
                    : 'border-white/5 bg-white/[0.02]'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg font-medium text-white">
                    {f.q}
                  </span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all ${
                      isOpen
                        ? 'bg-spice-500 text-charcoal-950'
                        : 'bg-white/5 text-charcoal-200'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-charcoal-200">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
