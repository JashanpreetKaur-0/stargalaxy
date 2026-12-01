import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react';
import { MomentCategory, StarMoment } from '../types/moment';
import { CATEGORY_THEMES } from '../utils/constellationTheme';
import { LiquidGlassButton } from './LiquidGlassButton';
import { ShootingStars } from './ShootingStars';
import { Starfield3D } from './Starfield3D';

interface ExploreSkySectionProps {
  moments: StarMoment[];
  likedIds: Set<string>;
  onToggleStarlight: (id: string) => void;
  onShareMoment: () => void;
  onSelectMoment: (moment: StarMoment) => void;
}

const CATEGORIES: Array<'All' | MomentCategory> = [
  'All',
  'Gratitude',
  'Milestones',
  'Quiet Joy',
  'Connection',
];

export const ExploreSkySection: React.FC<ExploreSkySectionProps> = ({
  moments,
  likedIds,
  onToggleStarlight,
  onShareMoment,
  onSelectMoment,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MomentCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(moments[0]?.id ?? '');
  const shouldReduceMotion = useReducedMotion();

  const filteredMoments = useMemo(() => {
    if (selectedCategory === 'All') return moments;
    return moments.filter((m) => m.category === selectedCategory);
  }, [moments, selectedCategory]);

  const activeMoment = useMemo(() => {
    return (
      filteredMoments.find((m) => m.id === selectedId) ??
      filteredMoments[0] ??
      moments[0]
    );
  }, [filteredMoments, selectedId, moments]);

  const constellationSegments = useMemo(() => {
    const segments: Array<{ from: StarMoment; to: StarMoment }> = [];
    for (let i = 0; i < filteredMoments.length - 1; i += 1) {
      segments.push({ from: filteredMoments[i], to: filteredMoments[i + 1] });
    }
    return segments;
  }, [filteredMoments]);

  const activeTheme = activeMoment ? CATEGORY_THEMES[activeMoment.category] : null;

  return (
    <section
      id="explore-sky"
      className="relative py-24 sm:py-32 px-6 sm:px-8 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#35E5FF] mb-3">
              Interactive Constellation
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
              Explore the <em className="italic text-cosmic-gradient">living sky.</em>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter moments by constellation"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const catTheme = category === 'All' ? null : CATEGORY_THEMES[category];
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm transition-all duration-200 border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF] ${
                    active
                      ? 'bg-white text-[#07152F] border-white font-medium shadow-[0_0_20px_-4px_rgba(53,229,255,0.5)]'
                      : 'bg-[#0B1C3D]/60 text-white/80 border-white/15 hover:text-white hover:border-white/35'
                  }`}
                >
                  {catTheme && !active && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: catTheme.colorHex }}
                    />
                  )}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Star Map */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[460px] rounded-2xl bg-[#051024] border border-white/15 overflow-hidden shadow-[0_24px_60px_-24px_rgba(52,120,255,0.4)]">
            <Starfield3D className="absolute inset-0 opacity-80" />
            <ShootingStars className="absolute inset-0 opacity-75" />

            {/* Subtle coordinate hairlines */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-15"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(53,229,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(130,71,255,0.14) 1px, transparent 1px)',
                backgroundSize: '84px 84px',
              }}
            />

            {/* Constellation lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="constellation-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(53, 229, 255, 0.36)" />
                  <stop offset="50%" stopColor="rgba(130, 71, 255, 0.32)" />
                  <stop offset="100%" stopColor="rgba(255, 101, 199, 0.32)" />
                </linearGradient>
              </defs>
              {constellationSegments.map(({ from, to }) => (
                <line
                  key={`${from.id}-${to.id}`}
                  x1={from.coords.x}
                  y1={from.coords.y}
                  x2={to.coords.x}
                  y2={to.coords.y}
                  stroke="url(#constellation-line-grad)"
                  strokeWidth="0.3"
                  strokeDasharray="0.9 0.9"
                />
              ))}
            </svg>

            {/* Plotted Stars */}
            {filteredMoments.map((moment) => {
              const isSelected = activeMoment?.id === moment.id;
              const dotSize = moment.magnitude === 3 ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5';
              const theme = CATEGORY_THEMES[moment.category];

              return (
                <button
                  key={moment.id}
                  type="button"
                  onClick={() => setSelectedId(moment.id)}
                  aria-label={`Read moment: ${moment.title} by ${moment.author}`}
                  style={{ left: `${moment.coords.x}%`, top: `${moment.coords.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 p-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF] rounded-full"
                >
                  <span
                    className={`relative flex items-center justify-center rounded-full transition-transform duration-300 ${
                      isSelected ? 'scale-125' : 'group-hover:scale-125'
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute w-8 h-8 rounded-full border"
                        style={{
                          borderColor: theme.colorHex,
                          boxShadow: `0 0 16px ${theme.glowRgba}`,
                        }}
                      />
                    )}
                    <span
                      className={`block rounded-full ${dotSize} ${
                        isSelected ? 'opacity-100' : 'opacity-85 group-hover:opacity-100'
                      }`}
                      style={theme.dotStyle}
                    />
                  </span>
                  <span className="sr-only">{moment.title}</span>
                </button>
              );
            })}

            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white/65 pointer-events-none">
              <span>{filteredMoments.length} stars visible tonight</span>
              <span>Select any star to read</span>
            </div>
          </div>

          {/* Selected Moment Reader */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#0B1C3D]/70 backdrop-blur-xl border border-white/15 p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(130,71,255,0.28)]">
            {activeMoment && activeTheme ? (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMoment.id}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: shouldReduceMotion ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col h-full justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border ${activeTheme.badgeClasses}`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: activeTheme.colorHex }}
                        />
                        <span>{activeMoment.category}</span>
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {activeMoment.timestamp}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-normal text-white leading-snug">
                      {activeMoment.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/85">
                      “{activeMoment.story}”
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-white">{activeMoment.author}</p>
                      <p className="text-xs text-muted-foreground inline-flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#35E5FF]" />
                        <span>{activeMoment.location}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleStarlight(activeMoment.id)}
                        className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm border transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF] ${
                          likedIds.has(activeMoment.id)
                            ? 'bg-white text-[#07152F] border-white font-medium shadow-[0_0_18px_-4px_rgba(255,215,120,0.6)]'
                            : 'bg-white/[0.06] text-white/90 border-white/15 hover:bg-white/[0.12]'
                        }`}
                      >
                        <Sparkles
                          className={`w-3.5 h-3.5 ${
                            likedIds.has(activeMoment.id) ? 'text-[#8247FF]' : 'text-[#FFD778]'
                          }`}
                        />
                        <span>
                          {likedIds.has(activeMoment.id) ? 'Starlight Sent' : 'Send Starlight'}
                        </span>
                        <span className="opacity-75">· {activeMoment.starlightCount}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectMoment(activeMoment)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm border border-[#35E5FF]/30 bg-[#35E5FF]/10 text-[#9CF2FF] hover:bg-[#35E5FF]/20 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF]"
                      >
                        <span>Story Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <p className="text-muted-foreground text-sm mb-4">
                  No stars in this constellation yet.
                </p>
                <LiquidGlassButton size="sm" onClick={onShareMoment}>
                  Add the First Star
                </LiquidGlassButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
