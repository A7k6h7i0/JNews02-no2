import { Clock, MessageCircle, Eye } from 'lucide-react';

export function ArticleCardLarge({ article, darkMode }) {
  return (
    <a href="#" className={`article-card block group cursor-pointer ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
      <div className="overflow-hidden mb-3">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <span className="tag-label mb-2">{article.category}</span>
      <h3 className={`article-title text-sm font-bold leading-snug mt-2 line-clamp-2 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
        {article.title}
      </h3>
      <div className="flex items-center gap-2 mt-2 meta-info">
        <span>{article.author}</span>
        <span>·</span>
        <span className="flex items-center gap-1"><Clock size={9} />{article.date}</span>
        <span className="flex items-center gap-1"><Eye size={9} />{article.views}</span>
      </div>
    </a>
  );
}

export function ArticleCardHorizontal({ article, darkMode, imgSize = 'md' }) {
  const imgH = imgSize === 'sm' ? 'h-14 w-14' : 'h-20 w-24';
  return (
    <a href="#" className={`article-card flex gap-3 group cursor-pointer`}>
      <img
        src={article.image}
        alt={article.title}
        className={`${imgH} object-cover flex-shrink-0`}
        loading="lazy"
      />
      <div className="flex-1 min-w-0">
        <span className="tag-label text-[9px]">{article.category}</span>
        <h4 className={`article-title text-xs font-bold leading-tight mt-1 line-clamp-2 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
          {article.title}
        </h4>
        <p className="meta-info mt-1">{article.date}</p>
      </div>
    </a>
  );
}

export function ArticleCardFeatured({ article, darkMode }) {
  return (
    <a href="#" className="article-card block group cursor-pointer relative overflow-hidden" style={{ height: 260 }}>
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <div className="absolute inset-0 overlay-gradient" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span className="tag-label text-[9px]">{article.category}</span>
        <h3 className="article-title text-white text-sm font-bold leading-tight mt-1 line-clamp-2">
          {article.title}
        </h3>
        <div className="flex items-center gap-2 meta-info text-white/60 mt-1">
          <span className="flex items-center gap-1"><Eye size={9} />{article.views}</span>
          <span className="flex items-center gap-1"><MessageCircle size={9} />{article.comments}</span>
        </div>
      </div>
    </a>
  );
}

export function TrendingItem({ article, darkMode }) {
  return (
    <a href="#" className={`article-card flex items-start gap-3 py-3 border-b group cursor-pointer ${darkMode ? 'border-zinc-700' : 'border-gray-100'}`}>
      <span
        className="text-3xl font-black leading-none w-8 flex-shrink-0 text-center"
        style={{ fontFamily: 'Georgia, serif', color: '#e0e0e0' }}
      >
        {article.rank}
      </span>
      <div className="flex-1 min-w-0">
        <span className="tag-label text-[9px]">{article.category}</span>
        <h4 className={`article-title text-xs font-bold leading-tight mt-1 line-clamp-2 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
          {article.title}
        </h4>
        <p className="meta-info mt-1 flex items-center gap-1"><Eye size={9} />{article.views}</p>
      </div>
      <img
        src={article.image}
        alt={article.title}
        className="w-16 h-12 object-cover flex-shrink-0"
        loading="lazy"
      />
    </a>
  );
}
