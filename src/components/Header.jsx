import { useState, useRef, useEffect } from 'react';
import { Search, X, Menu, ChevronDown } from 'lucide-react';
import { navMenu } from '../data/articles';

export default function Header({ darkMode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef(null);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const bg = darkMode ? 'bg-zinc-900 text-white' : 'bg-white text-gray-900';
  const border = darkMode ? 'border-zinc-700' : 'border-gray-200';
  const dropBg = darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-gray-200';

  return (
    <>
      {/* Main Header */}
      <header className={`w-full ${bg} border-b ${border} sticky top-0 z-50 shadow-sm`}>
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <a href="#" className="flex items-center gap-2">
                <div className="bg-[#e8272a] text-white font-black text-xl px-3 py-1 tracking-tight leading-none">
                  J<span className="text-yellow-300">NEWS</span>
                </div>
              </a>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 h-full">
              {navMenu.map((item) => (
                <div
                  key={item.label}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => setActiveMenu(item.label)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <a
                    href={item.href}
                    className={`nav-link px-3 py-1 flex items-center gap-1 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}
                  >
                    {item.label}
                    {item.sub && <ChevronDown size={11} />}
                  </a>
                  {item.sub && activeMenu === item.label && (
                    <div className={`absolute top-full left-0 w-44 ${dropBg} border shadow-lg z-50`}>
                      {item.sub.map((s) => (
                        <a
                          key={s}
                          href="#"
                          className={`block px-4 py-2 text-xs font-semibold uppercase tracking-wide hover:text-[#e8272a] hover:bg-gray-50 transition-colors ${darkMode ? 'text-gray-300 hover:bg-zinc-700' : 'text-gray-700'}`}
                        >
                          {s}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right: Search + hamburger */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`p-2 rounded hover:text-[#e8272a] transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
              >
                {searchOpen ? <X size={18} /> : <Search size={18} />}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden p-2 hover:text-[#e8272a] transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>

          {/* Search Bar */}
          {searchOpen && (
            <div className={`py-3 border-t ${border} flex items-center gap-3`}>
              <Search size={16} className="text-gray-400 flex-shrink-0" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search JNews..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`flex-1 bg-transparent outline-none text-sm font-sans ${darkMode ? 'placeholder-gray-500 text-white' : 'placeholder-gray-400 text-gray-800'}`}
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xs text-gray-400 uppercase tracking-wider hover:text-[#e8272a] transition-colors font-semibold font-sans"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className={`lg:hidden ${bg} border-t ${border} px-4 py-3`}>
            {navMenu.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`block py-2 text-sm font-bold uppercase tracking-wider border-b ${border} hover:text-[#e8272a] transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
