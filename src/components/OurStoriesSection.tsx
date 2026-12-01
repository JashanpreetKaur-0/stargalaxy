import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin, MessageSquareHeart, Search, Sparkles } from 'lucide-react';
import { MomentCategory, StarMoment } from '../types/moment';
import { CATEGORY_THEMES } from '../utils/constellationTheme';
import { TiltCard3D } from './TiltCard3D';

interface OurStoriesSectionProps {
  moments: StarMoment[];
  likedIds: Set<string>;
  onToggleStarlight: (id: string) => void;
  onSelectMoment: (moment: StarMoment) => void;
}

const CATEGORIES: Array<'All' | MomentCategory> = [
  'All',
  'Quiet Joy',
  'Gratitude',
  'Milestones',
  'Connection',
];

export const OurStoriesSection: React.FC<OurStoriesSectionProps> = ({
  moments,
  likedIds,
  onToggleStarlight,
  onSelectMoment,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | MomentCategory>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'starlight'>('newest');
  const shouldReduceMotion = useReducedMotion();

  const filteredMoments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = moments.filter((m) => {
      const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        m.title.toLowerCase().includes(query) ||
        m.story.toLowerCase().includes(query) ||
        m.author.toLowerCase().includes(query) ||
        m.location.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'starlight') {
      return [...filtered].sort((a, b) => b.starlightCount - a.starlightCount);
    }

    return filtered;
  }, [moments, searchQuery, selectedCategory, sortBy]);

  return (
    <section
      id="our-stories"
      className="relative z-10 py-24 sm:py-32 px-6 sm:px-8 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#FF65C7] mb-3">
              Our Stories
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
              Small joys, written in <em className="italic text-gold-gradient">starlight.</em>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
              Every entry in Starspace is a real human moment—unhurried, honest, and luminous
              enough to brighten someone else’s night.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-[#35E5FF]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stories or cities..."
                aria-label="Search stories"
                className="w-full sm:w-64 rounded-full bg-[#0B1C3D]/70 border border-white/15 pl-10 pr-4 py-2 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#35E5FF]/70 transition-colors"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'starlight')}
              aria-label="Sort stories"
              className="rounded-full bg-[#0B1C3D] border border-white/15 px-4 py-2 text-sm text-white focus:outline-none focus:border-[#35E5FF]/70"
            >
              <option value="newest">Newest First</option>
              <option value="starlight">Most Starlight</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const theme = category === 'All' ? null : CATEGORY_THEMES[category];
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm border transition-all ${
                  active
                    ? 'bg-white text-[#07152F] border-white font-medium shadow-[0_0_18px_-4px_rgba(130,71,255,0.55)]'
                    : 'bg-[#0B1C3D]/60 text-white/80 border-white/15 hover:text-white hover:border-white/35'
                }`}
              >
                {theme && !active && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: theme.colorHex }}
                  />
                )}
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        {filteredMoments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMoments.map((moment, index) => {
              const isLiked = likedIds.has(moment.id);
              const reflectionCount = moment.reflections?.length ?? 0;
              const theme = CATEGORY_THEMES[moment.category];

              return (
                <motion.div
                  key={moment.id}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: shouldReduceMotion ? 0 : Math.min(index * 0.06, 0.3),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard3D
                    accentGlow={theme.glowRgba}
                    className="h-full flex flex-col justify-between rounded-2xl bg-[#0B1C3D]/65 backdrop-blur-md border border-white/15 p-6 sm:p-7 hover:border-white/30"
                  >
                    <article className="h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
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

                        <p className="mt-3 text-sm leading-relaxed text-white/80">{moment.story}</p>
                      </div>

                      <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">{moment.author}</p>
                          <p className="text-xs text-muted-foreground inline-flex items-center gap-1 truncate max-w-full">
                            <MapPin className="w-3 h-3 shrink-0 text-[#35E5FF]" />
                            <span className="truncate">{moment.location}</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {reflectionCount > 0 && (
                            <button
                              type="button"
                              onClick={() => onSelectMoment(moment)}
                              aria-label={`${reflectionCount} reflections on ${moment.title}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs border border-white/15 bg-white/[0.04] text-white/80 hover:text-white transition-colors"
                            >
                              <MessageSquareHeart className="w-3 h-3 text-[#FF65C7]" />
                              <span>{reflectionCount}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => onToggleStarlight(moment.id)}
                            aria-pressed={isLiked}
                            aria-label={`Send starlight to ${moment.title}`}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF] ${
                              isLiked
                                ? 'bg-white text-[#07152F] border-white font-medium'
                                : 'bg-white/[0.05] text-white/85 border-white/15 hover:bg-white/[0.12]'
                            }`}
                          >
                            <Sparkles
                              className={`w-3 h-3 ${isLiked ? 'text-[#8247FF]' : 'text-[#FFD778]'}`}
                            />
                            <span>{moment.starlightCount}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onSelectMoment(moment)}
                            aria-label={`Read details for ${moment.title}`}
                            className="p-1.5 rounded-full border border-[#35E5FF]/30 bg-[#35E5FF]/10 text-[#9CF2FF] hover:bg-[#35E5FF]/20 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF]"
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
          <div className="rounded-2xl bg-[#0B1C3D]/60 border border-white/15 p-10 text-center">
            <p className="text-sm text-white/80">
              No stories match “{searchQuery}” in this constellation.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-4 py-2 rounded-full text-xs border border-[#35E5FF]/35 text-[#9CF2FF] hover:bg-[#35E5FF]/15 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
