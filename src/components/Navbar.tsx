import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND_INFO } from '../data/brand';

interface NavbarProps {
  savedCount: number;
  onOpenFittingDrawer: () => void;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { label: 'Colección', href: '#coleccion' },
  { label: 'Alquiler', href: '#alquiler' },
  { label: 'Historia', href: '#historia' },
  { label: 'El Local', href: '#contacto' },
];

export const Navbar: React.FC<NavbarProps> = ({
  savedCount,
  onOpenFittingDrawer,
  onOpenInquiry,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isLightHeader = scrolled || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          isLightHeader
            ? 'bg-[#F6F5F2]/92 backdrop-blur-md border-b border-[#141413]/10 text-[#141413]'
            : 'bg-transparent border-b border-white/10 text-[#F6F5F2]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          {/* Left: Brand */}
          <a
            href="#inicio"
            aria-label="sportsman inicio"
            className="focus:outline-none group"
          >
            <BrandMark
              variant="wordmark"
              theme={isLightHeader ? 'light' : 'dark'}
              showEst
            />
          </a>

          {/* Center: Desktop Nav */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[12px] tracking-[0.14em] uppercase font-medium transition-opacity duration-200 hover:opacity-100 ${
                  isLightHeader ? 'text-[#141413]/70' : 'text-[#F6F5F2]/75'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onOpenFittingDrawer}
              aria-label={`Abrir mi selección de prendas (${savedCount})`}
              className={`relative inline-flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase font-medium px-3 py-2 transition-colors cursor-pointer ${
                isLightHeader
                  ? 'text-[#141413]/80 hover:text-[#141413]'
                  : 'text-[#F6F5F2]/85 hover:text-white'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 stroke-[1.75]" />
              <span className="hidden sm:inline">Selección</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full transition-colors ${
                  savedCount > 0
                    ? isLightHeader
                      ? 'bg-[#141413] text-[#F6F5F2]'
                      : 'bg-[#F6F5F2] text-[#141413]'
                    : isLightHeader
                    ? 'bg-[#141413]/8 text-[#141413]/60'
                    : 'bg-white/12 text-white/70'
                }`}
              >
                {savedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenInquiry}
              className={`hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase font-medium transition-all duration-300 cursor-pointer ${
                isLightHeader
                  ? 'bg-[#141413] text-[#F6F5F2] hover:bg-[#2c2a27]'
                  : 'bg-[#F6F5F2] text-[#141413] hover:bg-white'
              }`}
            >
              <span>Agendar cita</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="lg:hidden p-2 -mr-2 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5 stroke-[1.75]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.75]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 bg-[#F6F5F2] pt-28 pb-10 px-6 flex flex-col justify-between lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-5 flex items-baseline justify-between group"
                >
                  <span className="text-2xl font-light tracking-[-0.02em] text-[#141413]">
                    {link.label}
                  </span>
                  <span className="font-mono text-[11px] text-[#6A6660]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenInquiry();
                  }}
                  className="w-full py-4 bg-[#141413] text-[#F6F5F2] text-xs tracking-[0.16em] uppercase font-medium flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Agendar cita de prueba</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href={BRAND_INFO.consultationFormUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 border border-[#141413]/20 text-[#141413] text-xs tracking-[0.15em] uppercase font-medium flex items-center justify-center gap-2"
                >
                  <span>Formulario oficial de consultas</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex items-center justify-between text-xs text-[#6A6660] pt-4 border-t border-[#141413]/10">
                <span>{BRAND_INFO.address}</span>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 text-[#141413]"
                >
                  {BRAND_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
