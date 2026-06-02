import SectionHeader from './SectionHeader';
import { Clock, Eye } from 'lucide-react';

const articles = [
  {
    id: 'p1',
    title: 'Senate Passes Landmark Infrastructure Bill Worth $1.8 Trillion in Bipartisan Vote',
    category: 'Politics',
    author: 'Rachel Greene',
    date: 'June 2, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=900&q=80',
    views: '29.4K',
    excerpt: 'In a rare display of bipartisanship, the Senate voted 67–33 to approve the sweeping infrastructure package, which funds roads, bridges, broadband, and clean energy.',
  },
  {
    id: 'p2',
    title: 'Supreme Court Ruling on AI Regulation Sets Precedent for Tech Governance',
    category: 'Politics',
    author: 'Mark Stevens',
    date: 'June 2, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&q=80',
    views: '14.7K',
    excerpt: 'The Supreme Court\'s unanimous decision establishes new standards for government oversight of artificial intelligence systems used in critical sectors.',
  },
  {
    id: 'p3',
    title: 'European Parliament Votes to Accelerate Green Energy Transition by 2030',
    category: 'Politics',
    author: 'Helene Weber',
    date: 'June 1, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1549219027-22c7ee9e2e3f?w=900&q=80',
    views: '11.2K',
    excerpt: 'MEPs approved an ambitious plan to phase out fossil fuels and achieve 85% renewable energy generation across EU member states within the next four years.',
  },
];

export default function PoliticsSection({ darkMode }) {
  const [main, ...rest] = articles;
  const cardBg = darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-gray-100';

  return (
    <section className="w-full" id="politics">
      <SectionHeader title="Politics" darkMode={darkMode} />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Main large card */}
        <a href="#" className="article-card lg:col-span-3 block group cursor-pointer">
          <div className="overflow-hidden mb-3">
            <img
              src={main.image}
              alt={main.title}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
          <span className="tag-label mb-2">{main.category}</span>
          <h3 className={`article-title text-base font-bold leading-snug mt-2 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
            {main.title}
          </h3>
          <p className={`text-xs font-sans leading-relaxed mt-2 line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {main.excerpt}
          </p>
          <div className="flex items-center gap-2 meta-info mt-2">
            <span>{main.author}</span> · <span className="flex items-center gap-1"><Clock size={9} />{main.date}</span>
            <span className="flex items-center gap-1"><Eye size={9} />{main.views}</span>
          </div>
        </a>

        {/* Side list */}
        <div className="lg:col-span-2 flex flex-col gap-0">
          {rest.map((article) => (
            <a
              key={article.id}
              href="#"
              className={`article-card group flex gap-3 p-3 border-b cursor-pointer ${darkMode ? 'border-zinc-700 hover:bg-zinc-800' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-24 h-20 object-cover flex-shrink-0"
                loading="lazy"
              />
              <div className="flex-1 min-w-0">
                <span className="tag-label text-[9px]">{article.category}</span>
                <h4 className={`article-title text-xs font-bold leading-tight mt-1 line-clamp-3 ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                  {article.title}
                </h4>
                <p className="meta-info mt-1 flex items-center gap-1">
                  <Clock size={9} /> {article.date}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
