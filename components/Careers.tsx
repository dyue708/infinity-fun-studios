import React from 'react';
import { ArrowLeft, MapPin, Clock, Briefcase } from 'lucide-react';
import { NavProps } from '../types';

export const Careers: React.FC<NavProps> = ({ onNavigate }) => {
  const jobs = [
    { title: "Senior Unity Developer", dept: "Engineering", loc: "Shanghai / Remote", type: "Full-time" },
    { title: "Game Designer (Economy)", dept: "Design", loc: "San Francisco", type: "Full-time" },
    { title: "3D Environment Artist", dept: "Art", loc: "Remote", type: "Contract" },
    { title: "Community Manager", dept: "Marketing", loc: "Shanghai", type: "Full-time" },
  ];

  return (
    <div className="min-h-screen bg-brand-dark pt-28 pb-20 animate-fade-in-up">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Join Our <span className="text-brand-purple">Quest</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We're looking for passionate creators to help us build the next generation of infinite fun. 
            If you love games, chaos, and code, you belong here.
          </p>
        </div>

        <div className="space-y-4">
          {jobs.map((job, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-brand-purple/50 transition-all cursor-pointer group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-pink transition-colors">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-400">
                    <span className="flex items-center gap-1"><Briefcase size={14} /> {job.dept}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} /> {job.loc}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {job.type}</span>
                  </div>
                </div>
                <button className="px-6 py-2 bg-white/10 rounded-full text-white font-medium hover:bg-brand-purple transition-colors">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-brand-purple/20 to-brand-pink/20 rounded-3xl p-8 text-center border border-white/10">
          <h3 className="text-2xl font-bold mb-4">Don't see your role?</h3>
          <p className="text-gray-300 mb-6">
            We are always on the lookout for talent. Send your portfolio and resume to us.
          </p>
          <a href="mailto:jobs@infinityfun.studios" className="inline-block px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors">
            Email Us
          </a>
        </div>
      </div>
    </div>
  );
};