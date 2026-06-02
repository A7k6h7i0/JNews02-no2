import { techArticles, sportsArticles } from '../data/articles';
import { ArticleCardLarge, ArticleCardHorizontal } from './ArticleCard';
import SectionHeader from './SectionHeader';

function CategoryBlock({ title, articles, darkMode, id }) {
  const [main, ...rest] = articles;
  return (
    <div id={id}>
      <SectionHeader title={title} darkMode={darkMode} />
      <div className="grid grid-cols-1 gap-4">
        <ArticleCardLarge article={main} darkMode={darkMode} />
        <div className={`border-t pt-4 ${darkMode ? 'border-zinc-700' : 'border-gray-100'}`}>
          {rest.slice(0, 3).map((article) => (
            <div key={article.id} className={`border-b pb-3 mb-3 last:border-0 last:mb-0 last:pb-0 ${darkMode ? 'border-zinc-700' : 'border-gray-100'}`}>
              <ArticleCardHorizontal article={article} darkMode={darkMode} imgSize="sm" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TechSportsSection({ darkMode }) {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <CategoryBlock title="Technology" articles={techArticles} darkMode={darkMode} id="technology" />
        <CategoryBlock title="Sports" articles={sportsArticles} darkMode={darkMode} id="sports" />
      </div>
    </section>
  );
}
