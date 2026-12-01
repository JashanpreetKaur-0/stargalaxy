import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LiquidGlassButton } from './LiquidGlassButton';
import { TiltCard3D } from './TiltCard3D';

interface AboutSectionProps {
  onBeginJourney: () => void;
}

const PILLARS = [
  {
    number: '01',
    accentColor: '#35E5FF',
    glowRgba: 'rgba(53, 229, 255, 0.28)',
    title: 'A Quiet Sanctuary',
    description:
      'No algorithms chasing outrage, no endless feeds. Just unhurried fragments of human warmth suspended in a dark, peaceful sky.',
  },
  {
    number: '02',
    accentColor: '#8247FF',
    glowRgba: 'rgba(130, 71, 255, 0.28)',
    title: 'Every Joy Counts',
    description:
      'A clear morning, an unexpected kindness, a long-awaited milestone—moments do not need to be grand to deserve a place among the stars.',
  },
  {
    number: '03',
    accentColor: '#FF65C7',
    glowRgba: 'rgba(255, 101, 199, 0.28)',
    title: 'Shared Across Horizons',
    description:
      'When you send starlight to another story, someone miles away knows their happiness reached another heart.',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onBeginJourney }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 py-24 sm:py-32 px-6 sm:px-8 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[#35E5FF] mb-3">
              About Starspace
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
              Built for the moments we wish to <em className="italic text-gold-gradient">keep.</em>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-white/80 leading-relaxed">
              Most days pass quickly, and the quiet wonders that make life meaningful are often the
              first to fade. Starspace turns fleeting joy into a shared night sky you can return to
              whenever you need light.
            </p>
            <div className="mt-8">
              <LiquidGlassButton size="md" variant="primary" onClick={onBeginJourney}>
                Begin Journey
              </LiquidGlassButton>
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard3D
                  accentGlow={pillar.glowRgba}
                  className="rounded-2xl bg-[#0B1C3D]/65 backdrop-blur-md border border-white/15 p-6 sm:p-7 hover:border-white/30"
                >
                  <div className="flex flex-col lg:flex-row lg:items-baseline gap-2 lg:gap-6">
                    <span
                      className="text-xs font-medium tracking-[0.2em]"
                      style={{ color: pillar.accentColor }}
                    >
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-normal text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/80">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
