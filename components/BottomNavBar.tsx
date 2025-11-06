
import React from 'react';
import { Icon } from './Icon';

type ActiveView = 'chats' | 'team' | 'settings';

interface BottomNavBarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

const NavItem: React.FC<{ icon: string; active?: boolean; label: string; onClick?: () => void }> = ({ icon, active, label, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center gap-1 w-20 h-14 transition-colors duration-200 rounded-lg ${active ? 'text-primary-600 dark:text-primary-400 bg-primary-500/10' : 'text-slate-500 hover:text-primary-500 hover:bg-slate-100 dark:hover:bg-slate-700/50'}`}>
    <Icon name={icon} className="w-6 h-6" />
    <span className="text-xs font-medium">{label}</span>
  </button>
);

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ darkMode, setDarkMode, activeView, setActiveView }) => {
    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex justify-around items-center py-2 px-2 z-50 shadow-[0_-2px_5px_rgba(0,0,0,0.05)]">
            <NavItem icon="messages" label="Chats" active={activeView === 'chats'} onClick={() => setActiveView('chats')} />
            <NavItem icon="team" label="Team" active={activeView === 'team'} onClick={() => setActiveView('team')} />
            <NavItem icon="settings" label="Settings" active={activeView === 'settings'} onClick={() => setActiveView('settings')} />
            <button
                onClick={() => setDarkMode(!darkMode)}
                className="flex flex-col items-center justify-center gap-1 w-20 h-14 text-slate-500 hover:text-primary-500 transition-colors duration-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50"
            >
                <Icon name={darkMode ? 'sun' : 'moon'} className="w-6 h-6" />
                <span className="text-xs font-medium">{darkMode ? 'Light' : 'Dark'}</span>
            </button>
        </nav>
    )
}
