import React from 'react';
import { CheckCircle2, Compass, Rocket, Sparkles } from 'lucide-react';
import type { Translations } from '../data/translations';

interface RoadmapSectionProps {
  t: Translations;
}

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({ t }) => {
  return (
    <section
      id="versiones"
      className="relative border-t border-[#334155]/60 bg-[#0B1222]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            {t.roadmap.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.roadmap.title}
          </h2>
          <p className="mt-3 text-base text-slate-400">{t.roadmap.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Version Timeline v1.0.0 -> v1.5.0 */}
          <div className="lg:col-span-7">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Sparkles className="h-4 w-4 text-[#22C55E]" />
              {t.roadmap.releasedLabel}
            </h3>

            <div className="relative mt-6 space-y-5 pl-7 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-gradient-to-b before:from-[#22C55E] before:via-[#2563EB] before:to-[#334155]">
              {t.roadmap.versions.map((item) => (
                <div
                  key={item.version}
                  className={`relative rounded-2xl border p-5 transition-all ${
                    item.current
                      ? 'border-[#38BDF8]/60 bg-[#1E293B]/85 shadow-[0_0_24px_rgba(37,99,235,0.2)]'
                      : 'border-[#334155]/80 bg-[#1E293B]/50'
                  }`}
                >
                  {/* Node marker */}
                  <span
                    className={`absolute -left-[27px] top-5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0F172A] ${
                      item.current ? 'bg-[#38BDF8]' : 'bg-[#22C55E]'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0F172A]" />
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#38BDF8]">
                      {item.version}
                    </span>
                    {item.current && (
                      <span className="rounded-full bg-[#22C55E]/20 px-2 py-0.5 font-mono text-[10px] font-bold text-[#22C55E]">
                        {t.roadmap.currentTag}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-1.5 font-display text-base font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Upcoming Roadmap */}
          <div className="lg:col-span-5">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Rocket className="h-4 w-4 text-[#38BDF8]" />
              {t.roadmap.upcomingLabel}
            </h3>

            <div className="mt-6 space-y-4">
              {t.roadmap.upcoming.map((feat) => (
                <div
                  key={feat.title}
                  className="glass-card rounded-2xl p-5 transition-all hover:border-[#38BDF8]/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
                      <Compass className="h-3.5 w-3.5" />
                      ROADMAP
                    </span>
                    <span className="rounded-md border border-[#334155] bg-[#0F172A]/80 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {feat.eta}
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-display text-base font-bold text-white">
                    {feat.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
