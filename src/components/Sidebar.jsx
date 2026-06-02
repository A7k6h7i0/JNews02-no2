import { popularArticles, tags } from '../data/articles';
import { Eye } from 'lucide-react';
import SectionHeader from './SectionHeader';

function SidebarWidget({ children, darkMode }) {
  return (
    <div className={`mb-6 ${darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-gray-200'} border p-4`}>
      {children}
    </div>
  );
}

export default function Sidebar({ darkMode }) {
  return (
    <aside className="w-full">
      {/* Ad */}
      <div className="ad-placeholder mb-6" style={{ height: 250 }}>
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider">Advertisement</p>
          <p className="text-xs mt-1">300 × 250</p>
        </div>
      </div>

      {/* Popular Posts */}
      <SidebarWidget darkMode={darkMode}>
        <SectionHeader title="Most Popular" darkMode={darkMode} />
        <div className="flex flex-col gap-0">
          {popularArticles.map((article, i) => (
            <a
              key={article.id}
              href="#"
              className={`flex items-start gap-3 py-3 border-b group cursor-pointer article-card ${darkMode ? 'border-zinc-700' : 'border-gray-100'} last:border-0`}
            >
              <span className={`text-2xl font-black leading-none w-6 flex-shrink-0 ${i < 3 ? 'text-[#e8272a]' : darkMode ? 'text-zinc-600' : 'text-gray-200'}`}
                style={{ fontFamily: 'Georgia' }}>
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <h4 className={`article-title text-xs font-bold leading-tight line-clamp-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  {article.title}
                </h4>
                <p className="meta-info mt-1 flex items-center gap-1">
                  <Eye size={9} /> {article.views}
                </p>
              </div>
            </a>
          ))}
        </div>
      </SidebarWidget>

      {/* Tags */}
      <SidebarWidget darkMode={darkMode}>
        <SectionHeader title="Popular Tags" darkMode={darkMode} />
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <a
              key={tag}
              href="#"
              className={`text-[10px] font-bold uppercase tracking-wider font-sans px-2.5 py-1 border transition-colors ${
                darkMode
                  ? 'border-zinc-600 text-gray-300 hover:border-[#e8272a] hover:text-[#e8272a]'
                  : 'border-gray-300 text-gray-600 hover:border-[#e8272a] hover:text-[#e8272a]'
              }`}
            >
              {tag}
            </a>
          ))}
        </div>
      </SidebarWidget>

      {/* Ad */}
      <div className="ad-placeholder mb-6" style={{ height: 600 }}>
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider">Advertisement</p>
          <p className="text-xs mt-1">300 × 600</p>
        </div>
      </div>

      {/* Newsletter */}
      <SidebarWidget darkMode={darkMode}>
        <SectionHeader title="Newsletter" darkMode={darkMode} />
        <p className={`text-xs font-sans mb-3 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Get the latest news delivered to your inbox every morning.
        </p>
        <input
          type="email"
          placeholder="Your email address"
          className={`w-full px-3 py-2 text-xs font-sans border mb-2 outline-none focus:border-[#e8272a] transition-colors ${
            darkMode ? 'bg-zinc-700 border-zinc-600 text-gray-200 placeholder-gray-500' : 'bg-white border-gray-300 text-gray-700 placeholder-gray-400'
          }`}
        />
        <button className="w-full bg-[#e8272a] text-white text-xs font-black uppercase tracking-widest py-2 hover:bg-red-700 transition-colors font-sans">
          Subscribe Now
        </button>
      </SidebarWidget>
    </aside>
  );
}
