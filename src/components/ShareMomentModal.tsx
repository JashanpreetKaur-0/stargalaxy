import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import {
  CreateMomentInput,
  DataSourceInfo,
  MomentCategory,
  StarMoment,
} from '../types/moment';
import { CATEGORY_THEMES } from '../utils/constellationTheme';
import { LiquidGlassButton } from './LiquidGlassButton';

interface ShareMomentModalProps {
  isOpen: boolean;
  editingMoment?: StarMoment | null;
  dataSourceInfo: DataSourceInfo;
  onClose: () => void;
  onSaveMoment: (input: CreateMomentInput, editingId?: string) => Promise<void>;
}

const CATEGORIES: MomentCategory[] = ['Quiet Joy', 'Gratitude', 'Milestones', 'Connection'];

const MAGNITUDE_OPTIONS: Array<{ value: 1 | 2 | 3; label: string }> = [
  { value: 1, label: 'Soft' },
  { value: 2, label: 'Clear' },
  { value: 3, label: 'Radiant' },
];

export const ShareMomentModal: React.FC<ShareMomentModalProps> = ({
  isOpen,
  editingMoment,
  dataSourceInfo,
  onClose,
  onSaveMoment,
}) => {
  const [title, setTitle] = useState('');
  const [story, setStory] = useState('');
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<MomentCategory>('Quiet Joy');
  const [magnitude, setMagnitude] = useState<1 | 2 | 3>(3);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    if (editingMoment) {
      setTitle(editingMoment.title);
      setStory(editingMoment.story);
      setAuthor(editingMoment.author === 'Anonymous Stargazer' ? '' : editingMoment.author);
      setLocation(
        editingMoment.location === 'Somewhere Under the Sky' ? '' : editingMoment.location
      );
      setCategory(editingMoment.category);
      setMagnitude(editingMoment.magnitude);
    } else {
      setTitle('');
      setStory('');
      setAuthor('');
      setLocation('');
      setCategory('Quiet Joy');
      setMagnitude(3);
    }
    setError('');
  }, [isOpen, editingMoment]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedStory = story.trim();

    if (!trimmedTitle || !trimmedStory) {
      setError('Please add both a title and your moment before launching your star.');
      return;
    }

    setIsSaving(true);
    setError('');

    try {
      await onSaveMoment(
        {
          title: trimmedTitle,
          story: trimmedStory,
          author: author.trim() || undefined,
          location: location.trim() || undefined,
          category,
          magnitude,
        },
        editingMoment?.id
      );
      onClose();
    } catch {
      setError('Unable to save your moment right now. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const isEditing = Boolean(editingMoment);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-moment-heading"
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
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#07152F]/95 backdrop-blur-xl border border-white/15 p-6 sm:p-8 shadow-[0_28px_80px_-20px_rgba(52,120,255,0.45)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px opacity-75"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, #35E5FF 30%, #8247FF 55%, #FF65C7 80%, transparent 100%)',
              }}
            />

            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#35E5FF] mb-1.5">
                  {isEditing ? 'Refine Your Star' : 'Release Into the Sky'}
                </p>
                <h2
                  id="share-moment-heading"
                  className="font-display text-3xl sm:text-4xl font-normal text-white"
                >
                  {isEditing ? (
                    <>
                      Edit your <em className="italic text-gold-gradient">moment.</em>
                    </>
                  ) : (
                    <>
                      Share your <em className="italic text-gold-gradient">moment.</em>
                    </>
                  )}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="moment-title"
                    className="block text-xs uppercase tracking-[0.14em] text-white/75"
                  >
                    Moment Title
                  </label>
                  <span className="text-[11px] text-muted-foreground">{title.length}/80</span>
                </div>
                <input
                  id="moment-title"
                  type="text"
                  maxLength={80}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Coffee on a quiet Sunday porch"
                  className="w-full rounded-xl bg-[#0B1C3D]/70 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#35E5FF]/70 transition-colors"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="moment-story"
                    className="block text-xs uppercase tracking-[0.14em] text-white/75"
                  >
                    Your Story
                  </label>
                  <span className="text-[11px] text-muted-foreground">{story.length}/420</span>
                </div>
                <textarea
                  id="moment-story"
                  rows={4}
                  maxLength={420}
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder="Describe the memory, feeling, or small kindness that made today bright..."
                  className="w-full rounded-xl bg-[#0B1C3D]/70 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#35E5FF]/70 transition-colors resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs uppercase tracking-[0.14em] text-white/75 mb-2">
                    Constellation
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => {
                      const selected = category === cat;
                      const theme = CATEGORY_THEMES[cat];
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-colors ${
                            selected
                              ? 'bg-white text-[#07152F] border-white font-medium'
                              : 'bg-[#0B1C3D]/60 text-white/80 border-white/15 hover:border-white/35'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: theme.colorHex }}
                          />
                          <span>{cat}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {!isEditing && (
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-white/75 mb-2">
                      Star Brightness
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {MAGNITUDE_OPTIONS.map((opt) => {
                        const selected = magnitude === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setMagnitude(opt.value)}
                            className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                              selected
                                ? 'bg-white text-[#07152F] border-white font-medium'
                                : 'bg-[#0B1C3D]/60 text-white/80 border-white/15 hover:border-white/35'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="moment-author"
                    className="block text-xs uppercase tracking-[0.14em] text-white/75 mb-2"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="moment-author"
                    type="text"
                    maxLength={40}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g., Maya L."
                    className="w-full rounded-xl bg-[#0B1C3D]/70 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#35E5FF]/70 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="moment-location"
                    className="block text-xs uppercase tracking-[0.14em] text-white/75 mb-2"
                  >
                    City (Optional)
                  </label>
                  <input
                    id="moment-location"
                    type="text"
                    maxLength={50}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Kyoto, Japan"
                    className="w-full rounded-xl bg-[#0B1C3D]/70 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#35E5FF]/70 transition-colors"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs text-[#FFB5E3] bg-[#FF65C7]/10 border border-[#FF65C7]/35 rounded-lg px-3.5 py-2.5"
                >
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[11px] text-muted-foreground">
                  {dataSourceInfo.mode === 'api'
                    ? 'Saves directly to your backend API'
                    : 'Preview mode · stored locally in your browser'}
                </span>

                <div className="flex flex-col-reverse sm:flex-row items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full text-sm text-white/75 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <LiquidGlassButton
                    type="submit"
                    size="md"
                    variant="primary"
                    disabled={isSaving}
                    className="w-full sm:w-auto"
                  >
                    <Sparkles className="w-4 h-4 text-[#FFD778]" />
                    <span>
                      {isSaving
                        ? 'Saving...'
                        : isEditing
                          ? 'Save Changes'
                          : 'Launch Shooting Star'}
                    </span>
                  </LiquidGlassButton>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
