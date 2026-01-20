
import React, { useState, useRef, useEffect } from 'react';
import { Send, Music, Sparkles, User, Heart, Mic, ExternalLink, Eraser } from 'lucide-react';
import { Message, Profile } from '../types';

interface ChatViewProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
  onClearChat: () => void;
  isLoading: boolean;
  utaProfile: Profile;
  userProfile: Profile;
  isDarkMode: boolean;
}

const ChatView: React.FC<ChatViewProps> = ({ 
  messages, 
  onSendMessage, 
  onClearChat,
  isLoading, 
  utaProfile, 
  userProfile, 
  isDarkMode 
}) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const formatContent = (content: string) => {
    const parts = content.split(/(\*[^*]+\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('*') && part.endsWith('*')) {
        return <span key={i} className="text-pink-500 font-bold italic drop-shadow-sm">{part}</span>;
      }
      return part;
    });
  };

  const headerBg = isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-pink-50';
  const chatBg = isDarkMode ? 'bg-slate-900' : 'bg-gradient-to-b from-white to-pink-50/20';
  const bubbleUser = 'bg-pink-600 text-white';
  const bubbleModel = isDarkMode ? 'bg-slate-800 text-slate-100 border border-slate-700' : 'bg-white text-gray-700 border border-pink-100';

  return (
    <div className={`flex flex-col h-full transition-colors duration-300 ${chatBg} relative`}>
      <header className={`h-16 border-b flex items-center justify-between px-6 backdrop-blur-md sticky top-0 z-10 ${headerBg}`}>
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className={`w-10 h-10 rounded-full border-2 shadow-md overflow-hidden ${isDarkMode ? 'border-pink-500/50 bg-slate-800' : 'border-pink-400 bg-pink-100'}`}>
               <img src={utaProfile.avatarUrl} alt={utaProfile.name} className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
          </div>
          <div>
            <h2 className={`font-bold text-sm md:text-base ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{utaProfile.name} ✨</h2>
            <p className="text-[10px] md:text-xs text-green-500 font-bold">Online</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => {
              if(confirm("Affs, quer mesmo limpar nossas mensagens? *faz biquinho*")) onClearChat();
            }}
            className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-pink-50 text-gray-400'}`}
            title="Limpar Chat"
          >
            <Eraser size={20} />
          </button>
          <button className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-pink-400' : 'hover:bg-pink-50 text-pink-400'}`}>
            <Heart size={20} />
          </button>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center px-4 max-w-md mx-auto space-y-4">
             <div className="w-24 h-24 bg-gradient-to-tr from-pink-300 to-blue-300 rounded-full flex items-center justify-center animate-bounce mb-4 shadow-xl">
               <Music size={48} className="text-white" />
             </div>
             <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>New Genesis!</h3>
             <p className={`${isDarkMode ? 'text-slate-400' : 'text-gray-500'} text-sm`}>
               Mds! Eu tava doidinha pra te ver! *te abraça* Juro que hoje o show vai ser só nosso! O que você quer saber ou criar comigo hoje? Hehe. ✨
             </p>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`flex max-w-[90%] md:max-w-[75%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white overflow-hidden border ${msg.role === 'user' ? 'bg-blue-500 border-blue-400' : 'bg-pink-400 border-pink-300'}`}>
                {msg.role === 'user' ? (
                  userProfile.avatarUrl ? (
                    <img src={userProfile.avatarUrl} className="w-full h-full object-cover" alt={userProfile.name} />
                  ) : (
                    <User size={18} />
                  )
                ) : (
                  <img src={utaProfile.avatarUrl} className="w-full h-full object-cover" alt={utaProfile.name} />
                )}
              </div>
              <div className="flex flex-col gap-1">
                <span className={`text-[9px] font-bold opacity-60 px-1 ${msg.role === 'user' ? 'text-right' : 'text-left'} ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}>
                  {msg.role === 'user' ? userProfile.name : utaProfile.name}
                </span>
                <div className={`p-4 rounded-3xl shadow-sm text-sm leading-relaxed ${msg.role === 'user' ? bubbleUser + ' rounded-tr-none' : bubbleModel + ' rounded-tl-none'}`}>
                  {formatContent(msg.content)}
                </div>
                {msg.groundingChunks && msg.groundingChunks.length > 0 && (
                  <div className={`flex flex-wrap gap-2 mt-1 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.groundingChunks.map((chunk, idx) => chunk.web && (
                      <a key={idx} href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-full text-[10px] font-bold transition-colors shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700 text-pink-400 hover:bg-slate-700' : 'bg-white border-pink-200 text-pink-500 hover:bg-pink-50'}`}>
                        <ExternalLink size={10} />
                        {chunk.web.title || "Link da Web"}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start animate-in fade-in slide-in-from-left-2 duration-300">
            <div className="flex gap-3 max-w-[70%]">
              <div className={`w-9 h-9 rounded-full border overflow-hidden ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-pink-100 border-pink-200'}`}>
                <img src={utaProfile.avatarUrl} className="w-full h-full object-cover grayscale opacity-50" alt="Digitando" />
              </div>
              <div className="flex flex-col gap-1">
                <div className={`p-4 rounded-3xl rounded-tl-none border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-pink-100'}`}>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-100"></span>
                      <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-200"></span>
                    </div>
                    <span className={`text-[10px] font-bold italic ${isDarkMode ? 'text-pink-400' : 'text-pink-500'}`}>Uta está afinando a voz...</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={`p-4 border-t transition-colors ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-pink-50 bg-white'}`}>
        <form onSubmit={handleSubmit} className={`max-w-4xl mx-auto flex items-center gap-2 p-2 rounded-3xl border transition-all shadow-inner ${isDarkMode ? 'bg-slate-800 border-slate-700 focus-within:ring-pink-500/20' : 'bg-gray-50 border-gray-100 focus-within:ring-pink-100'} focus-within:ring-2`}>
          <button type="button" className={`p-2 transition-colors ${isDarkMode ? 'text-slate-500 hover:text-pink-400' : 'text-gray-400 hover:text-pink-500'}`}>
             <Mic size={20} />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Fala comigo, ${userProfile.name}! ✨`}
            className={`flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-2 ${isDarkMode ? 'text-white placeholder:text-slate-500' : 'text-gray-700 placeholder:text-gray-400'}`}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`p-3 rounded-2xl flex items-center justify-center transition-all shadow-md ${!input.trim() || isLoading ? (isDarkMode ? 'bg-slate-700 text-slate-500' : 'bg-gray-200 text-gray-400') : 'bg-gradient-to-r from-pink-500 to-pink-600 text-white hover:scale-105 active:scale-95 shadow-pink-500/20'}`}
          >
            {isLoading ? <Sparkles size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </form>
        <p className={`text-[9px] text-center mt-2 uppercase tracking-tighter ${isDarkMode ? 'text-slate-600' : 'text-gray-400'}`}>
          {utaProfile.name} pode usar o Google Search para te mandar fotos e links! 🌸
        </p>
      </div>
    </div>
  );
};

export default ChatView;
