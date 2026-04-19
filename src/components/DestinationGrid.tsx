import { motion } from 'motion/react';
import { Heart, Star, MapPin } from 'lucide-react';
import { Destination } from '../types';

const MOCK_DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Santorini',
    country: 'Greece',
    description: 'Breathtaking sunsets and iconic blue-domed churches.',
    image: 'https://picsum.photos/seed/santorini/600/800',
    category: 'luxury',
    rating: 4.9,
    priceRange: '$$$',
  },
  {
    id: '2',
    name: 'Kyoto',
    country: 'Japan',
    description: 'Ancient temples, traditional tea houses, and serene gardens.',
    image: 'https://picsum.photos/seed/kyoto/600/800',
    category: 'cultural',
    rating: 4.8,
    priceRange: '$$',
  },
  {
    id: '3',
    name: 'Patagonia',
    country: 'Chile',
    description: 'Dramatic mountain peaks and glaciers at the edge of the world.',
    image: 'https://picsum.photos/seed/patagonia/600/800',
    category: 'adventure',
    rating: 5.0,
    priceRange: '$$$',
  },
  {
    id: '4',
    name: 'Bali',
    country: 'Indonesia',
    description: 'Tropical paradise with lush jungles and sacred waterfalls.',
    image: 'https://picsum.photos/seed/bali/600/800',
    category: 'natural',
    rating: 4.7,
    priceRange: '$',
  },
];

export default function DestinationGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex items-end justify-between mb-12">
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-600">Hand-picked</span>
          <h2 className="text-4xl md:text-5xl font-regular">Featured Destinations</h2>
        </div>
        <button className="text-sm font-bold uppercase tracking-widest text-brand-900 border-b-2 border-brand-900 pb-1">
          View all
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {MOCK_DESTINATIONS.map((dest, i) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden mb-4 shadow-xl shadow-brand-200/20">
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4">
                <button className="p-2 bg-white/30 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-brand-900 transition-all">
                  <Heart size={18} />
                </button>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="px-2 space-y-1">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-serif font-semibold">{dest.name}</h3>
                <div className="flex items-center gap-1">
                  <Star size={14} className="fill-brand-600 text-brand-600" />
                  <span className="text-sm font-medium">{dest.rating}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-brand-500 text-sm">
                <MapPin size={14} />
                <span>{dest.country}</span>
              </div>
              <p className="text-brand-400 text-xs mt-2 line-clamp-1">{dest.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
