import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CosmosViewport3D, type SceneMode } from './components/CosmosViewport3D';
import { EarthSection } from './components/EarthSection';
import { SolarSystemSection } from './components/SolarSystemSection';
import { EncyclopediaSection } from './components/EncyclopediaSection';
import { TimelineSection } from './components/TimelineSection';
import { QuizSection } from './components/QuizSection';
import { ArticleModal, BodyDetailModal } from './components/DetailModal';
import type { CelestialBody, EncyclopediaArticle } from './data/cosmosData';

const NAV_LINKS = [
  { href: '#explorer', label: '3D Koinot' },
  { href: '#earth', label: 'Yer' },
  { href: '#solar-system', label: 'Quyosh tizimi' },
  { href: '#encyclopedia', label: 'Ensiklopediya' },
  { href: '#timeline', label: 'Vaqt chizig‘i' },
];

export default function App() {
  const [sceneMode, setSceneMode] = useState<SceneMode>('solar');
  const [selected3DBodyId, setSelected3DBodyId] = useState<string | null>(null);
  const [detailBody, setDetailBody] = useState<CelestialBody | null>(null);
  const [activeArticle, setActiveArticle] = useState<EncyclopediaArticle | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const jumpTo3DBody = (bodyId: string) => {
    setSceneMode('solar');
    setSelected3DBodyId(bodyId);
    document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openEarth3D = () => {
    setSceneMode('earth');
    setSelected3DBodyId(null);
    document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-[#e6ecf5] flex flex-col">
      {/* Strict 3-zone Top Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#07090e]/92 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto h-full px-5 md:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#explorer"
            className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Koinot Atlasi
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#quiz"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-cyan-500 text-[#07090e] text-xs font-semibold hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0"
            >
              Viktorina
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menyu"
              className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-[#0b101b] border-b border-slate-800 px-5 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-200 py-1.5 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#quiz"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex justify-center px-4 py-2.5 rounded-lg bg-cyan-500 text-[#07090e] text-sm font-semibold"
            >
              Viktorina
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1 pt-16">
        <CosmosViewport3D
          mode={sceneMode}
          onModeChange={(m) => {
            setSceneMode(m);
            if (m !== 'solar') setSelected3DBodyId(null);
          }}
          selectedBodyId={selected3DBodyId}
          onSelectBody={setSelected3DBodyId}
          onOpenBodyDetail={(b) => setDetailBody(b)}
        />

        <EarthSection onOpenEarth3D={openEarth3D} />

        <SolarSystemSection
          onSelectBodyDetail={(b) => setDetailBody(b)}
          onJumpTo3D={jumpTo3DBody}
        />

        <EncyclopediaSection onOpenArticle={(a) => setActiveArticle(a)} />

        <TimelineSection />

        <QuizSection />
      </main>

      <footer className="border-t border-slate-800/80 py-10 bg-[#07090e]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-semibold text-white">Koinot Atlasi</span>
            <span aria-hidden="true">·</span>
            <span>Yer va koinot haqida interaktiv ma’lumotnoma</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#explorer" className="hover:text-white transition-colors">
              3D Koinot
            </a>
            <a href="#earth" className="hover:text-white transition-colors">
              Yer
            </a>
            <a href="#solar-system" className="hover:text-white transition-colors">
              Quyosh tizimi
            </a>
            <a href="#encyclopedia" className="hover:text-white transition-colors">
              Ensiklopediya
            </a>
          </div>
        </div>
      </footer>

      <BodyDetailModal
        body={detailBody}
        onClose={() => setDetailBody(null)}
        onJumpTo3D={jumpTo3DBody}
      />
      <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />
    </div>
  );
}
