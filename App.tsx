import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-purple selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  );
};

export default App;