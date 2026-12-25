import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Mic,
  Pencil,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  VolumeX,
  Zap,
} from 'lucide-react';
import {
  HERO_PRESET_CHIPS,
  VOICE_COMMANDS,
  WAKE_WORD_PRESETS,
  applyWakeWord,
  type Lang,
} from '../data/commands';
import type { Translations } from '../data/translations';
import { BvcLogo } from './BvcLogo';

interface HistoryItem {
  id: string;
  time: string;
  command: string;
  action: string;
  detail: string;
  latencyMs: number;
  profile: Lang;
  switchedNote?: string;
}

interface HeroSimulatorProps {
  lang: Lang;
  t: Translations;
  wakeWord: string;
  onWakeWordChange: (next: string) => void;
  externalTrigger?: { phrase: string; seq: number } | null;
}

const WAVE_BARS = [
  { delay: '0ms', base: 24 },
  { delay: '90ms', base: 42 },
  { delay: '180ms', base: 64 },
  { delay: '260ms', base: 82 },
  { delay: '140ms', base: 96 },
  { delay: '220ms', base: 72 },
  { delay: '60ms', base: 88 },
  { delay: '310ms', base: 54 },
  { delay: '170ms', base: 76 },
  { delay: '250ms', base: 44 },
  { delay: '110ms', base: 60 },
  { delay: '200ms', base: 28 },
];

