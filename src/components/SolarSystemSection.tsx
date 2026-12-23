import { useState } from 'react';
import { ArrowUpRight, Orbit, Scale } from 'lucide-react';
import { CELESTIAL_BODIES, type CelestialBody } from '../data/cosmosData';

interface SolarSystemSectionProps {
  onSelectBodyDetail: (body: CelestialBody) => void;
  onJumpTo3D: (bodyId: string) => void;
}

type FilterKey = 'all' | 'terrestrial' | 'gas' | 'ice' | 'minor';

const FILTERS: { id: FilterKey; label: string }[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'terrestrial', label: 'Toshli sayyoralar' },
  { id: 'gas', label: 'Gaz gigantlari' },
  { id: 'ice', label: 'Muz gigantlari' },
  { id: 'minor', label: 'Mitti va yo‘ldoshlar' },
];

export function SolarSystemSection({
  onSelectBodyDetail,
  onJumpTo3D,
}: SolarSystemSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [compareAId, setCompareAId] = useState<string>('earth');
  const [compareBId, setCompareBId] = useState<string>('jupiter');

  const filtered = CELESTIAL_BODIES.filter((b) => {
    if (filter === 'all') return true;
    if (filter === 'minor') return b.category === 'dwarf' || b.category === 'moon';
    return b.category === filter;
  });

  const bodyA = CELESTIAL_BODIES.find((b) => b.id === compareAId) || CELESTIAL_BODIES[3];
  const bodyB = CELESTIAL_BODIES.find((b) => b.id === compareBId) || CELESTIAL_BODIES[5];
  const maxDia = Math.max(bodyA.diameterKm, bodyB.diameterKm);
  const ratio = Math.max(bodyA.diameterKm, bodyB.diameterKm) / Math.min(bodyA.diameterKm, bodyB.diameterKm);

  return (
    <section id="solar-system" className="py-20 md:py-24 border-b border-slate-800/70">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-mono text-amber-400">02 · Quyosh tizimi katalogi</p>
            <h2
              className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Quyoshdan Eridagacha — barcha asosiy jismlar
            </h2>
            <p className="mt-3 text-sm md:text-base text-slate-400">
              Istalgan sayyora yoki yo‘ldoshni tanlang va uning to‘liq fizik ma’lumotlari,
              atmosferasi hamda kashfiyot tarixi bilan tanishing.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0d1322] border border-slate-800 overflow-x-auto max-w-full">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filter === f.id
                    ? 'bg-cyan-500 text-[#07090e]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Planet Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((body) => (
            <article
              key={body.id}
              className="group rounded-xl bg-[#0d1322] border border-slate-800/90 hover:border-slate-600 transition-colors p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    {/* Crisp CSS Sphere Representation */}
                    <div
                      className="w-11 h-11 rounded-full shrink-0"
                      style={{
                        background: `radial-gradient(circle at 32% 30%, ${body.accentColor}, ${body.color} 55%, #07090e 100%)`,
                      }}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-white">{body.name}</h3>
                      <p className="text-xs text-slate-400">
                        {body.categoryLabel} · {body.englishName}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-300 leading-relaxed">{body.summary}</p>

                <dl className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                  <div>
                    <dt className="text-slate-500">Diametri</dt>
                    <dd className="font-mono text-slate-200 mt-0.5">
                      {body.diameterKm.toLocaleString('uz-UZ')} km
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Masofa</dt>
                    <dd className="font-mono text-slate-200 mt-0.5">{body.distanceLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Harorat</dt>
                    <dd className="font-mono text-slate-200 mt-0.5 truncate">{body.avgTempC}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Yo‘ldoshlari</dt>
                    <dd className="font-mono text-slate-200 mt-0.5">{body.moonsCount}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectBodyDetail(body)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  To‘liq ma’lumot
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                {body.in3D && (
                  <button
                    type="button"
                    onClick={() => onJumpTo3D(body.id)}
                    className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Orbit className="w-3.5 h-3.5" />
                    3D da ko‘rish
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Two-Body Scale Comparator */}
        <div className="mt-16 rounded-xl bg-[#0d1322] border border-slate-800 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Scale className="w-3.5 h-3.5" />
                O‘lcham va tortishish qiyoslagichi
              </div>
              <h3 className="mt-1.5 text-xl md:text-2xl font-semibold text-white">
                Ikki osmon jismi o‘rtasidagi haqiqiy nisbat
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={compareAId}
                onChange={(e) => setCompareAId(e.target.value)}
                aria-label="Birinchi jismni tanlang"
                className="px-3 py-2 rounded-lg bg-[#07090e] border border-slate-700 text-xs font-medium text-white focus:outline-none focus:border-cyan-400"
              >
                {CELESTIAL_BODIES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              <span className="text-xs text-slate-500">va</span>
              <select
                value={compareBId}
                onChange={(e) => setCompareBId(e.target.value)}
                aria-label="Ikkinchi jismni tanlang"
                className="px-3 py-2 rounded-lg bg-[#07090e] border border-slate-700 text-xs font-medium text-white focus:outline-none focus:border-cyan-400"
              >
                {CELESTIAL_BODIES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex items-center justify-around min-h-[210px] py-4">
              {[bodyA, bodyB].map((item, idx) => {
                const sizePx = Math.max(18, Math.round((item.diameterKm / maxDia) * 165));
                return (
                  <div key={`${item.id}-${idx}`} className="flex flex-col items-center gap-3">
                    <div className="h-[175px] flex items-center justify-center">
                      <div
                        className="rounded-full transition-all duration-300"
                        style={{
                          width: `${sizePx}px`,
                          height: `${sizePx}px`,
                          background: `radial-gradient(circle at 32% 30%, ${item.accentColor}, ${item.color} 58%, #07090e 100%)`,
                        }}
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-white">{item.name}</p>
                      <p className="text-xs font-mono text-slate-400">
                        {item.diameterKm.toLocaleString('uz-UZ')} km
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm text-slate-300 mb-4">
                <strong className="text-white">
                  {bodyA.diameterKm >= bodyB.diameterKm ? bodyA.name : bodyB.name}
                </strong>{' '}
                diametri bo‘yicha{' '}
                <strong className="text-white">
                  {bodyA.diameterKm >= bodyB.diameterKm ? bodyB.name : bodyA.name}
                </strong>
                dan taxminan{' '}
                <span className="font-mono text-cyan-300 font-semibold">
                  {ratio >= 10 ? ratio.toFixed(1) : ratio.toFixed(2)} marta
                </span>{' '}
                katta.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2 pr-3 font-medium">Ko‘rsatkich</th>
                      <th className="py-2 px-3 font-medium text-white">{bodyA.name}</th>
                      <th className="py-2 pl-3 font-medium text-white">{bodyB.name}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 font-mono">
                    <tr>
                      <td className="py-2.5 pr-3 font-sans text-slate-400">Tortishish kuchi</td>
                      <td className="py-2.5 px-3 text-slate-200">{bodyA.gravityMs2} m/s²</td>
                      <td className="py-2.5 pl-3 text-slate-200">{bodyB.gravityMs2} m/s²</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3 font-sans text-slate-400">Yil uzunligi</td>
                      <td className="py-2.5 px-3 text-slate-200">{bodyA.orbitalPeriodLabel}</td>
                      <td className="py-2.5 pl-3 text-slate-200">{bodyB.orbitalPeriodLabel}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3 font-sans text-slate-400">Kun uzunligi</td>
                      <td className="py-2.5 px-3 text-slate-200">{bodyA.rotationPeriodLabel}</td>
                      <td className="py-2.5 pl-3 text-slate-200">{bodyB.rotationPeriodLabel}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3 font-sans text-slate-400">Massasi</td>
                      <td className="py-2.5 px-3 text-slate-200">{bodyA.massLabel}</td>
                      <td className="py-2.5 pl-3 text-slate-200">{bodyB.massLabel}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
