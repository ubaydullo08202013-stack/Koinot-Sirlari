import { useState } from 'react';
import { Clock } from 'lucide-react';
import { COSMIC_TIMELINE } from '../data/cosmosData';

const ERA_LABELS: Record<string, string> = {
  origin: 'Koinot tug‘ilishi',
  earth: 'Yer tarixi',
  humanity: 'Insoniyat davri',
  future: 'Kelajak',
};

export function TimelineSection() {
  const [activeId, setActiveId] = useState<string>(COSMIC_TIMELINE[0].id);
  const activeEvent = COSMIC_TIMELINE.find((e) => e.id === activeId) || COSMIC_TIMELINE[0];

  return (
    <section id="timeline" className="py-20 md:py-24 border-b border-slate-800/70">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
            <Clock className="w-3.5 h-3.5" />
            04 · Koinot vaqt chizig‘i
          </div>
          <h2
            className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Katta portlashdan olis kelajakkacha 13,8 milliard yil
          </h2>
          <p className="mt-3 text-sm md:text-base text-slate-400">
            Har bir davrga bosib, koinot, sayyoramiz va insoniyatning kosmik tarixi bilan
            tanishing.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Vertical Timeline List */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {COSMIC_TIMELINE.map((event, idx) => {
              const active = event.id === activeId;
              return (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => setActiveId(event.id)}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#141c2f] border-cyan-400/70 text-white'
                      : 'bg-[#0d1322] border-slate-800/90 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs text-cyan-300">{event.era}</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-white">{event.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{ERA_LABELS[event.category]}</p>
                </button>
              );
            })}
          </div>

          {/* Selected Era Detail Card */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 rounded-xl bg-[#0d1322] border border-slate-800 p-7 md:p-8">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800 text-xs">
              <span className="font-mono text-amber-300">{activeEvent.era}</span>
              <span className="text-slate-400">{ERA_LABELS[activeEvent.category]}</span>
            </div>

            <h3 className="mt-5 text-2xl md:text-3xl font-semibold text-white">
              {activeEvent.title}
            </h3>
            <p className="mt-3 text-base text-slate-200 leading-relaxed">{activeEvent.summary}</p>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">{activeEvent.detail}</p>

            <div className="mt-8 pt-5 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const idx = COSMIC_TIMELINE.findIndex((e) => e.id === activeId);
                  const prev = COSMIC_TIMELINE[(idx - 1 + COSMIC_TIMELINE.length) % COSMIC_TIMELINE.length];
                  setActiveId(prev.id);
                }}
                className="px-4 py-2 rounded-lg border border-slate-700 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Oldingi davr
              </button>
              <button
                type="button"
                onClick={() => {
                  const idx = COSMIC_TIMELINE.findIndex((e) => e.id === activeId);
                  const next = COSMIC_TIMELINE[(idx + 1) % COSMIC_TIMELINE.length];
                  setActiveId(next.id);
                }}
                className="px-4 py-2 rounded-lg bg-cyan-500 text-[#07090e] text-xs font-semibold hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                Keyingi davr
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
