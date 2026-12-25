import React, { useMemo, useState } from 'react';
import { Check, Copy, Info, Play, Search, X } from 'lucide-react';
import {
  COMMAND_CATEGORIES,
  VOICE_COMMANDS,
  WAKE_WORD_PRESETS,
  applyWakeWord,
  type CommandCategoryId,
  type Lang,
} from '../data/commands';
import type { Translations } from '../data/translations';

interface CommandExplorerProps {
  lang: Lang;
  t: Translations;
  wakeWord: string;
  onWakeWordChange: (next: string) => void;
  onTryCommand: (phrase: string) => void;
}

export const CommandExplorer: React.FC<CommandExplorerProps> = ({
  lang,
  t,
  wakeWord,
  onWakeWordChange,
  onTryCommand,
}) => {
  const [activeCat, setActiveCat] = useState<CommandCategoryId>('apps');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return VOICE_COMMANDS.filter((cmd) => {
        const displayPhrase = applyWakeWord(cmd.phrase, wakeWord).toLowerCase();
        return (
          displayPhrase.includes(q) ||
          cmd.phrase.toLowerCase().includes(q) ||
          cmd.description[lang].toLowerCase().includes(q) ||
          cmd.tag[lang].toLowerCase().includes(q)
        );
      });
    }
    return VOICE_COMMANDS.filter((cmd) => cmd.category === activeCat);
  }, [activeCat, query, lang, wakeWord]);

  const handleCopy = (id: string, phrase: string) => {
    navigator.clipboard?.writeText(phrase).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
  };

  return (
    <section id="comandos" className="relative border-t border-[#334155]/60 bg-[#0B1222]/55 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              {t.commandsSection.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.commandsSection.title}
            </h2>
            <p className="mt-3 text-base text-slate-400">{t.commandsSection.subtitle}</p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.commandsSection.searchPlaceholder}
              className="w-full rounded-xl border border-[#334155] bg-[#1E293B]/85 py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-slate-400 focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Customizable Wake Word Banner */}
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-[#38BDF8]/30 bg-[#1E293B]/65 px-4 py-3.5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5 text-xs text-slate-200 sm:items-center sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8] sm:mt-0" />
            <span>{t.commandsSection.wakeWordBanner(wakeWord)}</span>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] text-slate-400">
              {t.commandsSection.wakeWordSwitchLabel}
            </span>
            {WAKE_WORD_PRESETS.map((preset) => {
              const active = wakeWord.toLowerCase() === preset.toLowerCase();
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onWakeWordChange(preset)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'border border-[#334155] bg-[#0F172A]/80 text-slate-300 hover:border-[#38BDF8]/60 hover:text-white'
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="tablist">
            {COMMAND_CATEGORIES.map((cat) => {
              const selected = !query && activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setQuery('');
                    setActiveCat(cat.id);
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    selected
                      ? 'bg-[#2563EB] text-white shadow-[0_0_18px_rgba(37,99,235,0.4)]'
                      : 'border border-[#334155] bg-[#1E293B]/75 text-slate-300 hover:border-[#38BDF8]/50 hover:text-white'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-slate-400">
            {t.commandsSection.resultsCount(filtered.length)}
          </span>
        </div>

        {/* Commands Grid */}
        {filtered.length === 0 ? (
          <div className="glass-card mt-8 rounded-2xl p-10 text-center text-sm text-slate-400">
            {t.commandsSection.emptyState}
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cmd) => {
              const displayPhrase = applyWakeWord(cmd.phrase, wakeWord);
              return (
                <div
                  key={cmd.id}
                  className="glass-card group flex flex-col justify-between rounded-2xl p-5 transition-all hover:border-[#38BDF8]/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md border border-[#334155] bg-[#0F172A]/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#38BDF8]">
                        {cmd.tag[lang]}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        ~{(cmd.latencyMs / 1000).toFixed(2)} s
                      </span>
                    </div>

                    <p className="mt-3 rounded-lg border border-[#334155]/80 bg-[#0F172A]/90 px-3 py-2 font-mono text-xs font-medium text-white sm:text-[13px]">
                      “{displayPhrase}”
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {cmd.description[lang]}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-[#334155]/60 pt-3">
                    <button
                      type="button"
                      onClick={() => onTryCommand(displayPhrase)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#2563EB]/20 px-3 py-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:bg-[#2563EB] hover:text-white"
                    >
                      <Play className="h-3.5 w-3.5" />
                      {t.commandsSection.tryInSim}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(cmd.id, displayPhrase)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#0F172A]/75 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                    >
                      {copiedId === cmd.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                          <span className="text-[#22C55E]">{t.commandsSection.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.commandsSection.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
