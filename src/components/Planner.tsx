import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Loader2, MapPin, Calendar, Compass } from 'lucide-react';
import { GoogleGenAI, Type } from '@google/genai';
import { Itinerary } from '../types';

export default function Planner() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);

  const generateTrip = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setItinerary(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Plan a detailed travel itinerary based on this request: "${prompt}"`,
        config: {
          systemInstruction: "You are an expert travel concierge. Create inspiring, detailed trip itineraries in JSON format. Be creative and suggest hidden gems.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              destinations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.NUMBER },
                    activity: { type: Type.STRING },
                    location: { type: Type.STRING },
                  },
                  required: ['day', 'activity', 'location']
                }
              },
              tips: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ['title', 'destinations', 'tips']
          }
        }
      });

      const data = JSON.parse(response.text || '{}');
      setItinerary(data);
    } catch (error) {
      console.error('Error generating trip:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-4 py-24">
      <div className="bg-brand-950 rounded-[3rem] p-12 text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-brand-600 rounded-2xl flex items-center justify-center">
              <Sparkles size={20} className="text-white" />
            </div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand-300">AI Concierge</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-regular mb-4">Where should we go next?</h2>
          <p className="text-brand-300 mb-12 max-w-xl text-lg font-light leading-relaxed">
            Tell us your dreams—a romantic weekend in Paris, a food tour in Osaka, or a hiking expedition in the Alps. Our AI will craft the perfect journey.
          </p>

          <div className="relative group">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A 7-day sustainable photography trip to Iceland in winter..."
              className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 h-40 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all font-light text-lg placeholder:text-brand-800"
            />
            <button
              onClick={generateTrip}
              disabled={loading || !prompt}
              className="absolute bottom-4 right-4 bg-brand-600 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-brand-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <span>Plan My Trip</span>
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </div>

          <AnimatePresence>
            {itinerary && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="mt-12 bg-white rounded-[2rem] p-8 text-brand-950 shadow-2xl"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-brand-100 rounded-2xl flex items-center justify-center">
                    <Compass size={24} className="text-brand-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold">{itinerary.title}</h3>
                    <span className="text-sm text-brand-400 uppercase tracking-widest font-bold">Planned by Voya AI</span>
                  </div>
                </div>

                <div className="space-y-8">
                  {itinerary.destinations.map((item, idx) => (
                    <div key={idx} className="flex gap-6 relative">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-brand-900 text-white rounded-full flex items-center justify-center font-bold shrink-0">
                          {item.day}
                        </div>
                        {idx !== itinerary.destinations.length - 1 && (
                          <div className="w-px h-full bg-brand-100 my-2" />
                        )}
                      </div>
                      <div className="pb-8">
                        <div className="flex items-center gap-2 mb-2 text-brand-500">
                          <MapPin size={16} />
                          <span className="text-xs font-bold uppercase tracking-wider">{item.location}</span>
                        </div>
                        <p className="text-brand-800 text-lg leading-relaxed">{item.activity}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-top border-brand-100">
                  <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-600 mb-4">
                    <Sparkles size={16} />
                    Concierge Tips
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {itinerary.tips.map((tip, i) => (
                      <li key={i} className="flex gap-3 text-sm text-brand-800">
                        <span className="text-brand-600">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-[-10%] right-[-10%] w-[40%] aspect-square bg-brand-600/30 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] aspect-square bg-brand-400/20 blur-[80px] rounded-full" />
      </div>
    </section>
  );
}
