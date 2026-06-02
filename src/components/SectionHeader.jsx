export default function SectionHeader({ title, darkMode, tabs, activeTab, onTabChange }) {
  return (
    <div className={`flex items-center justify-between border-b-2 border-gray-200 ${darkMode ? 'border-zinc-700' : ''} mb-5`}>
      <div className="flex items-center gap-0">
        <h2 className={`text-xs font-black uppercase tracking-widest font-sans border-b-2 border-[#e8272a] -mb-[2px] pb-2.5 pr-3 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          <span className="w-1 h-4 bg-[#e8272a] rounded-sm inline-block" />
          {title}
        </h2>
        {tabs && tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange && onTabChange(tab)}
            className={`text-xs font-bold uppercase tracking-wider font-sans px-3 pb-2.5 -mb-[2px] border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-[#e8272a] text-[#e8272a]'
                : `border-transparent ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-700'}`
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <a href="#" className={`text-[10px] font-bold uppercase tracking-wider font-sans pb-2.5 hover:text-[#e8272a] transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        View All →
      </a>
    </div>
  );
}
