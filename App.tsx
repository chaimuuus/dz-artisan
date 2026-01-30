
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import AIConcierge from './components/AIConcierge';
import ProblemSolution from './components/ProblemSolution';
import Footer from './components/Footer';
import LoginPage from './components/Auth/LoginPage';
import JoinPage from './components/Auth/JoinPage';

type ViewState = 'landing' | 'login' | 'join';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');

  if (view === 'login') {
    return <LoginPage onBack={() => setView('landing')} onJoin={() => setView('join')} />;
  }

  if (view === 'join') {
    return <JoinPage onBack={() => setView('landing')} onLogin={() => setView('login')} />;
  }

  return (
    <div className="min-h-screen">
      <Navbar onLogin={() => setView('login')} onJoin={() => setView('join')} />
      <main>
        <Hero onJoin={() => setView('join')} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-slate-200">
            <div className="text-center">
              <p className="text-4xl font-extrabold text-slate-900 mb-1">2,500+</p>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Artisans</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-extrabold text-slate-900 mb-1">10k+</p>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-extrabold text-slate-900 mb-1">4.9/5</p>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Rating</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-extrabold text-slate-900 mb-1">48</p>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Wilayas</p>
            </div>
          </div>
        </div>

        <Features />
        <ProblemSolution />
        <AIConcierge />
        
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">Ready to Experience <br /> Professional Craftsmanship?</h2>
            <p className="text-xl text-slate-600 mb-10">Whether you're looking for a quick fix or starting a major renovation, DZ-Artisan is here to help you every step of the way.</p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button 
                onClick={() => setView('join')}
                className="px-10 py-4 bg-indigo-600 text-white font-bold text-lg rounded-full hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all"
              >
                Get Started Now
              </button>
              <button 
                onClick={() => setView('join')}
                className="px-10 py-4 bg-white text-slate-700 border border-slate-200 font-bold text-lg rounded-full hover:bg-slate-50 transition-all"
              >
                Learn as Artisan
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
