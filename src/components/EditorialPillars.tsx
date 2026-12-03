import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { CatalogCategory } from '../types/catalog';

interface EditorialPillarsProps {
  onSelectCategory: (category: CatalogCategory) => void;
}

export const EditorialPillars: React.FC<EditorialPillarsProps> = ({
  onSelectCategory,
}) => {
  return (
    <section className="py-24 md:py-32 bg-[#F6F5F2] border-b border-[#141413]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Section Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 md:pb-20 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#6A6660] block">
              01 · Dos Universos
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-light tracking-[-0.03em] leading-[1.08] text-[#141413]">
              De la etiqueta impecable al{' '}
              <span className="font-serif italic font-normal text-[#6E6056]">
                vestir cotidiano.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] text-[#6A6660] leading-relaxed font-light max-w-md lg:ml-auto">
              Reunimos bajo un mismo techo nuestra histórica sastrería para grandes
              ocasiones y una curaduría contemporánea de prendas informales nobles.
            </p>
          </div>
        </div>

        {/* Dual Asymmetric Gallery Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Pillar 01: Formal */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSelectCategory('alquiler')}
            className="lg:col-span-6 group cursor-pointer"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#ECEAE4]">
              <img
                src="/images/store-showroom-bright.jpg"
                alt="Línea formal y alquiler de trajes sportsman"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute top-5 left-5 bg-[#F6F5F2]/92 backdrop-blur-sm px-3.5 py-1.5">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#141413]">
                  Venta & Alquiler
                </span>
              </div>
            </div>

            <div className="pt-6 flex items-start justify-between gap-4 border-t border-[#141413]/12 mt-6">
              <div className="space-y-2 max-w-md">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
                  Línea 01
                </p>
                <h3 className="text-2xl font-light tracking-[-0.02em] text-[#141413]">
                  Sastrería & Etiqueta
                </h3>
                <p className="text-sm text-[#6A6660] font-light leading-relaxed">
                  Trajes slim y clásicos, camisería tonal, corbatas y calzado para
                  bodas, egresados y noches formales con ajuste a medida.
                </p>
              </div>
              <span className="shrink-0 w-10 h-10 border border-[#141413]/20 flex items-center justify-center text-[#141413] group-hover:bg-[#141413] group-hover:text-[#F6F5F2] transition-colors duration-300 mt-1">
                <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
              </span>
            </div>
          </motion.article>

          {/* Pillar 02: Informal (subtle editorial downward offset on desktop) */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSelectCategory('informal')}
            className="lg:col-span-6 lg:mt-16 group cursor-pointer"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#ECEAE4]">
              <img
                src="/images/store-exterior.jpg"
                alt="Indumentaria informal sportsman frente al local en 9 de Julio 801"
                className="w-full h-full object-cover object-[50%_42%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute top-5 left-5 bg-[#F6F5F2]/92 backdrop-blur-sm px-3.5 py-1.5">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#141413]">
                  Indumentaria Informal
                </span>
              </div>
            </div>

            <div className="pt-6 flex items-start justify-between gap-4 border-t border-[#141413]/12 mt-6">
              <div className="space-y-2 max-w-md">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
                  Línea 02
                </p>
                <h3 className="text-2xl font-light tracking-[-0.02em] text-[#141413]">
                  Esenciales Contemporáneos
                </h3>
                <p className="text-sm text-[#6A6660] font-light leading-relaxed">
                  Tejidos livianos, polos de punto, camisas de lino y pantalones fluidos
                  en tonos neutros y tierra para el ritmo urbano actual.
                </p>
              </div>
              <span className="shrink-0 w-10 h-10 border border-[#141413]/20 flex items-center justify-center text-[#141413] group-hover:bg-[#141413] group-hover:text-[#F6F5F2] transition-colors duration-300 mt-1">
                <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
              </span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
