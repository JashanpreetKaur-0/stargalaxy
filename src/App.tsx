import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { CreateMomentInput, CreateReflectionInput, StarMoment } from './types/moment';
import { getDataSourceInfo } from './services/apiConfig';
import { momentsService } from './services/momentsService';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExploreSkySection } from './components/ExploreSkySection';
import { OurStoriesSection } from './components/OurStoriesSection';
import { MyMomentsSection } from './components/MyMomentsSection';
import { DailyReplaySection } from './components/DailyReplaySection';
import { AboutSection } from './components/AboutSection';
import { ShareMomentModal } from './components/ShareMomentModal';
import { StoryDetailsModal } from './components/StoryDetailsModal';
import { Starfield3D } from './components/Starfield3D';
import { Footer } from './components/Footer';

export function App() {
  const [moments, setMoments] = useState<StarMoment[]>([]);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [editingMoment, setEditingMoment] = useState<StarMoment | null>(null);
  const [selectedMomentId, setSelectedMomentId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const dataSourceInfo = useMemo(() => getDataSourceInfo(), []);

  useEffect(() => {
    let active = true;

    const loadInitialData = async () => {
      try {
        const [loadedMoments, loadedLikedIds] = await Promise.all([
          momentsService.listMoments(),
          momentsService.listLikedIds(),
        ]);

        if (!active) return;
        setMoments(loadedMoments);
        setLikedIds(new Set(loadedLikedIds));

        if (window.location.hash.startsWith('#moment-')) {
          const targetId = window.location.hash.replace('#moment-', '');
          if (loadedMoments.some((m) => m.id === targetId)) {
            setSelectedMomentId(targetId);
          }
        }
      } catch {
        if (active) {
          setToastMessage('Could not load sky moments. Showing local preview.');
        }
      }
    };

    void loadInitialData();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const selectedMoment = useMemo(
    () => moments.find((m) => m.id === selectedMomentId) ?? null,
    [moments, selectedMomentId]
  );

  const openCreateModal = useCallback(() => {
    setEditingMoment(null);
    setIsShareOpen(true);
  }, []);

  const openEditModal = useCallback((moment: StarMoment) => {
    setSelectedMomentId(null);
    setEditingMoment(moment);
    setIsShareOpen(true);
  }, []);

  const handleToggleStarlight = async (id: string) => {
    const response = await momentsService.toggleStarlight(id);
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (response.liked) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });

    setMoments((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, starlightCount: response.starlightCount } : m
      )
    );
  };

  const handleSaveMoment = async (input: CreateMomentInput, editingId?: string) => {
    if (editingId) {
      const updated = await momentsService.updateMoment(editingId, input);
      if (updated) {
        setMoments((prev) => prev.map((m) => (m.id === editingId ? updated : m)));
        setToastMessage(`Updated “${updated.title}”.`);
      }
      return;
    }

    const created = await momentsService.createMoment(input);
    setMoments((prev) => [created, ...prev]);
    setToastMessage(`“${created.title}” is now shining in the sky.`);
  };

  const handleDeleteMoment = async (id: string) => {
    await momentsService.deleteMoment(id);
    setMoments((prev) => prev.filter((m) => m.id !== id));
    setLikedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    if (selectedMomentId === id) {
      setSelectedMomentId(null);
    }
    setToastMessage('Moment removed from your local sky.');
  };

  const handleAddReflection = async (momentId: string, input: CreateReflectionInput) => {
    const reflection = await momentsService.addReflection(momentId, input);
    setMoments((prev) =>
      prev.map((m) =>
        m.id === momentId
          ? { ...m, reflections: [reflection, ...(m.reflections ?? [])] }
          : m
      )
    );
    setToastMessage('Starlight reflection added.');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07152F] text-foreground flex flex-col">
        {/* Global 3D Starfield backdrop for sections below the hero */}
        <Starfield3D className="fixed inset-0 z-0 opacity-65" />

        <Navbar onBeginJourney={openCreateModal} />

        <main className="relative z-10 flex-1">
          <HeroSection onShareMoment={openCreateModal} />

          <ExploreSkySection
            moments={moments}
            likedIds={likedIds}
            onToggleStarlight={handleToggleStarlight}
            onShareMoment={openCreateModal}
            onSelectMoment={(m) => setSelectedMomentId(m.id)}
          />

          <OurStoriesSection
            moments={moments}
            likedIds={likedIds}
            onToggleStarlight={handleToggleStarlight}
            onSelectMoment={(m) => setSelectedMomentId(m.id)}
          />

          <MyMomentsSection
            moments={moments}
            likedIds={likedIds}
            dataSourceInfo={dataSourceInfo}
            onCreateMoment={openCreateModal}
            onSelectMoment={(m) => setSelectedMomentId(m.id)}
            onEditMoment={openEditModal}
            onDeleteMoment={handleDeleteMoment}
            onToggleStarlight={handleToggleStarlight}
          />

          <DailyReplaySection
            moments={moments}
            onShareMoment={openCreateModal}
            onSelectMoment={(m) => setSelectedMomentId(m.id)}
          />

          <AboutSection onBeginJourney={openCreateModal} />
        </main>

        <Footer dataSourceInfo={dataSourceInfo} />

        <ShareMomentModal
          isOpen={isShareOpen}
          editingMoment={editingMoment}
          dataSourceInfo={dataSourceInfo}
          onClose={() => {
            setIsShareOpen(false);
            setEditingMoment(null);
          }}
          onSaveMoment={handleSaveMoment}
        />

        <StoryDetailsModal
          moment={selectedMoment}
          isLiked={selectedMoment ? likedIds.has(selectedMoment.id) : false}
          onClose={() => setSelectedMomentId(null)}
          onToggleStarlight={handleToggleStarlight}
          onAddReflection={handleAddReflection}
          onEditMoment={openEditModal}
          onDeleteMoment={handleDeleteMoment}
        />

        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.3 }}
              className="fixed bottom-6 right-6 z-50 max-w-sm rounded-full bg-[#07152F]/90 backdrop-blur-xl border border-[#35E5FF]/35 px-5 py-3 text-xs sm:text-sm text-white flex items-center gap-2.5 shadow-[0_12px_32px_-8px_rgba(53,229,255,0.4)]"
            >
              <Sparkles className="w-4 h-4 shrink-0 text-[#FFD778]" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
