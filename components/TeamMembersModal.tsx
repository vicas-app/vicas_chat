
import React from 'react';
import { Icon } from './Icon';
import type { Team, User } from '../types';

interface TeamMembersModalProps {
  team: Team;
  currentUser: User;
  users: User[];
  onClose: () => void;
  onRemoveMember: (teamId: string, memberId: string) => void;
}

export const TeamMembersModal: React.FC<TeamMembersModalProps> = ({ team, currentUser, users, onClose, onRemoveMember }) => {
  const members = team.members.map(id => users.find(u => u.id === id)).filter((u): u is User => !!u);
  const isCreator = currentUser.id === team.creatorId;

  return (
    <div className="fixed inset-0 bg-black/30 dark:bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md" onClick={e => e.stopPropagation()}>
        <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
          <h2 className="text-lg font-semibold">{team.name} Members</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
            <Icon name="plus" className="w-6 h-6 rotate-45" />
          </button>
        </header>
        <div className="p-4 max-h-[60vh] overflow-y-auto no-scrollbar">
          <div className="space-y-3">
            {members.map(member => (
              <div key={member.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50">
                <div className="flex items-center">
                  <img src={member.avatarUrl} alt={member.name} className="w-10 h-10 rounded-full mr-3" />
                  <div>
                    <p className="font-medium">{member.name} {member.id === currentUser.id && '(You)'}</p>
                    <p className={`text-xs ${member.isOnline ? 'text-green-500' : 'text-slate-500'}`}>
                      {member.isOnline ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
                {isCreator && member.id !== currentUser.id && (
                  <button
                    onClick={() => onRemoveMember(team.id, member.id)}
                    className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-md hover:bg-red-200 dark:bg-red-900/50 dark:text-red-400 dark:hover:bg-red-900 transition-colors"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
