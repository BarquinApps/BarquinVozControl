import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageSquare,
  Monitor,
  PlayCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { COMMUNITY_LINKS, FOUNDER_PROMO } from './config/releases';
import { CommandExplorer } from './components/CommandExplorer';
import { ComparisonSection } from './components/ComparisonSection';
import { DemoVideoSection } from './components/DemoVideoSection';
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
  const [copiedPromo, setCopiedPromo] = useState(false);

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

  const handleCopyPromo = () => {
    navigator.clipboard?.writeText(FOUNDER_PROMO.code).catch(() => {});
    setCopiedPromo(true);
    window.setTimeout(() => setCopiedPromo(false), 2400);
  };

  const hasDiscord = Boolean(COMMUNITY_LINKS.discord);
  const hasDemoVideo = Boolean(COMMUNITY_LINKS.demoVideoUrl);

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100">
      <Navbar lang={lang} onToggleLang={setLang} t={t} />

      <main>
        {/* HERO SECTION */}
        <section
          id="inicio"
          className="bg-grid-tech relative overflow-hidden pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pt-32"
        >
          {/* Ambient Tech Radial Glows */}
          <div className="pointer-events-none absolute left-1/4 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-[120px]" />
          <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Founder Launch Offer Ribbon */}
            {FOUNDER_PROMO.active && (
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#22C55E]/35 bg-gradient-to-r from-[#22C55E]/15 via-[#1E293B]/90 to-[#2563EB]/15 px-4 py-2.5 text-xs shadow-lg shadow-black/20 sm:px-5">
                <div className="flex flex-wrap items-center gap-2 text-slate-200">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#22C55E]/20 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[#22C55E]">
                    <Sparkles className="h-3 w-3" />
                    {lang === 'es' ? 'Oferta Fundadores' : 'Founders Offer'}
                  </span>
                  <span>
                    {lang === 'es' ? (
                      <>
                        Prueba <strong>72 h gratis sin tarjeta</strong> y consigue tu 1.er mes al{' '}
                        <strong className="text-white">50 % ({FOUNDER_PROMO.priceFirstMonth})</strong>{' '}
                        con el cupón{' '}
                        <code className="rounded bg-[#0F172A] px-1.5 py-0.5 font-mono font-bold text-[#38BDF8]">
                          {FOUNDER_PROMO.code}
                        </code>{' '}
                        (primeros {FOUNDER_PROMO.maxUses} usuarios).
                      </>
                    ) : (
                      <>
                        Try <strong>72 h free (no card)</strong> and get your 1st month{' '}
                        <strong className="text-white">50% off (€1.49)</strong> with code{' '}
                        <code className="rounded bg-[#0F172A] px-1.5 py-0.5 font-mono font-bold text-[#38BDF8]">
                          {FOUNDER_PROMO.code}
                        </code>{' '}
                        (first {FOUNDER_PROMO.maxUses} founders).
                      </>
                    )}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPromo}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#0F172A]/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-100 transition-colors hover:border-[#22C55E] hover:text-white"
                >
                  {copiedPromo ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                      <span className="text-[#22C55E]">
                        {lang === 'es' ? '¡Cupón copiado!' : 'Code copied!'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span>
                        {lang === 'es' ? `Copiar ${FOUNDER_PROMO.code}` : `Copy ${FOUNDER_PROMO.code}`}
                      </span>
                    </>
                  )}
                </button>
              </div>
            )}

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

                {/* Primary Conversion Buttons (100% focused on Windows 11 Pro) */}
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

                  {hasDiscord ? (
                    <a
                      href={COMMUNITY_LINKS.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-center gap-3 rounded-xl border border-[#5865F2]/50 bg-[#1E293B]/90 px-6 py-3.5 text-left text-white transition-all hover:border-[#5865F2] hover:bg-[#5865F2]/20 active:scale-[0.99]"
                    >
                      <MessageSquare className="h-5 w-5 shrink-0 text-[#818CF8]" />
                      <div>
                        <span className="block text-sm font-bold leading-tight">
                          {lang === 'es' ? 'Únete al Discord oficial' : 'Join official Discord'}
                        </span>
                        <span className="block font-mono text-[11px] text-slate-400">
                          {lang === 'es'
                            ? 'Soporte, betas Android & cupón'
                            : 'Support, Android beta & promo'}
                        </span>
                      </div>
                    </a>
                  ) : hasDemoVideo ? (
                    <a
                      href={COMMUNITY_LINKS.demoVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-center gap-3 rounded-xl border border-[#334155] bg-[#1E293B]/90 px-6 py-3.5 text-left text-white transition-all hover:border-[#38BDF8]/70 hover:bg-[#1E293B] active:scale-[0.99]"
                    >
                      <PlayCircle className="h-5 w-5 shrink-0 text-[#38BDF8]" />
                      <div>
                        <span className="block text-sm font-bold leading-tight">
                          {lang === 'es' ? 'Ver demo real (25 s)' : 'Watch real demo (25 s)'}
                        </span>
                        <span className="block font-mono text-[11px] text-slate-400">
                          {lang === 'es'
                            ? 'Voz real + Discord en directo'
                            : 'Real voice + live Discord'}
                        </span>
                      </div>
                    </a>
                  ) : (
                    <a
                      href="#demo-real"
                      className="group flex items-center justify-center gap-3 rounded-xl border border-[#334155] bg-[#1E293B]/90 px-6 py-3.5 text-left text-white transition-all hover:border-[#38BDF8]/70 hover:bg-[#1E293B] active:scale-[0.99]"
                    >
                      <PlayCircle className="h-5 w-5 shrink-0 text-[#38BDF8]" />
                      <div>
                        <span className="block text-sm font-bold leading-tight">
                          {lang === 'es' ? 'Ver vídeo demo real (1:15)' : 'Watch real demo (1:15)'}
                        </span>
                        <span className="block font-mono text-[11px] text-slate-400">
                          {lang === 'es'
                            ? 'Voz real en Windows 11 sin cortes'
                            : 'Uncut real voice on Windows 11'}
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

        <DemoVideoSection lang={lang} />
        <FeaturesBento t={t} wakeWord={activeWakeWord} />
        <ComparisonSection lang={lang} />
        <CommandExplorer
          lang={lang}
          t={t}
          wakeWord={activeWakeWord}
          onWakeWordChange={setWakeWord}
          onTryCommand={handleTryCommand}
        />
        <DownloadCenter lang={lang} t={t} />
        <RoadmapSection t={t} />
        <SupportSection lang={lang} t={t} />
        <FaqSection t={t} />
      </main>

      <Footer lang={lang} t={t} />
    </div>
  );
};

export default App;
