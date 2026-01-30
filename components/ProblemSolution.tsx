
import React from 'react';

const ProblemSolution: React.FC = () => {
  return (
    <section id="why-us" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">The Problem in Algeria</h2>
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-red-100 rounded-lg shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Unverified Skills</h4>
                  <p className="text-slate-600">Lack of evidence for qualifications leads to uncertainty and poor work quality.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-red-100 rounded-lg shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Inefficient Communication</h4>
                  <p className="text-slate-600">Cumbersome word-of-mouth methods make negotiating and scheduling a nightmare.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-red-100 rounded-lg shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Lack of Transparency</h4>
                  <p className="text-slate-600">No way to compare prices or read honest reviews, leading to frequent disputes.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="glass-card p-10 rounded-[40px] shadow-2xl relative z-10 border border-white">
               <h2 className="text-3xl font-bold text-indigo-600 mb-8">Our Solution</h2>
               <div className="space-y-6">
                 <p className="text-slate-700 leading-relaxed text-lg">
                   <strong>DZ-Artisan</strong> redefines the connection between manual experts and the community. By centralizing profiles, portfolios, and verification, we eliminate the guesswork.
                 </p>
                 <ul className="space-y-4">
                   <li className="flex items-center space-x-3 text-slate-600">
                     <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span>Unified Verified Profiles for every Artisan</span>
                   </li>
                   <li className="flex items-center space-x-3 text-slate-600">
                     <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span>Real-time Quote Comparisons</span>
                   </li>
                   <li className="flex items-center space-x-3 text-slate-600">
                     <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span>Milestone-based Project Tracking</span>
                   </li>
                 </ul>
                 <div className="pt-6">
                    <button className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all">
                      Learn More About Security
                    </button>
                 </div>
               </div>
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-100 rounded-full blur-3xl -z-0"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sky-100 rounded-full blur-3xl -z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
