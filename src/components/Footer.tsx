export function Footer({ hasMiniPlayer }: { hasMiniPlayer: boolean }) {
  const year = new Date().getFullYear();

  return (
    <footer
      className={`border-t border-slate-200 bg-white py-12 ${
        hasMiniPlayer ? 'pb-24' : 'pb-12'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#direct"
              className="font-display text-lg font-bold tracking-tight text-slate-900"
            >
              Radio Bouznika
            </a>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Radio locale d’information, d’actualité, de sport et d’événements basée à
              Bouznika, près de Casablanca. Diffusion continue 24h/24 et 7j/7.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-slate-600">
            <a href="#direct" className="hover:text-slate-950 transition-colors">
              Direct
            </a>
            <a href="#presentation" className="hover:text-slate-950 transition-colors">
              Présentation
            </a>
            <a href="#programmes" className="hover:text-slate-950 transition-colors">
              Programmes
            </a>
            <a href="#bouznika" className="hover:text-slate-950 transition-colors">
              Bouznika
            </a>
            <a href="#contact" className="hover:text-slate-950 transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Radio Bouznika — Bouznika, Maroc. Tous droits réservés.</p>
          <p>Diffusion numérique continue 24h/24 et 7j/7</p>
        </div>
      </div>
    </footer>
  );
}
