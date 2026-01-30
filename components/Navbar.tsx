
import React from 'react';

interface NavbarProps {
  onLogin: () => void;
  onJoin: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLogin, onJoin }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">DZ</span>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">
              Artisan<span className="text-indigo-600">.</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Features</a>
            <a href="#why-us" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Why DZ-Artisan</a>
            <a href="#ai-assistant" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">AI Assistant</a>
            <button 
              onClick={onLogin}
              className="px-5 py-2.5 rounded-full text-sm font-bold text-indigo-600 border-2 border-indigo-600 hover:bg-indigo-50 transition-all"
            >
              Log In
            </button>
            <button 
              onClick={onJoin}
              className="px-5 py-2.5 rounded-full text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all"
            >
              Join Us
            </button>
          </div>

          <div className="md:hidden">
            <button className="p-2 text-slate-600" onClick={onJoin}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
