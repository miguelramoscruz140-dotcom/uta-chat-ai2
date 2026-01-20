
import React, { useState, useRef } from 'react';
import { Plus, MessageCircle, Trash2, Music, X, Settings, User as UserIcon, Check, Camera, Image as ImageIcon, Sun, Moon } from 'lucide-react';
import { ChatSession, Profile } from '../types';

interface SidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  utaProfile: Profile;
  setUtaProfile: (p: Profile) => void;
  userProfile: Profile;
  setUserProfile: (p: Profile) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  sessions, 
  activeSessionId, 
  onSelectSession, 
  onNewChat, 
  onDeleteSession,
  isOpen,
  onToggle,
  utaProfile,
  setUtaProfile,
  userProfile,
  setUserProfile,
  isDarkMode,
  onToggleTheme
}) => {
  const [showSettings, setShowSettings] = useState(false);
  const utaInputRef = useRef<HTMLInputElement>(null);
  const userInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'uta' | 'user') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (target === 'uta') {
          setUtaProfile({ ...utaProfile, avatarUrl: base64String });
        } else {
          setUserProfile({ ...userProfile, avatarUrl: base64String });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const bgClass = isDarkMode ? 'bg-slate-800 border-slate-700 shadow-none' : 'bg-white border-pink-100 shadow-xl';
  const textClass = isDarkMode ? 'text-slate-200' : 'text-gray-600';
  const activeBg = isDarkMode ? 'bg-slate-700 text-pink-400 border-pink-500/30' : 'bg-pink-50 text-pink-600 border-pink-100';

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 md:hidden" 
          onClick={onToggle}
        />
      )}

      <aside className={`
        fixed md:relative z-50 h-full w-72 flex flex-col transition-all duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        ${bgClass} border-r
      `}>
        <div className={`p-4 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-700' : 'border-pink-50'}`}>
          <div className="flex items-center gap-2 font-bold text-pink-500">
            <Music size={24} className="animate-pulse" />
            <span className="text-xl">Uta's World</span>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={onToggleTheme}
              className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-slate-700 text-yellow-400' : 'hover:bg-gray-50 text-slate-400'}`}
              title="Trocar Tema"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className={`p-1.5 rounded-lg transition-colors ${showSettings ? (isDarkMode ? 'bg-slate-700 text-pink-400' : 'bg-pink-100 text-pink-600') : (isDarkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-gray-400 hover:bg-gray-50')}`}
              title="Configurações de Perfil"
            >
              <Settings size={20} />
            </button>
            <button onClick={onToggle} className="md:hidden p-1 text-gray-400 hover:text-pink-500">
              <X size={24} />
            </button>
          </div>
        </div>

        {showSettings ? (
          <div className="flex-1 overflow-y-auto p-4 space-y-6 animate-in slide-in-from-right-2">
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDarkMode ? 'text-pink-400' : 'text-pink-600'}`}>
              <Settings size={16} /> Configurações
            </h3>
            
            {/* Uta Customization */}
            <div className={`space-y-3 p-4 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-pink-50/50 border-pink-100'}`}>
              <p className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-pink-400' : 'text-pink-400'}`}>Perfil da Uta</p>
              <div className="flex flex-col items-center gap-3">
                <div className="relative group cursor-pointer" onClick={() => utaInputRef.current?.click()}>
                  <div className={`w-20 h-20 rounded-full border-4 shadow-md overflow-hidden shrink-0 ${isDarkMode ? 'border-slate-800 bg-slate-800' : 'border-white bg-white'}`}>
                    <img src={utaProfile.avatarUrl} className="w-full h-full object-cover" alt="Uta" />
                  </div>
                  <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <Camera size={20} />
                  </div>
                  <input type="file" ref={utaInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'uta')} />
                </div>
                <input 
                  type="text" 
                  value={utaProfile.name}
                  onChange={(e) => setUtaProfile({...utaProfile, name: e.target.value})}
                  className={`w-full text-center text-sm font-bold p-2 rounded-xl focus:outline-none focus:ring-2 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white focus:ring-pink-500/50' : 'bg-white border-pink-200 text-gray-700 focus:ring-pink-300'}`}
                />
              </div>
            </div>

            {/* User Customization */}
            <div className={`space-y-3 p-4 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-blue-50/50 border-blue-100'}`}>
              <p className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-blue-400' : 'text-blue-400'}`}>Seu Perfil</p>
              <div className="flex flex-col items-center gap-3">
                <div className="relative group cursor-pointer" onClick={() => userInputRef.current?.click()}>
                  <div className={`w-20 h-20 rounded-full border-4 shadow-md overflow-hidden flex items-center justify-center shrink-0 ${isDarkMode ? 'border-slate-800 bg-slate-800' : 'border-white bg-white'}`}>
                    {userProfile.avatarUrl ? (
                      <img src={userProfile.avatarUrl} className="w-full h-full object-cover" alt="User" />
                    ) : (
                      <UserIcon size={32} className={isDarkMode ? 'text-slate-600' : 'text-blue-300'} />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <Camera size={20} />
                  </div>
                  <input type="file" ref={userInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'user')} />
                </div>
                <input 
                  type="text" 
                  value={userProfile.name}
                  onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                  className={`w-full text-center text-sm font-bold p-2 rounded-xl focus:outline-none focus:ring-2 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white focus:ring-pink-500/50' : 'bg-white border-blue-200 text-gray-700 focus:ring-blue-300'}`}
                />
              </div>
            </div>

            <button 
              onClick={() => setShowSettings(false)}
              className="w-full py-3 bg-pink-500 text-white rounded-2xl text-xs font-bold shadow-lg shadow-pink-500/20 hover:bg-pink-600 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Check size={18} /> Pronto! Hehe
            </button>
          </div>
        ) : (
          <>
            <div className="p-4">
              <button
                onClick={onNewChat}
                className="w-full py-3 px-4 bg-pink-500 hover:bg-pink-600 text-white rounded-2xl flex items-center justify-center gap-2 font-semibold transition-all shadow-md shadow-pink-500/20 active:scale-95"
              >
                <Plus size={20} />
                Nova Conversa
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-2 space-y-1 mb-4 scrollbar-hide">
              <div className="px-3 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Histórico</div>
              {sessions.length === 0 ? (
                <div className="text-center py-10 px-6">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${isDarkMode ? 'bg-slate-700' : 'bg-pink-50'}`}>
                    <MessageCircle size={20} className="text-pink-300" />
                  </div>
                  <p className="text-pink-300 text-[11px] italic leading-tight">Sua lista está vazia... <br/>*faz biquinho*</p>
                </div>
              ) : (
                sessions.map((session) => (
                  <div
                    key={session.id}
                    className={`
                      group flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all border border-transparent
                      ${activeSessionId === session.id ? activeBg : `hover:bg-${isDarkMode ? 'slate-700/50' : 'gray-50'} ${textClass}`}
                    `}
                    onClick={() => onSelectSession(session.id)}
                  >
                    <MessageCircle size={16} className={activeSessionId === session.id ? 'text-pink-500' : 'text-gray-400'} />
                    <span className="flex-1 truncate text-xs font-medium">
                      {session.title || "Papo Novo ✨"}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if(confirm(`Affs, quer mesmo apagar nosso papo?`)) {
                          onDeleteSession(session.id);
                        }
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        <div className={`p-4 border-t mt-auto backdrop-blur-sm ${isDarkMode ? 'border-slate-700 bg-slate-800/50' : 'border-pink-50 bg-white/50'}`}>
          <div className="bg-gradient-to-r from-pink-500 to-blue-500 rounded-2xl p-3 flex items-center gap-3 shadow-lg shadow-pink-500/20 border border-white/10">
            <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center overflow-hidden bg-white shrink-0 shadow-inner">
               <img src={utaProfile.avatarUrl} alt={utaProfile.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-white uppercase tracking-wider truncate">{utaProfile.name} Chat Ai</span>
              <span className="text-[9px] text-pink-100 opacity-80 flex items-center gap-1">
                {isDarkMode ? 'Dark Genesis' : 'Versão 2.1'} <ImageIcon size={8} />
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
