import React from 'react';
import { Users, Code, Zap } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-purple/10 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-brand-purple font-bold tracking-wide uppercase mb-2">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              Infinity Fun Studios <br />
              <span className="text-2xl text-gray-400 font-medium">乐趣无限游戏工作室</span>
            </h3>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Founded in 2024, Infinity Fun Studios is dedicated to one simple mission: creating games that bring smiles to faces. 
              We believe that gameplay should be intuitive, stories should be captivating, and fun should be... well, infinite!
            </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Our team is a diverse group of dreamers, coders, and artists from around the globe, united by our passion for interactive entertainment.
              From our headquarters, we ship happiness to millions of players.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-brand-pink/20 flex items-center justify-center text-brand-pink">
                  <Zap size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Fast-Paced Action</h4>
                  <p className="text-gray-400">We design games that respect your time and pump up your adrenaline.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-brand-purple/20 flex items-center justify-center text-brand-purple">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Community First</h4>
                  <p className="text-gray-400">Our players are our partners. We listen, adapt, and grow together.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500">
                  <Code size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Innovative Tech</h4>
                  <p className="text-gray-400">Pushing the boundaries of what's possible in web and mobile gaming.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://picsum.photos/400/500?random=10" 
                alt="Office Life" 
                className="rounded-2xl shadow-2xl transform translate-y-8"
              />
              <img 
                src="https://picsum.photos/400/500?random=11" 
                alt="Team Meeting" 
                className="rounded-2xl shadow-2xl transform -translate-y-8"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};