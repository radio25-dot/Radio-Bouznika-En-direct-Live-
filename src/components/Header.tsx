import { useState } from 'react';
import { Menu, Pause, Play, X } from 'lucide-react';
import type { PlayerStatus } from '../hooks/useRadioPlayer';

interface HeaderProps {
  status: PlayerStatus;
  onTogglePlay: () => void;
  onWarmUp: () => void;
}

const NAV_LINKS = [
  { href: '#direct', label: 'Direct' },
  { href: '#presentation', label: 'Présentation' },
  { href: '#programmes', label: 'Programmes' },
  { href: '#bouznika', label: 'Bouznika' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Header({ status, onTogglePlay, onWarmUp }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isPlaying = status === 'playing';
  const isConnecting = status === 'connecting';

  const actionLabel = isPlaying
    ? 'Mettre en pause'
    : isConnecting
      ? 'Connexion...'
      : 'Écouter en direct';

  return (
    <header className="relative z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md md:sticky md:top-0">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#direct"
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-sm"
        >
          Radio Bouznika
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 text-slate-600 transition-colors duration-150 hover:text-slate-950 hover:underline hover:underline-offset-8 decoration-[#0284C7] decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onTogglePlay}
            onPointerEnter={onWarmUp}
            onTouchStart={onWarmUp}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0B1426] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-[#162440] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
            )}
            <span>{actionLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menu mobile"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-slate-100">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-slate-800 transition-colors hover:text-[#0284C7]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
