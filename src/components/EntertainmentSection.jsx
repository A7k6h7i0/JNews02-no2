import { entertainmentArticles, videoArticles } from '../data/articles';
import { ArticleCardLarge, ArticleCardHorizontal } from './ArticleCard';
import SectionHeader from './SectionHeader';
import { Play } from 'lucide-react';

function VideoCard({ article, darkMode }) {
  return (
    <a href="#" className="article-card group cursor-pointer block">
      <div className="relative overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#e8272a]/90 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play size={16} fill="white" className="text-white ml-0.5" />
          </div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 font-sans">
          {article.duration}
        </div>
      </div>
      <div className="mt-2">
        <span className="tag-label text-[9px]">{article.category}</span>
        <h4 className={`article-title text-xs font-bold leading-tight mt-1 line-clamp-2 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
          {article.title}
        </h4>
        <p className="meta-info mt-1">{article.date}</p>
      </div>
    </a>
  );
}

export default function EntertainmentSection({ darkMode }) {
  const [main, ...rest] = entertainmentArticles;
  return (
    <section className="w-full" id="entertainment">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Entertainment */}
        <div>
          <SectionHeader title="Entertainment" darkMode={darkMode} />
          <div className="grid grid-cols-1 gap-4">
            <ArticleCardLarge article={main} darkMode={darkMode} />
            {rest.map((article) => (
              <div key={article.id} className={`border-b pb-4 ${darkMode ? 'border-zinc-700' : 'border-gray-100'}`}>
                <ArticleCardHorizontal article={article} darkMode={darkMode} />
              </div>
            ))}
          </div>
        </div>

        {/* Videos */}
        <div>
          <SectionHeader title="Latest Videos" darkMode={darkMode} />
          <div className="grid grid-cols-1 gap-4">
            {videoArticles.map((article) => (
              <VideoCard key={article.id} article={article} darkMode={darkMode} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
