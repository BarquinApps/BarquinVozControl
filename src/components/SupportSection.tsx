import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  COMMUNITY_LINKS,
  FOUNDER_PROMO,
  STRIPE_PAYMENT_LINK_URL,
} from '../config/releases';
import type { Lang } from '../data/commands';
import type { Translations } from '../data/translations';

interface SupportSectionProps {
  lang: Lang;
  t: Translations;
}

export const SupportSection: React.FC<SupportSectionProps> = ({ lang, t }) => {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(FOUNDER_PROMO.code).catch(() => {});
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2400);
  };

  return (
    <section id="apoyar" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#2563EB]/45 bg-gradient-to-br from-[#1E293B]/95 via-[#13223A]/90 to-[#0F172A] p-8 shadow-2xl shadow-[#2563EB]/15 sm:p-12">
          {/* Ambient Glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2563EB]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#22C55E]/15 blur-3xl" />

          <div className="relative text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/45 bg-[#22C55E]/15 px-4 py-1.5 font-mono text-xs font-semibold text-[#22C55E]">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === 'es' ? 'PRECIO TRANSPARENTE · OFERTA FUNDADORES' : 'TRANSPARENT PRICING · FOUNDERS OFFER'}
            </span>

            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {lang === 'es'
                ? '72 horas gratis sin tarjeta. Después solo 2,99 €/mes.'
                : '72 hours free, no card required. Then just €2.99/month.'}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {lang === 'es'
                ? 'Software 100 % independiente creado por Barquin, sin anuncios ni telemetría. Descarga BVC Pro v1.6.0, pruébalo 3 días completos en tu PC y, si te convence, usa el cupón de lanzamiento para pagar solo 1,49 € tu primer mes.'
                : '100% independent software built by Barquin, with zero ads and zero telemetry. Download BVC Pro v1.6.0, test every feature free for 3 days, and use our launch code to pay just €1.49 for your first month.'}
            </p>

            {/* Philosophy Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {t.support.philosophyPills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#334155] bg-[#0F172A]/80 px-3 py-1 font-mono text-xs text-slate-200"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
                  {pill}
                </span>
              ))}
            </div>

            {/* Founder Code Box */}
            {FOUNDER_PROMO.active && (
              <div className="mx-auto mt-7 flex max-w-md flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#22C55E]/40 bg-[#0B1222]/90 px-4 py-3 text-left">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {lang === 'es'
                      ? `Cupón lanzamiento (máx. ${FOUNDER_PROMO.maxUses} usos)`
                      : `Launch code (max ${FOUNDER_PROMO.maxUses} uses)`}
                  </p>
                  <p className="font-mono text-lg font-extrabold tracking-wider text-[#22C55E]">
                    {FOUNDER_PROMO.code}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#334155] bg-[#1E293B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#22C55E]"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                      <span className="text-[#22C55E]">
                        {lang === 'es' ? '¡Copiado!' : 'Copied!'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span>{lang === 'es' ? 'Copiar cupón' : 'Copy code'}</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#descargar-windows"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-7 py-4 text-base font-bold text-white shadow-[0_0_28px_rgba(37,99,235,0.45)] transition-all hover:bg-blue-500 hover:shadow-[0_0_34px_rgba(56,189,248,0.5)] active:scale-[0.99] sm:w-auto"
              >
                <Download className="h-4 w-4" />
                <span>
                  {lang === 'es' ? 'Descargar prueba gratis 72 h' : 'Download 72h free trial'}
                </span>
              </a>

              <a
                href={STRIPE_PAYMENT_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#334155] bg-[#0F172A]/85 px-6 py-4 text-sm font-semibold text-slate-100 transition-all hover:border-[#38BDF8] hover:text-white sm:w-auto"
              >
                <span>
                  {lang === 'es' ? 'Suscribirse ahora (Stripe)' : 'Subscribe now (Stripe)'}
                </span>
                <ExternalLink className="h-4 w-4 text-[#38BDF8]" />
              </a>

              {COMMUNITY_LINKS.discord && (
                <a
                  href={COMMUNITY_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#5865F2]/50 bg-[#5865F2]/15 px-6 py-4 text-sm font-semibold text-indigo-100 transition-all hover:bg-[#5865F2]/25 hover:text-white sm:w-auto"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Discord</span>
                </a>
              )}
            </div>

            <p className="mt-4 text-xs text-slate-400">
              {lang === 'es'
                ? 'Cancela en 1 clic desde el Portal de Facturación cuando quieras · Licencia transferible entre PCs.'
                : 'Cancel anytime in 1 click via the Billing Portal · Transferable license between PCs.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
