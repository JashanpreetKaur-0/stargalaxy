import React, { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface StarPoint {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
  twinkleDuration: number;
  twinkleDelay: number;
  layer: 0 | 1 | 2;
}

const STAR_COLORS = [
  '#FFFFFF',
  '#35E5FF',
  '#3478FF',
  '#8247FF',
  '#FF65C7',
  '#FFD778',
  '#FFFFFF',
];

const LAYER_CONFIGS = [
  { depthFactor: 0.35, driftDuration: 34, baseOpacity: 0.55, scale: 0.85 },
  { depthFactor: 0.7, driftDuration: 26, baseOpacity: 0.78, scale: 1 },
  { depthFactor: 1.15, driftDuration: 20, baseOpacity: 0.95, scale: 1.12 },
] as const;

export const Starfield3D: React.FC<{ className?: string }> = ({ className = '' }) => {
  const shouldReduceMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    let rafId = 0;
    const handleMouseMove = (event: MouseEvent) => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const nx = (event.clientX / window.innerWidth - 0.5) * 2;
        const ny = (event.clientY / window.innerHeight - 0.5) * 2;
        setParallax({ x: nx, y: ny });
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  const layers = useMemo(() => {
    const grouped: [StarPoint[], StarPoint[], StarPoint[]] = [[], [], []];
    for (let i = 0; i < 48; i += 1) {
      const layer = (i % 3) as 0 | 1 | 2;
      const point: StarPoint = {
        id: `s3d-${i}`,
        x: ((i * 73 + 11) % 94) + 3,
        y: ((i * 47 + 19) % 92) + 4,
        size: layer === 2 ? (i % 4 === 0 ? 3 : 2.2) : layer === 1 ? 1.8 : 1.2,
        color: STAR_COLORS[i % STAR_COLORS.length],
        twinkleDuration: 3.4 + (i % 5) * 0.9,
        twinkleDelay: (i % 7) * 0.6,
        layer,
      };
      grouped[layer].push(point);
    }
    return grouped;
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${className}`}
      style={{ perspective: '900px' }}
    >
      {layers.map((stars, layerIdx) => {
        const cfg = LAYER_CONFIGS[layerIdx];
        const offsetX = shouldReduceMotion ? 0 : parallax.x * 16 * cfg.depthFactor;
        const offsetY = shouldReduceMotion ? 0 : parallax.y * 12 * cfg.depthFactor;

        return (
          <div
            key={layerIdx}
            className="absolute inset-0 transition-transform duration-500 ease-out"
            style={{
              opacity: cfg.baseOpacity,
              transform: `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${cfg.scale})`,
            }}
          >
            <div
              className="absolute inset-0 animate-star-layer"
              style={
                {
                  '--drift-duration': `${cfg.driftDuration}s`,
                } as React.CSSProperties
              }
            >
              {stars.map((star) => (
                <span
                  key={star.id}
                  className="absolute rounded-full animate-star-twinkle"
                  style={
                    {
                      left: `${star.x}%`,
                      top: `${star.y}%`,
                      width: `${star.size}px`,
                      height: `${star.size}px`,
                      backgroundColor: star.color,
                      boxShadow: `0 0 ${star.size * 3.5}px ${star.color}`,
                      '--twinkle-duration': `${star.twinkleDuration}s`,
                      '--twinkle-delay': `${star.twinkleDelay}s`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
