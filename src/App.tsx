import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EditorialPillars } from './components/EditorialPillars';
import { CatalogSection } from './components/CatalogSection';
import { LookDetailModal } from './components/LookDetailModal';
import { RentalExperience } from './components/RentalExperience';
import { HeritageSection } from './components/HeritageSection';
import { VisitAndContact, type SavedLook } from './components/VisitAndContact';
import { FittingDrawer } from './components/FittingDrawer';
import { Footer } from './components/Footer';
import { CATALOG_ITEMS } from './data/brand';
import type { CatalogCategory, CatalogItem } from './types/catalog';

const STORAGE_KEY = 'sportsman_1893_selection_v1';

export const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('todos');
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prefillReason, setPrefillReason] = useState<string | undefined>(undefined);
  const [prefillNote, setPrefillNote] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [savedLooks, setSavedLooks] = useState<SavedLook[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: { id: string; size?: string }[] = JSON.parse(raw);
      return parsed.reduce<SavedLook[]>((acc, entry) => {
        const found = CATALOG_ITEMS.find((item) => item.id === entry.id);
        if (found) acc.push({ item: found, size: entry.size });
        return acc;
      }, []);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const serialized = savedLooks.map(({ item, size }) => ({
        id: item.id,
        size,
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedLooks]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPillarCategory = (category: CatalogCategory) => {
    setActiveCategory(category);
    scrollToSection('coleccion');
  };

  const handleToggleSave = (item: CatalogItem, size?: string) => {
    setSavedLooks((prev) => {
      const exists = prev.some((entry) => entry.item.id === item.id);
      if (exists) {
        showToast(`Quitado de tu selección: ${item.name}`);
        return prev.filter((entry) => entry.item.id !== item.id);
      }
      showToast(`Guardado para probar: ${item.name}`);
      return [...prev, { item, size }];
    });
  };

  const handleRemoveSaved = (itemId: string) => {
    setSavedLooks((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const handleInquireItem = (item: CatalogItem, size?: string) => {
    setSavedLooks((prev) => {
      const exists = prev.some((entry) => entry.item.id === item.id);
      if (exists) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, size: size ?? entry.size } : entry
        );
      }
      return [...prev, { item, size }];
    });
    setPrefillReason(
      item.category.includes('informal')
        ? 'Indumentaria Informal'
        : 'Alquiler de Traje'
    );
    setPrefillNote(
      `Hola, me interesa consultar por "${item.name}"${
        size ? ` (talle aproximado ${size})` : ''
      } para probar en el local.`
    );
    scrollToSection('contacto');
  };

  const handleBookOccasion = (occasionLabel?: string) => {
    if (occasionLabel) {
      setPrefillReason(occasionLabel);
      setPrefillNote(
        `Hola, quiero asesoramiento y agendar una cita de prueba para: ${occasionLabel}.`
      );
    }
    scrollToSection('contacto');
  };

  const savedIds = savedLooks.map((entry) => entry.item.id);

  return (
    <div className="min-h-screen bg-[#F6F5F2] text-[#141413]">
      <Navbar
        savedCount={savedLooks.length}
        onOpenFittingDrawer={() => setDrawerOpen(true)}
        onOpenInquiry={() => scrollToSection('contacto')}
      />

      <main>
        <Hero
          onExploreCatalog={() => scrollToSection('coleccion')}
          onOpenInquiry={() => scrollToSection('contacto')}
        />

        <EditorialPillars onSelectCategory={handleSelectPillarCategory} />

        <CatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          savedIds={savedIds}
          onToggleSave={(item) => handleToggleSave(item)}
          onSelectItem={(item) => setSelectedItem(item)}
        />

        <RentalExperience onBookFitting={handleBookOccasion} />

        <HeritageSection />

        <VisitAndContact
          savedLooks={savedLooks}
          onRemoveSaved={handleRemoveSaved}
          prefillReason={prefillReason}
          prefillNote={prefillNote}
        />
      </main>

      <Footer />

      <LookDetailModal
        item={selectedItem}
        isSaved={selectedItem ? savedIds.includes(selectedItem.id) : false}
        onClose={() => setSelectedItem(null)}
        onToggleSave={handleToggleSave}
        onInquireItem={handleInquireItem}
      />

      <FittingDrawer
        open={drawerOpen}
        savedLooks={savedLooks}
        onClose={() => setDrawerOpen(false)}
        onRemove={handleRemoveSaved}
        onProceedToInquiry={() => scrollToSection('contacto')}
      />

      {/* Minimalist Architectural Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#141413] text-[#F6F5F2] px-5 py-3 shadow-xl border border-white/10 text-xs tracking-[0.04em] flex items-center gap-3 whitespace-nowrap max-w-[92vw] truncate"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C58A4B] shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
