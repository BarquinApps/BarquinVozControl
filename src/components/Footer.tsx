import React from 'react';
import { Clock, Download, ExternalLink, Heart, MessageSquare } from 'lucide-react';
import {
  COMMUNITY_LINKS,
  DOWNLOAD_SOURCE,
  GITHUB_RELEASES_URL,
  PAYPAL_URL,
  RELEASES,
  getDownloadUrl,
} from '../config/releases';
import type { Lang } from '../data/commands';
import type { Translations } from '../data/translations';
import { BvcLogo } from './BvcLogo';

interface FooterProps {
  lang: Lang;
  t: Translations;
}

export const Footer: React.FC<FooterProps> = ({ lang, t }) => {
  const socialEntries = [
    { label: 'Discord', url: COMMUNITY_LINKS.discord },
    { label: 'TikTok', url: COMMUNITY_LINKS.tiktok },
    { label: 'YouTube', url: COMMUNITY_LINKS.youtube },
    { label: 'Instagram', url: COMMUNITY_LINKS.instagram },
  ].filter((item) => Boolean(item.url));

  return (
    <footer className="border-t border-[#334155]/80 bg-[#080E1B] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <BvcLogo className="h-9 w-9" />
              <div>
                <p className="font-display text-base font-bold text-white">
                  Barquin<span className="text-[#38BDF8]">VozControl</span>{' '}
                  <span className="font-mono text-xs font-medium text-slate-400">(BVC Pro)</span>
                </p>
                <p className="text-xs text-slate-400">{t.footer.tagline}</p>
              </div>
            </div>

            {socialEntries.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {socialEntries.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#1E293B]/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#38BDF8] hover:text-white"
                  >
                    {item.label === 'Discord' && <MessageSquare className="h-3.5 w-3.5 text-[#818CF8]" />}
                    <span>{item.label}</span>
                    <ExternalLink className="h-3 w-3 text-slate-400" />
                  </a>
                ))}
              </div>
            )}

            <p className="mt-4 font-mono text-xs text-slate-500">{t.footer.copyright}</p>
          </div>

          {/* Quick Downloads */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.quickDownloads}
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={getDownloadUrl(RELEASES.windows)}
                  download={RELEASES.windows.fileName}
                  target={DOWNLOAD_SOURCE === 'remote' ? '_blank' : undefined}
                  rel={DOWNLOAD_SOURCE === 'remote' ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-[#38BDF8]"
                >
                  <Download className="h-3.5 w-3.5" />
                  {t.footer.winLink}
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  GitHub Releases (v1.6.0)
                </a>
              </li>
              <li>
                {RELEASES.android.available ? (
                  <a
                    href={getDownloadUrl(RELEASES.android)}
                    download={RELEASES.android.fileName}
                    className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-[#22C55E]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {t.footer.andLink}
                  </a>
                ) : (
                  <span className="inline-flex cursor-not-allowed items-center gap-1.5 text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-amber-400/80" />
                    {t.footer.andLink}
                  </span>
                )}
              </li>
            </ul>
          </div>

          {/* Navigation & Discreet Support */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.navigation}
            </h4>
            <div className="mt-3 space-y-3 text-sm">
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-400">
                <a href="#funciones" className="hover:text-white">
                  {t.nav.features}
                </a>
                <a href="#comparativa" className="hover:text-white">
                  {lang === 'es' ? 'Comparativa' : 'Comparison'}
                </a>
                <a href="#comandos" className="hover:text-white">
                  {t.nav.commands}
                </a>
                <a href="#versiones" className="hover:text-white">
                  {t.nav.versions}
                </a>
                <a href="#faq" className="hover:text-white">
                  FAQ
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={PAYPAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-[#38BDF8]"
                >
                  <Heart className="h-3 w-3 text-slate-500" />
                  <span>{lang === 'es' ? 'Propina voluntaria (PayPal)' : 'Optional tip (PayPal)'}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
