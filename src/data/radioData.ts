export const STREAM_URL = 'https://mustaphi.ai.studio//stream.mp3';

export const STATION_IMAGES = {
  studioCover: '/src/assets/images/radio_bouznika_studio_1797191545024.jpg',
  coastlineHero: '/src/assets/images/bouznika_coastline_hero_1797191545193.jpg',
  journalistMic: '/src/assets/images/bouznika_studio_mic_1797191545410.jpg',
  sportsSurf: '/src/assets/images/bouznika_sports_surf_1797191546660.jpg',
} as const;

export type ProgramCategory = 'Information' | 'Sport' | 'Vie Locale' | 'Culture & Musique';

export interface ProgramSlot {
  id: string;
  startHour: number;
  endHour: number;
  timeLabel: string;
  title: string;
  host: string;
  category: ProgramCategory;
  description: string;
}

export const DAILY_SCHEDULE: ProgramSlot[] = [
  {
    id: 'nuit-atlantique',
    startHour: 0,
    endHour: 6,
    timeLabel: '00h00 – 06h00',
    title: 'Nuit Atlantique & Continuité Info',
    host: 'Rédaction de Nuit',
    category: 'Culture & Musique',
    description:
      'Sélection musicale ininterrompue entrecoupée de rappels horaires des flashs d’information locale et des bulletins météo du littoral.',
  },
  {
    id: 'matinale-bouznika',
    startHour: 6,
    endHour: 9,
    timeLabel: '06h00 – 09h00',
    title: 'La Matinale de Bouznika',
    host: 'Équipe Matinale',
    category: 'Information',
    description:
      'Réveil citoyen avec les titres de la presse, l’état du trafic entre Casablanca et Rabat, la météo côtière et les rendez-vous municipaux.',
  },
  {
    id: 'bouznika-matin-vie-locale',
    startHour: 9,
    endHour: 12,
    timeLabel: '09h00 – 12h00',
    title: 'Bouznika au Quotidien',
    host: 'Pôle Proximité',
    category: 'Vie Locale',
    description:
      'La parole aux habitants, commerçants, associations et acteurs économiques qui animent les quartiers et la zone littorale.',
  },
  {
    id: 'journal-midi',
    startHour: 12,
    endHour: 14,
    timeLabel: '12h00 – 14h00',
    title: 'Le Grand Journal de la Mi-Journée',
    host: 'Rédaction Centrale',
    category: 'Information',
    description:
      'Synthèse complète de l’actualité de Bouznika, de la province de Benslimane et de la région Casablanca-Settat avec reportages de terrain.',
  },
  {
    id: 'apres-midi-littoral',
    startHour: 14,
    endHour: 17,
    timeLabel: '14h00 – 17h00',
    title: 'Horizons & Culture Marocaine',
    host: 'Animation Culturelle',
    category: 'Culture & Musique',
    description:
      'Agenda des expositions, concerts, initiatives jeunesse, découvertes patrimoniales et programmation musicale contemporaine et classique.',
  },
  {
    id: 'bouznika-sport-direct',
    startHour: 17,
    endHour: 20,
    timeLabel: '17h00 – 20h00',
    title: 'Club Bouznika Sport',
    host: 'Rédaction Sportive',
    category: 'Sport',
    description:
      'Résultats des clubs locaux, football régional, surf et sports nautiques de la baie de Bouznika, interviews d’entraîneurs et avant-matchs.',
  },
  {
    id: 'edition-soir',
    startHour: 20,
    endHour: 22,
    timeLabel: '20h00 – 22h00',
    title: 'L’Édition du Soir & Débats',
    host: 'Rédaction & Invités',
    category: 'Information',
    description:
      'Décryptage des grands dossiers locaux, urbanisme, environnement côtier et échanges en direct avec les acteurs de la ville.',
  },
  {
    id: 'session-nocturne',
    startHour: 22,
    endHour: 24,
    timeLabel: '22h00 – 00h00',
    title: 'Sessions du Soir',
    host: 'Programmation Musicale',
    category: 'Culture & Musique',
    description:
      'Atmosphères acoustiques, musiques du monde et rediffusion des meilleurs moments d’antenne de la journée.',
  },
];

export function getCasablancaTimeParts(date: Date = new Date()): {
  hour: number;
  minute: number;
  formattedTime: string;
  formattedDate: string;
} {
  try {
    const timeFormatter = new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Africa/Casablanca',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const hourFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Casablanca',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Africa/Casablanca',
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });

    const parts = hourFormatter.formatToParts(date);
    const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '12';
    const minutePart = parts.find((p) => p.type === 'minute')?.value ?? '00';
    const hour = Number.parseInt(hourPart, 10) % 24;
    const minute = Number.parseInt(minutePart, 10);

    return {
      hour: Number.isNaN(hour) ? date.getHours() : hour,
      minute: Number.isNaN(minute) ? date.getMinutes() : minute,
      formattedTime: timeFormatter.format(date),
      formattedDate: dateFormatter.format(date),
    };
  } catch {
    return {
      hour: date.getHours(),
      minute: date.getMinutes(),
      formattedTime: date.toLocaleTimeString('fr-FR'),
      formattedDate: date.toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }),
    };
  }
}

