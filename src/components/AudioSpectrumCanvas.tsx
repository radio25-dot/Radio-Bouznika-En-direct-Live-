import { useEffect, useRef } from 'react';
import type { PlayerStatus } from '../hooks/useRadioPlayer';

interface AudioSpectrumCanvasProps {
  status: PlayerStatus;
  volume: number;
  isMuted: boolean;
}

export function AudioSpectrumCanvas({
  status,
  volume,
  isMuted,
}: AudioSpectrumCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationId = 0;
    let phase = 0;
    const barCount = 36;
    const heights = new Array<number>(barCount).fill(0.14);

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const effectiveGain = isMuted ? 0.18 : Math.max(0.25, volume);
      const isPlaying = status === 'playing';
      const isConnecting = status === 'connecting';

      if (isPlaying && !prefersReducedMotion) {
        phase += 0.085;
      } else if (isConnecting && !prefersReducedMotion) {
        phase += 0.045;
      }

      const gap = 4;
      const barWidth = Math.max(2, (width - gap * (barCount - 1)) / barCount);

      for (let i = 0; i < barCount; i++) {
        const norm = i / (barCount - 1);
        const envelope = Math.sin(norm * Math.PI); // Bell curve profile

        let target = 0.14;
        if (isPlaying) {
          if (prefersReducedMotion) {
            target = 0.3 + envelope * 0.42 * effectiveGain;
          } else {
            const waveA = Math.sin(phase * 1.4 + i * 0.45) * 0.5 + 0.5;
            const waveB = Math.cos(phase * 2.1 - i * 0.28) * 0.5 + 0.5;
            const waveC = Math.sin(phase * 0.75 + i * 0.9) * 0.5 + 0.5;
            target = (0.16 + (waveA * 0.45 + waveB * 0.35 + waveC * 0.2) * 0.78 * envelope) * effectiveGain;
          }
        } else if (isConnecting) {
          const pulse = Math.sin(phase * 1.8 - i * 0.25) * 0.5 + 0.5;
          target = 0.12 + pulse * 0.24 * envelope;
        } else {
          target = 0.12 + envelope * 0.08;
        }

        heights[i] += (target - heights[i]) * 0.22;
        const barHeight = Math.max(4, heights[i] * height);
        const x = i * (barWidth + gap);
        const y = (height - barHeight) / 2;

        if (isPlaying) {
          ctx.fillStyle = i % 5 === 0 ? '#38BDF8' : 'rgba(226, 232, 240, 0.85)';
        } else if (isConnecting) {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.72)';
        } else {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
        }

        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, barWidth / 2);
        ctx.fill();
      }

      ctx.restore();

      if ((isPlaying || isConnecting) && !prefersReducedMotion) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, [status, volume, isMuted]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-14 w-full"
    />
  );
}
