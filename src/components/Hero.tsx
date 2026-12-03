import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';

interface HeroProps {
  onExploreCatalog: () => void;
  onOpenInquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCatalog, onOpenInquiry }) => {
  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] bg-[#141413] text-[#F6F5F2] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto min-h-[100svh] grid grid-cols-1 lg:grid-cols-12">
        {/* Left Architectural Typography Column */}
        <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-between pt-28 pb-10 lg:pt-36 lg:pb-12 px-6 md:px-10 lg:pr-12 order-2 lg:order-1 z-10 bg-[#141413]">
          <div className="space-y-8 lg:my-auto">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="h-[1px] w-7 bg-[#C58A4B]" />
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#F6F5F2]/70">
                EST. {BRAND_INFO.founded} · CONCEPCIÓN DEL URUGUAY
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <h1 className="text-[2.65rem] sm:text-5xl xl:text-[3.65rem] font-light tracking-[-0.035em] leading-[1.04] text-[#F6F5F2]">
                Sastrería moderna.
                <br />
                <span className="font-serif italic font-normal text-[#DFD7CC] tracking-[-0.01em]">
                  Tradición desde 1893.
                </span>
              </h1>
              <p className="text-[15px] sm:text-base text-[#F6F5F2]/68 font-light leading-relaxed max-w-md pt-2">
                Indumentaria masculina formal e informal. Venta y alquiler de trajes con
                asesoramiento personalizado y ajustes a medida en nuestro local.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={onExploreCatalog}
                className="px-7 py-4 bg-[#F6F5F2] text-[#141413] text-[11px] tracking-[0.16em] uppercase font-semibold hover:bg-white transition-colors duration-300 inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Explorar colección</span>
                <ArrowDown className="w-3.5 h-3.5 stroke-[2]" />
              </button>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="px-7 py-4 border border-[#F6F5F2]/25 text-[#F6F5F2] text-[11px] tracking-[0.16em] uppercase font-medium hover:border-[#F6F5F2]/65 hover:bg-white/[0.04] transition-all duration-300 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Alquiler y consultas</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
              </button>
            </motion.div>
          </div>

          {/* Bottom Architectural Metadata Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="pt-12 mt-10 lg:mt-0 border-t border-white/10 grid grid-cols-3 gap-4"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/40">
                Trayectoria
              </p>
              <p className="text-sm font-medium text-[#F6F5F2] mt-1">133 años</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/40">
                Servicios
              </p>
              <p className="text-sm font-medium text-[#F6F5F2] mt-1">Venta y Alquiler</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/40">
                Comunidad
              </p>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-[#F6F5F2] mt-1 inline-flex items-center gap-1 hover:text-[#DFD7CC] transition-colors"
              >
                <span>{BRAND_INFO.instagramFollowers}</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Architectural Showroom Photography Frame */}
        <div className="lg:col-span-7 xl:col-span-7 relative min-h-[62svh] sm:min-h-[70svh] lg:min-h-[100svh] order-1 lg:order-2 overflow-hidden bg-[#1E1D1B]">
          <motion.img
            initial={{ scale: 1.06, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            src="/images/store-showroom-moody.jpg"
            alt="Showroom sportsman con modelos vistiendo trajes sastreros bajo iluminación cálida"
            className="absolute inset-0 w-full h-full object-cover object-[50%_22%]"
          />

          {/* Subtle vignette for top navbar legibility & left seam integration */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#141413]/55 via-transparent to-[#141413]/65 lg:to-[#141413]/35 pointer-events-none" />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#141413] to-transparent pointer-events-none" />

          {/* Understated Editorial Plate Label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden sm:flex absolute bottom-8 right-8 items-center gap-4 bg-[#141413]/72 backdrop-blur-md border border-white/12 px-4 py-2.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C58A4B]" />
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#F6F5F2]/85">
              SHOWROOM · 9 DE JULIO 801
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
