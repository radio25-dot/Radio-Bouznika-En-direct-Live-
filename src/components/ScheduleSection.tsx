import { useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import {
  DAILY_SCHEDULE,
  getCurrentProgram,
  type ProgramCategory,
} from '../data/radioData';
import type { PlayerStatus } from '../hooks/useRadioPlayer';

interface ScheduleSectionProps {
  status: PlayerStatus;
  onListenLive: () => void;
}

type FilterOption = 'Tous' | ProgramCategory;

const FILTERS: FilterOption[] = [
  'Tous',
  'Information',
  'Sport',
  'Vie Locale',
  'Culture & Musique',
];

export function ScheduleSection({ status, onListenLive }: ScheduleSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('Tous');
  const activeSlot = getCurrentProgram();

  const filteredSlots = useMemo(() => {
    if (selectedFilter === 'Tous') return DAILY_SCHEDULE;
    return DAILY_SCHEDULE.filter((slot) => slot.category === selectedFilter);
  }, [selectedFilter]);

  return (
    <section
      id="programmes"
      aria-labelledby="programmes-heading"
      className="border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0284C7]">
              Grille d’antenne 24h/24
            </p>
            <h2
              id="programmes-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance"
            >
              Les rendez-vous quotidiens de Radio Bouznika.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Horaires synchronisés sur l’heure locale du Maroc (Casablanca / Bouznika), 7
              jours sur 7.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrer les programmes par thématique"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
          >
            {FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(filter)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                    active
                      ? 'bg-[#0B1426] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Schedule List */}
        <div className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {filteredSlots.map((slot) => {
            const isCurrent = slot.id === activeSlot.id;
            return (
              <div
                key={slot.id}
                className={`flex flex-col gap-4 p-5 sm:p-6 md:flex-row md:items-center md:justify-between transition-colors ${
                  isCurrent ? 'bg-sky-50/60' : 'hover:bg-slate-50/70'
                }`}
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-8">
                  <div className="w-36 shrink-0 font-mono text-sm font-semibold tabular-nums text-slate-900">
                    {slot.timeLabel}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-[#0369A1]">{slot.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{slot.host}</span>
                      {isCurrent && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-amber-700">
                            À l’antenne actuellement
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {slot.title}
                    </h3>

                    <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                      {slot.description}
                    </p>
                  </div>
                </div>

                {isCurrent && (
                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={onListenLive}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0369A1] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>{status === 'playing' ? 'En écoute' : 'Écouter ce direct'}</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
