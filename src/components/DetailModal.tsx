import { useEffect } from 'react';
import { Orbit, X } from 'lucide-react';
import type { CelestialBody, EncyclopediaArticle } from '../data/cosmosData';

interface BodyDetailModalProps {
  body: CelestialBody | null;
  onClose: () => void;
  onJumpTo3D: (bodyId: string) => void;
}

export function BodyDetailModal({ body, onClose, onJumpTo3D }: BodyDetailModalProps) {
  useEffect(() => {
    if (!body) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [body, onClose]);

  if (!body) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={body.name}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl bg-[#0d1322] border border-slate-700 p-6 md:p-8 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-full shrink-0"
              style={{
                background: `radial-gradient(circle at 32% 30%, ${body.accentColor}, ${body.color} 58%, #07090e 100%)`,
              }}
            />
            <div>
              <p className="text-xs text-slate-400">
                {body.categoryLabel} · {body.englishName}
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold text-white">{body.name}</h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-5 text-sm md:text-base text-slate-200 leading-relaxed">
          {body.description}
        </p>

        <dl className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 py-5 border-y border-slate-800 text-xs">
          <div>
            <dt className="text-slate-400">Diametri</dt>
            <dd className="mt-1 font-mono text-white">
              {body.diameterKm.toLocaleString('uz-UZ')} km
            </dd>
          </div>
          <div>
            <dt className="text-slate-400">Masofasi</dt>
            <dd className="mt-1 font-mono text-white">{body.distanceLabel}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Massasi</dt>
            <dd className="mt-1 font-mono text-white">{body.massLabel}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Tortishish kuchi</dt>
            <dd className="mt-1 font-mono text-white">{body.gravityMs2} m/s²</dd>
          </div>
          <div>
            <dt className="text-slate-400">Yil uzunligi</dt>
            <dd className="mt-1 font-mono text-white">{body.orbitalPeriodLabel}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Kun uzunligi</dt>
            <dd className="mt-1 font-mono text-white">{body.rotationPeriodLabel}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Harorat</dt>
            <dd className="mt-1 font-mono text-white">{body.avgTempC}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Yo‘ldoshlar</dt>
            <dd className="mt-1 font-mono text-white">{body.moonsCount}</dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-slate-400">Atmosfera</dt>
            <dd className="mt-1 text-white">{body.atmosphere}</dd>
          </div>
        </dl>

        <div className="mt-5">
          <h4 className="text-sm font-semibold text-white">Qiziqarli faktlar</h4>
          <ul className="mt-2.5 space-y-2 text-sm text-slate-300 list-disc pl-5">
            {body.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-slate-400">{body.discoveryNote}</p>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-end gap-3">
          {body.in3D && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpTo3D(body.id);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 text-[#07090e] text-xs font-semibold hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              <Orbit className="w-4 h-4" />
              3D sahnada ko‘rish
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-700 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}

interface ArticleModalProps {
  article: EncyclopediaArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl bg-[#0d1322] border border-slate-700 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {article.image && (
          <div className="relative aspect-[16/9] bg-slate-900 overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1322] via-transparent to-transparent" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Yopish"
              className="absolute top-3 right-3 p-2 rounded-lg bg-[#07090e]/80 text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-slate-400">
                {article.categoryLabel} · {article.readTime} o‘qish ·{' '}
                <span className="font-mono text-amber-300">{article.keyMetric}</span>
              </p>
              <h3 className="mt-2 text-2xl md:text-3xl font-semibold text-white">
                {article.title}
              </h3>
            </div>
            {!article.image && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Yopish"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="mt-5 space-y-4 text-sm md:text-base text-slate-300 leading-relaxed">
            {article.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-800">
            <h4 className="text-sm font-semibold text-white">Asosiy nuqtalar</h4>
            <ul className="mt-2.5 space-y-2 text-sm text-slate-300 list-disc pl-5">
              {article.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-cyan-500 text-[#07090e] text-xs font-semibold hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              Yopish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
