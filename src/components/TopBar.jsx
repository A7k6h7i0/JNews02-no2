import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { FacebookIcon, TwitterIcon, InstagramIcon, YoutubeIcon, RssIcon } from './SocialIcons';

export default function TopBar({ darkMode, toggleDark }) {
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const d = new Date();
    setDateStr(d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <div className={`w-full border-b ${darkMode ? 'bg-zinc-900 border-zinc-700 text-gray-300' : 'bg-white border-gray-200 text-gray-600'}`}>
      <div className="max-w-[1280px] mx-auto px-4 flex items-center justify-between h-9 text-[11px] font-sans">
        {/* Left: Date */}
        <div className="hidden md:flex items-center gap-3">
          <span className="font-semibold tracking-wide">{dateStr}</span>
        </div>

        {/* Right: Social + Subscribe */}
        <div className="flex items-center gap-4 ml-auto">
          <div className="flex items-center gap-2.5">
            <a href="#" aria-label="Facebook" className="hover:text-[#1877f2] transition-colors"><FacebookIcon size={13} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-[#1da1f2] transition-colors"><TwitterIcon size={13} /></a>
            <a href="#" aria-label="Instagram" className="hover:text-[#e1306c] transition-colors"><InstagramIcon size={13} /></a>
            <a href="#" aria-label="YouTube" className="hover:text-[#ff0000] transition-colors"><YoutubeIcon size={13} /></a>
            <a href="#" aria-label="RSS" className="hover:text-orange-500 transition-colors"><RssIcon size={13} /></a>
          </div>
          <div className="hidden sm:flex items-center gap-2 border-l border-gray-200 pl-4">
            <button
              onClick={toggleDark}
              className="hover:text-[#e8272a] transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={13} /> : <Moon size={13} />}
            </button>
          </div>
          <a
            href="#"
            className="hidden sm:flex items-center bg-[#e8272a] text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
          >
            Subscribe
          </a>
        </div>
      </div>
    </div>
  );
}
