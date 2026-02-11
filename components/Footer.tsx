import React from 'react';
import { Twitter, Instagram, Linkedin, Github, Rocket, Gamepad2 } from 'lucide-react';
import { NavProps } from '../types';

export const Footer: React.FC<NavProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div 
              className="flex items-center gap-2 mb-4 cursor-pointer"
              onClick={() => onNavigate('home')}
            >
              <Rocket className="h-6 w-6 text-brand-purple" />
              <span className="text-xl font-bold text-white">Infinity Fun Studios</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              Creating joy through digital experiences. Based in Shanghai & San Francisco.
            </p>
            <a 
              href="https://apps.apple.com/ca/app/yatzy-choochoo/id6757427861"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white bg-brand-purple rounded-full hover:bg-brand-purple/90 transition-all shadow-lg shadow-brand-purple/25 mb-6"
            >
              <span className="flex items-center gap-2">
                Play Our Games <Gamepad2 size={18} />
              </span>
            </a>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Games</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('game-yazty')} className="text-gray-400 hover:text-brand-pink transition-colors text-left">Yazty ChooChoo!</button></li>
              <li><button onClick={() => onNavigate('game-neon')} className="text-gray-400 hover:text-brand-pink transition-colors text-left">Project: Neon</button></li>
              <li><button onClick={() => onNavigate('legacy')} className="text-gray-400 hover:text-brand-pink transition-colors text-left">Legacy Titles</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => {
                    onNavigate('home');
                    setTimeout(() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'}), 100);
                  }} 
                  className="text-gray-400 hover:text-brand-pink transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li><button onClick={() => onNavigate('careers')} className="text-gray-400 hover:text-brand-pink transition-colors text-left">Careers</button></li>
              <li><button onClick={() => onNavigate('press')} className="text-gray-400 hover:text-brand-pink transition-colors text-left">Press Kit</button></li>
              <li><button onClick={() => onNavigate('contact')} className="text-gray-400 hover:text-brand-pink transition-colors text-left">Contact</button></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Infinity Fun Studios. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button onClick={() => onNavigate('privacy')} className="hover:text-white">Privacy Policy</button>
            <button onClick={() => onNavigate('terms')} className="hover:text-white">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};