
import React from 'react';

interface HeroProps {
  onJoin: () => void;
}

const Hero: React.FC<HeroProps> = ({ onJoin }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Ambient Glows - Subtle and Professional */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-sky-200/30 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Quality Indicator Badge */}
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-indigo-100 mb-8 shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-3 animate-pulse"></span>
          <span className="text-sm font-bold text-indigo-700">Connecting Algeria's Finest Craftsmen & Women</span>
        </div>
        
        {/* Impactful Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-8">
          Precision, Passion, <br />
          <span className="text-gradient">Professionalism.</span>
        </h1>
        
        {/* Engaging Subtext */}
        <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-10 leading-relaxed font-medium">
          The premier platform to find verified Algerian artisans. From expert woodworking 
          to essential home repairs, we bring master craftsmanship directly to your doorstep.
        </p>
        
        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button 
            onClick={onJoin}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all flex items-center justify-center group"
          >
            Find Your Expert
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
          <button 
            onClick={onJoin}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-700 border border-slate-200 font-bold text-lg hover:bg-slate-50 transition-all"
          >
            Join the Community
          </button>
        </div>

        {/* Hero Visual - Woodworking Workshop Theme */}
        <div className="mt-20 relative max-w-5xl mx-auto">
          <div className="relative glass-card rounded-[2.5rem] p-3 shadow-2xl overflow-hidden ring-1 ring-slate-200/50">
            <img 
              src="https://images.unsplash.com/photo-1603201667141-5a2d4c673378?q=80&w=1200&h=600&fit=crop" 
              alt="Artisan working in a woodworking shop" 
              className="rounded-[2rem] w-full object-cover aspect-[21/9] filter brightness-[0.95] contrast-[1.05]"
            />
            {/* Darkening overlay for better badge contrast */}
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-slate-900/30 via-transparent to-transparent pointer-events-none"></div>
          </div>

          {/* Verification Badge - Strategically Placed */}
          <div className="absolute -bottom-8 left-4 md:left-12 z-30 glass-card p-4 md:p-6 rounded-[2rem] shadow-[0_25px_60px_rgba(0,0,0,0.15)] border-white/90 animate-float">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-100 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-base font-extrabold text-slate-900">Elite Standards</p>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Skill & Identity Verified</p>
              </div>
            </div>
          </div>

          {/* Community Rating Badge - Strategically Placed */}
          <div className="absolute -top-10 right-4 md:right-12 z-30 glass-card p-4 md:p-6 rounded-[2rem] shadow-[0_25px_60px_rgba(0,0,0,0.15)] border-white/90 animate-float" style={{ animationDelay: '1.2s' }}>
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-400 flex items-center justify-center shadow-lg shadow-amber-100 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-base font-extrabold text-slate-900">4.9/5 Score</p>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Master Artisans Only</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
