
import React, { useState } from 'react';
import { Icon } from './Icon';
import type { User } from '../types';

interface NewConversationModalProps {
  onClose: () => void;
  onStartConversation: (userId: string) => void;
  onAddNewContact: (name: string, email: string) => void;
  currentUser: User;
  users: User[];
}

export const NewConversationModal: React.FC<NewConversationModalProps> = ({ onClose, onStartConversation, onAddNewContact, currentUser, users }) => {
  const [view, setView] = useState<'search' | 'add'>('search');
  const [searchTerm, setSearchTerm] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');

  const availableUsers = users
    .filter(user => user.id !== currentUser.id) // Exclude current user
    .filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleAddContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim() && email.trim()) {
      onAddNewContact(fullName, email);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 dark:bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
        <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
          <h2 className="text-lg font-semibold">{view === 'search' ? 'New Message' : 'Add New Contact'}</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
            <Icon name="plus" className="w-6 h-6 rotate-45" />
          </button>
        </header>
        
        <div className="p-4 flex-grow overflow-y-auto no-scrollbar" style={{maxHeight: '60vh'}}>
          {view === 'search' ? (
            <>
              <button onClick={() => setView('add')} className="flex items-center w-full p-3 mb-2 rounded-lg text-left text-primary-600 dark:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                <Icon name="user-plus" className="w-6 h-6 mr-3" />
                <span className="font-semibold">Add New Contact</span>
              </button>
              <hr className="my-2 border-slate-200 dark:border-slate-700" />
              <div className="relative my-2">
                <Icon name="search" className="w-5 h-5 absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search by name..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500" 
                />
              </div>
              <div className="space-y-2 mt-2">
                {availableUsers.length > 0 ? availableUsers.map(user => (
                  <div
                    key={user.id}
                    onClick={() => onStartConversation(user.id)}
                    className="flex items-center p-2 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50"
                  >
                    <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full mr-3" />
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className={`text-xs ${user.isOnline ? 'text-green-500' : 'text-slate-500'}`}>
                        {user.isOnline ? 'Online' : 'Offline'}
                      </p>
                    </div>
                  </div>
                )) : <p className="text-center text-slate-500 py-4">No users found.</p>}
              </div>
            </>
          ) : (
            <form onSubmit={handleAddContactSubmit}>
              <div className="space-y-4">
                  <div>
                      <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500" 
                      />
                  </div>
                  <div>
                      <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="john.doe@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500" 
                      />
                  </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                 <button
                    type="button"
                    onClick={() => setView('search')}
                    className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-200 dark:hover:bg-slate-600"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700"
                  >
                    Add Contact
                  </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
