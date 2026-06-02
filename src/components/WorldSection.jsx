import { worldArticles } from '../data/articles';
import { ArticleCardLarge, ArticleCardHorizontal } from './ArticleCard';
import SectionHeader from './SectionHeader';

export default function WorldSection({ darkMode }) {
  const [main, ...rest] = worldArticles;
  return (
    <section className="w-full" id="world">
      <SectionHeader title="World News" darkMode={darkMode} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="lg:col-span-2">
          <ArticleCardLarge article={main} darkMode={darkMode} />
        </div>
        <div className="lg:col-span-2 grid grid-cols-1 gap-4">
          {rest.map((article) => (
            <div key={article.id} className={`border-b pb-4 ${darkMode ? 'border-zinc-700' : 'border-gray-100'}`}>
              <ArticleCardHorizontal article={article} darkMode={darkMode} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
