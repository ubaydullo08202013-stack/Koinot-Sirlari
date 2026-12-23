import { useState } from 'react';
import { ArrowRight, Globe, Layers, Scale } from 'lucide-react';
import { CELESTIAL_BODIES, COSMOS_IMAGES, EARTH_LAYERS } from '../data/cosmosData';

interface EarthSectionProps {
  onOpenEarth3D: () => void;
}

const CALC_BODY_IDS = [
  'mercury',
  'venus',
  'earth',
  'moon',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  'pluto',
];

export function EarthSection({ onOpenEarth3D }: EarthSectionProps) {
  const [layerGroup, setLayerGroup] = useState<'interior' | 'atmosphere'>('interior');
  const [selectedLayerId, setSelectedLayerId] = useState<string>('inner-core');
  const [weightKg, setWeightKg] = useState<number>(65);
  const [ageYears, setAgeYears] = useState<number>(20);

  const visibleLayers = EARTH_LAYERS.filter((l) => l.group === layerGroup);
  const activeLayer =
    visibleLayers.find((l) => l.id === selectedLayerId) || visibleLayers[0];

  const handleGroupSwitch = (grp: 'interior' | 'atmosphere') => {
    setLayerGroup(grp);
    const first = EARTH_LAYERS.find((l) => l.group === grp);
    if (first) setSelectedLayerId(first.id);
  };

  const calcBodies = CALC_BODY_IDS.map((id) =>
    CELESTIAL_BODIES.find((b) => b.id === id)
  ).filter((b): b is NonNullable<typeof b> => Boolean(b));

  const maxCalcWeight = Math.max(...calcBodies.map((b) => weightKg * b.gravityRatio), 1);

  return (
    <section id="earth" className="py-20 md:py-24 border-b border-slate-800/70">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Editorial Intro Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-cyan-400">01 · Bizning sayyoramiz</p>
              <h2
                className="mt-2.5 text-3xl md:text-4xl font-semibold tracking-tight text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Yer sayyorasi: hayotga moslashgan yagona dunyo
              </h2>
              <p className="mt-4 text-sm md:text-base text-slate-300 leading-relaxed max-w-[60ch]">
                Yer Quyoshdan 149,6 million km uzoqlikda, suyuq suv saqlanishi mumkin bo‘lgan
                “yashash zonasi”da joylashgan. Uning magnit maydoni, kislorodga boy atmosferasi va
                sadoqatli hamrohi Oy milliardlab yillar davomida hayotni himoya qilib kelmoqda.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenEarth3D}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500 text-[#07090e] text-sm font-semibold hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-4 h-4" />
                Yerni 3D kesimda ko‘rish
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-slate-400">
                71% okean · 29% quruqlik · 23,4° o‘q og‘ishi
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
              <img
                src={COSMOS_IMAGES.earthHorizon}
                alt="Yer sayyorasining kosmosdan ko'rinishi"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090e]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-xs text-slate-200">
                <span>Past Yer orbitasidan ufq ko‘rinishi va havo qatlami</span>
                <span className="font-mono text-slate-300">~400 km balandlik</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Earth Metrics Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y border-slate-800 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          {[
            { label: 'Ekvator diametri', value: '12 742', unit: 'km', note: 'Radiusi 6 371 km' },
            { label: 'Quyoshgacha masofa', value: '149,6', unit: 'mln km', note: '1 Astronomik birlik' },
            { label: 'Sayyora yoshi', value: '4,54', unit: 'mlrd yil', note: 'Hayot: 3,8 mlrd yil' },
            { label: 'Aylanish tezligi', value: '107 200', unit: 'km/soat', note: 'Quyosh atrofida' },
          ].map((stat) => (
            <div key={stat.label} className="py-5 px-4 lg:px-6 first:pl-0">
              <p className="text-xs text-slate-400">{stat.label}</p>
              <div className="mt-1.5 flex items-baseline gap-1.5">
                <span className="text-2xl md:text-3xl font-mono font-semibold text-white">
                  {stat.value}
                </span>
                <span className="text-xs font-mono text-slate-400">{stat.unit}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{stat.note}</p>
            </div>
          ))}
        </div>

        {/* Interactive Earth Layers Explorer */}
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                <Layers className="w-3.5 h-3.5" />
                Interaktiv qatlamlar sxemasi
              </div>
              <h3 className="mt-1.5 text-2xl font-semibold text-white">
                {layerGroup === 'interior'
                  ? 'Yerning ichki tuzilishi'
                  : 'Atmosfera qatlamlari'}
              </h3>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0d1322] border border-slate-800">
              <button
                type="button"
                onClick={() => handleGroupSwitch('interior')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  layerGroup === 'interior'
                    ? 'bg-slate-100 text-[#07090e]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Ichki tuzilish
              </button>
              <button
                type="button"
                onClick={() => handleGroupSwitch('atmosphere')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  layerGroup === 'atmosphere'
                    ? 'bg-slate-100 text-[#07090e]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Atmosfera
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Concentric SVG Diagram */}
            <div className="lg:col-span-5 flex items-center justify-center rounded-xl bg-[#0d1322] border border-slate-800/90 p-6">
              {layerGroup === 'interior' ? (
                <svg viewBox="0 0 320 320" className="w-full max-w-[300px]" aria-label="Yer ichki qatlamlari">
                  {[
                    { id: 'crust', r: 142, fill: '#475569', stroke: '#94a3b8' },
                    { id: 'mantle', r: 128, fill: '#c2410c', stroke: '#fb923c' },
                    { id: 'outer-core', r: 78, fill: '#f59e0b', stroke: '#fcd34d' },
                    { id: 'inner-core', r: 38, fill: '#fde68a', stroke: '#ffffff' },
                  ].map((ring) => {
                    const active = activeLayer.id === ring.id;
                    return (
                      <circle
                        key={ring.id}
                        cx="160"
                        cy="160"
                        r={ring.r}
                        fill={ring.fill}
                        stroke={active ? '#ffffff' : ring.stroke}
                        strokeWidth={active ? 3.5 : 1}
                        opacity={active ? 1 : 0.72}
                        className="cursor-pointer transition-opacity duration-200 hover:opacity-100"
                        onClick={() => setSelectedLayerId(ring.id)}
                      />
                    );
                  })}
                  <text x="160" y="164" textAnchor="middle" fill="#07090e" fontSize="10" fontWeight="600" pointerEvents="none">
                    Yadro
                  </text>
                  <text x="160" y="102" textAnchor="middle" fill="#07090e" fontSize="10" fontWeight="600" pointerEvents="none">
                    Tashqi yadro
                  </text>
                  <text x="160" y="58" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600" pointerEvents="none">
                    Mantiya
                  </text>
                  <text x="160" y="29" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="500" pointerEvents="none">
                    Qobiq
                  </text>
                </svg>
              ) : (
                <svg viewBox="0 0 320 320" className="w-full max-w-[300px]" aria-label="Atmosfera qatlamlari">
                  {[
                    { id: 'thermosphere', r: 146, fill: '#1e293b', label: 'Termosfera (85–10 000 km)', ly: 32 },
                    { id: 'mesosphere', r: 118, fill: '#1d4ed8', label: 'Mezosfera (50–85 km)', ly: 60 },
                    { id: 'stratosphere', r: 90, fill: '#0284c7', label: 'Stratosfera va Ozon', ly: 86 },
                    { id: 'troposphere', r: 64, fill: '#38bdf8', label: 'Troposfera (0–12 km)', ly: 112 },
                  ].map((band) => {
                    const active = activeLayer.id === band.id;
                    return (
                      <g key={band.id} className="cursor-pointer" onClick={() => setSelectedLayerId(band.id)}>
                        <circle
                          cx="160"
                          cy="160"
                          r={band.r}
                          fill={band.fill}
                          stroke={active ? '#fde68a' : 'rgba(255,255,255,0.2)'}
                          strokeWidth={active ? 3 : 1}
                          opacity={active ? 0.95 : 0.65}
                        />
                        <text x="160" y={band.ly} textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="600" pointerEvents="none">
                          {band.label}
                        </text>
                      </g>
                    );
                  })}
                  <circle cx="160" cy="160" r="38" fill="#166534" stroke="#93c5fd" strokeWidth="1.5" />
                  <text x="160" y="164" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">
                    Yer
                  </text>
                </svg>
              )}
            </div>

            {/* Layer Buttons + Detailed Readout */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {visibleLayers.map((layer) => {
                  const active = activeLayer.id === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerId(layer.id)}
                      className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#141c2f] border-cyan-400/70 text-white'
                          : 'bg-[#0d1322] border-slate-800 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-full mb-2"
                        style={{ backgroundColor: layer.color }}
                      />
                      <p className="text-xs font-semibold leading-snug">{layer.name}</p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#0d1322] border border-slate-800 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-800">
                  <h4 className="text-xl font-semibold text-white">{activeLayer.name}</h4>
                  <span className="text-xs font-mono text-cyan-300">
                    {activeLayer.depthOrAltitude}
                  </span>
                </div>

                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                  {activeLayer.description}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/80 text-xs">
                  <div>
                    <p className="text-slate-400">Harorat diapazoni</p>
                    <p className="mt-1 font-mono text-slate-100">{activeLayer.temperature}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Asosiy tarkibi</p>
                    <p className="mt-1 text-slate-100">{activeLayer.composition}</p>
                  </div>
                </div>

                <p className="mt-4 text-xs text-amber-300/90">
                  Qiziqarli fakt: {activeLayer.keyFact}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Weight & Age on Other Worlds Calculator */}
        <div className="mt-20 pt-14 border-t border-slate-800/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Scale className="w-3.5 h-3.5" />
                Interaktiv kalkulyator
              </div>
              <h3 className="mt-2 text-2xl font-semibold text-white leading-snug">
                Boshqa sayyorada og‘irligingiz va yoshingiz qancha?
              </h3>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Har bir sayyoraning tortishish kuchi va Quyosh atrofida aylanish davri turlicha.
                O‘z ko‘rsatkichlaringizni kiriting va farqni ko‘ring.
              </p>

              <div className="mt-6 space-y-5">
                <label className="block">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-300">Yerdagi og‘irligingiz</span>
                    <span className="font-mono text-cyan-300">{weightKg} kg</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={150}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="cosmos-slider w-full"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-300">Yerdagi yoshingiz</span>
                    <span className="font-mono text-amber-300">{ageYears} yosh</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={90}
                    value={ageYears}
                    onChange={(e) => setAgeYears(Number(e.target.value))}
                    className="cosmos-slider w-full"
                  />
                </label>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {calcBodies.map((body) => {
                  const localWeight = weightKg * body.gravityRatio;
                  const pct = Math.max(4, (localWeight / maxCalcWeight) * 100);
                  const planetAge =
                    body.id === 'moon'
                      ? (ageYears * 365.25) / 27.3
                      : body.orbitalPeriodDays > 0
                      ? (ageYears * 365.25) / body.orbitalPeriodDays
                      : ageYears;
                  return (
                    <div
                      key={body.id}
                      className="py-3 border-b border-slate-800/80 flex flex-col gap-1.5"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: body.color }}
                          />
                          <span className="text-sm font-medium text-white">{body.name}</span>
                        </div>
                        <div className="flex items-baseline gap-3 font-mono text-xs">
                          <span className="text-white font-semibold">
                            {localWeight.toFixed(1)} kg
                          </span>
                          <span className="text-slate-400">
                            {planetAge >= 10 ? Math.round(planetAge) : planetAge.toFixed(1)}{' '}
                            {body.id === 'moon' ? 'oy aylanishi' : 'yil'}
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-200"
                          style={{ width: `${pct}%`, backgroundColor: body.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
