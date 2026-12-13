import { useState } from 'react';
import { Radio } from 'lucide-react';
import { EDITORIAL_PILLARS, STATION_IMAGES } from '../data/radioData';

export function PresentationSection() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="presentation"
      aria-labelledby="presentation-heading"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#0284C7]">
              Présentation de la station
            </p>
            <h2
              id="presentation-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance"
            >
              Une radio de proximité ancrée au cœur de Bouznika, près de Casablanca.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 max-w-prose">
              <p>
                <strong>Radio Bouznika</strong> est née d’une ambition claire : offrir aux
                habitants de Bouznika, aux visiteurs de la côte atlantique et à toute la
                région Casablanca–Rabat un média de proximité fiable, réactif et accessible
                en continu 24h/24 et 7j/7.
              </p>
              <p>
                De l’actualité municipale aux résultats sportifs locaux, en passant par la
                météo marine, la vie culturelle et les grands événements de la ville,
                notre antenne accompagne votre journée sur ordinateur, tablette et
                smartphone.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-slate-500">Diffusion</dt>
                <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">
                  24h/24 · 7j/7
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Territoire</dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900">
                  Bouznika &amp; Littoral
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs font-medium text-slate-500">Thématiques</dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900">
                  Info, Sport &amp; Culture
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              {!heroImgError ? (
                <img
                  src={STATION_IMAGES.coastlineHero}
                  alt="Côte atlantique et baie de Bouznika au lever du soleil, près de Casablanca"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                  <Radio className="h-10 w-10 text-[#0284C7]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-slate-800">
                    Baie de Bouznika — Littoral Atlantique
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6">
                <p className="text-xs font-medium text-sky-200">
                  Région Casablanca-Settat · Maroc
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  À l’écoute de la baie de Bouznika et de ses quartiers à toute heure.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EDITORIAL_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 ${
                pillar.featured ? 'lg:col-span-2 bg-[#F1F5F9]' : 'lg:col-span-1'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold tabular-nums text-[#0284C7]">
                    {pillar.number}.
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{pillar.subtitle}</span>
                </div>

                <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-600">
                {pillar.highlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < pillar.highlights.length - 1 && (
                      <span aria-hidden="true" className="text-slate-400">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
