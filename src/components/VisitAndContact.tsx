import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import type { CatalogItem } from '../types/catalog';

export interface SavedLook {
  item: CatalogItem;
  size?: string;
}

interface VisitAndContactProps {
  savedLooks: SavedLook[];
  onRemoveSaved: (itemId: string) => void;
  prefillReason?: string;
  prefillNote?: string;
}

const INQUIRY_REASONS = [
  'Alquiler de Traje',
  'Venta de Traje',
  'Egresados',
  'Bodas & Novios',
  'Indumentaria Informal',
  'Consulta General',
];

export const VisitAndContact: React.FC<VisitAndContactProps> = ({
  savedLooks,
  onRemoveSaved,
  prefillReason,
  prefillNote,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('Alquiler de Traje');
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillReason) {
      const matched = INQUIRY_REASONS.find((r) =>
        r.toLowerCase().includes(prefillReason.toLowerCase().split(' ')[0])
      );
      if (matched) setReason(matched);
    }
  }, [prefillReason]);

  useEffect(() => {
    if (prefillNote) {
      setMessage(prefillNote);
      setSubmitted(false);
    }
  }, [prefillNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contacto"
      className="py-24 md:py-32 bg-[#F6F5F2] text-[#141413] border-b border-[#141413]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#141413]/12 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#6A6660] block">
              05 · Visitanos &amp; Consultas
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-light tracking-[-0.03em] leading-[1.08] text-[#141413]">
              Te esperamos en{' '}
              <span className="font-serif italic font-normal text-[#6E6056]">
                nuestro local.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] text-[#5C5852] font-light leading-relaxed max-w-md lg:ml-auto">
              Coordiná una cita de prueba para alquiler o venta de trajes, o acercate
              directamente a conocer la colección actual.
            </p>
          </div>
        </div>

        {/* Two-Column Store Details + Minimal Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 pt-16">
          {/* Left: Store Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start gap-4 pb-6 border-b border-[#141413]/10">
                <MapPin className="w-4 h-4 text-[#6E6056] mt-1 shrink-0 stroke-[1.75]" />
                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
                    Dirección
                  </p>
                  <p className="text-base font-medium text-[#141413]">
                    {BRAND_INFO.address}
                  </p>
                  <p className="text-sm text-[#5C5852] font-light">
                    {BRAND_INFO.city}, {BRAND_INFO.country}
                  </p>
                  <a
                    href={BRAND_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase font-medium text-[#141413] pt-1 underline underline-offset-4 hover:opacity-65 transition-opacity"
                  >
                    <span>Ver en Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 pb-6 border-b border-[#141413]/10">
                <Clock className="w-4 h-4 text-[#6E6056] mt-1 shrink-0 stroke-[1.75]" />
                <div className="space-y-2">
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
                    Horarios de atención
                  </p>
                  {BRAND_INFO.hours.map((entry) => (
                    <div key={entry.days} className="text-sm">
                      <span className="font-medium text-[#141413]">{entry.days}:</span>{' '}
                      <span className="text-[#5C5852] font-light">{entry.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Phone & Social */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#6E6056] mt-1 shrink-0 stroke-[1.75]" />
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
                      Teléfono
                    </p>
                    <a
                      href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-medium text-[#141413] hover:opacity-70 transition-opacity"
                    >
                      {BRAND_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram className="w-4 h-4 text-[#6E6056] mt-1 shrink-0 stroke-[1.75]" />
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
                      Instagram
                    </p>
                    <a
                      href={BRAND_INFO.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-[#141413] inline-flex items-center gap-1 hover:opacity-70 transition-opacity"
                    >
                      <span>{BRAND_INFO.instagramHandle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Official Google Form Card */}
            <div className="bg-[#ECEAE4] border border-[#141413]/12 p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6E6056]">
                  Canal Directo Oficial
                </span>
                <span className="w-2 h-2 rounded-full bg-[#6E6056]" />
              </div>
              <p className="text-sm text-[#3D3530] font-light leading-relaxed">
                ¿Preferís completar nuestro formulario directo de consultas de Instagram?
                Accedé al enlace oficial en un clic.
              </p>
              <a
                href={BRAND_INFO.consultationFormUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between w-full px-5 py-3.5 bg-[#141413] text-[#F6F5F2] text-[11px] tracking-[0.16em] uppercase font-medium hover:bg-[#2B2926] transition-colors"
              >
                <span>Abrir forms.gle oficial</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Consultation / Appointment Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#141413]/10 p-7 sm:p-10 lg:p-12">
              {submitted ? (
                <div className="py-10 space-y-6">
                  <div className="w-12 h-12 bg-[#ECEAE4] flex items-center justify-center text-[#141413]">
                    <CheckCircle2 className="w-5 h-5 stroke-[1.75]" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6E6056]">
                      Solicitud Registrada
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[#141413]">
                      Gracias, {name}.
                    </h3>
                    <p className="text-sm text-[#5C5852] font-light leading-relaxed max-w-lg">
                      Recibimos tu consulta sobre{' '}
                      <strong className="font-medium text-[#141413]">{reason}</strong>
                      {eventDate ? ` para la fecha ${eventDate}` : ''}. Nuestro equipo se
                      pondrá en contacto al {phone}.
                    </p>
                  </div>

                  {savedLooks.length > 0 && (
                    <div className="pt-4 border-t border-[#141413]/10 space-y-2">
                      <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660]">
                        Prendas adjuntas para probar en local
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {savedLooks.map(({ item, size }) => (
                          <span
                            key={item.id}
                            className="px-3 py-1.5 bg-[#F6F5F2] border border-[#141413]/10 text-xs text-[#141413]"
                          >
                            {item.name}
                            {size ? ` · Talle ${size}` : ''}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={BRAND_INFO.consultationFormUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3.5 bg-[#141413] text-[#F6F5F2] text-[11px] tracking-[0.16em] uppercase font-medium inline-flex items-center gap-2 hover:bg-[#2B2926] transition-colors"
                    >
                      <span>Enviar también por Forms oficial</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setEventDate('');
                        setMessage('');
                      }}
                      className="px-5 py-3.5 border border-[#141413]/20 text-[11px] tracking-[0.15em] uppercase font-medium text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
                    >
                      Nueva consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6A6660]">
                      Agendar Cita o Consulta
                    </p>
                    <h3 className="text-2xl font-light tracking-[-0.02em] text-[#141413]">
                      Reservá tu prueba personalizada
                    </h3>
                  </div>

                  {/* Attached Shortlist Looks */}
                  {savedLooks.length > 0 && (
                    <div className="p-4 bg-[#F6F5F2] border border-[#141413]/10 space-y-2.5">
                      <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660]">
                        Tu selección adjunta ({savedLooks.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {savedLooks.map(({ item, size }) => (
                          <span
                            key={item.id}
                            className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#141413]/12 text-xs text-[#141413]"
                          >
                            <span>
                              {item.name}
                              {size ? ` (${size})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemoveSaved(item.id)}
                              aria-label={`Quitar ${item.name}`}
                              className="text-[#6A6660] hover:text-[#141413] cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Reason Pills */}
                  <div className="space-y-2.5">
                    <label className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660] block">
                      Motivo de consulta
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_REASONS.map((option) => {
                        const active = reason === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setReason(option)}
                            className={`px-3.5 py-2 text-xs transition-colors border cursor-pointer ${
                              active
                                ? 'bg-[#141413] text-[#F6F5F2] border-[#141413]'
                                : 'bg-transparent text-[#5C5852] border-[#141413]/15 hover:border-[#141413]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660] block"
                      >
                        Nombre y apellido *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Lucas Fernández"
                        className="w-full pb-2.5 bg-transparent border-b border-[#141413]/22 focus:border-[#141413] focus:outline-none text-sm text-[#141413] placeholder:text-[#6A6660]/50 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-phone"
                        className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660] block"
                      >
                        WhatsApp o teléfono *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ej. 3442 55-1234"
                        className="w-full pb-2.5 bg-transparent border-b border-[#141413]/22 focus:border-[#141413] focus:outline-none text-sm text-[#141413] placeholder:text-[#6A6660]/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-date"
                        className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660] block"
                      >
                        Fecha estimada del evento (opcional)
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full pb-2.5 bg-transparent border-b border-[#141413]/22 focus:border-[#141413] focus:outline-none text-sm text-[#141413] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A6660] block"
                    >
                      Detalles adicionales (talle aproximado, color o preferencia)
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Contanos qué estás buscando o en qué franja horaria preferís pasar por el local..."
                      className="w-full pb-2.5 bg-transparent border-b border-[#141413]/22 focus:border-[#141413] focus:outline-none text-sm text-[#141413] placeholder:text-[#6A6660]/50 resize-none transition-colors"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="px-8 py-4 bg-[#141413] text-[#F6F5F2] text-[11px] tracking-[0.16em] uppercase font-semibold hover:bg-[#2B2926] transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
                    >
                      <span>Enviar solicitud de prueba</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <span className="text-[11px] text-[#6A6660] font-light">
                      Sin compromiso · Asesoramiento personalizado
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
