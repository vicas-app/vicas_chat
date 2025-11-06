
import React from 'react';
import type { Conversation, User } from '../types';
import { Icon } from './Icon';

interface DetailsSidebarProps {
  conversation: Conversation;
  users: User[];
}

export const DetailsSidebar: React.FC<DetailsSidebarProps> = ({ conversation, users }) => {
  const members = conversation.participants.map(id => users.find(u => u.id === id)).filter(Boolean);
  const photos = conversation.messages.flatMap(m => m.images || []).slice(0, 6);

  const attachments = [
      { name: 'Competition Analysis Template', type: 'PDF' },
      { name: 'How to Create a Case Study', type: 'DOC' },
      { name: 'Project Documents', type: 'ZIP' },
  ];

  return (
    <aside className="hidden lg:block w-80 bg-white dark:bg-slate-800/50 border-l border-slate-200 dark:border-slate-700/50 p-6 flex-shrink-0 h-full overflow-y-auto no-scrollbar">
      <div className="text-center mb-6">
          <div className="relative inline-block">
             <div className="w-24 h-24 mx-auto rounded-full bg-indigo-200 dark:bg-indigo-800 flex items-center justify-center text-5xl mb-2">
                {conversation.groupAvatar || 'G'}
             </div>
             <span className="absolute bottom-2 right-2 block h-5 w-5 rounded-full bg-green-500 border-2 border-white dark:border-slate-800"></span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{conversation.name}</h2>
          <p className="text-sm text-slate-500">UI Designer</p>
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Group Members</h3>
        <div className="flex items-center justify-between">
            <div className="flex -space-x-2">
                {members.slice(0,4).map(member => (
                    member && <img key={member.id} src={member.avatarUrl} alt={member.name} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800" />
                ))}
                {members.length > 4 && (
                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-sm font-semibold text-slate-600 dark:text-slate-300 border-2 border-white dark:border-slate-800">
                        +{members.length - 4}
                    </div>
                )}
            </div>
            <div className="flex items-center">
                <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400">
                    <Icon name="chevronLeft" className="w-5 h-5"/>
                </button>
                 <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400">
                    <Icon name="chevronRight" className="w-5 h-5"/>
                </button>
            </div>
        </div>
      </div>
      
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Photos & Multimedia</h3>
          <button className="text-sm text-primary-600 dark:text-primary-400 font-semibold">View All</button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {photos.map((photo, index) => (
            <img key={index} src={photo} alt={`media ${index}`} className="rounded-lg w-full h-20 object-cover" />
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Attachments</h3>
          <button className="text-sm text-primary-600 dark:text-primary-400 font-semibold">View All</button>
        </div>
        <div className="space-y-3">
            {attachments.map((file, index) => (
                 <div key={index} className="flex items-center">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${file.type === 'PDF' ? 'bg-red-100 dark:bg-red-900/50 text-red-500' : file.type === 'DOC' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-500' : 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-500'}`}>
                       <span className="text-xs font-bold">{file.type}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 flex-1 truncate">{file.name}</p>
                 </div>
            ))}
        </div>
      </div>
    </aside>
  );
};
