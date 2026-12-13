import { ArrowUp, Loader2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { getCurrentProgram } from '../data/radioData';
import type { PlayerStatus } from '../hooks/useRadioPlayer';

interface StickyMiniPlayerProps {
  visible: boolean;
  status: PlayerStatus;
  isMuted: boolean;
  volume: number;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

export function StickyMiniPlayer({
  visible,
  status,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
}: StickyMiniPlayerProps) {
  if (!visible) return null;

  const isPlaying = status === 'playing';
  const isConnecting = status === 'connecting';
  const currentProgram = getCurrentProgram();

  return (
    <aside
      aria-label="Mini-lecteur Radio Bouznika"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800 bg-[#0B1426]/95 text-white backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Mettre en pause' : 'Écouter en direct'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0284C7] text-white transition-colors hover:bg-[#0EA5E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            {isConnecting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : isPlaying ? (
              <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 translate-x-0.5 fill-current" aria-hidden="true" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              {isPlaying && (
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse"
                />
              )}
              <span className="font-semibold text-white whitespace-nowrap">Radio Bouznika</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="truncate text-slate-300">{currentProgram.title}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted || volume === 0 ? 'Activer le son' : 'Couper le son'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#direct"
            aria-label="Revenir au lecteur principal"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
