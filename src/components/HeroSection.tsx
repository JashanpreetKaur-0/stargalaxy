import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { LiquidGlassButton } from './LiquidGlassButton';
import { ShootingStars } from './ShootingStars';

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4';

interface HeroSectionProps {
  onShareMoment: () => void;
}

const FADE_RISE_EASE = [0.22, 1, 0.36, 1] as const;

const FALLBACK_COLORS = ['#FFFFFF', '#35E5FF', '#3478FF', '#8247FF', '#FF65C7', '#FFD778'];

export const HeroSection: React.FC<HeroSectionProps> = ({ onShareMoment }) => {
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const fallbackCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!videoFailed && videoLoaded) return;

    const canvas = fallbackCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 110 }, (_, idx) => ({
      x: ((idx * 97) % 100) / 100,
      y: ((idx * 53 + 17) % 100) / 100,
      size: idx % 7 === 0 ? 2 : idx % 3 === 0 ? 1.3 : 0.9,
      baseAlpha: 0.3 + (idx % 5) * 0.14,
      phase: idx * 0.7,
      color: FALLBACK_COLORS[idx % FALLBACK_COLORS.length],
    }));

    const draw = (time: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        const twinkle = shouldReduceMotion
          ? 0
          : Math.sin(time * 0.0012 + star.phase) * 0.18;
        const alpha = Math.max(0.14, Math.min(0.92, star.baseAlpha + twinkle));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!shouldReduceMotion) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    if (shouldReduceMotion) {
      draw(0);
    } else {
      animationFrameId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [videoFailed, videoLoaded, shouldReduceMotion]);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center bg-[#07152F]"
    >
      {/* Graceful fallback starfield behind video or when video fails */}
      {(videoFailed || !videoLoaded) && (
        <canvas
          ref={fallbackCanvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        />
      )}

      {/* Full-viewport background video */}
      {!videoFailed && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoLoaded(true)}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        >
          <source
            src={HERO_VIDEO_URL}
            type="video/mp4"
            onError={() => setVideoFailed(true)}
          />
        </video>
      )}

      {/* Lightweight animated shooting stars */}
      <ShootingStars className="absolute inset-0 z-[1] opacity-85" />

      {/* Minimal cinematic content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 pt-28 pb-32 sm:pt-32 sm:pb-36 text-center">
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: FADE_RISE_EASE }}
          className="font-display font-normal text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.03] tracking-tight text-white hero-text-shadow"
        >
          Where <em className="italic text-[#9CF2FF]">little moments</em> become{' '}
          <em className="italic text-gold-gradient">stars.</em>
        </motion.h1>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: FADE_RISE_EASE }}
        >
          <p className="mt-6 sm:mt-7 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-white/90 font-normal hero-text-shadow">
            Share your happiest moments with the world. Every story becomes a shooting star in a
            universe filled with memories, positivity and human connections.
          </p>

          <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <LiquidGlassButton
              as="a"
              href="#explore-sky"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>Explore the Sky</span>
              <ArrowDownRight className="w-4 h-4 text-[#35E5FF]" />
            </LiquidGlassButton>

            <LiquidGlassButton
              variant="secondary"
              size="lg"
              onClick={onShareMoment}
              className="w-full sm:w-auto"
            >
              <Sparkles className="w-4 h-4 text-[#FFD778]" />
              <span>Share Your Moment</span>
            </LiquidGlassButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
