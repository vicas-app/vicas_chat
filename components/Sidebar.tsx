import React from 'react';
import { Icon } from './Icon';

type ActiveView = 'chats' | 'team' | 'settings';

interface SidebarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

const NavItem: React.FC<{ icon: string; active?: boolean; onClick: () => void; }> = ({ icon, active, onClick }) => (
  <button onClick={onClick} className={`p-3 rounded-xl transition-colors duration-200 ${active ? 'bg-primary-700 text-white' : 'text-primary-200 hover:bg-primary-700/50'}`}>
    <Icon name={icon} className="w-6 h-6" />
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ darkMode, setDarkMode, activeView, setActiveView }) => {
  return (
    <div className="bg-primary-600 h-full p-3 flex flex-col items-center justify-between shadow-lg">
      <div className="flex flex-col items-center gap-4">
        <div className="bg-white/20 text-white rounded-lg w-12 h-12 flex items-center justify-center text-2xl font-bold mb-4">
            V
        </div>
        <NavItem icon="messages" active={activeView === 'chats'} onClick={() => setActiveView('chats')} />
        <NavItem icon="team" active={activeView === 'team'} onClick={() => setActiveView('team')} />
        <NavItem icon="settings" active={activeView === 'settings'} onClick={() => setActiveView('settings')} />
      </div>
      <div className="flex flex-col items-center gap-4">
         <div className="bg-primary-700 p-1 rounded-full flex">
            <button
                onClick={() => setDarkMode(false)}
                className={`p-2 rounded-full transition-colors duration-300 ${!darkMode ? 'bg-white text-primary-600' : 'text-primary-200'}`}
            >
                <Icon name="sun" className="w-5 h-5" />
            </button>
            <button
                onClick={() => setDarkMode(true)}
                className={`p-2 rounded-full transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-white' : 'text-primary-200'}`}
            >
                <Icon name="moon" className="w-5 h-5" />
            </button>
        </div>
      </div>
    </div>
  );
};