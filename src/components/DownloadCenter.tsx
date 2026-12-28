import React, { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  HardDrive,
  Info,
  MessageSquare,
  Monitor,
  Puzzle,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  COMMUNITY_LINKS,
  DOWNLOAD_SOURCE,
  FOUNDER_PROMO,
  GITHUB_RELEASES_URL,
  RELEASES,
  getDownloadUrl,
  getVirusTotalUrl,
  type ReleaseAsset,
} from '../config/releases';
import type { Lang } from '../data/commands';
import type { Translations } from '../data/translations';

interface DownloadCenterProps {
  lang: Lang;
  t: Translations;
}

export const DownloadCenter: React.FC<DownloadCenterProps> = ({ lang, t }) => {
  const [copiedSha, setCopiedSha] = useState<'windows' | 'android' | null>(null);
  const [copiedPromo, setCopiedPromo] = useState(false);
  const [extModalOpen, setExtModalOpen] = useState(false);
  const [selectedBrowser, setSelectedBrowser] = useState<'opera' | 'chrome' | 'edge' | 'firefox'>(
    'opera'
  );

  const winRelease = RELEASES.windows;
  const andRelease = RELEASES.android;

  const handleCopySha = (asset: ReleaseAsset) => {
    navigator.clipboard?.writeText(asset.sha256).catch(() => {});
    setCopiedSha(asset.id);
    window.setTimeout(() => setCopiedSha((prev) => (prev === asset.id ? null : prev)), 2200);
  };

  const handleCopyPromo = () => {
    navigator.clipboard?.writeText(FOUNDER_PROMO.code).catch(() => {});
    setCopiedPromo(true);
    window.setTimeout(() => setCopiedPromo(false), 2200);
  };

  const activeBrowserInfo =
    t.downloads.extModal.browsers.find((b) => b.id === selectedBrowser) ??
    t.downloads.extModal.browsers[0];

  return (
    <section id="descargar" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              {t.downloads.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.downloads.title}
            </h2>
            <p className="mt-3 text-base text-slate-400">{t.downloads.subtitle}</p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-[#22C55E]">
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
            {DOWNLOAD_SOURCE === 'local'
              ? t.downloads.sourceLocalBadge
              : t.downloads.sourceRemoteBadge}
          </span>
        </div>

        {/* Two Main Download Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* WINDOWS 11 CARD */}
          <div
            id="descargar-windows"
            className="glass-card relative flex flex-col justify-between overflow-hidden rounded-3xl border-[#2563EB]/40 p-6 shadow-xl shadow-black/30 sm:p-8"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#2563EB]/20 blur-3xl" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/35 bg-[#2563EB]/20 px-3 py-1 font-mono text-xs font-semibold text-[#38BDF8]">
                  <Monitor className="h-3.5 w-3.5" />
                  {t.downloads.winCard.badge}
                </span>
                <span className="rounded-lg bg-[#22C55E]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#22C55E]">
                  {winRelease.version}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                {t.downloads.winCard.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {t.downloads.winCard.desc}
              </p>

              {/* Metadata Grid */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 rounded-xl border border-[#334155] bg-[#0F172A]/80 p-3.5 font-mono text-xs">
                <div>
                  <span className="block text-[10px] uppercase text-slate-400">
                    {t.downloads.versionLabel}
                  </span>
                  <span className="mt-0.5 block font-semibold text-white">
                    {winRelease.version}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-slate-400">
                    {t.downloads.sizeLabel}
                  </span>
                  <span className="mt-0.5 block font-semibold text-[#38BDF8]">
                    {winRelease.size[lang]}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-slate-400">
                    {t.downloads.dateLabel}
                  </span>
                  <span className="mt-0.5 block font-semibold text-slate-200">
                    {winRelease.releaseDate[lang]}
                  </span>
                </div>
              </div>

              <p className="mt-3 flex items-start gap-2 text-xs text-slate-400">
                <HardDrive className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                <span>
                  <strong className="text-slate-200">{t.downloads.reqLabel}:</strong>{' '}
                  {winRelease.requirements[lang]}
                </span>
              </p>

              {/* Founder Promo Callout */}
              {FOUNDER_PROMO.active && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#22C55E]/35 bg-[#22C55E]/10 px-3.5 py-2.5 text-xs">
                  <div className="flex items-center gap-2 text-slate-200">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#22C55E]" />
                    <span>
                      {lang === 'es' ? (
                        <>
                          Cupón <strong className="font-mono text-white">{FOUNDER_PROMO.code}</strong>:
                          50 % dto. el 1.er mes ({FOUNDER_PROMO.priceFirstMonth})
                        </>
                      ) : (
                        <>
                          Code <strong className="font-mono text-white">{FOUNDER_PROMO.code}</strong>:
                          50% off 1st month (€1.49)
                        </>
                      )}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPromo}
                    className="inline-flex items-center gap-1 rounded-md border border-[#22C55E]/40 bg-[#0F172A]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#22C55E] transition-colors hover:bg-[#22C55E]/20"
                  >
                    {copiedPromo ? (
                      <>
                        <Check className="h-3 w-3" />
                        <span>{lang === 'es' ? 'Copiado' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{lang === 'es' ? 'Copiar' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Primary + Secondary Action Buttons */}
              <div className="mt-5 space-y-3">
                <a
                  href={getDownloadUrl(winRelease)}
                  download={winRelease.fileName}
                  target={DOWNLOAD_SOURCE === 'remote' ? '_blank' : undefined}
                  rel={DOWNLOAD_SOURCE === 'remote' ? 'noopener noreferrer' : undefined}
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-4 text-base font-bold text-white shadow-[0_0_28px_rgba(37,99,235,0.45)] transition-all hover:bg-blue-500 hover:shadow-[0_0_32px_rgba(56,189,248,0.5)] active:scale-[0.99]"
                >
                  <Download className="h-5 w-5" />
                  <span>{t.downloads.winCard.downloadBtn}</span>
                </a>

                {DOWNLOAD_SOURCE === 'remote' && (
                  <p className="text-center text-xs text-slate-400">
                    {lang === 'es' ? '¿No arranca la descarga? ' : 'Download not starting? '}
                    <a
                      href={GITHUB_RELEASES_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#38BDF8] underline decoration-[#38BDF8]/50 underline-offset-2 hover:text-white"
                    >
                      {lang === 'es'
                        ? 'Abrir directamente en GitHub Releases'
                        : 'Open directly on GitHub Releases'}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setExtModalOpen(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#334155] bg-[#0F172A]/85 px-4 py-3 text-xs font-semibold text-slate-200 transition-all hover:border-[#38BDF8]/60 hover:text-white sm:text-sm"
                >
                  <Puzzle className="h-4 w-4 text-[#38BDF8]" />
                  <span>{t.downloads.winCard.extBtn}</span>
                </button>
              </div>

              {/* SHA-256 + VirusTotal Trust Box */}
              <div className="mt-4 rounded-xl border border-[#334155]/90 bg-[#0B1222]/90 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-300">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" />
                    {t.downloads.shaLabel} · {winRelease.fileName}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={getVirusTotalUrl(winRelease.sha256)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#22C55E]/40 bg-[#22C55E]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#22C55E] transition-colors hover:bg-[#22C55E]/20"
                    >
                      <ShieldCheck className="h-3 w-3" />
                      <span>VirusTotal</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopySha(winRelease)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#334155] bg-[#1E293B] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 transition-colors hover:border-[#38BDF8] hover:text-white"
                    >
                      {copiedSha === 'windows' ? (
                        <>
                          <Check className="h-3 w-3 text-[#22C55E]" />
                          <span className="text-[#22C55E]">{t.downloads.shaCopied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{t.downloads.copySha}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <p
                  className="mt-1.5 truncate font-mono text-[11px] text-slate-400"
                  title={winRelease.sha256}
                >
                  {winRelease.sha256}
                </p>
              </div>

              {/* 3-Step Visual Guide */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t.downloads.winCard.stepsTitle}
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {t.downloads.winCard.steps.map((step, i) => (
                    <li
                      key={step.title}
                      className="flex items-start gap-3 rounded-xl border border-[#334155]/60 bg-[#0F172A]/60 p-3"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/25 font-mono text-xs font-bold text-[#38BDF8]">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white sm:text-sm">{step.title}</p>
                        <p className="mt-0.5 text-xs text-slate-400">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Enhanced SmartScreen Transparency Callout */}
            <div className="mt-5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div className="space-y-2">
                  <p className="text-xs font-bold text-amber-200">
                    {t.downloads.winCard.smartScreenTitle}
                  </p>
                  <p className="text-xs leading-relaxed text-amber-100/85">
                    {t.downloads.winCard.smartScreenDesc}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5 font-mono text-[11px] text-amber-200">
                    <span className="rounded bg-amber-500/20 px-2 py-0.5">
                      {lang === 'es' ? '1. Verifica en VirusTotal' : '1. Check VirusTotal'}
                    </span>
                    <span className="text-amber-400/70">→</span>
                    <span className="rounded bg-amber-500/20 px-2 py-0.5">
                      {lang === 'es' ? '2. Más información' : '2. More info'}
                    </span>
                    <span className="text-amber-400/70">→</span>
                    <span className="rounded bg-amber-500/20 px-2 py-0.5">
                      {lang === 'es' ? '3. Ejecutar de todas formas' : '3. Run anyway'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ANDROID APK CARD */}
          <div
            id="descargar-android"
            className={`glass-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 shadow-xl shadow-black/30 sm:p-8 ${
              andRelease.available ? 'border-[#22C55E]/30' : 'border-amber-500/35'
            }`}
          >
            <div
              className={`pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full blur-3xl ${
                andRelease.available ? 'bg-[#22C55E]/15' : 'bg-amber-500/10'
              }`}
            />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/15 px-3 py-1 font-mono text-xs font-semibold text-[#22C55E]">
                  <Smartphone className="h-3.5 w-3.5" />
                  {t.downloads.andCard.badge}
                </span>
                {andRelease.available ? (
                  <span className="rounded-lg bg-[#22C55E]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#22C55E]">
                    {andRelease.version}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 font-mono text-xs font-bold text-amber-300">
                    <Clock className="h-3.5 w-3.5" />
                    {t.downloads.andCard.comingSoonTag}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                {t.downloads.andCard.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {t.downloads.andCard.desc}
              </p>

              {/* Metadata Grid */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 rounded-xl border border-[#334155] bg-[#0F172A]/80 p-3.5 font-mono text-xs">
                <div>
                  <span className="block text-[10px] uppercase text-slate-400">
                    {t.downloads.versionLabel}
                  </span>
                  <span className="mt-0.5 block font-semibold text-white">
                    {andRelease.version}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-slate-400">
                    {t.downloads.sizeLabel}
                  </span>
                  <span className="mt-0.5 block font-semibold text-[#22C55E]">
                    {andRelease.size[lang]}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-slate-400">
                    {t.downloads.dateLabel}
                  </span>
                  <span className="mt-0.5 block font-semibold text-slate-200">
                    {andRelease.releaseDate[lang]}
                  </span>
                </div>
              </div>

              <p className="mt-3 flex items-start gap-2 text-xs text-slate-400">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22C55E]" />
                <span>
                  <strong className="text-slate-200">{t.downloads.reqLabel}:</strong>{' '}
                  {andRelease.requirements[lang]}
                </span>
              </p>

              {/* Primary Download Button (or Disabled Coming Soon State) */}
              <div className="mt-6 space-y-3">
                {andRelease.available ? (
                  <a
                    href={getDownloadUrl(andRelease)}
                    download={andRelease.fileName}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#22C55E] px-6 py-4 text-base font-bold text-[#0F172A] shadow-[0_0_26px_rgba(34,197,94,0.35)] transition-all hover:bg-green-400 hover:shadow-[0_0_32px_rgba(34,197,94,0.5)] active:scale-[0.99]"
                  >
                    <Download className="h-5 w-5" />
                    <span>{t.downloads.andCard.downloadBtn}</span>
                  </a>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-xl border border-amber-500/35 bg-[#1E293B]/80 px-6 py-4 text-sm font-bold text-slate-400 opacity-90 sm:text-base"
                    >
                      <Wrench className="h-5 w-5 shrink-0 text-amber-400" />
                      <span>{t.downloads.andCard.comingSoonBtn}</span>
                    </button>

                    <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5">
                      <div className="flex items-start gap-2.5">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <div>
                          <p className="text-xs font-bold text-amber-200">
                            {t.downloads.andCard.comingSoonTitle}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-amber-100/85">
                            {t.downloads.andCard.comingSoonDesc}
                          </p>
                        </div>
                      </div>
                    </div>

                    {COMMUNITY_LINKS.discord && (
                      <a
                        href={COMMUNITY_LINKS.discord}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#5865F2]/50 bg-[#5865F2]/15 px-4 py-3 text-xs font-semibold text-indigo-200 transition-colors hover:bg-[#5865F2]/25 hover:text-white"
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span>
                          {lang === 'es'
                            ? 'Entra al Discord para probar antes la beta Android y el Mini-HUD'
                            : 'Join Discord for early access to Android beta & Mini-HUD'}
                        </span>
                      </a>
                    )}
                  </>
                )}
              </div>

              {/* Android Highlights */}
              <ul className="mt-4 space-y-1.5 rounded-xl border border-[#334155]/70 bg-[#0F172A]/60 p-3.5">
                {t.downloads.andCard.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22C55E]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* SHA-256 Box (only shown when download is live) */}
              {andRelease.available && (
                <div className="mt-4 rounded-xl border border-[#334155]/90 bg-[#0B1222]/90 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-400">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" />
                      {t.downloads.shaLabel} · {andRelease.fileName}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopySha(andRelease)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#334155] bg-[#1E293B] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 transition-colors hover:border-[#22C55E] hover:text-white"
                    >
                      {copiedSha === 'android' ? (
                        <>
                          <Check className="h-3 w-3 text-[#22C55E]" />
                          <span className="text-[#22C55E]">{t.downloads.shaCopied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{t.downloads.copySha}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p
                    className="mt-1.5 truncate font-mono text-[11px] text-slate-400"
                    title={andRelease.sha256}
                  >
                    {andRelease.sha256}
                  </p>
                </div>
              )}

              {/* 3-Step Visual Guide */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t.downloads.andCard.stepsTitle}
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {t.downloads.andCard.steps.map((step, i) => (
                    <li
                      key={step.title}
                      className="flex items-start gap-3 rounded-xl border border-[#334155]/60 bg-[#0F172A]/60 p-3"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/20 font-mono text-xs font-bold text-[#22C55E]">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white sm:text-sm">{step.title}</p>
                        <p className="mt-0.5 text-xs text-slate-400">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Browser Extension Guide Modal */}
      {extModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ext-modal-title"
          onClick={() => setExtModalOpen(false)}
        >
          <div
            className="glass-card-strong relative w-full max-w-2xl rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="ext-modal-title" className="font-display text-xl font-bold text-white">
                  {t.downloads.extModal.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  {t.downloads.extModal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExtModalOpen(false)}
                className="rounded-lg border border-[#334155] bg-[#1E293B] p-1.5 text-slate-300 hover:text-white"
                aria-label={t.downloads.extModal.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Browser Tabs */}
            <div className="mt-5 flex flex-wrap gap-2">
              {t.downloads.extModal.browsers.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBrowser(b.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selectedBrowser === b.id
                      ? 'bg-[#2563EB] text-white'
                      : 'border border-[#334155] bg-[#1E293B] text-slate-300 hover:text-white'
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>

            {/* Selected Browser Instructions */}
            <div className="mt-5 rounded-xl border border-[#334155] bg-[#0F172A]/85 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#334155]/70 pb-3 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                  <ExternalLink className="h-3.5 w-3.5" />
                  {activeBrowserInfo.url}
                </span>
                <span className="rounded bg-[#1E293B] px-2 py-0.5 text-slate-300">
                  {activeBrowserInfo.folder}
                </span>
              </div>
              <ol className="mt-3.5 space-y-2.5">
                {activeBrowserInfo.steps.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/25 font-mono text-[11px] font-bold text-[#38BDF8]">
                      {idx + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setExtModalOpen(false)}
                className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
              >
                {t.downloads.extModal.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
