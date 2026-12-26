import React from 'react';
import { Clock, Download, ExternalLink, Heart } from 'lucide-react';
import { DOWNLOAD_SOURCE, PAYPAL_URL, RELEASES, getDownloadUrl } from '../config/releases';
import type { Translations } from '../data/translations';
import { BvcLogo } from './BvcLogo';

interface FooterProps {
  t: Translations;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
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
                  <span className="font-mono text-xs font-medium text-slate-400">(BVC)</span>
                </p>
                <p className="text-xs text-slate-400">{t.footer.tagline}</p>
              </div>
            </div>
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

          {/* Support */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.supportTitle}
            </h4>
            <div className="mt-3 space-y-2.5 text-sm">
              <a
                href={PAYPAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#0070BA]/50 bg-[#0070BA]/20 px-3 py-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:bg-[#0070BA] hover:text-white"
              >
                <Heart className="h-3.5 w-3.5" />
                {t.footer.supportLink}
                <ExternalLink className="h-3 w-3" />
              </a>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-slate-400">
                <a href="#funciones" className="hover:text-white">
                  {t.nav.features}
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
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