export function getCurrentProgram(date: Date = new Date()): ProgramSlot {
  const { hour } = getCasablancaTimeParts(date);
  return (
    DAILY_SCHEDULE.find((slot) => hour >= slot.startHour && hour < slot.endHour) ??
    DAILY_SCHEDULE[0]
  );
}

export interface EditorialPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export const EDITORIAL_PILLARS: EditorialPillar[] = [
  {
    number: '01',
    title: 'Information & Actualité de Proximité',
    subtitle: 'Bouznika et axe Casablanca–Rabat',
    description:
      'Des journaux d’information réguliers pour suivre la vie municipale, les grands chantiers côtiers, les transports et l’actualité économique entre Casablanca, Bouznika et Rabat.',
    highlights: ['Flashs info réguliers', 'Info trafic & météo marine', 'Vie municipale et citoyenne'],
    featured: true,
  },
  {
    number: '02',
    title: 'Sport Local & Culture Maritime',
    subtitle: 'Terrains, plage et compétitions',
    description:
      'Couverture dédiée aux équipes locales de football, aux compétitions d’athlétisme et aux conditions de houle pour les surfeurs de la baie de Bouznika.',
    highlights: ['Résultats & classements', 'Surf & sports nautiques', 'Parole aux clubs'],
  },
  {
    number: '03',
    title: 'Événements & Vie Culturelle',
    subtitle: 'Agenda de la ville toute l’année',
    description:
      'Annonce en temps réel des festivals, forums associatifs, tournois estivaux, marchés locaux et rencontres culturelles organisés à Bouznika.',
    highlights: ['Agenda des sorties', 'Initiatives associatives', 'Temps forts estivaux'],
  },
  {
    number: '04',
    title: 'Diffusion Continue 24h/24 et 7j/7',
    subtitle: 'Accessible sur tous vos écrans',
    description:
      'Un flux audio numérique optimisé pour l’écoute en mobilité, en voiture, au bureau ou à la maison, sans coupure et avec une faible consommation de données.',
    highlights: ['Stream MP3 direct', 'Mobile, tablette et ordinateur', 'Écoute ininterrompue'],
  },
];

export interface LocalHighlight {
  id: string;
  category: string;
  topic: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
}

export const BOUZNIKA_HIGHLIGHTS: LocalHighlight[] = [
  {
    id: 'baie-bouznika',
    category: 'Vie Locale & Littoral',
    topic: 'Environnement & Plage',
    title: 'Suivi quotidien de la baie de Bouznika et de la corniche',
    summary:
      'Chaque matin, Radio Bouznika relaie les conditions météorologiques maritimes, les horaires des marées et les initiatives de préservation du littoral.',
    image: STATION_IMAGES.coastlineHero,
    imageAlt: 'Vue panoramique de la plage et de la promenade côtière de Bouznika au lever du jour',
  },
  {
    id: 'sport-nautique-football',
    category: 'Sport & Jeunesse',
    topic: 'Clubs & Compétitions',
    title: 'Une antenne mobilisée pour les sportifs de la ville',
    summary:
      'Du surf sur la côte atlantique aux tournois de football des quartiers, notre rédaction sportive donne de la visibilité aux talents et clubs de Bouznika.',
    image: STATION_IMAGES.sportsSurf,
    imageAlt: 'Surfeurs et jeunes footballeurs sur la plage de Bouznika au soleil levant',
  },
  {
    id: 'redaction-terrain',
    category: 'Information Continue',
    topic: 'Journalisme de Proximité',
    title: 'Au plus près des habitants entre Casablanca et Rabat',
    summary:
      'Située sur un corridor stratégique, Bouznika conjugue dynamisme économique et qualité de vie. Nos reporters recueillent chaque jour la voix du terrain.',
    image: STATION_IMAGES.journalistMic,
    imageAlt: 'Table de mixage, casque audio et microphone professionnel du studio Radio Bouznika',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Comment écouter Radio Bouznika en direct sur mobile ou ordinateur ?',
    answer:
      'Cliquez simplement sur le bouton « Lancer le direct » en haut de cette page. Le lecteur audio fonctionne nativement dans tous les navigateurs modernes sur smartphone (iOS et Android), tablette et ordinateur, sans application supplémentaire à installer.',
  },
  {
    question: 'Quels sujets sont abordés sur Radio Bouznika ?',
    answer:
      'Radio Bouznika diffuse 24h/24 et 7j/7 des programmes dédiés à l’information locale, l’actualité de la région de Casablanca-Settat, le sport (football, surf, disciplines locales), la culture et tous les événements de la ville de Bouznika.',
  },
  {
    question: 'Où est basée la station Radio Bouznika ?',
    answer:
      'Radio Bouznika est ancrée à Bouznika, station balnéaire et pôle dynamique situé entre Casablanca et Rabat, au cœur du littoral atlantique marocain.',
  },
  {
    question: 'Comment partager un événement ou contacter la rédaction ?',
    answer:
      'Utilisez le formulaire de contact et d’annonce d’événements en bas de page pour transmettre vos communiqués, résultats sportifs, événements associatifs ou dédicaces à notre équipe.',
  },
];
