import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import type { Lang } from '../data/commands';
import type { Translations } from '../data/translations';
import { BvcLogo } from './BvcLogo';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  t: Translations;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, t }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#funciones', label: t.nav.features },
    { href: '#comandos', label: t.nav.commands },
    { href: '#descargar', label: t.nav.downloads },
    { href: '#versiones', label: t.nav.versions },
    { href: '#apoyar', label: t.nav.support },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#334155]/80 bg-[#0F172A]/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#inicio" className="group flex items-center gap-2.5 focus:outline-none">
          <BvcLogo className="h-9 w-9 shrink-0 drop-shadow-[0_0_12px_rgba(37,99,235,0.45)] transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-tight text-white">
              Barquin<span className="text-[#38BDF8]">VozControl</span>
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-slate-400">
              BVC · 100% Offline
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-[#1E293B] hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 md:flex">
          <div
            className="flex items-center rounded-lg border border-[#334155] bg-[#1E293B]/80 p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('es')}
              className={`rounded-md px-2.5 py-1 font-semibold transition-all ${
                lang === 'es'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded-md px-2.5 py-1 font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#descargar"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-all hover:bg-blue-500 hover:shadow-[0_0_24px_rgba(56,189,248,0.45)]"
          >
            <Download className="h-4 w-4" />
            {t.nav.downloadCta}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center rounded-lg border border-[#334155] bg-[#1E293B] p-0.5 font-mono text-xs">
            <button
              type="button"
              onClick={() => onToggleLang('es')}
              className={`rounded px-2 py-1 font-semibold ${
                lang === 'es' ? 'bg-[#2563EB] text-white' : 'text-slate-400'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded px-2 py-1 font-semibold ${
                lang === 'en' ? 'bg-[#2563EB] text-white' : 'text-slate-400'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#334155] bg-[#1E293B] p-2 text-slate-200 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#334155] bg-[#0F172A]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-[#1E293B]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#descargar"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              {t.nav.downloadCta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
