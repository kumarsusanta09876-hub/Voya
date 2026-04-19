import { motion } from 'motion/react';
import { Mountain, TreePine, Waves, Landmark, Utensils, Tent } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState } from 'react';

const CATEGORIES = [
  { id: 'mountain', name: 'Mountains', icon: Mountain },
  { id: 'forest', name: 'Forests', icon: TreePine },
  { id: 'beaches', name: 'Beaches', icon: Waves },
  { id: 'cultural', name: 'Cultural', icon: Landmark },
  { id: 'food', name: 'Culinary', icon: Utensils },
  { id: 'adventure', name: 'Camping', icon: Tent },
];

export default function CategoryBar() {
  const [active, setActive] = useState('mountain');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar">
        {CATEGORIES.map((category) => {
          const Icon = category.icon;
          const isActive = active === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => setActive(category.id)}
              className={cn(
                "flex items-center gap-3 px-6 py-3 rounded-full border transition-all whitespace-nowrap",
                isActive 
                  ? "bg-brand-900 border-brand-900 text-white shadow-lg shadow-brand-900/20" 
                  : "bg-white border-brand-100 text-brand-600 hover:border-brand-300"
              )}
            >
              <Icon size={18} />
              <span className="text-sm font-semibold tracking-wide uppercase">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
