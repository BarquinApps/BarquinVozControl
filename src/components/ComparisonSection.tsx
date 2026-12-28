import React from 'react';
import { Check, Download, Minus, Sparkles, X } from 'lucide-react';
import type { Lang } from '../data/commands';

interface ComparisonSectionProps {
  lang: Lang;
}

interface ComparisonRow {
  feature: string;
  bvc: string;
  cloud: string;
  alttab: string;
}

const CONTENT: Record<
  Lang,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    colFeature: string;
    colBvc: string;
    colCloud: string;
    colAlttab: string;
    cta: string;
    ctaSub: string;
    rows: ComparisonRow[];
  }
> = {
  es: {
    eyebrow: '¿POR QUÉ BVC PRO?',
    title: 'Lo que un asistente en la nube o el Alt+Tab no pueden hacer',
    subtitle:
      'Pensado para partidas competitivas, directos en Discord y sesiones largas de PC sin salir de tu ventana ni regalar tu audio.',
    colFeature: 'Capacidad',
    colBvc: 'BVC Pro (v1.6.0)',
    colCloud: 'Asistentes en la nube',
    colAlttab: 'Alt+Tab manual',
    cta: 'Probar 72 horas gratis ahora',
    ctaSub: 'Sin tarjeta · Después 2,99 €/mes (1,49 € 1.er mes con FUNDADOR50)',
    rows: [
      {
        feature: 'Privacidad 100 % offline (tu voz nunca sale del PC)',
        bvc: 'Sí, Whisper local GPU/CPU',
        cloud: 'No, sube tu audio a servidores',
        alttab: 'N/A',
      },
      {
        feature: 'Discord Stream On / Off sin perder foco del juego',
        bvc: 'Sí, filtra Overlay y vuelve al juego',
        cloud: 'No',
        alttab: 'Minimiza o corta la partida',
      },
      {
        feature: 'Volumen por app (±35 % / %) y por pestaña del navegador',
        bvc: 'Sí (Win11 + Opera/Chrome/Edge/Firefox)',
        cloud: 'Solo volumen general',
        alttab: 'Manual y lento',
      },
      {
        feature: 'Entiende español natural y acento andaluz',
        bvc: 'Normalizador fonético integrado',
        cloud: 'Falla con seseo, ceceo y -s aspirada',
        alttab: 'N/A',
      },
      {
        feature: 'Silencioso (sin respuestas habladas molestas)',
        bvc: 'Cero TTS, solo ejecuta (< 0,25 s)',
        cloud: 'Interrumpe tu partida hablando',
        alttab: 'Sí',
      },
      {
        feature: 'Compatible con GPUs NVIDIA, AMD, Intel y CPU',
        bvc: 'CUDA + Vulkan automático + CPU',
        cloud: 'Requiere internet permanente',
        alttab: 'Sí',
      },
    ],
  },
  en: {
    eyebrow: 'WHY BVC PRO?',
    title: 'What cloud assistants and Alt+Tab simply cannot do',
    subtitle:
      'Engineered for competitive gaming, Discord streaming, and fast PC multitasking without leaving your game or uploading your mic.',
    colFeature: 'Capability',
    colBvc: 'BVC Pro (v1.6.0)',
    colCloud: 'Cloud Assistants',
    colAlttab: 'Manual Alt+Tab',
    cta: 'Start your 72-hour free trial',
    ctaSub: 'No card required · Then €2.99/mo (€1.49 first month with FUNDADOR50)',
    rows: [
      {
        feature: '100% offline privacy (audio never leaves your PC)',
        bvc: 'Yes, local GPU/CPU Whisper',
        cloud: 'No, uploads voice to servers',
        alttab: 'N/A',
      },
      {
        feature: 'Discord Stream On / Off without losing game focus',
        bvc: 'Yes, filters Overlay & restores focus',
        cloud: 'No',
        alttab: 'Minimizes or disrupts game',
      },
      {
        feature: 'Per-app (±35% / %) and per-browser-tab volume',
        bvc: 'Yes (Win11 + Opera/Chrome/Edge/Firefox)',
        cloud: 'Master volume only',
        alttab: 'Slow & manual',
      },
      {
        feature: 'Natural Spanish / Andalusian & Strict EN mode',
        bvc: 'Built-in phonetic normalizer + 0 s EN',
        cloud: 'Struggles with regional accents',
        alttab: 'N/A',
      },
      {
        feature: 'Silent execution (zero annoying spoken replies)',
        bvc: 'Zero TTS, acts in < 0.25 s',
        cloud: 'Talks over your game audio',
        alttab: 'Yes',
      },
      {
        feature: 'Runs on NVIDIA, AMD, Intel GPUs & CPU',
        bvc: 'Auto CUDA + Vulkan + CPU fallback',
        cloud: 'Needs constant internet',
        alttab: 'Yes',
      },
    ],
  },
};

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({ lang }) => {
  const c = CONTENT[lang];

  return (
    <section id="comparativa" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/30 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            {c.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {c.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{c.subtitle}</p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-3xl border border-[#334155]/90 bg-[#0B1222]/90 shadow-2xl shadow-black/40">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#334155]/80 text-xs font-mono uppercase tracking-wider">
                <th className="px-6 py-4 text-slate-400">{c.colFeature}</th>
                <th className="bg-[#2563EB]/15 px-6 py-4 text-[#38BDF8]">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <Sparkles className="h-3.5 w-3.5" />
                    {c.colBvc}
                  </span>
                </th>
                <th className="px-6 py-4 text-slate-400">{c.colCloud}</th>
                <th className="px-6 py-4 text-slate-400">{c.colAlttab}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#334155]/60 text-sm">
              {c.rows.map((row) => (
                <tr key={row.feature} className="transition-colors hover:bg-[#1E293B]/35">
                  <td className="px-6 py-4 font-medium text-slate-200">{row.feature}</td>
                  <td className="bg-[#2563EB]/10 px-6 py-4 font-semibold text-white">
                    <span className="inline-flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                      <span>{row.bvc}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    <span className="inline-flex items-start gap-2">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/80" />
                      <span>{row.cloud}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    <span className="inline-flex items-start gap-2">
                      <Minus className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      <span>{row.alttab}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-2 text-center">
          <a
            href="#descargar-windows"
            className="inline-flex items-center gap-2.5 rounded-xl bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_26px_rgba(37,99,235,0.45)] transition-all hover:bg-blue-500 hover:shadow-[0_0_32px_rgba(56,189,248,0.5)]"
          >
            <Download className="h-4 w-4" />
            <span>{c.cta}</span>
          </a>
          <p className="font-mono text-xs text-slate-400">{c.ctaSub}</p>
        </div>
      </div>
    </section>
  );
};
