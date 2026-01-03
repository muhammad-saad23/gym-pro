import { Link } from 'react-router-dom';
import { Dumbbell, Home, Info, Mail, Zap } from 'lucide-react';

const Navbar = () => (
  <nav className="flex justify-between items-center p-6 border-b border-zinc-800 sticky top-0 bg-zinc-950/80 backdrop-blur-md z-50">
    <div className="flex items-center gap-2 text-2xl font-black italic text-orange-500">
      <Dumbbell size={32} /> TITAN GYM
    </div>
    <div className="flex gap-8 font-medium">
      <Link to="/" className="flex items-center gap-1 hover:text-orange-500 transition"><Home size={18}/> Home</Link>
      <Link to="/about" className="flex items-center gap-1 hover:text-orange-500 transition"><Info size={18}/> About</Link>
      <Link to="/programs" className="flex items-center gap-1 hover:text-orange-500 transition"><Zap size={18}/> Programs</Link>
      <Link to="/contact" className="flex items-center gap-1 hover:text-orange-500 transition"><Mail size={18}/> Contact</Link>
    </div>
  </nav>
);
export default Navbar;