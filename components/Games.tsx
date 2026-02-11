import React from 'react';
import { Star, Train, Dices, Trophy } from 'lucide-react';
import { NavProps } from '../types';

export const Games: React.FC<NavProps> = ({ onNavigate }) => {
  return (
    <div className="py-24 bg-brand-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Games</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Experience our flagship titles designed to bring joy and chaos to players worldwide.
          </p>
        </div>

        {/* Featured Game: Yazty ChooChoo! */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-0">
            <div 
              className="relative h-64 md:h-auto overflow-hidden group cursor-pointer"
              onClick={() => onNavigate('game-yazty')}
            >
              <img 
                src="https://picsum.photos/800/600" 
                alt="Yazty ChooChoo Gameplay" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent md:hidden"></div>
            </div>
            
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-brand-pink/20 text-brand-pink text-xs font-bold uppercase tracking-wider rounded-full">
                  Featured
                </span>
                <div className="flex text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
              </div>

              <h3 
                className="text-4xl md:text-5xl font-black mb-4 italic text-white leading-tight cursor-pointer hover:text-brand-purple transition-colors"
                onClick={() => onNavigate('game-yazty')}
              >
                Yazty <span className="text-brand-pink">ChooChoo!</span>
              </h3>
              
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                Roll the dice, build the tracks, and keep the train moving! A chaotic mix of strategy and luck where 
                dice combinations fuel your locomotive engine. Can you reach the station before you run out of steam?
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
                  <Dices className="text-brand-purple" />
                  <span className="text-sm font-medium">Dice Strategy</span>
                </div>
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
                  <Train className="text-brand-pink" />
                  <span className="text-sm font-medium">Train Sim</span>
                </div>
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
                  <Trophy className="text-yellow-500" />
                  <span className="text-sm font-medium">Ranked Mode</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => onNavigate('game-yazty')}
                  className="bg-white text-brand-dark font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition-colors w-full sm:w-auto"
                >
                  Play Now
                </button>
                <button 
                  onClick={() => onNavigate('game-yazty')}
                  className="border border-white/20 text-white font-bold py-3 px-8 rounded-full hover:bg-white/10 transition-colors w-full sm:w-auto"
                >
                  Watch Trailer
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Coming Soon Grid */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div 
              key={item} 
              onClick={() => onNavigate('game-neon')}
              className="bg-white/5 rounded-2xl p-6 border border-white/5 hover:border-brand-purple/50 transition-colors group cursor-pointer"
            >
              <div className="h-48 rounded-xl bg-slate-800 mb-6 overflow-hidden relative">
                <img 
                   src={`https://picsum.photos/400/300?random=${item}`}
                   alt="Coming Soon"
                   className="w-full h-full object-cover opacity-50 group-hover:opacity-75 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-widest border border-white/10">
                    Coming Soon
                  </span>
                </div>
              </div>
              <h4 className="text-xl font-bold mb-2">Project: Neon {item}</h4>
              <p className="text-gray-400 text-sm">
                A top-secret project currently in development by our B-Team. Stay tuned for more updates!
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};