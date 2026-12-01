import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Compass,
  MapPin,
  MessageSquareHeart,
  Pencil,
  Share2,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { CreateReflectionInput, StarMoment } from '../types/moment';
import { CATEGORY_THEMES } from '../utils/constellationTheme';
import { LiquidGlassButton } from './LiquidGlassButton';

interface StoryDetailsModalProps {
  moment: StarMoment | null;
  isLiked: boolean;
  onClose: () => void;
  onToggleStarlight: (id: string) => void;
  onAddReflection: (momentId: string, input: CreateReflectionInput) => Promise<void>;
  onEditMoment: (moment: StarMoment) => void;
  onDeleteMoment: (id: string) => Promise<void>;
}

export const StoryDetailsModal: React.FC<StoryDetailsModalProps> = ({
  moment,
  isLiked,
  onClose,
  onToggleStarlight,
  onAddReflection,
  onEditMoment,
  onDeleteMoment,
}) => {
  const [reflectionAuthor, setReflectionAuthor] = useState('');
  const [reflectionMessage, setReflectionMessage] = useState('');
  const [isSubmittingReflection, setIsSubmittingReflection] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setConfirmingDelete(false);
    setCopiedLink(false);
    setReflectionMessage('');
  }, [moment?.id]);

  useEffect(() => {
    if (!moment) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moment, onClose]);

  const handleReflectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!moment || !reflectionMessage.trim() || isSubmittingReflection) return;
    setIsSubmittingReflection(true);
    try {
      await onAddReflection(moment.id, {
        author: reflectionAuthor.trim() || undefined,
        message: reflectionMessage.trim(),
      });
      setReflectionMessage('');
      setReflectionAuthor('');
    } finally {
      setIsSubmittingReflection(false);
    }
  };

  const handleCopyLink = async () => {
    if (!moment) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#moment-${moment.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  const theme = moment ? CATEGORY_THEMES[moment.category] : null;

  return (
    <AnimatePresence>
      {moment && theme && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-details-heading"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#030A18]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#07152F]/95 backdrop-blur-xl border border-white/15 p-6 sm:p-8 shadow-[0_28px_80px_-20px_rgba(130,71,255,0.42)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px opacity-75"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, #35E5FF 28%, #8247FF 55%, #FF65C7 82%, transparent 100%)',
              }}
            />

            {/* Header metadata */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border ${theme.badgeClasses}`}
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: theme.colorHex }}
                  />
                  <span>{moment.category}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Compass className="w-3.5 h-3.5 text-[#35E5FF]" />
                  <span>
                    Sky {moment.coords.x}°N · {moment.coords.y}°E
                  </span>
                </span>
                <span className="text-xs text-muted-foreground">· {moment.timestamp}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close story details"
                className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title & Story */}
            <h2
              id="story-details-heading"
              className="font-display text-3xl sm:text-5xl font-normal text-white leading-tight"
            >
              {moment.title}
            </h2>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/85">
              “{moment.story}”
            </p>

            {/* Author & Actions */}
            <div className="mt-7 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-white">{moment.author}</p>
                <p className="text-xs text-muted-foreground inline-flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#35E5FF]" />
                  <span>{moment.location}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onToggleStarlight(moment.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm border transition-colors ${
                    isLiked
                      ? 'bg-white text-[#07152F] border-white font-medium'
                      : 'bg-[#0B1C3D]/70 text-white/85 border-white/15 hover:bg-white/[0.12]'
                  }`}
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isLiked ? 'text-[#8247FF]' : 'text-[#FFD778]'}`} />
                  <span>{isLiked ? 'Starlight Sent' : 'Send Starlight'}</span>
                  <span className="opacity-75">· {moment.starlightCount}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm border border-[#35E5FF]/30 bg-[#35E5FF]/10 text-[#9CF2FF] hover:bg-[#35E5FF]/20 transition-colors"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Copied' : 'Share'}</span>
                </button>
              </div>
            </div>

            {/* Owner Actions (Edit / Delete) */}
            {moment.isUserCreated && (
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">
                  Created in your local sky collection
                </span>

                {!confirmingDelete ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEditMoment(moment)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs border border-white/15 bg-white/[0.04] text-white/85 hover:bg-white/[0.1] transition-colors"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>Edit Moment</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingDelete(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs border border-white/15 bg-white/[0.04] text-white/75 hover:text-[#FF65C7] hover:border-[#FF65C7]/45 transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/80">Remove this star?</span>
                    <button
                      type="button"
                      onClick={() => setConfirmingDelete(false)}
                      className="px-3 py-1 rounded-full text-xs text-white/75 hover:text-white"
                    >
                      Keep
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteMoment(moment.id)}
                      className="px-3.5 py-1 rounded-full text-xs bg-[#FF65C7] text-[#07152F] font-medium"
                    >
                      Confirm Remove
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Reflections / Echoes */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquareHeart className="w-4 h-4 text-[#FF65C7]" />
                <h3 className="font-display text-2xl font-normal text-white">
                  Starlight Reflections
                </h3>
                <span className="text-xs text-muted-foreground">
                  ({moment.reflections?.length ?? 0})
                </span>
              </div>

              <form onSubmit={handleReflectionSubmit} className="space-y-3 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    maxLength={40}
                    value={reflectionAuthor}
                    onChange={(e) => setReflectionAuthor(e.target.value)}
                    placeholder="Your name (optional)"
                    aria-label="Your name for reflection"
                    className="rounded-xl bg-[#0B1C3D]/70 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#35E5FF]/70"
                  />
                  <input
                    type="text"
                    maxLength={220}
                    value={reflectionMessage}
                    onChange={(e) => setReflectionMessage(e.target.value)}
                    placeholder="Leave a quiet note or reflection..."
                    aria-label="Reflection message"
                    className="sm:col-span-2 rounded-xl bg-[#0B1C3D]/70 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#35E5FF]/70"
                  />
                </div>
                <div className="flex justify-end">
                  <LiquidGlassButton
                    type="submit"
                    size="sm"
                    variant="secondary"
                    disabled={!reflectionMessage.trim() || isSubmittingReflection}
                  >
                    <span>{isSubmittingReflection ? 'Sending...' : 'Add Reflection'}</span>
                  </LiquidGlassButton>
                </div>
              </form>

              {moment.reflections && moment.reflections.length > 0 ? (
                <ul className="space-y-3">
                  {moment.reflections.map((reflection) => (
                    <li
                      key={reflection.id}
                      className="rounded-xl bg-[#0B1C3D]/55 border border-white/10 px-4 py-3.5"
                    >
                      <p className="text-sm text-white/85 leading-relaxed">{reflection.message}</p>
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        {reflection.author} · {reflection.timestamp}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-muted-foreground">
                  No reflections yet. Leave the first warm note under this star.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
