
import React, { useState } from 'react';

interface JoinPageProps {
  onBack: () => void;
  onLogin: () => void;
}

type JoinState = 'selection' | 'artisan-form' | 'client-form';

const WILAYAS = [
  "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna",
  "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira",
  "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
  "16 - Algiers", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
  "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
  "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
  "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arréridj", "35 - Boumerdès",
  "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
  "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
  "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - El M'Ghair", "50 - El Meniaa",
  "51 - Ouled Djellal", "52 - Bordj Badji Mokhtar", "53 - Béni Abbès", "54 - Timimoun", "55 - Touggourt",
  "56 - Djanet", "57 - In Salah", "58 - In Guezzam"
];

const JoinPage: React.FC<JoinPageProps> = ({ onBack, onLogin }) => {
  const [step, setStep] = useState<JoinState>('selection');

  const renderSelection = () => (
    <>
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
          How would you like to <br />
          <span className="text-gradient">Join DZ-Artisan?</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
          Select the path that matches your needs. We provide specialized tools for both artisans and clients.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Artisan Card */}
        <div className="group relative" onClick={() => setStep('artisan-form')}>
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-[3rem] blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative glass-card p-10 lg:p-12 rounded-[2.8rem] border-white/80 shadow-2xl flex flex-col h-full hover:translate-y-[-8px] transition-all duration-500 cursor-pointer">
            <div className="w-20 h-20 rounded-3xl bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-200 mb-10 group-hover:scale-110 transition-transform duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-black text-slate-900 mb-4">Join as an Artisan</h2>
            <p className="text-lg text-slate-600 mb-8 font-medium leading-relaxed">
              Grow your business, showcase your portfolio, and get verified leads from clients across Algeria.
            </p>
            
            <ul className="space-y-4 mb-10 flex-1">
              {['Verified Skill Badge', 'Professional Portfolio', 'Client Management Dashboard', 'Instant Payments'].map((item, idx) => (
                <li key={idx} className="flex items-center text-slate-700 font-bold">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-3 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            
            <button className="w-full py-5 rounded-[1.5rem] bg-slate-900 text-white font-black text-xl hover:bg-indigo-600 transition-colors shadow-xl">
              Start My Business
            </button>
          </div>
        </div>

        {/* Client Card */}
        <div className="group relative" onClick={() => setStep('client-form')}>
           <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-[3rem] blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative glass-card p-10 lg:p-12 rounded-[2.8rem] border-white/80 shadow-2xl flex flex-col h-full hover:translate-y-[-8px] transition-all duration-500 cursor-pointer">
            <div className="w-20 h-20 rounded-3xl bg-sky-500 flex items-center justify-center shadow-2xl shadow-sky-100 mb-10 group-hover:scale-110 transition-transform duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-black text-slate-900 mb-4">Join as a Client</h2>
            <p className="text-lg text-slate-600 mb-8 font-medium leading-relaxed">
              Find the best local experts, use AI for project planning, and book verified professionals with confidence.
            </p>
            
            <ul className="space-y-4 mb-10 flex-1">
              {['AI Project Assistant', 'Verified Reviews', 'Secure Escrow Payments', 'Project Tracking'].map((item, idx) => (
                <li key={idx} className="flex items-center text-slate-700 font-bold">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center mr-3 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            
            <button className="w-full py-5 rounded-[1.5rem] bg-indigo-600 text-white font-black text-xl hover:bg-slate-900 transition-colors shadow-xl">
              Find an Expert
            </button>
          </div>
        </div>
      </div>
    </>
  );

  const renderArtisanForm = () => (
    <div className="max-w-3xl mx-auto">
      <div className="glass-card p-8 md:p-12 rounded-[2.5rem] border-white/80 shadow-2xl relative">
        <div className="flex items-center space-x-4 mb-10">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 leading-none">Artisan Profile</h2>
            <p className="text-slate-500 font-medium mt-1">Setup your professional shop</p>
          </div>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Full Name</label>
              <input type="text" placeholder="John Doe" className="w-full bg-white/60 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Professional Specialty</label>
              <select className="w-full bg-white/60 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all">
                <option>Plumbing</option>
                <option>Electricity</option>
                <option>Woodworking / Carpentry</option>
                <option>Masonry / Construction</option>
                <option>Painting</option>
                <option>Cooling / AC Specialist</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Phone Number</label>
              <input type="tel" placeholder="05XX XX XX XX" className="w-full bg-white/60 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Primary Wilaya</label>
              <select className="w-full bg-white/60 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all">
                {WILAYAS.map(w => <option key={w}>{w}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Bio / Experience Summary</label>
            <textarea rows={4} placeholder="Describe your skills, years of experience, and what makes your work stand out..." className="w-full bg-white/60 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"></textarea>
          </div>

          <div className="p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100">
            <h4 className="text-sm font-black text-indigo-700 mb-2 uppercase tracking-wider">Verification Note</h4>
            <p className="text-xs text-indigo-600/80 font-medium">After signing up, our team will contact you to verify your identity and professional certifications to award you the "Verified Expert" badge.</p>
          </div>

          <button className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all text-xl mt-4">
            Create Artisan Account
          </button>
        </form>
      </div>
    </div>
  );

  const renderClientForm = () => (
    <div className="max-w-2xl mx-auto">
      <div className="glass-card p-8 md:p-12 rounded-[2.5rem] border-white/80 shadow-2xl relative">
        <div className="flex items-center space-x-4 mb-10">
          <div className="w-12 h-12 bg-sky-500 rounded-2xl flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 leading-none">Client Registration</h2>
            <p className="text-slate-500 font-medium mt-1">Get access to Algeria's top experts</p>
          </div>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Your Full Name</label>
            <input type="text" placeholder="Jane Doe" className="w-full bg-white/60 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all" />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
            <input type="email" placeholder="jane@example.com" className="w-full bg-white/60 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Phone Number</label>
              <input type="tel" placeholder="06XX XX XX XX" className="w-full bg-white/60 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Your Wilaya</label>
              <select className="w-full bg-white/60 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all">
                {WILAYAS.map(w => <option key={w}>{w}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Create Password</label>
            <input type="password" placeholder="••••••••" className="w-full bg-white/60 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all" />
          </div>

          <button className="w-full bg-sky-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-sky-100 hover:bg-sky-700 transition-all text-xl mt-4">
            Join as a Client
          </button>
        </form>
      </div>
    </div>
  );

  const handleBack = () => {
    if (step === 'selection') {
      onBack();
    } else {
      setStep('selection');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-4 lg:p-8 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-indigo-100/50 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-sky-100/50 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-6xl mx-auto flex-1 flex flex-col">
        <div className="flex justify-between items-center mb-12 shrink-0">
          <button 
            onClick={handleBack}
            className="flex items-center text-slate-500 hover:text-indigo-600 font-bold transition-colors group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {step === 'selection' ? 'Back to Home' : 'Back to Selection'}
          </button>
          
          <p className="text-slate-500 font-medium hidden sm:block">
            Already have an account?{' '}
            <button onClick={onLogin} className="text-indigo-600 font-bold hover:underline">Log in</button>
          </p>
        </div>

        <div className="flex-1 flex flex-col justify-center py-8">
          {step === 'selection' && renderSelection()}
          {step === 'artisan-form' && renderArtisanForm()}
          {step === 'client-form' && renderClientForm()}
        </div>
      </div>
    </div>
  );
};

export default JoinPage;
