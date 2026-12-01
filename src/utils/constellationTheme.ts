import { MomentCategory } from '../types/moment';

export interface CategoryVisualTheme {
  colorHex: string;
  glowRgba: string;
  badgeClasses: string;
  dotStyle: {
    backgroundColor: string;
    boxShadow: string;
  };
}

export const CATEGORY_THEMES: Record<MomentCategory, CategoryVisualTheme> = {
  'Quiet Joy': {
    colorHex: '#35E5FF',
    glowRgba: 'rgba(53, 229, 255, 0.35)',
    badgeClasses: 'border-[#35E5FF]/35 bg-[#35E5FF]/10 text-[#9CF2FF]',
    dotStyle: {
      backgroundColor: '#35E5FF',
      boxShadow: '0 0 12px rgba(53, 229, 255, 0.75)',
    },
  },
  Gratitude: {
    colorHex: '#FFD778',
    glowRgba: 'rgba(255, 215, 120, 0.35)',
    badgeClasses: 'border-[#FFD778]/35 bg-[#FFD778]/10 text-[#FFE8B0]',
    dotStyle: {
      backgroundColor: '#FFD778',
      boxShadow: '0 0 12px rgba(255, 215, 120, 0.75)',
    },
  },
  Milestones: {
    colorHex: '#8247FF',
    glowRgba: 'rgba(130, 71, 255, 0.38)',
    badgeClasses: 'border-[#8247FF]/45 bg-[#8247FF]/15 text-[#CBB2FF]',
    dotStyle: {
      backgroundColor: '#8247FF',
      boxShadow: '0 0 12px rgba(130, 71, 255, 0.85)',
    },
  },
  Connection: {
    colorHex: '#FF65C7',
    glowRgba: 'rgba(255, 101, 199, 0.35)',
    badgeClasses: 'border-[#FF65C7]/35 bg-[#FF65C7]/10 text-[#FFB5E3]',
    dotStyle: {
      backgroundColor: '#FF65C7',
      boxShadow: '0 0 12px rgba(255, 101, 199, 0.75)',
    },
  },
};
