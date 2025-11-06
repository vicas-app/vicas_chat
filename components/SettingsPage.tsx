
import React from 'react';
import { Icon } from './Icon';
import type { User } from '../types';
import { auth } from '../App';
import { signOut } from 'firebase/auth';

const SettingsCard: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">{title}</h3>
        {children}
    </div>
);

const SettingsItem: React.FC<{ icon: string, label: string, children: React.ReactNode, isButton?: boolean, onClick?: () => void}> = ({ icon, label, children, isButton, onClick }) => {
    const content = (
         <div className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-700/50 last:border-b-0">
            <div className="flex items-center">
                <Icon name={icon} className="w-5 h-5 text-slate-500 mr-4" />
                <span className="text-slate-700 dark:text-slate-300">{label}</span>
            </div>
            <div>{children}</div>
        </div>
    );
    
    if (isButton) {
        return <button onClick={onClick} className="w-full text-left">{content}</button>
    }
    return content;
};

const Toggle: React.FC<{ enabled: boolean }> = ({ enabled }) => (
    <button className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${enabled ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
        <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
);


export const SettingsPage: React.FC<{ currentUser: User }> = ({ currentUser }) => {
    
    const handleLogout = () => {
        signOut(auth).catch(error => console.error("Logout failed", error));
    };

    return (
        <div className="flex-1 bg-slate-50 dark:bg-slate-900/70 p-4 sm:p-6 lg:p-8 h-full overflow-y-auto no-scrollbar">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
                <p className="text-slate-500 mt-1">Manage your account and application settings.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <SettingsCard title="Profile">
                        <SettingsItem icon="team" label="Name">
                           <span className="font-medium text-slate-800 dark:text-slate-200">{currentUser?.name}</span>
                        </SettingsItem>
                         <SettingsItem icon="messages" label="Email">
                           <span className="font-medium text-slate-800 dark:text-slate-200">
                             {currentUser?.email || <span className="text-slate-500 text-sm">Not connected</span>}
                           </span>
                        </SettingsItem>
                        <SettingsItem icon="phone" label="Phone">
                           <span className="font-medium text-slate-500 text-sm">Not connected</span>
                        </SettingsItem>
                    </SettingsCard>

                    <SettingsCard title="Notifications">
                         <SettingsItem icon="messages" label="Desktop Notifications">
                           <Toggle enabled={true} />
                        </SettingsItem>
                         <SettingsItem icon="team" label="Sound">
                           <Toggle enabled={false} />
                        </SettingsItem>
                         <SettingsItem icon="info" label="Show message preview">
                           <Toggle enabled={true} />
                        </SettingsItem>
                    </SettingsCard>
                </div>

                <div className="space-y-8">
                    <SettingsCard title="Appearance">
                         <SettingsItem icon="sun" label="Theme">
                           <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Light / Dark</span>
                        </SettingsItem>
                    </SettingsCard>
                     <SettingsCard title="Privacy & Security">
                         <SettingsItem icon="settings" label="Two-factor Authentication">
                           <button className="text-sm font-semibold text-primary-600 dark:text-primary-400">Enable</button>
                        </SettingsItem>
                        <SettingsItem icon="logout" label="Logout" isButton onClick={handleLogout}>
                           <span className="text-sm font-semibold text-red-600 dark:text-red-400">Sign Out</span>
                        </SettingsItem>
                     </SettingsCard>
                </div>
            </div>
        </div>
    );
};