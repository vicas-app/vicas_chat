
import React, { useState } from 'react';
import { Icon } from './Icon';
import type { User } from '../types';

interface AddUsersModalProps {
  onClose: () => void;
  onAddUsers: (userIds: string[]) => void;
  currentParticipants: string[];
  users: User[];
}

export const AddUsersModal: React.FC<AddUsersModalProps> = ({ onClose, onAddUsers, currentParticipants, users }) => {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const availableUsers = users
    .filter(user => !currentParticipants.includes(user.id) && user.id !== 'user-1') // Exclude current user and existing participants
    .filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleToggleUser = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  const handleAdd = () => {
    if (selectedUsers.length > 0) {
      onAddUsers(selectedUsers);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 dark:bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
        <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
          <h2 className="text-lg font-semibold">Add People</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
            <Icon name="plus" className="w-6 h-6 rotate-45" />
          </button>
        </header>
        <div className="p-4 flex-grow overflow-y-auto no-scrollbar" style={{maxHeight: '60vh'}}>
          <div className="relative mb-4">
            <Icon name="search" className="w-5 h-5 absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search users..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500" 
            />
          </div>
          <div className="space-y-2">
            {availableUsers.length > 0 ? availableUsers.map(user => (
              <div
                key={user.id}
                onClick={() => handleToggleUser(user.id)}
                className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50"
              >
                <div className="flex items-center">
                  <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full mr-3" />
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className={`text-xs ${user.isOnline ? 'text-green-500' : 'text-slate-500'}`}>
                      {user.isOnline ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${selectedUsers.includes(user.id) ? 'bg-primary-600 border-primary-600' : 'bg-transparent border-slate-300 dark:border-slate-500'}`}>
                  {selectedUsers.includes(user.id) && <svg className="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
                </div>
              </div>
            )) : <p className="text-center text-slate-500 py-4">No users found.</p>}
          </div>
        </div>
        <footer className="p-4 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-200 dark:hover:bg-slate-600"
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            disabled={selectedUsers.length === 0}
            className="px-4 py-2 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700 disabled:bg-primary-600/50 disabled:cursor-not-allowed"
          >
            Add ({selectedUsers.length})
          </button>
        </footer>
      </div>
    </div>
  );
};
