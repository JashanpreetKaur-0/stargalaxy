import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin, Pencil, Sparkles, Trash2 } from 'lucide-react';
import { DataSourceInfo, StarMoment } from '../types/moment';
import { CATEGORY_THEMES } from '../utils/constellationTheme';
import { LiquidGlassButton } from './LiquidGlassButton';
import { TiltCard3D } from './TiltCard3D';

interface MyMomentsSectionProps {
  moments: StarMoment[];
  likedIds: Set<string>;
  dataSourceInfo: DataSourceInfo;
  onCreateMoment: () => void;
  onSelectMoment: (moment: StarMoment) => void;
  onEditMoment: (moment: StarMoment) => void;
  onDeleteMoment: (id: string) => Promise<void>;
  onToggleStarlight: (id: string) => void;
}

type MyMomentsTab = 'created' | 'saved';

export const MyMomentsSection: React.FC<MyMomentsSectionProps> = ({
  moments,
  likedIds,
  dataSourceInfo,
  onCreateMoment,
  onSelectMoment,
  onEditMoment,
  onDeleteMoment,
  onToggleStarlight,
}) => {
  const [activeTab, setActiveTab] = useState<MyMomentsTab>('created');
  const shouldReduceMotion = useReducedMotion();

  const createdMoments = useMemo(() => moments.filter((m) => m.isUserCreated), [moments]);
  const savedMoments = useMemo(() => moments.filter((m) => likedIds.has(m.id)), [moments, likedIds]);
  const totalStarlightReceived = useMemo(
    () => createdMoments.reduce((sum, m) => sum + m.starlightCount, 0),
    [createdMoments]
  );

  const displayedMoments = activeTab === 'created' ? createdMoments : savedMoments;

  return (
    <section
      id="my-moments"
      className="relative z-10 py-24 sm:py-32 px-6 sm:px-8 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#8247FF] mb-3">
              My Moments
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
              Your personal <em className="italic text-cosmic-gradient">constellation.</em>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-2xl">
              Revisit the moments you launched into the sky and the stories you sent starlight to.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LiquidGlassButton size="sm" variant="primary" onClick={onCreateMoment}>
              <Sparkles className="w-3.5 h-3.5 text-[#FFD778]" />
              <span>Create Moment</span>
            </LiquidGlassButton>
          </div>
        </div>

        {/* Summary strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="rounded-2xl bg-[#0B1C3D]/65 border border-[#35E5FF]/25 px-6 py-5">
            <p className="text-xs uppercase tracking-[0.16em] text-[#9CF2FF]">
              Launched by You
            </p>
            <p className="mt-1 font-display text-3xl text-white">{createdMoments.length}</p>
          </div>
          <div className="rounded-2xl bg-[#0B1C3D]/65 border border-[#FFD778]/25 px-6 py-5">
            <p className="text-xs uppercase tracking-[0.16em] text-[#FFE8B0]">
              Starlight Received
            </p>
            <p className="mt-1 font-display text-3xl text-white">{totalStarlightReceived}</p>
          </div>
          <div className="rounded-2xl bg-[#0B1C3D]/65 border border-[#FF65C7]/25 px-6 py-5">
            <p className="text-xs uppercase tracking-[0.16em] text-[#FFB5E3]">
              Saved with Starlight
            </p>
            <p className="mt-1 font-display text-3xl text-white">{savedMoments.length}</p>
          </div>
        </div>

        {/* Tabs & Preview indicator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div role="tablist" aria-label="My Moments collections" className="flex gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'created'}
              onClick={() => setActiveTab('created')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm border transition-colors ${
                activeTab === 'created'
                  ? 'bg-white text-[#07152F] border-white font-medium'
                  : 'bg-[#0B1C3D]/60 text-white/80 border-white/15 hover:text-white'
              }`}
            >
              Created by Me ({createdMoments.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'saved'}
              onClick={() => setActiveTab('saved')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm border transition-colors ${
                activeTab === 'saved'
                  ? 'bg-white text-[#07152F] border-white font-medium'
                  : 'bg-[#0B1C3D]/60 text-white/80 border-white/15 hover:text-white'
              }`}
            >
              Starlight Saved ({savedMoments.length})
            </button>
          </div>

          <span className="text-xs text-muted-foreground">
            {dataSourceInfo.mode === 'api'
              ? `Connected to API (${dataSourceInfo.apiBaseUrl})`
              : 'Frontend preview · Saved locally in browser storage'}
          </span>
        </div>

        {displayedMoments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedMoments.map((moment, idx) => {
              const theme = CATEGORY_THEMES[moment.category];

              return (
                <motion.div
                  key={moment.id}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.05, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard3D
                    accentGlow={theme.glowRgba}
                    className="h-full flex flex-col justify-between rounded-2xl bg-[#0B1C3D]/70 backdrop-blur-md border border-white/15 p-6 hover:border-white/30"
                  >
                    <article className="h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] border ${theme.badgeClasses}`}
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: theme.colorHex }}
                            />
                            <span>{moment.category}</span>
                          </span>
                          <span className="text-xs text-muted-foreground">{moment.timestamp}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectMoment(moment)}
                          className="text-left group focus-visible:outline-none"
                        >
                          <h3 className="font-display text-2xl sm:text-3xl font-normal text-white leading-snug group-hover:text-[#9CF2FF] transition-colors">
                            {moment.title}
                          </h3>
                        </button>

                        <p className="mt-3 text-sm leading-relaxed text-white/80 line-clamp-3">
                          {moment.story}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground inline-flex items-center gap-1 truncate max-w-full">
                            <MapPin className="w-3 h-3 shrink-0 text-[#35E5FF]" />
                            <span className="truncate">{moment.location}</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {moment.isUserCreated && activeTab === 'created' ? (
                            <>
                              <button
                                type="button"
                                onClick={() => onEditMoment(moment)}
                                aria-label={`Edit ${moment.title}`}
                                className="p-2 rounded-full border border-white/15 bg-white/[0.04] text-white/80 hover:text-white hover:bg-white/[0.1] transition-colors"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteMoment(moment.id)}
                                aria-label={`Remove ${moment.title}`}
                                className="p-2 rounded-full border border-white/15 bg-white/[0.04] text-white/75 hover:text-[#FF65C7] hover:bg-white/[0.1] transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onToggleStarlight(moment.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs bg-white text-[#07152F] font-medium"
                            >
                              <Sparkles className="w-3 h-3 text-[#8247FF]" />
                              <span>{moment.starlightCount}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => onSelectMoment(moment)}
                            aria-label={`Open story details for ${moment.title}`}
                            className="p-2 rounded-full border border-[#35E5FF]/30 bg-[#35E5FF]/10 text-[#9CF2FF] hover:bg-[#35E5FF]/20 transition-colors"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#0B1C3D]/60 border border-white/15 p-10 sm:p-14 text-center">
            <h3 className="font-display text-3xl text-white font-normal">
              {activeTab === 'created'
                ? 'Your sky awaits its first shooting star.'
                : 'No saved stars yet.'}
            </h3>
            <p className="mt-2.5 max-w-md mx-auto text-sm text-white/75">
              {activeTab === 'created'
                ? 'Write down a bright memory, quiet joy, or milestone to place it in your constellation.'
                : 'Send starlight to any story in Explore Sky or Our Stories to keep it close here.'}
            </p>
            <div className="mt-6">
              {activeTab === 'created' ? (
                <LiquidGlassButton size="md" variant="primary" onClick={onCreateMoment}>
                  <Sparkles className="w-4 h-4 text-[#FFD778]" />
                  <span>Share Your First Moment</span>
                </LiquidGlassButton>
              ) : (
                <LiquidGlassButton as="a" href="#our-stories" size="md" variant="secondary">
                  Browse Our Stories
                </LiquidGlassButton>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
