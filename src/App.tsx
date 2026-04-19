/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryBar from './components/CategoryBar';
import DestinationGrid from './components/DestinationGrid';
import Planner from './components/Planner';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-50">
      <Navbar />
      
      <main>
        <Hero />
        
        <CategoryBar />
        
        <DestinationGrid />
        
        {/* Why Voya Section */}
        <section className="max-w-7xl mx-auto px-4 py-24 border-y border-brand-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <span className="text-4xl font-serif text-brand-300">01</span>
              <h3 className="text-xl font-bold uppercase tracking-widest">Global Concierge</h3>
              <p className="text-brand-500 font-light leading-relaxed">
                24/7 support across 80+ countries. We handle the details, you handle the discovery.
              </p>
            </div>
            <div className="space-y-4">
              <span className="text-4xl font-serif text-brand-300">02</span>
              <h3 className="text-xl font-bold uppercase tracking-widest">Ethical Stays</h3>
              <p className="text-brand-500 font-light leading-relaxed">
                Every destination in our portfolio meets strict sustainability and fair-wage criteria.
              </p>
            </div>
            <div className="space-y-4">
              <span className="text-4xl font-serif text-brand-300">03</span>
              <h3 className="text-xl font-bold uppercase tracking-widest">Exclusive Access</h3>
              <p className="text-brand-500 font-light leading-relaxed">
                Skip-the-line at world icons and private tours of hidden gems invisible to the masses.
              </p>
            </div>
          </div>
        </section>

        <Planner />
      </main>

      <footer className="bg-brand-950 text-white pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-600 rounded-full" />
                <span className="text-2xl font-serif font-bold tracking-tight">Voya</span>
              </div>
              <p className="text-brand-400 text-sm font-light leading-relaxed">
                Redefining the art of discovery through conscious travel and AI-enhanced planning.
              </p>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-brand-300">Platfrom</h4>
              <ul className="space-y-4 text-sm text-brand-400 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Destinations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AI Planner</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Experiences</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Stays</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-brand-300">Support</h4>
              <ul className="space-y-4 text-sm text-brand-400 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safe Travel</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Insurance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partners</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-brand-300">Newsletter</h4>
              <p className="text-sm text-brand-400 font-light mb-4">Weekly inspiration for your next journey.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm w-full focus:outline-none"
                />
                <button className="bg-white text-brand-950 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-100 transition-all">
                  Join
                </button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-brand-500 font-bold uppercase tracking-widest">
            <span>© 2026 VOYA TRAVEL. ALL RIGHTS RESERVED.</span>
            <div className="flex gap-8">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
