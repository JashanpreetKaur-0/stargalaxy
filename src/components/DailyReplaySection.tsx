import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { StarMoment } from '../types/moment';
import { CATEGORY_THEMES } from '../utils/constellationTheme';
import { LiquidGlassButton } from './LiquidGlassButton';
import { ShootingStars } from './ShootingStars';

interface DailyReplaySectionProps {
  moments: StarMoment[];
  onShareMoment: () => void;
  onSelectMoment: (moment: StarMoment) => void;
}

export const DailyReplaySection: React.FC<DailyReplaySectionProps> = ({
  moments,
  onShareMoment,
  onSelectMoment,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const total = moments.length;
  const safeIndex = total > 0 ? currentIndex % total : 0;
  const currentMoment = moments[safeIndex];

  useEffect(() => {
    if (!isPlaying || total <= 1) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying, total]);

  const handlePrev = () => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const theme = currentMoment ? CATEGORY_THEMES[currentMoment.category] : null;

  return (
    <section
      id="daily-replay"
      className="relative z-10 py-24 sm:py-32 px-6 sm:px-8 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#FFD778] mb-3">
            Daily Replay
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
            Tonight’s quiet <em className="italic text-gold-gradient">meteor shower.</em>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-white/80 leading-relaxed">
            Step through a calm replay of recent moments shared across the globe, one shooting star
            at a time.
          </p>
        </div>

        {currentMoment && theme && (
          <div className="relative overflow-hidden rounded-3xl bg-[#051024]/90 backdrop-blur-xl border border-white/15 p-7 sm:p-12 shadow-[0_28px_70px_-28px_rgba(52,120,255,0.45)]">
            <ShootingStars className="absolute inset-0 opacity-45" />

            {/* Progress bars */}
            <div
              className="relative z-10 grid gap-1.5 mb-10"
              style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
            >
              {moments.map((moment, idx) => (
                <button
                  key={moment.id}
                  type="button"
                  aria-label={`Jump to moment ${idx + 1}: ${moment.title}`}
                  onClick={() => setCurrentIndex(idx)}
                  className="py-2 group focus-visible:outline-none"
                >
                  <span
                    className={`block h-0.5 w-full rounded-full transition-all duration-300 ${
                      idx === safeIndex
                        ? ''
                        : idx < safeIndex
                          ? 'bg-white/45'
                          : 'bg-white/15 group-hover:bg-white/30'
                    }`}
                    style={
                      idx === safeIndex
                        ? {
                            background:
                              'linear-gradient(90deg, #35E5FF 0%, #8247FF 50%, #FF65C7 100%)',
                          }
                        : undefined
                    }
                  />
                </button>
              ))}
            </div>

            <div className="relative z-10 min-h-[210px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMoment.id}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: shouldReduceMotion ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground mb-4">
                    <span className="text-[#35E5FF]">
                      {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={`px-2.5 py-0.5 rounded-full border normal-case tracking-normal ${theme.badgeClasses}`}>
                      {currentMoment.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentMoment.location}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-white leading-tight">
                    {currentMoment.title}
                  </h3>

                  <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/85 max-w-3xl">
                    “{currentMoment.story}”
                  </p>

                  <p className="mt-5 text-sm text-white/70">
                    Shared by <span className="text-white">{currentMoment.author}</span> ·{' '}
                    {currentMoment.timestamp}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative z-10 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous moment"
                  className="p-2.5 rounded-full border border-white/15 bg-white/[0.04] text-white/80 hover:text-white hover:bg-white/[0.1] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause daily replay' : 'Play daily replay'}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.06] text-sm text-white hover:bg-white/[0.12] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF]"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5 text-[#FF65C7]" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-[#35E5FF]" />
                  )}
                  <span>{isPlaying ? 'Pause Replay' : 'Auto Replay'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next moment"
                  className="p-2.5 rounded-full border border-white/15 bg-white/[0.04] text-white/80 hover:text-white hover:bg-white/[0.1] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectMoment(currentMoment)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#35E5FF]/30 bg-[#35E5FF]/10 text-xs sm:text-sm text-[#9CF2FF] hover:bg-[#35E5FF]/20 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF]"
                >
                  <span>Story Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <LiquidGlassButton size="sm" variant="secondary" onClick={onShareMoment}>
                  <Sparkles className="w-3.5 h-3.5 text-[#FFD778]" />
                  <span>Add Your Moment</span>
                </LiquidGlassButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
