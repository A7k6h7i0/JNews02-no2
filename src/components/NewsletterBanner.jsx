import { Mail } from 'lucide-react';

export default function NewsletterBanner() {
  return (
    <section className="w-full bg-[#1a1a1a] py-10 my-8">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#e8272a] flex items-center justify-center flex-shrink-0">
              <Mail size={22} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-black text-lg tracking-tight">Stay Informed</h3>
              <p className="text-gray-400 text-xs font-sans mt-0.5">Subscribe to JNews daily digest — top stories delivered to your inbox</p>
            </div>
          </div>
          <div className="flex items-center gap-0 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 md:w-72 px-4 py-3 text-xs font-sans bg-zinc-800 text-gray-200 border border-zinc-700 outline-none focus:border-[#e8272a] transition-colors placeholder-gray-500"
            />
            <button className="bg-[#e8272a] text-white px-5 py-3 text-xs font-black uppercase tracking-widest hover:bg-red-700 transition-colors font-sans whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
