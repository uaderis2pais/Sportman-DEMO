import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND_INFO, OCCASION_GUIDES, RENTAL_STEPS } from '../data/brand';

interface RentalExperienceProps {
  onBookFitting: (occasionLabel?: string) => void;
}

export const RentalExperience: React.FC<RentalExperienceProps> = ({
  onBookFitting,
}) => {
  const [activeGuideId, setActiveGuideId] = useState(OCCASION_GUIDES[0].id);
  const activeGuide =
    OCCASION_GUIDES.find((g) => g.id === activeGuideId) ?? OCCASION_GUIDES[0];

  return (
    <section
      id="alquiler"
      className="py-24 md:py-32 bg-[#ECEAE4] border-y border-[#141413]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#6A6660] block">
              03 · Servicio de Sastrería
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-light tracking-[-0.03em] leading-[1.08] text-[#141413]">
              Alquiler y venta de trajes,{' '}
              <span className="font-serif italic font-normal text-[#6E6056]">
                sin imprevistos.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] text-[#5C5852] font-light leading-relaxed max-w-md lg:ml-auto">
              Cada traje se ajusta a tus medidas para que se sienta hecho para vos.
              Acompañamos bodas, egresados y eventos formales desde la primera prueba.
            </p>
          </div>
        </div>

        {/* 4-Step Minimal Architectural Process */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#141413]/14 divide-y sm:divide-y-0 sm:divide-x divide-[#141413]/12">
          {RENTAL_STEPS.map((step) => (
            <div
              key={step.number}
              className="py-9 sm:px-6 lg:px-8 first:sm:pl-0 last:lg:pr-0 space-y-4"
            >
              <span className="font-mono text-xs tracking-[0.18em] text-[#6E6056] block">
                {step.number}
              </span>
              <h3 className="text-lg font-medium tracking-[-0.015em] text-[#141413]">
                {step.title}
              </h3>
              <p className="text-[13.5px] text-[#5C5852] font-light leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Occasion Guide */}
        <div className="mt-20 bg-[#F6F5F2] border border-[#141413]/10">
          {/* Switcher Top Bar */}
          <div className="px-6 sm:px-10 pt-8 pb-6 border-b border-[#141413]/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
                Guía de Estilo por Ocasión
              </p>
              <p className="text-sm text-[#141413] mt-1 font-medium">
                Elegí tu evento para ver nuestra recomendación
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {OCCASION_GUIDES.map((guide) => {
                const isSelected = guide.id === activeGuide.id;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => setActiveGuideId(guide.id)}
                    className={`px-4 py-2.5 text-[11px] tracking-[0.14em] uppercase font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#141413] text-[#F6F5F2]'
                        : 'bg-[#ECEAE4] text-[#5C5852] hover:text-[#141413]'
                    }`}
                  >
                    {guide.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGuide.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Copy */}
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                <div className="space-y-5">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#944931]">
                    {activeGuide.subtitle}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-light tracking-[-0.025em] leading-[1.15] text-[#141413]">
                    {activeGuide.title}
                  </h3>
                  <p className="text-[15px] text-[#5C5852] font-light leading-relaxed">
                    {activeGuide.recommendation}
                  </p>

                  {/* Suggested Palette */}
                  <div className="pt-3 space-y-2.5">
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660]">
                      Paleta recomendada
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      {activeGuide.palette.map((swatch) => (
                        <div key={swatch.name} className="inline-flex items-center gap-2">
                          <span
                            className="w-4 h-4 rounded-full border border-black/15"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span className="text-xs text-[#141413]">{swatch.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Included Bullets */}
                  <ul className="space-y-2.5 pt-4 border-t border-[#141413]/10">
                    {activeGuide.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#3D3530] font-light"
                      >
                        <Check className="w-4 h-4 text-[#6E6056] shrink-0 mt-0.5 stroke-[1.75]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Bar */}
                <div className="pt-6 border-t border-[#141413]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6A6660]">
                    {activeGuide.leadTime}
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onBookFitting(activeGuide.label)}
                      className="px-6 py-3.5 bg-[#141413] text-[#F6F5F2] text-[11px] tracking-[0.15em] uppercase font-medium hover:bg-[#2A2825] transition-colors inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Consultar para {activeGuide.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={BRAND_INFO.consultationFormUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-3.5 border border-[#141413]/20 text-[11px] tracking-[0.14em] uppercase font-medium text-[#141413] hover:border-[#141413] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Forms oficial</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Editorial Photo */}
              <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full bg-[#1E1D1B] overflow-hidden">
                <img
                  src={activeGuide.image}
                  alt={`sportsman — ${activeGuide.label}`}
                  className={`absolute inset-0 w-full h-full object-cover ${
                    activeGuide.imagePosition ?? 'object-center'
                  }`}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
