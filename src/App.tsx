import React, { useEffect, useState } from 'react';
import { Clock, Monitor, ShieldCheck, Smartphone } from 'lucide-react';
import { RELEASES } from './config/releases';
import { CommandExplorer } from './components/CommandExplorer';
import { DownloadCenter } from './components/DownloadCenter';
import { FaqSection } from './components/FaqSection';
import { FeaturesBento } from './components/FeaturesBento';
import { Footer } from './components/Footer';
import { HeroSimulator } from './components/HeroSimulator';
import { Navbar } from './components/Navbar';
import { RoadmapSection } from './components/RoadmapSection';
import { SupportSection } from './components/SupportSection';
import type { Lang } from './data/commands';
import { TRANSLATIONS } from './data/translations';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('es');
  const [wakeWord, setWakeWord] = useState<string>('Jarvis');
  const [simTrigger, setSimTrigger] = useState<{ phrase: string; seq: number } | null>(null);

  const t = TRANSLATIONS[lang];
  const activeWakeWord = wakeWord.trim() || 'Jarvis';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  const handleTryCommand = (phrase: string) => {
    setSimTrigger((prev) => ({ phrase, seq: (prev?.seq ?? 0) + 1 }));
    const heroEl = document.getElementById('inicio');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100">
      <Navbar lang={lang} onToggleLang={setLang} t={t} />

      <main>
        {/* HERO SECTION */}
        <section
          id="inicio"
          className="bg-grid-tech relative overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pt-36"
        >
          {/* Ambient Tech Radial Glows */}
          <div className="pointer-events-none absolute left-1/4 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-[120px]" />
          <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Copy + CTAs + Badges */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#1E293B]/85 px-3.5 py-1.5 font-mono text-xs font-medium text-slate-200 shadow-sm">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#22C55E]" />
                  <span>{t.hero.pill}</span>
                </div>

                <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                  {t.hero.titleStart}
                  <span className="bg-gradient-to-r from-[#38BDF8] via-blue-400 to-[#2563EB] bg-clip-text text-transparent">
                    {t.hero.titleHighlight}
                  </span>
                  {t.hero.titleEnd}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {t.hero.subtitle}
                </p>

                {/* Primary Download Buttons */}
                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                  <a
                    href="#descargar-windows"
                    className="group flex items-center justify-center gap-3 rounded-xl bg-[#2563EB] px-6 py-3.5 text-left text-white shadow-[0_0_28px_rgba(37,99,235,0.45)] transition-all hover:bg-blue-500 hover:shadow-[0_0_34px_rgba(56,189,248,0.5)] active:scale-[0.99]"
                  >
                    <Monitor className="h-5 w-5 shrink-0" />
                    <div>
                      <span className="block text-sm font-bold leading-tight">
                        {t.hero.winBtn}
                      </span>
                      <span className="block font-mono text-[11px] text-blue-100/90">
                        {t.hero.winSub}
                      </span>
                    </div>
                  </a>

                  {RELEASES.android.available ? (
                    <a
                      href="#descargar-android"
                      className="group flex items-center justify-center gap-3 rounded-xl border border-[#334155] bg-[#1E293B]/90 px-6 py-3.5 text-left text-white transition-all hover:border-[#22C55E]/70 hover:bg-[#1E293B] active:scale-[0.99]"
                    >
                      <Smartphone className="h-5 w-5 shrink-0 text-[#22C55E]" />
                      <div>
                        <span className="block text-sm font-bold leading-tight">
                          {t.hero.andBtn}
                        </span>
                        <span className="block font-mono text-[11px] text-slate-400">
                          {t.hero.andSub}
                        </span>
                      </div>
                    </a>
                  ) : (
                    <a
                      href="#descargar-android"
                      className="group flex items-center justify-center gap-3 rounded-xl border border-amber-500/35 bg-[#1E293B]/65 px-6 py-3.5 text-left text-slate-200 transition-all hover:border-amber-400/60 hover:bg-[#1E293B]/85"
                    >
                      <Clock className="h-5 w-5 shrink-0 text-amber-400" />
                      <div>
                        <span className="block text-sm font-bold leading-tight text-amber-200">
                          {t.hero.andBtn}
                        </span>
                        <span className="block font-mono text-[11px] text-slate-400">
                          {t.hero.andSub}
                        </span>
                      </div>
                    </a>
                  )}
                </div>

                {/* Quick Trust Badges */}
                <div className="mt-7 flex flex-wrap gap-2">
                  {t.hero.badges.map((badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155]/90 bg-[#1E293B]/65 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Interactive BVC Live Simulator */}
              <div className="lg:col-span-6">
                <HeroSimulator
                  lang={lang}
                  t={t}
                  wakeWord={wakeWord}
                  onWakeWordChange={setWakeWord}
                  externalTrigger={simTrigger}
                />
              </div>
            </div>
          </div>
        </section>

        <FeaturesBento t={t} wakeWord={activeWakeWord} />
        <CommandExplorer
          lang={lang}
          t={t}
          wakeWord={activeWakeWord}
          onWakeWordChange={setWakeWord}
          onTryCommand={handleTryCommand}
        />
        <DownloadCenter lang={lang} t={t} />
        <RoadmapSection t={t} />
        <SupportSection t={t} />
        <FaqSection t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
};

export default App;
