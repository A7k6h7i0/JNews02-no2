import { trendingArticles, featuredArticles } from '../data/articles';
import { TrendingItem } from './ArticleCard';
import { ArticleCardFeatured } from './ArticleCard';
import SectionHeader from './SectionHeader';
import { useState } from 'react';

export default function TrendingSection({ darkMode }) {
  const [tab, setTab] = useState('Today');
  const bg = darkMode ? 'bg-zinc-900' : 'bg-gray-50';
  const cardBg = darkMode ? 'bg-zinc-800' : 'bg-white';

  return (
    <section className={`w-full py-6 ${bg}`}>
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Trending */}
          <div className={`lg:col-span-1 ${cardBg} p-4 border ${darkMode ? 'border-zinc-700' : 'border-gray-200'}`}>
            <SectionHeader
              title="Trending"
              darkMode={darkMode}
              tabs={['Today', 'This Week', 'This Month']}
              activeTab={tab}
              onTabChange={setTab}
            />
            <div>
              {trendingArticles.map((article) => (
                <TrendingItem key={article.id} article={article} darkMode={darkMode} />
              ))}
            </div>
          </div>

          {/* Featured Grid */}
          <div className="lg:col-span-2">
            <SectionHeader title="Editor's Pick" darkMode={darkMode} />
            <div className="grid grid-cols-2 gap-4">
              {featuredArticles.slice(0, 4).map((article) => (
                <ArticleCardFeatured key={article.id} article={article} darkMode={darkMode} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
