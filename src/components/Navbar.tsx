import { Search, Heart, User, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-50/80 backdrop-blur-md border-b border-brand-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.div 
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            className="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center text-white"
          >
            <MapPin size={18} />
          </motion.div>
          <span className="text-2xl font-serif font-bold tracking-tight text-brand-900">Voya</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Destinations', 'Stays', 'Flights', 'Experiences'].map((item) => (
            <a 
              key={item} 
              href="#" 
              className="text-sm font-medium text-brand-800 hover:text-brand-600 transition-colors uppercase tracking-widest"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-brand-800 hover:bg-brand-100 rounded-full transition-colors">
            <Search size={20} />
          </button>
          <button className="p-2 text-brand-800 hover:bg-brand-100 rounded-full transition-colors">
            <Heart size={20} />
          </button>
          <button className="flex items-center gap-2 pl-2 pr-4 py-1.5 bg-brand-900 text-white rounded-full hover:bg-brand-800 transition-colors">
            <div className="w-6 h-6 bg-brand-700 rounded-full flex items-center justify-center">
              <User size={14} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider">Join</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
