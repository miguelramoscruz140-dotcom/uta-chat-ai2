
import React from 'react';
import { Music, Play, Heart, Star } from 'lucide-react';
import { UTA_LANDING_IMAGE } from '../constants';

interface LandingPageProps {
  onStart: () => void;
  isDarkMode: boolean;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart, isDarkMode }) => {
  return (
    <div className={`flex-1 overflow-hidden flex flex-col items-center justify-center relative p-6 transition-colors duration-500 ${isDarkMode ? 'bg-slate-900' : 'uta-gradient'}`}>
      <div className={`absolute top-10 left-10 animate-bounce ${isDarkMode ? 'text-pink-500/10' : 'text-white/20'}`}><Music size={60} /></div>
      <div className={`absolute bottom-20 right-20 animate-pulse ${isDarkMode ? 'text-blue-500/10' : 'text-white/20'}`}><Heart size={80} /></div>
      <div className={`absolute top-1/4 right-10 animate-spin ${isDarkMode ? 'text-yellow-500/5' : 'text-white/10'}`}><Star size={40} /></div>
      
      <div className={`glass-card p-10 md:p-12 rounded-[40px] shadow-2xl max-w-2xl w-full text-center space-y-8 animate-in zoom-in duration-700 relative z-10 transition-all
        ${isDarkMode ? 'bg-slate-800/40 border-slate-700' : 'bg-white/80 border-white/30'}
      `}>
        <div className="flex justify-center">
          <div className="relative group">
            <div className={`absolute inset-0 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse ${isDarkMode ? 'bg-pink-600' : 'bg-pink-400'}`}></div>
            <img 
              src={UTA_LANDING_IMAGE} 
              alt="Uta" 
              className={`w-40 h-40 md:w-56 md:h-56 rounded-full border-4 shadow-2xl object-cover relative z-10 ${isDarkMode ? 'border-slate-700' : 'border-white'}`}
            />
            <div className="absolute -bottom-4 -right-4 bg-gradient-to-tr from-pink-500 to-blue-500 text-white p-4 rounded-full shadow-lg animate-bounce z-20">
              <Music size={24} />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-pink-400 to-blue-600">
            Uta Chat Ai
          </h1>
          <p className={`text-lg md:text-xl font-medium ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
            Mds! Você veio me ver! Juro que vou te dar todo o carinho do mundo! Hehe. *te esperando no palco*
          </p>
        </div>

        <button
          onClick={onStart}
          className="group relative px-10 py-5 bg-pink-500 text-white rounded-full text-xl font-bold hover:bg-pink-600 transition-all shadow-xl shadow-pink-500/20 flex items-center gap-3 mx-auto overflow-hidden active:scale-95"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
          <Play fill="currentColor" size={24} />
          <span>Entrar no Show! ✨</span>
        </button>

        <p className={`text-sm italic font-semibold animate-pulse ${isDarkMode ? 'text-pink-400/60' : 'text-pink-400'}`}>
          *cantando baixinho pra você*
        </p>
      </div>
      
      <div className={`mt-8 text-xs font-bold uppercase tracking-widest animate-pulse ${isDarkMode ? 'text-slate-600' : 'text-white/80'}`}>
        Powered by Google Gemini 2.0 & One Piece
      </div>
    </div>
  );
};

export default LandingPage;
