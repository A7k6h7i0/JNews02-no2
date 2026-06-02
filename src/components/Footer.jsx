import { ArrowUp } from 'lucide-react';
import { FacebookIcon, TwitterIcon, InstagramIcon, YoutubeIcon, RssIcon } from './SocialIcons';

const footerLinks = {
  'Company': ['About JNews', 'Careers', 'Press Room', 'Advertise', 'Contact Us'],
  'Quick Links': ['Home', 'World', 'Politics', 'Business', 'Technology'],
  'Support': ['Help Center', 'Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
  'Topics': ['Breaking News', 'Opinion', 'Analysis', 'Investigations', 'Newsletters'],
};

const socials = [
  { Icon: FacebookIcon, color: 'hover:bg-[#1877f2]', label: 'Facebook' },
  { Icon: TwitterIcon, color: 'hover:bg-[#1da1f2]', label: 'Twitter' },
  { Icon: InstagramIcon, color: 'hover:bg-[#e1306c]', label: 'Instagram' },
  { Icon: YoutubeIcon, color: 'hover:bg-[#ff0000]', label: 'YouTube' },
  { Icon: RssIcon, color: 'hover:bg-orange-500', label: 'RSS' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <footer className="bg-[#111] text-gray-400 pt-12 pb-6">
        <div className="max-w-[1280px] mx-auto px-4">
          {/* Top: Logo + Social */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-8 border-b border-zinc-800 gap-4">
            <div>
              <div className="bg-[#e8272a] text-white font-black text-2xl px-4 py-2 tracking-tight inline-block">
                J<span className="text-yellow-300">NEWS</span>
              </div>
              <p className="text-xs font-sans mt-2 max-w-xs leading-relaxed">
                Your trusted source for breaking news, in-depth analysis, and compelling stories from around the world.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, color, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className={`w-9 h-9 bg-zinc-800 flex items-center justify-center text-gray-400 hover:text-white ${color} transition-colors`}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-b border-zinc-800">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section}>
                <h4 className="text-white text-xs font-black uppercase tracking-widest mb-4 font-sans">
                  {section}
                </h4>
                <ul className="flex flex-col gap-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="footer-link text-xs font-sans">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row items-center justify-between pt-6 gap-3">
            <p className="text-[11px] font-sans">
              © {new Date().getFullYear()} JNews. All rights reserved. Powered by JNews Publishing Platform.
            </p>
            <div className="flex items-center gap-4">
              {['Privacy Policy', 'Terms', 'Cookies', 'Sitemap'].map((l) => (
                <a key={l} href="#" className="footer-link text-[11px] font-sans">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top */}
      <button
        onClick={scrollTop}
        className="scroll-top-btn"
        aria-label="Scroll to top"
      >
        <ArrowUp size={16} />
      </button>
    </>
  );
}
