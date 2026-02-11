import React from 'react';
import { ArrowLeft, FileText, Download } from 'lucide-react';
import { NavProps, ViewState } from '../types';

interface LegalProps extends NavProps {
  type: 'privacy' | 'terms' | 'press';
}

export const Legal: React.FC<LegalProps> = ({ type, onNavigate }) => {
  const getTitle = () => {
    switch (type) {
      case 'privacy': return 'Privacy Policy';
      case 'terms': return 'Terms of Service';
      case 'press': return 'Press Kit';
    }
  };

  const getContent = () => {
    if (type === 'press') {
      return (
        <div className="space-y-8">
          <p className="text-gray-300">
            Welcome to the Infinity Fun Studios press area. Here you can find our latest press releases, brand assets, and game fact sheets.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white">Brand Assets 2024</h4>
                <p className="text-sm text-gray-400">Logos, Fonts, Brand Guidelines</p>
              </div>
              <button className="p-3 bg-white/10 rounded-lg hover:bg-brand-pink transition-colors">
                <Download size={24} />
              </button>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white">Yazty ChooChoo! Press Pack</h4>
                <p className="text-sm text-gray-400">Screenshots, Trailer, Key Art</p>
              </div>
              <button className="p-3 bg-white/10 rounded-lg hover:bg-brand-pink transition-colors">
                <Download size={24} />
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="prose prose-invert prose-lg max-w-none text-gray-300">
        <p>Last Updated: October 24, 2024</p>
        <h3>1. Introduction</h3>
        <p>Welcome to Infinity Fun Studios. By accessing our games and website, you agree to these terms...</p>
        <h3>2. Data Collection</h3>
        <p>We collect minimal data to improve your gaming experience. We do not sell your personal data to third parties.</p>
        <h3>3. User Conduct</h3>
        <p>Play nice. Cheating, harassment, and toxicity are not tolerated in our communities.</p>
        <h3>4. Intellectual Property</h3>
        <p>All game assets, characters, and code are property of Infinity Fun Studios.</p>
        <p className="opacity-50 text-sm mt-8">[This is a placeholder legal document for demonstration purposes.]</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-brand-dark pt-28 pb-20 animate-fade-in-up">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="bg-slate-900/50 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm">
          <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-8">
            <div className="p-4 bg-brand-purple/20 rounded-full text-brand-purple">
              <FileText size={32} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">{getTitle()}</h1>
          </div>
          
          {getContent()}
        </div>
      </div>
    </div>
  );
};