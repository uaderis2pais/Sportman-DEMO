import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, Check } from 'lucide-react';
import type { CatalogCategory, CatalogItem } from '../types/catalog';
import { CATALOG_ITEMS } from '../data/brand';

interface CatalogSectionProps {
  activeCategory: CatalogCategory;
  onCategoryChange: (cat: CatalogCategory) => void;
  savedIds: string[];
  onToggleSave: (item: CatalogItem) => void;
  onSelectItem: (item: CatalogItem) => void;
}

const CATEGORIES: { id: CatalogCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'alquiler', label: 'Alquiler de Trajes' },
  { id: 'venta', label: 'Venta' },
  { id: 'informal', label: 'Informal' },
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeCategory,
  onCategoryChange,
  savedIds,
  onToggleSave,
  onSelectItem,
}) => {
  const filteredItems =
    activeCategory === 'todos'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category.includes(activeCategory));

  return (
    <section id="coleccion" className="py-24 md:py-32 bg-[#F6F5F2]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#141413]/12">
          <div className="space-y-3">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#6A6660] block">
              02 · Colección Curada
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-light tracking-[-0.03em] text-[#141413]">
              Sastrería &amp; Esenciales
            </h2>
          </div>

          {/* Minimalist Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar prendas por categoría"
            className="flex flex-wrap items-center gap-6 sm:gap-8"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  className={`relative pb-2.5 text-[12px] tracking-[0.14em] uppercase font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#141413]'
                      : 'text-[#6A6660] hover:text-[#141413]'
                  }`}
                >
                  {category.label}
                  {isActive && (
                    <motion.span
                      layoutId="catalog-tab-indicator"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#141413]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lookbook Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 pt-14"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col"
                >
                  {/* Portrait Image Frame */}
                  <div
                    onClick={() => onSelectItem(item)}
                    className="relative aspect-[3/4] overflow-hidden bg-[#ECEAE4] cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className={`w-full h-full object-cover ${
                        item.imagePosition ?? 'object-center'
                      } transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
                    />

                    {/* Subtle Top Bar */}
                    <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                      <span className="bg-[#F6F5F2]/92 backdrop-blur-sm px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#141413]">
                        {item.availability}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSave(item);
                        }}
                        aria-label={
                          isSaved
                            ? `Quitar ${item.name} de mi selección`
                            : `Guardar ${item.name} para probar en local`
                        }
                        className={`w-9 h-9 flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-[#141413] text-[#F6F5F2]'
                            : 'bg-[#F6F5F2]/88 text-[#141413] hover:bg-[#141413] hover:text-[#F6F5F2]'
                        }`}
                      >
                        {isSaved ? (
                          <Check className="w-3.5 h-3.5 stroke-[2]" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5 stroke-[1.75]" />
                        )}
                      </button>
                    </div>

                    {/* Hover Quick Inspect Bar */}
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-[#141413]/70 to-transparent">
                      <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase font-medium text-[#F6F5F2]">
                        <span>Ver ficha técnica</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Minimal Editorial Caption */}
                  <div className="pt-5 space-y-2.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660]">
                          {item.code} · {item.line}
                        </span>
                        {item.badge && (
                          <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#944931]">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3
                        onClick={() => onSelectItem(item)}
                        className="text-lg font-medium tracking-[-0.015em] text-[#141413] group-hover:text-[#6E6056] transition-colors cursor-pointer"
                      >
                        {item.name}
                      </h3>
                      <p className="text-[13.5px] text-[#6A6660] font-light">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="pt-3 flex items-center justify-between border-t border-[#141413]/8">
                      <div className="flex items-center gap-2">
                        {item.colors.map((color) => (
                          <span
                            key={color.name}
                            title={color.name}
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: color.hex }}
                          />
                        ))}
                        <span className="text-[11px] text-[#6A6660] ml-1">
                          {item.colors.map((c) => c.name).join(' / ')}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectItem(item)}
                        className="text-[11px] tracking-[0.14em] uppercase font-medium text-[#141413] hover:opacity-65 transition-opacity cursor-pointer"
                      >
                        Detalle
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Quiet Editorial Footnote */}
        <div className="mt-16 pt-8 border-t border-[#141413]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6A6660]">
          <p className="font-light">
            Guardá tus modelos favoritos con el ícono{' '}
            <Bookmark className="w-3 h-3 inline -mt-0.5 mx-0.5 text-[#141413]" /> para
            armar tu lista de prueba antes de visitar el local.
          </p>
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#141413]">
            Talles 44 al 58 · S al XXL
          </span>
        </div>
      </div>
    </section>
  );
};
