import React, { useState, useEffect } from 'react';
import { Rocket } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-dark/95 backdrop-blur-md shadow-lg border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-brand-purple to-brand-pink p-2 rounded-lg group-hover:scale-110 transition-transform">
              <Rocket className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white leading-none group-hover:text-brand-purple transition-colors">
                Infinity Fun
              </span>
              <span className="text-xs text-brand-purple font-medium tracking-widest uppercase">
                乐趣无限 Studios
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};