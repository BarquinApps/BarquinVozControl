import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Heart } from 'lucide-react';
import { PAYPAL_URL } from '../config/releases';
import type { Translations } from '../data/translations';

interface SupportSectionProps {
  t: Translations;
}

export const SupportSection: React.FC<SupportSectionProps> = ({ t }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyPaypal = () => {
    navigator.clipboard?.writeText(PAYPAL_URL).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="apoyar" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#0070BA]/50 bg-gradient-to-br from-[#1E293B]/95 via-[#13223A]/90 to-[#0F172A] p-8 shadow-2xl shadow-[#0070BA]/15 sm:p-12">
          {/* Ambient PayPal Blue Glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0070BA]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-3xl" />

          <div className="relative text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0070BA]/50 bg-[#0070BA]/20 px-4 py-1.5 font-mono text-xs font-semibold text-[#38BDF8]">
              <Heart className="h-3.5 w-3.5 fill-[#38BDF8] text-[#38BDF8]" />
              {t.support.eyebrow}
            </span>

            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.support.title}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.support.desc}
            </p>

            {/* Philosophy Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {t.support.philosophyPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-[#334155] bg-[#0F172A]/80 px-3 py-1 font-mono text-xs text-slate-300"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* PayPal Action Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={PAYPAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0070BA] px-7 py-4 text-base font-bold text-white shadow-[0_0_28px_rgba(0,112,186,0.45)] transition-all hover:bg-[#005EA6] hover:shadow-[0_0_34px_rgba(56,189,248,0.45)] active:scale-[0.99] sm:w-auto"
              >
                <span>{t.support.donateBtn}</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyPaypal}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#334155] bg-[#0F172A]/85 px-6 py-4 text-sm font-semibold text-slate-100 transition-all hover:border-[#38BDF8] hover:text-white sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#22C55E]" />
                    <span className="text-[#22C55E]">{t.support.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#38BDF8]" />
                    <span>{t.support.copyBtn}</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-4 font-mono text-xs text-slate-400">{PAYPAL_URL}</p>
            <p className="mt-2 text-xs text-slate-500">{t.support.authorNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
