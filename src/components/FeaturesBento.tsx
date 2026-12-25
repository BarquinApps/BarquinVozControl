import React from 'react';
import {
  ArrowRight,
  Brain,
  Check,
  Cpu,
  Globe,
  Languages,
  MonitorPlay,
  PlaySquare,
  Sliders,
  Smartphone,
  Volume2,
} from 'lucide-react';
import type { Translations } from '../data/translations';

interface FeaturesBentoProps {
  t: Translations;
  wakeWord: string;
}

export const FeaturesBento: React.FC<FeaturesBentoProps> = ({ t, wakeWord }) => {
  const { cards, androidStrip } = t.features;

  return (
    <section id="funciones" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            {t.features.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.features.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            {t.features.subtitle}
          </p>
        </div>

        {/* 6-Card Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Whisper CUDA & Andalusian Accent (span 7) */}
          <div className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all hover:border-[#38BDF8]/50 lg:col-span-7">
            <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#2563EB]/15 blur-3xl transition-opacity group-hover:opacity-100" />
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#38BDF8]">
                <Cpu className="h-3.5 w-3.5" />
                {cards.whisper.badge}
              </span>
              <span className="font-mono text-xs font-semibold text-[#22C55E]">
                float16 CUDA / int8 CPU
              </span>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
              {cards.whisper.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {cards.whisper.desc}
            </p>
            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {cards.whisper.bullets.map((bullet) => (
                <div
                  key={bullet}
                  className="flex items-start gap-2 rounded-xl border border-[#334155]/80 bg-[#0F172A]/60 p-3 text-xs text-slate-300"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22C55E]" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Discord Stream On (span 5) */}
          <div className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all hover:border-[#38BDF8]/50 lg:col-span-5">
            <div className="pointer-events-none absolute -bottom-16 -right-10 h-44 w-44 rounded-full bg-indigo-500/15 blur-3xl" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-300">
              <MonitorPlay className="h-3.5 w-3.5" />
              {cards.discord.badge}
            </span>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              {cards.discord.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {cards.discord.desc}
            </p>
            <p className="mt-3 font-mono text-[11px] text-slate-400">
              {cards.discord.exampleNote}
            </p>
            <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
              {cards.discord.examples.map((ex) => (
                <div
                  key={ex}
                  className="flex items-center justify-between rounded-lg border border-[#334155]/80 bg-[#0F172A]/75 px-3 py-1.5 font-mono text-xs text-slate-200"
                >
                  <span>
                    “<span className="text-[#38BDF8]">{wakeWord}</span>, {ex}”
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Volume Mixer ±35% & Multi-browser (span 5) */}
          <div className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all hover:border-[#38BDF8]/50 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#22C55E]">
              <Sliders className="h-3.5 w-3.5" />
              {cards.mixer.badge}
            </span>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              {cards.mixer.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {cards.mixer.desc}
            </p>

            {/* Visual Mini Mixer Preview */}
            <div className="mt-4 space-y-2.5 rounded-xl border border-[#334155]/80 bg-[#0F172A]/75 p-3.5">
              {[
                { app: 'Aniimo', pct: 80, color: 'bg-[#22C55E]', delta: '+35%' },
                { app: 'Discord', pct: 40, color: 'bg-[#38BDF8]', delta: '40%' },
                { app: 'Opera · YouTube tab', pct: 35, color: 'bg-[#2563EB]', delta: '-35%' },
              ].map((row) => (
                <div key={row.app} className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="flex items-center gap-1.5 text-slate-200">
                      <Volume2 className="h-3 w-3 text-slate-400" />
                      {row.app}
                    </span>
                    <span className="text-slate-400">{row.delta}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1E293B]">
                    <div
                      className={`h-full rounded-full ${row.color}`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
              <Globe className="h-3.5 w-3.5 text-[#38BDF8]" />
              {cards.mixer.browsers}
            </p>
          </div>

          {/* Card 4: Strict Bilingual ES / EN (span 7) */}
          <div className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all hover:border-[#38BDF8]/50 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/40 bg-[#2563EB]/15 px-3 py-1 font-mono text-[11px] font-semibold text-blue-300">
              <Languages className="h-3.5 w-3.5" />
              {cards.bilingual.badge}
            </span>
            <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
              {cards.bilingual.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {cards.bilingual.desc}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#2563EB]/40 bg-[#0F172A]/80 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-white">ES · Español</span>
                  <span className="rounded bg-[#22C55E]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#22C55E]">
                    EN OFF
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-[#38BDF8]">{cards.bilingual.esExample}</p>
              </div>
              <div className="rounded-xl border border-[#334155] bg-[#0F172A]/80 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-white">EN · English</span>
                  <span className="rounded bg-[#22C55E]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#22C55E]">
                    ES OFF
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-[#38BDF8]">{cards.bilingual.enExample}</p>
              </div>
            </div>
          </div>

          {/* Card 5: Multimedia, YouTube/Twitch & Clips (span 6) */}
          <div className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all hover:border-[#38BDF8]/50 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#38BDF8]">
              <PlaySquare className="h-3.5 w-3.5" />
              {cards.media.badge}
            </span>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              {cards.media.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {cards.media.desc}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {cards.media.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-lg border border-[#334155] bg-[#0F172A]/75 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Card 6: Apps, Windows & Local Adaptive Vocab (span 6) */}
          <div className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all hover:border-[#38BDF8]/50 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#22C55E]">
              <Brain className="h-3.5 w-3.5" />
              {cards.vocab.badge}
            </span>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              {cards.vocab.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {cards.vocab.desc}
            </p>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#334155] bg-[#0F172A]/75 px-3.5 py-2.5 font-mono text-xs">
              <span className="text-[#38BDF8]">{cards.vocab.fileTag}</span>
              <span className="rounded bg-[#22C55E]/15 px-2 py-0.5 text-[10px] font-semibold text-[#22C55E]">
                LOCAL JSON
              </span>
            </div>
          </div>
        </div>

        {/* Android Companion Highlight Strip */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#334155] bg-gradient-to-r from-[#1E293B]/90 via-[#1E293B]/75 to-[#0F172A] p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#22C55E]">
                <Smartphone className="h-3.5 w-3.5" />
                {androidStrip.badge}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                {androidStrip.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{androidStrip.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {androidStrip.pills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-md border border-[#334155] bg-[#0F172A]/80 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#descargar-android"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#22C55E]/40 bg-[#22C55E]/15 px-5 py-3 text-sm font-semibold text-[#22C55E] transition-all hover:bg-[#22C55E]/25"
            >
              {androidStrip.cta}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
