import { useState, useEffect } from 'react';
import { breakingNews } from '../data/articles';
import { Zap } from 'lucide-react';

export default function BreakingNewsTicker({ darkMode }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIdx((i) => (i + 1) % breakingNews.length);
        setFade(true);
      }, 400);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`w-full ${darkMode ? 'bg-zinc-800 text-gray-200' : 'bg-gray-100 text-gray-800'} border-b ${darkMode ? 'border-zinc-700' : 'border-gray-200'}`}>
      <div className="max-w-[1280px] mx-auto px-4 flex items-center h-9">
        {/* Label */}
        <div className="flex items-center gap-2 flex-shrink-0 mr-4">
          <div className="flex items-center gap-1 bg-[#e8272a] text-white px-2 py-0.5 text-[10px] font-black uppercase tracking-widest">
            <Zap size={10} fill="currentColor" />
            Breaking
          </div>
        </div>
        {/* Separator */}
        <div className={`w-px h-5 ${darkMode ? 'bg-zinc-600' : 'bg-gray-300'} mr-4 flex-shrink-0`} />
        {/* Ticker content */}
        <div className="overflow-hidden flex-1">
          <p
            className={`text-xs font-semibold font-sans truncate transition-opacity duration-400 ${fade ? 'opacity-100' : 'opacity-0'}`}
          >
            {breakingNews[currentIdx]}
          </p>
        </div>
        {/* Dots */}
        <div className="flex items-center gap-1 ml-4 flex-shrink-0">
          {breakingNews.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrentIdx(i); setFade(true); }}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${i === currentIdx ? 'bg-[#e8272a]' : darkMode ? 'bg-zinc-500' : 'bg-gray-400'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
