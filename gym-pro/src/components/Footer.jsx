import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => (
  <footer className="mt-20 border-t border-zinc-800 py-10 px-6 bg-zinc-950">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="text-xl font-black italic text-orange-500 uppercase">Titan Gym</div>
      <div className="flex gap-6 text-zinc-500">
        <Instagram size={20} className="hover:text-white cursor-pointer" />
        <Twitter size={20} className="hover:text-white cursor-pointer" />
        <Facebook size={20} className="hover:text-white cursor-pointer" />
      </div>
      <p className="text-zinc-600 text-sm">© 2026 TITAN GYM. NO EXCUSES.</p>
    </div>
  </footer>
);
export default Footer;