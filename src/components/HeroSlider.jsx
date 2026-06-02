import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Clock, MessageCircle, Eye } from 'lucide-react';
import { featuredArticles } from '../data/articles';

function ArticleMeta({ article, light = false }) {
  const cls = light ? 'text-white/80' : 'text-gray-500';
  return (
    <div className={`flex items-center gap-3 meta-info ${light ? 'text-white/80' : ''}`}>
      <span className="tag-label">{article.category}</span>
      <span className={`flex items-center gap-1 ${cls}`}>
        <Clock size={10} /> {article.date}
      </span>
      <span className={`flex items-center gap-1 ${cls}`}>
        <Eye size={10} /> {article.views}
      </span>
      <span className={`flex items-center gap-1 ${cls}`}>
        <MessageCircle size={10} /> {article.comments}
      </span>
    </div>
  );
}

export default function HeroSlider({ darkMode }) {
  const [current, setCurrent] = useState(0);
  const total = featuredArticles.length;

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const main = featuredArticles[current];
  const thumbs = featuredArticles.filter((_, i) => i !== current).slice(0, 4);

  return (
    <section className="w-full">
      <div className="max-w-[1280px] mx-auto px-4 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Slide */}
          <div className="lg:col-span-2 relative group overflow-hidden" style={{ height: 420 }}>
            <img
              key={main.id}
              src={main.image}
              alt={main.title}
              className="w-full h-full object-cover transition-opacity duration-700"
              loading="eager"
            />
            <div className="absolute inset-0 overlay-gradient" />
            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <ArticleMeta article={main} light />
              <h2 className="text-white text-xl md:text-2xl font-bold leading-tight mt-2 mb-2 line-clamp-2">
                {main.title}
              </h2>
              <p className="text-white/70 text-xs font-sans line-clamp-2 hidden sm:block">
                {main.excerpt}
              </p>
              <div className="flex items-center gap-2 mt-3 meta-info text-white/60">
                <span>By {main.author}</span>
                <span>·</span>
                <span>{main.readTime}</span>
              </div>
            </div>

            {/* Nav Buttons */}
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/50 hover:bg-[#e8272a] text-white flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/50 hover:bg-[#e8272a] text-white flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
            >
              <ChevronRight size={18} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-3 right-6 flex gap-1.5">
              {featuredArticles.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-[#e8272a]' : 'w-1.5 bg-white/60'}`}
                />
              ))}
            </div>
          </div>

          {/* Right: Thumbnail List */}
          <div className="flex flex-col gap-0">
            {thumbs.map((article) => (
              <a
                key={article.id}
                href="#"
                className={`article-card flex gap-3 p-3 border-b cursor-pointer group ${darkMode ? 'border-zinc-700 hover:bg-zinc-800' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-20 h-16 object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="tag-label text-[9px] mb-1">{article.category}</span>
                  <h4 className={`article-title text-xs font-bold leading-tight line-clamp-2 mt-1 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                    {article.title}
                  </h4>
                  <p className="meta-info mt-1">{article.date}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
