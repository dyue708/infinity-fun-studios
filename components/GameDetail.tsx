import React from 'react';
import { ArrowLeft, Download, Monitor, Smartphone, Globe, Star, Users } from 'lucide-react';
import { NavProps } from '../types';

interface GameDetailProps extends NavProps {
  id: string;
}

export const GameDetail: React.FC<GameDetailProps> = ({ id, onNavigate }) => {
  const isYazty = id === 'yazty';
  
  const gameData = isYazty ? {
    title: "Yazty ChooChoo!",
    subtitle: "Roll, Build, Survive.",
    description: "In a world where railway tycoons meet Yahtzee enthusiasts, Yazty ChooChoo! challenges you to build the ultimate railway empire using the power of dice. Manage your resources, unlock unique locomotives, and compete against friends in this fast-paced strategy game.",
    price: "$19.99",
    rating: 4.8,
    image: "https://picsum.photos/1920/1080",
    features: ["Online Multiplayer", "Cross-Platform Play", "Daily Challenges", "Map Editor"],
    specs: "Windows 10/11, macOS 12+, iOS 15+, Android 10+"
  } : {
    title: id === 'legacy' ? "Legacy Collection" : "Project: Neon",
    subtitle: id === 'legacy' ? "Classic Hits" : "Top Secret In Development",
    description: id === 'legacy' ? "A collection of our flash games and early mobile hits that started it all. Rediscover the classics." : "We can't say much yet, but imagine cyberpunk aesthetics meeting rhythm-based combat. It's going to be electric.",
    price: "TBA",
    rating: 0,
    image: `https://picsum.photos/1920/1080?random=${id}`,
    features: ["Next-Gen Graphics", "Ray Tracing Support", "Immersive Audio"],
    specs: "TBA"
  };

  return (
    <div className="min-h-screen bg-brand-dark pt-10 pb-20 animate-fade-in-up">
      {/* Hero Header */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent z-10"></div>
        <img src={gameData.image} alt={gameData.title} className="w-full h-full object-cover" />
        
        <div className="absolute top-8 left-8 z-20">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-black/70 transition-colors"
          >
            <ArrowLeft size={20} /> Back to Home
          </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full z-20 p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <span className="inline-block px-3 py-1 bg-brand-purple text-white text-xs font-bold uppercase tracking-wider rounded-full mb-4">
              {id === 'yazty' ? 'Now Available' : 'Coming Soon'}
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-4">{gameData.title}</h1>
            <p className="text-2xl text-gray-300 font-light">{gameData.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="prose prose-invert max-w-none">
              <h3 className="text-2xl font-bold text-brand-pink mb-4">About the Game</h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                {gameData.description}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
               {gameData.features.map((feature, i) => (
                 <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-brand-purple"></div>
                   <span className="font-medium">{feature}</span>
                 </div>
               ))}
            </div>

            {/* Gallery Placeholders */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Gallery</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/400/300?random=${i + 10}`} 
                    alt="Screenshot" 
                    className="rounded-lg hover:opacity-80 transition-opacity cursor-pointer border border-white/10"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <span className="text-3xl font-bold text-white">{gameData.price}</span>
                {gameData.rating > 0 && (
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star fill="currentColor" size={20} />
                    <span className="font-bold">{gameData.rating}</span>
                  </div>
                )}
              </div>

              <button className="w-full bg-brand-pink hover:bg-brand-pink/90 text-white font-bold py-4 rounded-xl mb-4 transition-transform hover:scale-105 shadow-lg shadow-brand-pink/20 flex items-center justify-center gap-2">
                <Download size={20} />
                {id === 'yazty' ? 'Buy Now' : 'Wishlist'}
              </button>

              <div className="space-y-4 text-sm text-gray-400 mt-8 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><Monitor size={16}/> Platform</span>
                  <span className="text-white">PC, Mac</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><Smartphone size={16}/> Mobile</span>
                  <span className="text-white">iOS, Android</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><Globe size={16}/> Genre</span>
                  <span className="text-white">Strategy / Sim</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><Users size={16}/> Players</span>
                  <span className="text-white">Single, Multi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};