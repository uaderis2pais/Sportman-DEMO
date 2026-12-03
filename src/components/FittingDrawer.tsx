import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, Trash2, X } from 'lucide-react';
import type { SavedLook } from './VisitAndContact';

interface FittingDrawerProps {
  open: boolean;
  savedLooks: SavedLook[];
  onClose: () => void;
  onRemove: (itemId: string) => void;
  onProceedToInquiry: () => void;
}

export const FittingDrawer: React.FC<FittingDrawerProps> = ({
  open,
  savedLooks,
  onClose,
  onRemove,
  onProceedToInquiry,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mi selección para probar en el local"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141413]/60 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-[#F6F5F2] text-[#141413] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-6 border-b border-[#141413]/10 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
                  Lista de Prueba
                </p>
                <h2 className="text-lg font-medium tracking-[-0.015em] mt-0.5">
                  Mi Selección ({savedLooks.length})
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar selección"
                className="w-9 h-9 border border-[#141413]/15 flex items-center justify-center hover:bg-[#141413] hover:text-[#F6F5F2] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[1.75]" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {savedLooks.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-12 h-12 border border-[#141413]/15 flex items-center justify-center text-[#6A6660]">
                    <Bookmark className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <div className="space-y-1.5 max-w-xs">
                    <p className="text-sm font-medium text-[#141413]">
                      Todavía no guardaste prendas
                    </p>
                    <p className="text-xs text-[#6A6660] font-light leading-relaxed">
                      Explorá la colección y marcá tus trajes o prendas informales
                      favoritas para tenerlas listas en tu visita al local.
                    </p>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-[#141413]/10">
                  {savedLooks.map(({ item, size }) => (
                    <li key={item.id} className="py-5 first:pt-0 flex gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`w-20 h-26 object-cover bg-[#ECEAE4] shrink-0 ${
                          item.imagePosition ?? 'object-center'
                        }`}
                      />
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div className="space-y-1">
                          <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6A6660]">
                            {item.availability}
                          </p>
                          <h3 className="text-sm font-medium text-[#141413] truncate">
                            {item.name}
                          </h3>
                          {size && (
                            <p className="text-xs text-[#6A6660]">
                              Talle sugerido:{' '}
                              <span className="font-mono text-[#141413]">{size}</span>
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="self-start inline-flex items-center gap-1.5 text-[11px] text-[#6A6660] hover:text-[#141413] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Quitar</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer CTA */}
            <div className="p-6 border-t border-[#141413]/10 bg-[#ECEAE4]/60 space-y-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToInquiry();
                }}
                className="w-full py-4 bg-[#141413] text-[#F6F5F2] text-[11px] tracking-[0.16em] uppercase font-semibold hover:bg-[#2B2926] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {savedLooks.length > 0
                    ? 'Solicitar prueba con esta selección'
                    : 'Agendar visita al local'}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-center text-[#6A6660] font-light">
                Atención presencial en 9 de Julio 801 · Concepción del Uruguay
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
