import React, { useState } from 'react';
import { ArrowLeft, Send, Mail, MapPin, Phone } from 'lucide-react';
import { NavProps } from '../types';

export const Contact: React.FC<NavProps> = ({ onNavigate }) => {
  const [formState, setFormState] = useState('idle'); // idle, submitting, success

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <div className="min-h-screen bg-brand-dark pt-28 pb-20 animate-fade-in-up">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Let's <span className="text-brand-pink">Talk</span></h1>
            <p className="text-xl text-gray-400 mb-12">
              Have a partnership idea? Found a bug in Yazty ChooChoo? Or just want to say hi? We'd love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-brand-purple/20 p-3 rounded-lg text-brand-purple">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">Email Us</h3>
                  <p className="text-gray-400">hello@infinityfun.studios</p>
                  <p className="text-gray-400">support@infinityfun.studios</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-pink/20 p-3 rounded-lg text-brand-pink">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">Visit Us</h3>
                  <p className="text-gray-400">123 Tech Park Road</p>
                  <p className="text-gray-400">Shanghai, China 200000</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-500/20 p-3 rounded-lg text-blue-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">Call Us</h3>
                  <p className="text-gray-400">+86 21 5555 0199</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6">
                  <Send className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-400">We'll get back to you as soon as possible.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="mt-8 text-brand-purple font-bold hover:text-white"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                  <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-purple transition-colors" placeholder="John Doe" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                  <input type="email" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-purple transition-colors" placeholder="john@example.com" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                  <select className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-purple transition-colors">
                    <option>General Inquiry</option>
                    <option>Game Support</option>
                    <option>Business Partnership</option>
                    <option>Press</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                  <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-purple transition-colors" placeholder="How can we help?" required></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={formState === 'submitting'}
                  className="w-full bg-brand-purple hover:bg-brand-purple/90 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                  {!formState && <Send size={18} />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};