function nowTimeStr(): string {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseSimulatedCommand(
  rawInput: string,
  siteLang: Lang,
  t: Translations,
  wakeWord: string
) {
  const activeWake = wakeWord.trim() || 'Jarvis';
  const cleaned = rawInput.trim();
  const wakePrefixRegex = new RegExp(`^(?:jarvis|${escapeRegex(activeWake)}),?\\s*`, 'i');
  const strippedNormalized = cleaned.toLowerCase().replace(wakePrefixRegex, '');

  // Check exact / fuzzy match against known commands catalog
  const matched = VOICE_COMMANDS.find(
    (cmd) =>
      cmd.phrase.toLowerCase().replace(/^jarvis,?\s*/i, '') === strippedNormalized
  );

  const hasWakePrefix = wakePrefixRegex.test(cleaned);
  const displayCmd = hasWakePrefix ? cleaned : `${activeWake}, ${cleaned}`;

  if (matched) {
    return {
      command: displayCmd,
      action: matched.simAction[siteLang],
      detail: matched.simResponse[siteLang],
      latencyMs: matched.latencyMs,
      detectedLang: matched.simLang,
    };
  }

  // Heuristic parser for arbitrary user-typed commands
  const normalized = strippedNormalized;
  const isEnglishPhrase =
    /\b(open|close|mute|unmute|set|stream|play|pause|next|volume|search|switch|clip|screenshot)\b/i.test(
      normalized
    ) && !/\b(abre|cierra|sube|baja|pon|silencia|busca|cambia|pantalla|pestañas|canción|linterna)\b/i.test(normalized);

  const detectedLang: Lang = isEnglishPhrase ? 'en' : 'es';

  // Discord stream
  if (/stream\s+off/i.test(normalized)) {
    return {
      command: displayCmd,
      action: siteLang === 'es' ? 'Discord Live -> Detenido' : 'Discord Live -> Stopped',
      detail:
        siteLang === 'es'
          ? 'Retransmisión cortada · Foco mantenido en ventana activa'
          : 'Live stream stopped · Focus preserved',
      latencyMs: 142,
      detectedLang,
    };
  }
  const streamMatch = normalized.match(/stream\s+on\s+(.+)/i);
  if (streamMatch) {
    const target = streamMatch[1].trim();
    return {
      command: displayCmd,
      action: `Discord Live -> ${target} (Overlay filtrado)`,
      detail:
        siteLang === 'es'
          ? `Directo activo en canal de voz · Foco devuelto a ${target}`
          : `Live in voice channel · Focus returned to ${target}`,
      latencyMs: 161,
      detectedLang,
    };
  }

  // Volume percentage: "pon X al 40" / "set X to 40"
  const volSetMatch = normalized.match(/(?:pon|set)\s+(.+?)\s+(?:al|to)\s+(\d{1,3})/i);
  if (volSetMatch) {
    const app = volSetMatch[1].trim();
    const pct = Math.min(100, Math.max(0, Number(volSetMatch[2])));
    return {
      command: displayCmd,
      action:
        siteLang === 'es'
          ? `Mezclador Win11: ${app} -> ${pct}%`
          : `Win11 Mixer: ${app} -> ${pct}%`,
      detail:
        siteLang === 'es'
          ? `Nivel de ${app} fijado al ${pct}% sin minimizar ventanas`
          : `${app} volume set to ${pct}% without leaving your window`,
      latencyMs: 121,
      detectedLang,
    };
  }

  // Volume up/down
  if (/(sube|más|mas|raise|increase).*volumen|volume\s+up/i.test(normalized)) {
    return {
      command: displayCmd,
      action:
        siteLang === 'es' ? 'Mezclador Win11: +35% aplicado' : 'Win11 Mixer: +35% step applied',
      detail:
        siteLang === 'es'
          ? 'Volumen incrementado en paso inteligente de 35%'
          : 'Volume increased by smart 35% step',
      latencyMs: 125,
      detectedLang,
    };
  }
  if (/(baja|menos|lower|decrease).*volumen|volume\s+down/i.test(normalized)) {
    return {
      command: displayCmd,
      action:
        siteLang === 'es' ? 'Mezclador Win11: -35% aplicado' : 'Win11 Mixer: -35% step applied',
      detail:
        siteLang === 'es'
          ? 'Volumen reducido en paso inteligente de 35%'
          : 'Volume lowered by smart 35% step',
      latencyMs: 127,
      detectedLang,
    };
  }

  // Mute / silencia
  if (/(silencia|mute)/i.test(normalized)) {
    return {
      command: displayCmd,
      action: siteLang === 'es' ? 'Audio silenciado en local' : 'Audio muted locally',
      detail:
        siteLang === 'es'
          ? 'Mezclador Windows 11 / Extensión BVC actualizados'
          : 'Windows 11 Mixer / BVC Extension updated',
      latencyMs: 116,
      detectedLang,
    };
  }

  // Open / close
  const openMatch = normalized.match(/(?:abre|open)\s+(.+)/i);
  if (openMatch) {
    const target = openMatch[1].trim();
    return {
      command: displayCmd,
      action: siteLang === 'es' ? `Lanzando -> ${target}` : `Launching -> ${target}`,
      detail:
        siteLang === 'es'
          ? `${target} abierto en primer plano (0 ms nube)`
          : `${target} opened in foreground (0 ms cloud)`,
      latencyMs: 134,
      detectedLang,
    };
  }
  const closeMatch = normalized.match(/(?:cierra|close)\s+(.+)/i);
  if (closeMatch) {
    const target = closeMatch[1].trim();
    return {
      command: displayCmd,
      action: siteLang === 'es' ? `Cerrando -> ${target}` : `Closing -> ${target}`,
      detail:
        siteLang === 'es'
          ? `Acción completada silenciosamente sobre ${target}`
          : `Silently completed action on ${target}`,
      latencyMs: 139,
      detectedLang,
    };
  }

  // Search
  if (/(busca|search|reproduce|play)/i.test(normalized)) {
    return {
      command: displayCmd,
      action:
        siteLang === 'es'
          ? 'Búsqueda contextual / WinRT GSMTC'
          : 'Contextual Search / WinRT GSMTC',
      detail:
        siteLang === 'es'
          ? 'Consulta lanzada según la pestaña o reproductor activo'
          : 'Query dispatched to active browser tab or media player',
      latencyMs: 146,
      detectedLang,
    };
  }

  // Fallback generic local execution
  return {
    command: displayCmd,
    action: t.simulator.genericAction,
    detail: t.simulator.genericDetail,
    latencyMs: 138,
    detectedLang,
  };
}

export const HeroSimulator: React.FC<HeroSimulatorProps> = ({
  lang,
  t,
  wakeWord,
  onWakeWordChange,
  externalTrigger,
}) => {
  const activeWake = wakeWord.trim() || 'Jarvis';
  const [simMode, setSimMode] = useState<Lang>(lang);
  const [status, setStatus] = useState<'idle' | 'processing' | 'done'>('idle');
  const [activePhrase, setActivePhrase] = useState<string>('');
  const [inputValue, setInputValue] = useState<string>('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: 'init-1',
      time: '21:14:08',
      command: t.simulator.initialEntryCmd(activeWake),
      action: t.simulator.initialEntryAction,
      detail: t.simulator.initialEntryDetail,
      latencyMs: 164,
      profile: 'es',
    },
  ]);

  const timersRef = useRef<number[]>([]);
  const lastExternalSeq = useRef<number>(0);

  // Sync initial placeholder entry language & wake word when user updates them
  useEffect(() => {
    setHistory((prev) =>
      prev.map((item) =>
        item.id === 'init-1'
          ? {
              ...item,
              command: t.simulator.initialEntryCmd(activeWake),
              action: t.simulator.initialEntryAction,
              detail: t.simulator.initialEntryDetail,
            }
          : item
      )
    );
  }, [lang, t, activeWake]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const runSimulation = (phrase: string) => {
    const trimmed = phrase.trim();
    if (!trimmed) return;

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const parsed = parseSimulatedCommand(trimmed, lang, t, activeWake);
    let switchedNote: string | undefined;

    if (parsed.detectedLang !== simMode) {
      setSimMode(parsed.detectedLang);
      switchedNote = t.simulator.autoSwitchNotice(parsed.detectedLang);
    }

    setActivePhrase(parsed.command);
    setStatus('processing');

    const t1 = window.setTimeout(() => {
      setStatus('done');
      setHistory((prev) => [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          time: nowTimeStr(),
          command: parsed.command,
          action: parsed.action,
          detail: parsed.detail,
          latencyMs: parsed.latencyMs,
          profile: parsed.detectedLang,
          switchedNote,
        },
        ...prev.slice(0, 5),
      ]);

      const t2 = window.setTimeout(() => {
        setStatus('idle');
      }, 2400);
      timersRef.current.push(t2);
    }, 320);

    timersRef.current.push(t1);
  };

  useEffect(() => {
    if (externalTrigger && externalTrigger.seq !== lastExternalSeq.current) {
      lastExternalSeq.current = externalTrigger.seq;
      runSimulation(externalTrigger.phrase);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalTrigger]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    runSimulation(inputValue);
    setInputValue('');
  };

  const isProcessing = status === 'processing';
  const isDone = status === 'done';

  return (
    <div className="relative">
      {/* Subtle ambient glow behind app window */}
      <div
        className={`pointer-events-none absolute -inset-2 rounded-3xl blur-2xl transition-opacity duration-500 ${
          isProcessing
            ? 'bg-gradient-to-tr from-[#2563EB]/45 via-[#38BDF8]/35 to-[#22C55E]/25 opacity-95'
            : isDone
              ? 'bg-gradient-to-tr from-[#22C55E]/35 via-[#38BDF8]/25 to-[#2563EB]/25 opacity-90'
              : 'bg-gradient-to-tr from-[#2563EB]/25 via-[#38BDF8]/15 to-transparent opacity-70'
        }`}
      />

      <div className="glass-card-strong relative overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
        {/* Window Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#334155]/90 bg-[#0F172A]/90 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <BvcLogo className="h-6 w-6" />
            <span className="font-display text-xs font-bold tracking-wide text-slate-100">
              {t.simulator.windowTitle}
            </span>
          </div>

          {/* Real BVC v1.5.0 instant strict bilingual header switcher */}
          <div className="flex items-center gap-2">
            <span className="hidden text-[11px] text-slate-400 sm:inline">
              {t.simulator.strictModeLabel}:
            </span>
            <div className="flex items-center rounded-md border border-[#334155] bg-[#1E293B] p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setSimMode('es')}
                className={`rounded px-2 py-0.5 font-semibold transition-colors ${
                  simMode === 'es' ? 'bg-[#2563EB] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setSimMode('en')}
                className={`rounded px-2 py-0.5 font-semibold transition-colors ${
                  simMode === 'en' ? 'bg-[#2563EB] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
            <span className="inline-flex items-center gap-1 rounded-md border border-[#334155] bg-[#1E293B]/80 px-2 py-0.5 font-mono text-[10px] text-slate-300">
              <VolumeX className="h-3 w-3 text-[#38BDF8]" />
              {t.simulator.silentBadge}
            </span>
          </div>
        </div>

        {/* Animated Mic + Waveform Area */}
        <div className="border-b border-[#334155]/70 bg-gradient-to-b from-[#1E293B]/65 to-[#0F172A]/60 px-5 py-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
                  isProcessing
                    ? 'border-[#38BDF8] bg-[#2563EB]/30 shadow-[0_0_24px_rgba(56,189,248,0.65)]'
                    : isDone
                      ? 'border-[#22C55E] bg-[#22C55E]/20 shadow-[0_0_22px_rgba(34,197,94,0.45)]'
                      : 'border-[#334155] bg-[#1E293B] shadow-[0_0_14px_rgba(37,99,235,0.25)]'
                }`}
              >
                <Mic
                  className={`h-5 w-5 transition-colors ${
                    isProcessing
                      ? 'text-[#38BDF8]'
                      : isDone
                        ? 'text-[#22C55E]'
                        : 'text-blue-400'
                  }`}
                />
                <span
                  className={`absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#0F172A] ${
                    isProcessing
                      ? 'animate-ping bg-[#38BDF8]'
                      : 'bg-[#22C55E]'
                  }`}
                />
                <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#0F172A] bg-[#22C55E]" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-semibold ${
                      isProcessing
                        ? 'text-[#38BDF8]'
                        : isDone
                          ? 'text-[#22C55E]'
                          : 'text-white'
                    }`}
                  >
                    {isProcessing
                      ? t.simulator.statusProcessing
                      : isDone
                        ? t.simulator.statusExecuted
                        : t.simulator.statusListening(activeWake)}
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Cpu className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span className="truncate">{t.simulator.engineTag}</span>
                </p>
              </div>
            </div>

            {/* Waveform */}
            <div className="flex h-11 items-center gap-1" aria-hidden="true">
              {WAVE_BARS.map((bar, idx) => (
                <span
                  key={idx}
                  style={{
                    height: `${Math.round(bar.base * (isProcessing ? 0.44 : 0.32))}px`,
                    animationDelay: bar.delay,
                  }}
                  className={`w-1 rounded-full transition-all duration-200 ${
                    isProcessing
                      ? 'animate-wave-active bg-gradient-to-t from-[#2563EB] to-[#38BDF8]'
                      : isDone
                        ? 'animate-wave-idle bg-[#22C55E]'
                        : 'animate-wave-idle bg-gradient-to-t from-[#2563EB]/70 to-[#38BDF8]/80'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Active transcript pill */}
          {activePhrase && (
            <div className="mt-3.5 flex items-center justify-between gap-2 rounded-lg border border-[#334155]/90 bg-[#0F172A]/85 px-3 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                <span className="truncate font-mono text-xs text-slate-100">“{activePhrase}”</span>
              </div>
              <span className="shrink-0 rounded bg-[#2563EB]/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#38BDF8]">
                {simMode}
              </span>
            </div>
          )}
        </div>

        {/* Wake Word Customizer + Clickable Command Chips + Custom Input */}
        <div className="space-y-3 border-b border-[#334155]/70 bg-[#0F172A]/55 px-5 py-4">
          {/* Customizable Wake Word Bar */}
          <div className="rounded-xl border border-[#38BDF8]/30 bg-[#1E293B]/65 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-200">
              <Pencil className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
              <span>{t.simulator.wakeWordHint}</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {WAKE_WORD_PRESETS.map((preset) => {
                const isSelected = activeWake.toLowerCase() === preset.toLowerCase();
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onWakeWordChange(preset)}
                    className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition-all ${
                      isSelected
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : 'border border-[#334155] bg-[#0F172A]/80 text-slate-300 hover:border-[#38BDF8]/60 hover:text-white'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
              <input
                type="text"
                value={wakeWord}
                maxLength={18}
                onChange={(e) => onWakeWordChange(e.target.value)}
                placeholder={t.simulator.wakeWordPlaceholder}
                aria-label={t.simulator.wakeWordLabel}
                className="min-w-[96px] flex-1 rounded-md border border-[#334155] bg-[#0F172A]/90 px-2.5 py-1 font-mono text-[11px] text-[#38BDF8] placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {t.simulator.tryChipsLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {HERO_PRESET_CHIPS.map((rawChip) => {
              const displayChip = applyWakeWord(rawChip, activeWake);
              return (
                <button
                  key={rawChip}
                  type="button"
                  onClick={() => runSimulation(displayChip)}
                  className="rounded-lg border border-[#334155] bg-[#1E293B]/90 px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition-all hover:border-[#38BDF8]/70 hover:bg-[#2563EB]/20 hover:text-white active:scale-[0.98]"
                >
                  {displayChip}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                simMode === 'en'
                  ? t.simulator.inputPlaceholderEn(activeWake)
                  : t.simulator.inputPlaceholderEs(activeWake)
              }
              aria-label={t.simulator.sendLabel}
              className="w-full rounded-lg border border-[#334155] bg-[#1E293B]/80 px-3 py-2 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <Send className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.simulator.sendLabel}</span>
            </button>
          </form>
        </div>

        {/* Live Execution History */}
        <div className="bg-[#0B1120]/75 px-5 py-3.5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" />
              {t.simulator.historyTitle}
            </span>
            {history.length > 1 && (
              <button
                type="button"
                onClick={() => setHistory((prev) => prev.slice(0, 1))}
                className="inline-flex items-center gap-1 text-[11px] text-slate-400 transition-colors hover:text-slate-200"
              >
                <Trash2 className="h-3 w-3" />
                {t.simulator.clearHistory}
              </button>
            )}
          </div>

          <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
            {history.map((item, idx) => (
              <div
                key={item.id}
                className={`rounded-xl border px-3 py-2.5 transition-all ${
                  idx === 0
                    ? 'border-[#22C55E]/40 bg-[#1E293B]/75'
                    : 'border-[#334155]/60 bg-[#1E293B]/35 opacity-80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-xs font-medium text-white">
                    “{item.command}”
                  </span>
                  <div className="flex shrink-0 items-center gap-1.5 font-mono text-[10px]">
                    <span className="inline-flex items-center gap-0.5 rounded bg-[#22C55E]/15 px-1.5 py-0.5 font-semibold text-[#22C55E]">
                      <Zap className="h-2.5 w-2.5" />
                      {(item.latencyMs / 1000).toFixed(2)} s
                    </span>
                    <span className="text-slate-500">{item.time}</span>
                  </div>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#38BDF8]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#22C55E]" />
                  <span className="truncate">{item.action}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-400">{item.detail}</p>
                {item.switchedNote && (
                  <p className="mt-1 inline-block rounded bg-[#2563EB]/20 px-1.5 py-0.5 font-mono text-[10px] text-blue-300">
                    {item.switchedNote}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
