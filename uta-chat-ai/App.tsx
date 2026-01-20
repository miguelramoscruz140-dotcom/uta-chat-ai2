
import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import LandingPage from './components/LandingPage';
import { ChatSession, Message, ViewState, Profile } from './types';
import { geminiService } from './services/geminiService';
import { UTA_AVATAR_URL } from './constants';

const SESSIONS_KEY = 'uta_chat_sessions_v3';
const PROFILES_KEY = 'uta_app_profiles_v3';
const THEME_KEY = 'uta_theme_pref';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const [utaProfile, setUtaProfile] = useState<Profile>({
    name: 'Uta',
    avatarUrl: UTA_AVATAR_URL
  });

  const [userProfile, setUserProfile] = useState<Profile>({
    name: 'Você',
    avatarUrl: ''
  });

  useEffect(() => {
    const savedSessions = localStorage.getItem(SESSIONS_KEY);
    if (savedSessions) {
      try {
        setSessions(JSON.parse(savedSessions));
      } catch (e) {
        console.error("Erro ao carregar sessões", e);
      }
    }

    const savedProfiles = localStorage.getItem(PROFILES_KEY);
    if (savedProfiles) {
      try {
        const { uta, user } = JSON.parse(savedProfiles);
        if (uta) setUtaProfile(uta);
        if (user) setUserProfile(user);
      } catch (e) {
        console.error("Erro ao carregar perfis", e);
      }
    }

    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    } else {
      setIsDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem(PROFILES_KEY, JSON.stringify({ uta: utaProfile, user: userProfile }));
  }, [utaProfile, userProfile]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleStart = () => setView('chat');
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleNewChat = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: '',
      messages: [],
      createdAt: Date.now(),
      lastUpdate: Date.now()
    };
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setIsSidebarOpen(false);
  };

  const handleClearChat = () => {
    if (!activeSessionId) return;
    setSessions(prev => prev.map(s => {
      if (s.id === activeSessionId) {
        return { ...s, messages: [], lastUpdate: Date.now() };
      }
      return s;
    }));
  };

  const handleSendMessage = async (content: string) => {
    let currentSessionId = activeSessionId;
    
    if (!currentSessionId) {
      const newId = Date.now().toString();
      const newSession: ChatSession = {
        id: newId,
        title: content.slice(0, 30) + (content.length > 30 ? '...' : ''),
        messages: [],
        createdAt: Date.now(),
        lastUpdate: Date.now()
      };
      setSessions(prev => [newSession, ...prev]);
      setActiveSessionId(newId);
      currentSessionId = newId;
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now()
    };

    setSessions(prev => prev.map(s => {
      if (s.id === currentSessionId) {
        const isFirstMessage = s.messages.length === 0;
        return {
          ...s,
          messages: [...s.messages, userMsg],
          lastUpdate: Date.now(),
          title: isFirstMessage ? content.slice(0, 35) + (content.length > 35 ? '...' : '') : s.title
        };
      }
      return s;
    }));

    setIsLoading(true);

    try {
      const currentSession = sessions.find(s => s.id === currentSessionId);
      const history = currentSession ? [...currentSession.messages] : [];
      
      const response = await geminiService.sendMessage(history, content);
      
      const modelMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: response.text,
        groundingChunks: response.groundingChunks,
        timestamp: Date.now()
      };

      setSessions(prev => prev.map(s => {
        if (s.id === currentSessionId) {
          return {
            ...s,
            messages: [...s.messages, modelMsg],
            lastUpdate: Date.now()
          };
        }
        return s;
      }));
    } catch (err) {
      console.error("Erro no chat:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteSession = (id: string) => {
    const updated = sessions.filter(s => s.id !== id);
    setSessions(updated);
    if (activeSessionId === id) setActiveSessionId(null);
  };

  const activeSession = sessions.find(s => s.id === activeSessionId);

  return (
    <div className={`flex h-screen w-full overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-white text-gray-900'}`}>
      {view === 'landing' ? (
        <LandingPage onStart={handleStart} isDarkMode={isDarkMode} />
      ) : (
        <>
          <Sidebar 
            sessions={sessions}
            activeSessionId={activeSessionId || ''}
            onSelectSession={(id) => {
              setActiveSessionId(id);
              setIsSidebarOpen(false);
            }}
            onNewChat={handleNewChat}
            onDeleteSession={handleDeleteSession}
            isOpen={isSidebarOpen}
            onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
            utaProfile={utaProfile}
            setUtaProfile={setUtaProfile}
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            isDarkMode={isDarkMode}
            onToggleTheme={toggleTheme}
          />
          
          <main className="flex-1 relative flex flex-col min-w-0">
            {!isSidebarOpen && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className={`md:hidden absolute top-4 left-4 z-20 p-2.5 rounded-2xl shadow-lg border transition-all hover:scale-110
                  ${isDarkMode ? 'bg-slate-800/90 border-slate-700 text-pink-400' : 'bg-white/90 border-pink-100 text-pink-500'}
                `}
              >
                <Menu size={20} />
              </button>
            )}
            
            <ChatView 
              messages={activeSession ? activeSession.messages : []}
              onSendMessage={handleSendMessage}
              onClearChat={handleClearChat}
              isLoading={isLoading}
              utaProfile={utaProfile}
              userProfile={userProfile}
              isDarkMode={isDarkMode}
            />
          </main>
        </>
      )}
    </div>
  );
};

export default App;
