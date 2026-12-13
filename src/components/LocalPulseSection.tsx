import { useState } from 'react';
import { ChevronDown, Radio } from 'lucide-react';
import { BOUZNIKA_HIGHLIGHTS, FAQ_ITEMS } from '../data/radioData';

export function LocalPulseSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="bouznika"
      aria-labelledby="bouznika-heading"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#0284C7]">
            Bouznika en direct
          </p>
          <h2
            id="bouznika-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance"
          >
            Actualités, sport et vie côtière entre Casablanca et Rabat.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Tout ce qui anime la ville de Bouznika au quotidien, couvert par notre
            rédaction locale.
          </p>
        </div>

        {/* 3 Local Editorial Cards */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {BOUZNIKA_HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                {item.image && !failedImages[item.id] ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center">
                    <Radio className="h-8 w-8 text-[#0284C7]" aria-hidden="true" />
                    <span className="mt-2 text-xs font-medium text-slate-600">
                      {item.category}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-[#0369A1]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.topic}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Frequently Asked Questions (User help + SEO semantic content) */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-slate-200 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#0284C7]">
              Questions fréquentes
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Tout savoir pour écouter Radio Bouznika partout.
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              Compatible avec iPhone, Android, tablettes, navigateurs de bureau et autoradios
              connectés grâce au flux audio standard.
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#F8FAFC] lg:col-span-7">
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className="px-6 py-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 py-3 text-left text-sm sm:text-base font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-md"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
