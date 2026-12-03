import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F6F5F2] text-[#141413] pt-20 pb-12">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#141413]/12">
          {/* Brand Monogram */}
          <div className="md:col-span-4 space-y-6">
            <div className="w-24">
              <BrandMark variant="stacked" theme="light" />
            </div>
            <p className="text-sm text-[#5C5852] font-light leading-relaxed max-w-xs">
              {BRAND_INFO.tagline}. {BRAND_INFO.subline} en Concepción del Uruguay desde{' '}
              {BRAND_INFO.founded}.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
              Explorar
            </p>
            <ul className="space-y-2.5 text-sm font-light">
              <li>
                <a href="#coleccion" className="hover:opacity-60 transition-opacity">
                  Colección
                </a>
              </li>
              <li>
                <a href="#alquiler" className="hover:opacity-60 transition-opacity">
                  Venta &amp; Alquiler de Trajes
                </a>
              </li>
              <li>
                <a href="#historia" className="hover:opacity-60 transition-opacity">
                  Historia · Est. 1893
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:opacity-60 transition-opacity">
                  El Local &amp; Turnos
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div className="md:col-span-3 space-y-4">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
              El Local
            </p>
            <div className="space-y-1.5 text-sm font-light text-[#5C5852]">
              <p className="text-[#141413] font-medium">{BRAND_INFO.address}</p>
              <p>{BRAND_INFO.city}</p>
              <p className="pt-2">{BRAND_INFO.phone}</p>
            </div>
          </div>

          {/* Social & Direct Links */}
          <div className="md:col-span-2 space-y-4">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
              Contacto
            </p>
            <div className="flex flex-col space-y-2.5 text-sm font-light">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:opacity-60 transition-opacity"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND_INFO.consultationFormUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:opacity-60 transition-opacity"
              >
                <span>Consultas</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:opacity-60 transition-opacity"
              >
                <span>Cómo llegar</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6A6660]">
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase">
            © {BRAND_INFO.founded}—2026 {BRAND_INFO.name} · Todos los derechos reservados
          </p>
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase">
            {BRAND_INFO.instagramHandle}
          </p>
        </div>
      </div>
    </footer>
  );
};
