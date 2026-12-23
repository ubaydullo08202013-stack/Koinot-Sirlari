import { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, Search, X } from 'lucide-react';
import {
  ENCYCLOPEDIA_ARTICLES,
  ENCYCLOPEDIA_CATEGORIES,
  type EncyclopediaArticle,
  type EncyclopediaCategory,
} from '../data/cosmosData';

interface EncyclopediaSectionProps {
  onOpenArticle: (article: EncyclopediaArticle) => void;
}

export function EncyclopediaSection({ onOpenArticle }: EncyclopediaSectionProps) {
  const [category, setCategory] = useState<EncyclopediaCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENCYCLOPEDIA_ARTICLES.filter((a) => {
      const catMatch = category === 'all' || a.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.categoryLabel.toLowerCase().includes(q) ||
        a.content.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const featured = filtered.filter((a) => a.image);
  const regular = filtered.filter((a) => !a.image);

  return (
    <section id="encyclopedia" className="py-20 md:py-24 border-b border-slate-800/70">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-mono text-cyan-400">03 · Koinot ensiklopediyasi</p>
            <h2
              className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Qora tuynuklardan Katta portlashgacha barcha bilimlar
            </h2>
            <p className="mt-3 text-sm md:text-base text-slate-400">
              Yulduzlar hayoti, galaktikalar, qorong‘u materiya, nisbiylik nazariyasi va kosmik
              teleskoplar haqida sodda hamda ilmiy aniq maqolalar.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Mavzu qidirish..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-[#0d1322] border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Qidiruvni tozalash"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-7 flex items-center gap-1 p-1 rounded-lg bg-[#0d1322] border border-slate-800 w-fit max-w-full overflow-x-auto">
          {ENCYCLOPEDIA_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === c.id
                  ? 'bg-slate-100 text-[#07090e]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 rounded-xl bg-[#0d1322] border border-slate-800 p-10 text-center">
            <BookOpen className="w-6 h-6 text-slate-500 mx-auto" />
            <p className="mt-3 text-sm text-slate-300">
              “{query}” bo‘yicha maqola topilmadi. Boshqa so‘z bilan qidirib ko‘ring.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-cyan-500 text-[#07090e] text-xs font-semibold hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              Barchasini ko‘rsatish
            </button>
          </div>
        )}

        {/* Illustrated Featured Articles */}
        {featured.length > 0 && (
          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((article) => (
              <article
                key={article.id}
                onClick={() => onOpenArticle(article)}
                className="group cursor-pointer rounded-xl overflow-hidden bg-[#0d1322] border border-slate-800/90 hover:border-slate-600 transition-colors flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1322] via-transparent to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{article.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime} o‘qish</span>
                    </div>
                    <h3 className="mt-2 text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {article.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-amber-300/90">{article.keyMetric}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-cyan-400 whitespace-nowrap shrink-0">
                      O‘qish
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Typographic Editorial Articles Grid */}
        {regular.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {regular.map((article) => (
              <article
                key={article.id}
                onClick={() => onOpenArticle(article)}
                className="group cursor-pointer rounded-xl bg-[#0d1322] border border-slate-800/90 hover:border-slate-600 transition-colors p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-slate-400">
                    {article.categoryLabel} · {article.readTime}
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    {article.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800/70 flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] text-slate-300">{article.keyMetric}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400">
                    Maqolani ochish
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
