import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Loader2,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  getCasablancaTimeParts,
  getCurrentProgram,
  STATION_IMAGES,
} from '../data/radioData';
import type { PlayerStatus } from '../hooks/useRadioPlayer';
import { AudioSpectrumCanvas } from './AudioSpectrumCanvas';

interface LiveRadioPlayerProps {
  status: PlayerStatus;
  errorMessage: string | null;
  volume: number;
  isMuted: boolean;
  sleepMinutes: number | null;
  sleepRemainingSeconds: number | null;
  onTogglePlay: () => void;
  onRetry: () => void;
  onWarmUp: () => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onSelectSleepTimer: (minutes: number | null) => void;
}

const SLEEP_OPTIONS = [
  { label: 'Désactivé', value: null },
  { label: '15 min', value: 15 },
  { label: '30 min', value: 30 },
  { label: '60 min', value: 60 },
] as const;

function formatCountdown(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function LiveRadioPlayer({
  status,
  errorMessage,
  volume,
  isMuted,
  sleepMinutes,
  sleepRemainingSeconds,
  onTogglePlay,
  onRetry,
  onWarmUp,
  onVolumeChange,
  onToggleMute,
  onSelectSleepTimer,
}: LiveRadioPlayerProps) {
  const [now, setNow] = useState(() => new Date());
  const [imgError, setImgError] = useState(false);
  const [sleepMenuOpen, setSleepMenuOpen] = useState(false);
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const casablanca = getCasablancaTimeParts(now);
  const currentProgram = getCurrentProgram(now);

  const isPlaying = status === 'playing';
  const isConnecting = status === 'connecting';
  const isError = status === 'error';

  const statusText = isPlaying
    ? 'En direct'
    : isConnecting
      ? 'Connexion au flux...'
      : isError
        ? 'Flux interrompu'
        : 'Prêt à écouter';

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Radio Bouznika – En direct 24h/24',
          text: 'Écoutez Radio Bouznika en direct : actualités, sport et vie locale à Bouznika.',
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedFeedback(true);
      window.setTimeout(() => setCopiedFeedback(false), 2400);
    } catch {
      setCopiedFeedback(false);
    }
  };

  const volumePercent = Math.round((isMuted ? 0 : volume) * 100);

  return (
    <section
      aria-label="Lecteur audio en direct de Radio Bouznika"
      className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0B1426] p-5 sm:p-7 text-slate-100 shadow-xl"
    >
      {/* Top Broadcast Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5 text-xs font-medium tracking-wide">
          {isPlaying && (
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-amber-400 animate-pulse"
            />
          )}
          <span
            className={
              isPlaying
                ? 'text-amber-300 font-semibold'
                : isConnecting
                  ? 'text-sky-300'
                  : isError
                    ? 'text-rose-300'
                    : 'text-slate-300'
            }
          >
            {statusText}
          </span>
          <span className="text-slate-500" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-400">Diffusion 24h/24</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-300 font-mono tabular-nums">
          <span>Bouznika</span>
          <span className="text-slate-500" aria-hidden="true">
            /
          </span>
          <span>{casablanca.formattedTime}</span>
        </div>
      </div>

      {/* Main Studio Artwork & Program Info */}
      <div className="my-5 flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
          {!imgError ? (
            <img
              src={STATION_IMAGES.studioCover}
              alt="Microphone de diffusion dans le studio de Radio Bouznika"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0E2444] to-[#0B1426] p-3 text-center">
              <Radio className="h-8 w-8 text-sky-400" aria-hidden="true" />
              <span className="mt-2 text-xs font-medium text-slate-300">Radio Bouznika</span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-sky-300">
            <span>{currentProgram.category}</span>
            <span className="text-slate-500" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums text-slate-300">
              {currentProgram.timeLabel}
            </span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white leading-snug">
            {currentProgram.title}
          </h2>

          <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">
            {currentProgram.description}
          </p>

          <p className="text-xs text-slate-400">
            Présentation : <span className="text-slate-200">{currentProgram.host}</span>
          </p>
        </div>
      </div>

      {/* Real-time Audio Waveform Visualizer */}
      <div className="rounded-xl border border-white/10 bg-[#08101E] px-4 py-3">
        <AudioSpectrumCanvas status={status} volume={volume} isMuted={isMuted} />
      </div>

      {/* Error Alert if Stream Fails */}
      {isError && errorMessage && (
        <div
          role="alert"
          className="mt-4 flex flex-col gap-3 rounded-xl border border-rose-500/30 bg-rose-950/40 p-3.5 text-xs text-rose-100 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-rose-500/20 px-3 py-1.5 font-semibold text-rose-100 transition-colors hover:bg-rose-500/30 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Réessayer</span>
          </button>
        </div>
      )}

      {/* Primary Deck Controls */}
      <div className="mt-5 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Play / Pause & Volume */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onTogglePlay}
            onPointerEnter={onWarmUp}
            onTouchStart={onWarmUp}
            aria-label={isPlaying ? 'Mettre en pause la radio' : 'Lancer la radio en direct'}
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0284C7] text-white shadow-lg shadow-[#0284C7]/25 transition-all duration-150 hover:bg-[#0EA5E9] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1426]"
          >
            {isConnecting ? (
              <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
            ) : isPlaying ? (
              <Pause className="h-6 w-6 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden="true" />
            )}
          </button>

          {/* Volume Control */}
          <div className="flex flex-1 items-center gap-2.5 sm:flex-initial">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted || volume === 0 ? 'Activer le son' : 'Couper le son'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <div className="flex w-28 sm:w-32 items-center gap-2">
              <input
                type="range"
                min={0}
                max={100}
                value={volumePercent}
                onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
                aria-label="Volume sonore"
                className="studio-slider w-full"
                style={{
                  background: `linear-gradient(to right, #38BDF8 ${volumePercent}%, rgba(255,255,255,0.18) ${volumePercent}%)`,
                  borderRadius: '9999px',
                  height: '6px',
                }}
              />
              <span className="w-9 text-right font-mono text-xs tabular-nums text-slate-300">
                {volumePercent}%
              </span>
            </div>
          </div>
        </div>

        {/* Utility Controls: Sleep Timer & Share */}
        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <div className="relative">
            <button
              type="button"
              onClick={() => setSleepMenuOpen((prev) => !prev)}
              aria-expanded={sleepMenuOpen}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Clock className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                {sleepRemainingSeconds !== null
                  ? formatCountdown(sleepRemainingSeconds)
                  : 'Minuteur'}
              </span>
            </button>

            {sleepMenuOpen && (
              <div
                role="menu"
                aria-label="Minuterie de mise en veille"
                className="absolute bottom-full right-0 z-20 mb-2 w-40 rounded-xl border border-slate-700 bg-[#111C33] p-1.5 shadow-xl"
              >
                <p className="px-2.5 py-1.5 text-xs font-medium text-slate-400">
                  Arrêt automatique
                </p>
                {SLEEP_OPTIONS.map((opt) => {
                  const active = sleepMinutes === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onSelectSleepTimer(opt.value);
                        setSleepMenuOpen(false);
                      }}
                      className={`flex min-h-[40px] w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#0284C7] text-white'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {copiedFeedback ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Lien copié</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>Partager</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
