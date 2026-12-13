import { useCallback, useEffect, useRef, useState } from 'react';
import { getCurrentProgram, STATION_IMAGES, STREAM_URL } from '../data/radioData';

export type PlayerStatus = 'idle' | 'connecting' | 'playing' | 'paused' | 'error';

const VOLUME_STORAGE_KEY = 'radio_bouznika_volume';
const STALE_BUFFER_MS = 45_000;

export function useRadioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastBufferedAtRef = useRef<number>(0);
  const pausedAtRef = useRef<number | null>(null);
  const wantsPlayRef = useRef<boolean>(false);

  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const [volume, setVolumeState] = useState<number>(() => {
    if (typeof window === 'undefined') return 0.85;
    const saved = window.localStorage.getItem(VOLUME_STORAGE_KEY);
    const parsed = saved ? Number.parseFloat(saved) : 0.85;
    return Number.isFinite(parsed) && parsed >= 0 && parsed <= 1 ? parsed : 0.85;
  });

  const [isMuted, setIsMuted] = useState(false);
  const [sleepMinutes, setSleepMinutes] = useState<number | null>(null);
  const [sleepRemainingSeconds, setSleepRemainingSeconds] = useState<number | null>(null);

  // Pre-connect and pre-buffer initial frames silently on mount so clicking Play starts immediately
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.volume = volume;
    audio.muted = isMuted;
    audio.src = STREAM_URL;
    audio.load();
    lastBufferedAtRef.current = Date.now();
    audioRef.current = audio;

    const handleWaiting = () => {
      if (!wantsPlayRef.current) return;
      setStatus((prev) => (prev === 'idle' || prev === 'paused' ? prev : 'connecting'));
    };

    const handlePlaying = () => {
      wantsPlayRef.current = true;
      setStatus('playing');
      setErrorMessage(null);
    };

    const handlePause = () => {
      if (!wantsPlayRef.current) {
        setStatus((prev) => (prev === 'error' || prev === 'idle' ? prev : 'paused'));
      }
    };

    const handleStalled = () => {
      if (!wantsPlayRef.current) return;
      setStatus((prev) => (prev === 'playing' ? 'connecting' : prev));
    };

    const handleError = () => {
      // Only surface error UI if user actively attempted to play
      if (!wantsPlayRef.current) return;
      wantsPlayRef.current = false;
      setStatus('error');
      setErrorMessage(
        'Connexion au flux audio momentanément interrompue. Appuyez sur Réessayer pour relancer le direct.'
      );
    };

    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('stalled', handleStalled);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('stalled', handleStalled);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep pre-buffer fresh near the live edge while user hasn't started playing yet
  useEffect(() => {
    if (status !== 'idle') return;
    const refreshId = window.setInterval(() => {
      const audio = audioRef.current;
      if (!audio || wantsPlayRef.current) return;
      audio.src = STREAM_URL;
      audio.load();
      lastBufferedAtRef.current = Date.now();
    }, STALE_BUFFER_MS);

    return () => window.clearInterval(refreshId);
  }, [status]);

  // Sync volume & mute state
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
    audioRef.current.muted = isMuted;
    try {
      window.localStorage.setItem(VOLUME_STORAGE_KEY, String(volume));
    } catch {
      // Ignore storage quota errors
    }
  }, [volume, isMuted]);

  // Warm up stream on pointer hover / touchstart if paused for a while
  const warmUpStream = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || wantsPlayRef.current) return;

    const pausedDuration = pausedAtRef.current ? Date.now() - pausedAtRef.current : 0;
    const needsRefresh =
      !audio.src ||
      audio.error !== null ||
      (status === 'paused' && pausedDuration > 20_000);

    if (needsRefresh) {
      audio.src = STREAM_URL;
      audio.preload = 'auto';
      audio.load();
      lastBufferedAtRef.current = Date.now();
      pausedAtRef.current = null;
    }
  }, [status]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    setHasInteracted(true);
    setErrorMessage(null);
    wantsPlayRef.current = true;

    const pausedDuration = pausedAtRef.current ? Date.now() - pausedAtRef.current : 0;
    const hasWarmBuffer =
      Boolean(audio.src) &&
      audio.error === null &&
      audio.readyState >= 2 &&
      pausedDuration <= STALE_BUFFER_MS;

    // Show immediate responsive state: if buffer is already warm, start without calling audio.load()
    if (hasWarmBuffer) {
      setStatus('playing');
    } else {
      setStatus('connecting');
      if (!audio.src || audio.error !== null || pausedDuration > STALE_BUFFER_MS) {
        audio.src = STREAM_URL;
        audio.preload = 'auto';
        audio.load();
        lastBufferedAtRef.current = Date.now();
      }
    }

    pausedAtRef.current = null;

    try {
      await audio.play();
      setStatus('playing');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      wantsPlayRef.current = false;
      setStatus('error');
      setErrorMessage(
        'Impossible de démarrer la lecture. Vérifiez votre connexion internet et réessayez.'
      );
    }
  }, []);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    wantsPlayRef.current = false;
    pausedAtRef.current = Date.now();
    audio.pause();
    setStatus('paused');
  }, []);

  const togglePlay = useCallback(() => {
    if (status === 'playing' || status === 'connecting') {
      pause();
    } else {
      void play();
    }
  }, [status, play, pause]);

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = Math.min(1, Math.max(0, nextVolume));
    setVolumeState(clamped);
    if (clamped > 0) {
      setIsMuted(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const configureSleepTimer = useCallback((minutes: number | null) => {
    setSleepMinutes(minutes);
    setSleepRemainingSeconds(minutes ? minutes * 60 : null);
  }, []);

  // Sleep timer countdown
  useEffect(() => {
    if (sleepRemainingSeconds === null) return;
    if (sleepRemainingSeconds <= 0) {
      pause();
      setSleepMinutes(null);
      setSleepRemainingSeconds(null);
      return;
    }

    const timer = window.setInterval(() => {
      setSleepRemainingSeconds((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [sleepRemainingSeconds, pause]);

  // Media Session API for mobile lock-screens, tablets, and desktop OS media controls
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;

    const currentShow = getCurrentProgram();
    const absoluteArtwork = `${window.location.origin}${STATION_IMAGES.studioCover}`;

    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentShow.title,
      artist: 'Radio Bouznika — En direct 24h/24',
      album: 'Bouznika, Maroc',
      artwork: [
        { src: absoluteArtwork, sizes: '512x512', type: 'image/jpeg' },
      ],
    });

    navigator.mediaSession.playbackState =
      status === 'playing' ? 'playing' : status === 'paused' ? 'paused' : 'none';

    navigator.mediaSession.setActionHandler('play', () => {
      void play();
    });
    navigator.mediaSession.setActionHandler('pause', () => {
      pause();
    });
    navigator.mediaSession.setActionHandler('stop', () => {
      pause();
    });

    return () => {
      navigator.mediaSession.setActionHandler('play', null);
      navigator.mediaSession.setActionHandler('pause', null);
      navigator.mediaSession.setActionHandler('stop', null);
    };
  }, [status, play, pause]);

  return {
    status,
    errorMessage,
    hasInteracted,
    volume,
    isMuted,
    sleepMinutes,
    sleepRemainingSeconds,
    play,
    pause,
    togglePlay,
    warmUpStream,
    setVolume,
    toggleMute,
    configureSleepTimer,
  };
}
