import React from 'react';
import { motion } from 'framer-motion';
import { BRAND_INFO, HERITAGE_MILESTONES } from '../data/brand';
import { BrandMark } from './BrandMark';

export const HeritageSection: React.FC = () => {
  return (
    <section id="historia" className="py-24 md:py-36 bg-[#141413] text-[#F6F5F2] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Top Row: Stacked Brand Emblem + Editorial Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-20 border-b border-white/12">
          {/* Sculptural Stacked Logo Monogram */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col items-start lg:items-center justify-center"
          >
            <div className="w-40 sm:w-48 lg:w-56">
              <BrandMark variant="stacked" theme="dark" />
            </div>
            <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#F6F5F2]/45 mt-6">
              CASA FUNDADA EN {BRAND_INFO.founded}
            </p>
          </motion.div>

          {/* Manifesto Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-6"
          >
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#C58A4B] block">
              04 · Herencia &amp; Arquitectura
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.03em] leading-[1.08] text-[#F6F5F2]">
              Más de un siglo de oficio,{' '}
              <span className="font-serif italic font-normal text-[#DFD7CC]">
                renovado para hoy.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#F6F5F2]/70 font-light leading-relaxed max-w-2xl">
              Desde 1893, sportsman forma parte de la historia de Concepción del Uruguay.
              Hoy nuestra esquina patrimonial de 9 de Julio 801 conserva su fachada
              histórica mientras abre paso a un showroom minimalista de microcemento,
              hierro negro y luz cálida pensado para disfrutar la experiencia de vestir bien.
            </p>
          </motion.div>
        </div>

        {/* 3-Column Milestones */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-16 border-b border-white/12">
          {HERITAGE_MILESTONES.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              className="space-y-3"
            >
              <span className="font-serif italic text-4xl text-[#C58A4B] block">
                {milestone.year}
              </span>
              <h3 className="text-base font-medium tracking-[-0.01em] text-[#F6F5F2]">
                {milestone.title}
              </h3>
              <p className="text-sm text-[#F6F5F2]/62 font-light leading-relaxed">
                {milestone.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Architectural Photo Triptych of the Real Store */}
        <div className="pt-16 space-y-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F6F5F2]/45">
              El Espacio · 9 de Julio 801
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F6F5F2]/45">
              Fachada Patrimonial &amp; Showroom
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <figure className="md:col-span-4 relative aspect-[3/4] overflow-hidden bg-[#1E1D1B] group">
              <img
                src="/images/store-exterior.jpg"
                alt="Fachada histórica de sportsman en esquina 9 de Julio 801"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute bottom-4 left-4 bg-[#141413]/75 backdrop-blur-sm px-3 py-1 font-mono text-[10px] tracking-[0.15em] uppercase text-[#F6F5F2]/85">
                01 · Fachada Histórica
              </figcaption>
            </figure>

            <figure className="md:col-span-4 relative aspect-[3/4] overflow-hidden bg-[#1E1D1B] group">
              <img
                src="/images/store-showroom-bright.jpg"
                alt="Interior luminoso de sportsman con logo en relieve"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute bottom-4 left-4 bg-[#141413]/75 backdrop-blur-sm px-3 py-1 font-mono text-[10px] tracking-[0.15em] uppercase text-[#F6F5F2]/85">
                02 · Galería Sastrería
              </figcaption>
            </figure>

            <figure className="md:col-span-4 relative aspect-[3/4] overflow-hidden bg-[#1E1D1B] group">
              <img
                src="/images/store-showroom-moody.jpg"
                alt="Sector principal con lámparas cálidas y pared de microcemento"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute bottom-4 left-4 bg-[#141413]/75 backdrop-blur-sm px-3 py-1 font-mono text-[10px] tracking-[0.15em] uppercase text-[#F6F5F2]/85">
                03 · Salón Principal
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
