import { motion } from 'motion/react';
import { Plane, Calendar, MapPin, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-24 pb-12 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600 mb-4 inline-block">
              Escape the Ordinary
            </span>
            <h1 className="text-6xl md:text-8xl leading-[0.9] font-regular tracking-tight text-brand-950">
              Discover your <br />
              <span className="font-italic text-brand-600">Soul's Place.</span>
            </h1>
            <p className="mt-6 text-lg text-brand-800 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Curated experiences designed for the conscious traveler. From hidden Mediterranean coves to misty Himalayan peaks.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white p-2 rounded-[2rem] shadow-xl shadow-brand-200/50 flex flex-col md:flex-row items-center gap-2 max-w-2xl mx-auto lg:mx-0"
          >
            <div className="flex-1 flex items-center gap-3 px-6 py-4 border-r border-brand-100 last:border-0 w-full">
              <MapPin className="text-brand-400" size={20} />
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest text-brand-400 font-bold">Where to?</span>
                <input 
                  type="text" 
                  placeholder="Amalfi Coast, Italy" 
                  className="bg-transparent outline-none w-full text-sm font-medium placeholder:text-brand-200"
                />
              </div>
            </div>
            <div className="flex-1 flex items-center gap-3 px-6 py-4 border-r border-brand-100 last:border-0 w-full">
              <Calendar className="text-brand-400" size={20} />
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest text-brand-400 font-bold">Dates</span>
                <span className="block text-sm font-medium text-brand-800">Jun 12 - Jun 24</span>
              </div>
            </div>
            <button className="bg-brand-900 text-white p-4 rounded-3xl hover:bg-brand-800 transition-all group shrink-0 w-full md:w-auto">
              <SearchButton />
            </button>
          </motion.div>
        </div>

        <div className="flex-1 relative">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 w-full aspect-[4/5] max-w-md mx-auto overflow-hidden rounded-[3rem] ring-8 ring-white shadow-2xl">
              <img 
                src="https://picsum.photos/seed/travel-1/800/1000" 
                alt="Beautiful Landscape"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating elements */}
            <motion.div 
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 5, repeat: Infinity }}
               className="absolute -top-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-lg flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
                <Plane size={20} />
              </div>
              <div className="text-left">
                <span className="block text-[10px] font-bold text-brand-400 uppercase tracking-wider">Flight</span>
                <span className="block text-xs font-semibold">Ready to board</span>
              </div>
            </motion.div>

            <motion.div 
               animate={{ y: [0, 20, 0] }}
               transition={{ duration: 7, repeat: Infinity, delay: 1 }}
               className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-lg flex items-center gap-3"
            >
              <Users className="text-brand-600" size={20} />
              <div className="text-left">
                <span className="block text-[10px] font-bold text-brand-400 uppercase tracking-wider">Group size</span>
                <span className="block text-xs font-semibold">2 Adults, 1 Child</span>
              </div>
            </motion.div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-200/30 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SearchButton() {
  return (
    <div className="flex items-center justify-center gap-2">
      <Plane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
      <span className="font-semibold uppercase tracking-widest text-xs hidden md:block">Search</span>
    </div>
  );
}
