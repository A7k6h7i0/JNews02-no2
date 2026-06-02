import { useState } from 'react';
import TopBar from './components/TopBar';
import Header from './components/Header';
import BreakingNewsTicker from './components/BreakingNewsTicker';
import HeroSlider from './components/HeroSlider';
import TrendingSection from './components/TrendingSection';
import WorldSection from './components/WorldSection';
import PoliticsSection from './components/PoliticsSection';
import TechSportsSection from './components/TechSportsSection';
import EntertainmentSection from './components/EntertainmentSection';
import NewsletterBanner from './components/NewsletterBanner';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';

function AdBanner({ darkMode }) {
  return (
    <div className={`ad-placeholder my-6 ${darkMode ? 'bg-zinc-800 border-zinc-700' : ''}`} style={{ height: 90 }}>
      <p className="text-xs font-bold uppercase tracking-wider">Advertisement · 728 × 90</p>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDark = () => setDarkMode((d) => !d);

  const bg = darkMode ? 'bg-zinc-900' : 'bg-gray-50';
  const cardBg = darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-gray-200';
  const textBase = darkMode ? 'text-gray-100' : 'text-gray-900';

  return (
    <div className={`min-h-screen ${bg} ${textBase} transition-colors duration-300`}>
      <TopBar darkMode={darkMode} toggleDark={toggleDark} />
      <Header darkMode={darkMode} />
      <BreakingNewsTicker darkMode={darkMode} />

      {/* Hero */}
      <HeroSlider darkMode={darkMode} />

      {/* Leaderboard Ad */}
      <div className="max-w-[1280px] mx-auto px-4">
        <AdBanner darkMode={darkMode} />
      </div>

      {/* Trending + Editor's Pick */}
      <TrendingSection darkMode={darkMode} />

      {/* Main Content + Sidebar */}
      <div className="max-w-[1280px] mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          {/* Main Column */}
          <main className="min-w-0">
            <div className={`p-5 border mb-8 ${cardBg}`}>
              <WorldSection darkMode={darkMode} />
            </div>

            {/* Mid Ad */}
            <AdBanner darkMode={darkMode} />

            <div className={`p-5 border mb-8 ${cardBg}`}>
              <PoliticsSection darkMode={darkMode} />
            </div>

            {/* Mid Ad */}
            <AdBanner darkMode={darkMode} />

            <div className={`p-5 border mb-8 ${cardBg}`}>
              <TechSportsSection darkMode={darkMode} />
            </div>

            <div className={`p-5 border mb-8 ${cardBg}`}>
              <EntertainmentSection darkMode={darkMode} />
            </div>
          </main>

          {/* Sidebar */}
          <aside className="min-w-0">
            <Sidebar darkMode={darkMode} />
          </aside>
        </div>
      </div>

      {/* Newsletter */}
      <NewsletterBanner />

      {/* Footer */}
      <Footer />
    </div>
  );
}
