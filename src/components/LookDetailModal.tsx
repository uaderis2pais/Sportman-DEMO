import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, Check, Ruler, X } from 'lucide-react';
import type { CatalogItem } from '../types/catalog';

interface LookDetailModalProps {
  item: CatalogItem | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (item: CatalogItem, selectedSize?: string) => void;
  onInquireItem: (item: CatalogItem, selectedSize?: string) => void;
}

export const LookDetailModal: React.FC<LookDetailModalProps> = ({
  item,
  isSaved,
  onClose,
  onToggleSave,
  onInquireItem,
}) => {
  const [activeImage, setActiveImage] = useState<'primary' | 'secondary'>('primary');
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (item) {
      setActiveImage('primary');
      setSelectedSize(item.sizes[Math.floor(item.sizes.length / 2)] ?? item.sizes[0]);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [item]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141413]/72 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-5xl max-h-[90svh] bg-[#F6F5F2] text-[#141413] overflow-y-auto grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle"
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#F6F5F2]/90 backdrop-blur-sm border border-[#141413]/12 flex items-center justify-center text-[#141413] hover:bg-[#141413] hover:text-[#F6F5F2] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[1.75]" />
            </button>

            {/* Left Visual Gallery */}
            <div className="lg:col-span-6 bg-[#ECEAE4] relative flex flex-col">
              <div className="relative aspect-[3/4] lg:aspect-auto lg:flex-1 min-h-[380px] overflow-hidden">
                <img
                  src={
                    activeImage === 'secondary' && item.secondaryImage
                      ? item.secondaryImage
                      : item.image
                  }
                  alt={item.name}
                  className={`w-full h-full object-cover ${
                    activeImage === 'secondary'
                      ? 'object-top'
                      : item.imagePosition ?? 'object-center'
                  }`}
                />
              </div>

              {item.secondaryImage && (
                <div className="grid grid-cols-2 border-t border-[#141413]/10 bg-[#F6F5F2]">
                  <button
                    type="button"
                    onClick={() => setActiveImage('primary')}
                    className={`py-3 text-[10px] font-mono tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                      activeImage === 'primary'
                        ? 'bg-[#141413] text-[#F6F5F2]'
                        : 'text-[#6A6660] hover:text-[#141413]'
                    }`}
                  >
                    01 · Prenda
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveImage('secondary')}
                    className={`py-3 text-[10px] font-mono tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                      activeImage === 'secondary'
                        ? 'bg-[#141413] text-[#F6F5F2]'
                        : 'text-[#6A6660] hover:text-[#141413]'
                    }`}
                  >
                    02 · En Showroom
                  </button>
                </div>
              )}
            </div>

            {/* Right Specifications */}
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="space-y-2 pr-10">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
                      {item.code}
                    </span>
                    <span className="text-[#141413]/25">·</span>
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase px-2 py-0.5 bg-[#ECEAE4] text-[#141413]">
                      {item.availability}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-light tracking-[-0.025em] text-[#141413]">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#6A6660] font-light leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                {/* Specs Table */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#141413]/10 text-xs">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660]">
                      Tejido
                    </p>
                    <p className="text-[#141413] mt-1 font-medium">{item.fabric}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660]">
                      Calce
                    </p>
                    <p className="text-[#141413] mt-1 font-medium">{item.fit}</p>
                  </div>
                </div>

                {/* Size Preference */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660]">
                      Talle de referencia para prueba
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#6A6660]">
                      <Ruler className="w-3 h-3" />
                      <span>Ajuste en local incluido</span>
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`min-w-[44px] h-10 px-3 text-xs font-mono transition-colors cursor-pointer border ${
                            active
                              ? 'bg-[#141413] text-[#F6F5F2] border-[#141413]'
                              : 'bg-transparent text-[#141413] border-[#141413]/18 hover:border-[#141413]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 pt-1">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-[13px] text-[#3D3530] font-light"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#6E6056] mt-2 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-[#141413]/10">
                <button
                  type="button"
                  onClick={() => {
                    onInquireItem(item, selectedSize);
                    onClose();
                  }}
                  className="w-full py-4 bg-[#141413] text-[#F6F5F2] text-[11px] tracking-[0.16em] uppercase font-semibold hover:bg-[#2A2825] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Consultar disponibilidad y agendar prueba</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(item, selectedSize)}
                  className="w-full py-3.5 border border-[#141413]/22 text-[#141413] text-[11px] tracking-[0.16em] uppercase font-medium hover:border-[#141413] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSaved ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Guardado en mi selección</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>Sumar a mi selección para probar</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
