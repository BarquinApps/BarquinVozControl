import React from 'react';
import { Download, PlayCircle, ShieldCheck, Volume2 } from 'lucide-react';
import type { Lang } from '../data/commands';

interface DemoVideoSectionProps {
  lang: Lang;
}

export const DemoVideoSection: React.FC<DemoVideoSectionProps> = ({ lang }) => {
  const isEs = lang === 'es';

  return (
    <section id="demo-real" className="relative py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/35 to-transparent" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            <PlayCircle className="h-3.5 w-3.5" />
            {isEs ? 'DEMOSTRACIÓN REAL SIN CORTES' : 'REAL UNCUT DEMO'}
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {isEs
              ? 'Escúchalo y míralo funcionar en Windows 11 real'
              : 'Hear and watch it run live on real Windows 11'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {isEs
              ? 'Vídeo real grabado directamente desde el PC con voz natural, respuesta instantánea 100 % offline y sin respuestas habladas molestas.'
              : 'Real desktop capture with natural voice commands, instant 100% offline response, and zero annoying spoken replies.'}
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-[#2563EB]/45 bg-[#0B1222] p-2 shadow-2xl shadow-[#2563EB]/15 sm:p-3">
          <div className="relative overflow-hidden rounded-2xl bg-black">
            <video
              controls
              playsInline
              preload="metadata"
              poster="./og-cover.svg"
              className="aspect-video w-full bg-black object-contain"
            >
              <source src="./demo-bvc.mp4" type="video/mp4" />
              {isEs
                ? 'Tu navegador no soporta vídeo HTML5.'
                : 'Your browser does not support HTML5 video.'}
            </video>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 py-1 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-3 font-mono">
              <span className="inline-flex items-center gap-1.5 text-slate-200">
                <Volume2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                {isEs ? 'Activa el sonido para oír los comandos' : 'Unmute to hear live commands'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#22C55E]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {isEs ? '100 % Offline · Sin TTS' : '100% Offline · Zero TTS'}
              </span>
            </div>

            <a
              href="#descargar-windows"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isEs ? 'Probar 72 h gratis' : 'Start 72h free trial'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
