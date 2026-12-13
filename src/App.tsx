import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Pause, Play } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LiveRadioPlayer } from './components/LiveRadioPlayer';
import { LocalPulseSection } from './components/LocalPulseSection';
import { PresentationSection } from './components/PresentationSection';
import { ScheduleSection } from './components/ScheduleSection';
import { StickyMiniPlayer } from './components/StickyMiniPlayer';
import { useRadioPlayer } from './hooks/useRadioPlayer';

export default function App() {
  const player = useRadioPlayer();
  const heroPlayerRef = useRef<HTMLDivElement | null>(null);
  const [heroOutOfView, setHeroOutOfView] = useState(false);

  // Dynamic canonical URL and og:url resolution for SPA SEO
  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
  }, []);

  // Show compact mini-player only when hero player leaves viewport after user started listening
  useEffect(() => {
    const el = heroPlayerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroOutOfView(!entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showMiniPlayer = player.hasInteracted && heroOutOfView;
  const isPlaying = player.status === 'playing';
  const isConnecting = player.status === 'connecting';

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Header
        status={player.status}
        onTogglePlay={player.togglePlay}
        onWarmUp={player.warmUpStream}
      />

      <main>
        {/* Hero Section */}
        <section
          id="direct"
          aria-labelledby="hero-heading"
          className="bg-[#F8FAFC] pt-10 pb-14 sm:pt-14 sm:pb-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              {/* Left Editorial Proposition */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-600">
                  <span className="text-[#0284C7] font-semibold">Bouznika, Maroc</span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span>Près de Casablanca</span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span>Direct 24h/24 et 7j/7</span>
                </div>

                <h1
                  id="hero-heading"
                  className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-900 text-balance"
                >
                  La voix de Bouznika, en direct à toute heure.
                </h1>

                <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
                  Information locale, actualités de la région, résultats sportifs et tous
                  les événements qui animent Bouznika. Écoutez votre radio sur mobile,
                  tablette ou ordinateur sans interruption.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={player.togglePlay}
                    onPointerEnter={player.warmUpStream}
                    onTouchStart={player.warmUpStream}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0284C7] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#0369A1] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                        <span>Mettre en pause</span>
                      </>
                    ) : isConnecting ? (
                      <span>Connexion au direct...</span>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        <span>Lancer le direct</span>
                      </>
                    )}
                  </button>

                  <a
                    href="#programmes"
                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200/60 hover:text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  >
                    <span>Grille des programmes</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Live Broadcast Player */}
              <div ref={heroPlayerRef} className="lg:col-span-6">
                <LiveRadioPlayer
                  status={player.status}
                  errorMessage={player.errorMessage}
                  volume={player.volume}
                  isMuted={player.isMuted}
                  sleepMinutes={player.sleepMinutes}
                  sleepRemainingSeconds={player.sleepRemainingSeconds}
                  onTogglePlay={player.togglePlay}
                  onRetry={() => void player.play()}
                  onWarmUp={player.warmUpStream}
                  onVolumeChange={player.setVolume}
                  onToggleMute={player.toggleMute}
                  onSelectSleepTimer={player.configureSleepTimer}
                />
              </div>
            </div>

            {/* Full-Width 4-Column Metrics Strip */}
            <div className="mt-12 grid grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white lg:grid-cols-4">
              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-500">Diffusion continue</p>
                <p className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-slate-900">
                  24h/24 · 7j/7
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-500">Ancrage territorial</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-slate-900">
                  Bouznika &amp; Littoral
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-500">Contenus éditoriaux</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-slate-900">
                  Info, Sport &amp; Actu
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-500">Compatibilité</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-slate-900">
                  Mobile, Tablette &amp; PC
                </p>
              </div>
            </div>
          </div>
        </section>

        <PresentationSection />
        <ScheduleSection status={player.status} onListenLive={() => void player.play()} />
        <LocalPulseSection />
        <ContactSection />
      </main>

      <Footer hasMiniPlayer={showMiniPlayer} />

      <StickyMiniPlayer
        visible={showMiniPlayer}
        status={player.status}
        isMuted={player.isMuted}
        volume={player.volume}
        onTogglePlay={player.togglePlay}
        onToggleMute={player.toggleMute}
      />
    </div>
  );
}
