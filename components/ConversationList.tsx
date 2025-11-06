// Fix: Cannot find name 'useState'. Imported useState from 'react'.
import React, { useState } from 'react';
import type { Conversation, User, Message } from '../types';
import { Icon } from './Icon';
import { format, isToday, isYesterday, parseISO } from 'date-fns';

interface ConversationListItemProps {
  conversation: Conversation;
  isSelected: boolean;
  onSelect: (id: string) => void;
  currentUser: User;
  users: User[];
}

const ConversationListItem: React.FC<ConversationListItemProps> = ({ conversation, isSelected, onSelect, currentUser, users }) => {
  const otherParticipantId = conversation.participants.find(p => p !== currentUser.id);
  const participant = users.find(u => u.id === (conversation.type === 'personal' ? otherParticipantId : conversation.participants.find(id => users.find(u => u.id === id))));
  
  // Sort messages to find the last one, as Firebase objects don't guarantee order
  const lastMessage = conversation.messages && conversation.messages.length > 0
    ? [...conversation.messages].sort((a, b) => parseISO(b.timestamp).getTime() - parseISO(a.timestamp).getTime())[0]
    : null;

  const conversationName = conversation.name || participant?.name || 'Unknown';
  const avatarUrl = conversation.groupAvatar ? null : participant?.avatarUrl;

  const formatTimestamp = (timestamp: string) => {
    try {
      const date = parseISO(timestamp);
      if(isToday(date)) return format(date, 'p');
      if(isYesterday(date)) return 'Yesterday';
      return format(date, 'MMM d');
    } catch(e) {
      return '';
    }
  }

  const getLastMessageContent = (message: Message | null): string => {
    if (!message) return '...';
    switch (message.type) {
        case 'image':
            return '📷 Photo';
        case 'file':
            return `📄 ${message.fileInfo?.name || 'File'}`;
        case 'text':
        default:
            return message.content;
    }
  };

  return (
    <div
      onClick={() => onSelect(conversation.id)}
      className={`flex items-center p-3 cursor-pointer rounded-2xl transition-colors duration-200 ${isSelected ? 'bg-primary-500/10 dark:bg-primary-500/20' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50'}`}
    >
      <div className="relative mr-4">
        {avatarUrl ? (
          <img src={avatarUrl} alt={conversationName} className="w-12 h-12 rounded-full" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-indigo-200 dark:bg-indigo-800 flex items-center justify-center text-xl">
            {conversation.groupAvatar || conversationName.charAt(0)}
          </div>
        )}
        {participant?.isOnline && <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 border-2 border-white dark:border-slate-800"></span>}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center">
          <p className="font-semibold truncate text-slate-800 dark:text-slate-100">{conversationName}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{lastMessage ? formatTimestamp(lastMessage.timestamp) : ''}</p>
        </div>
        <div className="flex justify-between items-start mt-1">
          <p className="text-sm text-slate-500 dark:text-slate-400 truncate pr-2">{getLastMessageContent(lastMessage)}</p>
          {conversation.unreadCount && conversation.unreadCount > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {conversation.unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};


interface ConversationListProps {
    conversations: Conversation[];
    selectedConversationId: string | null;
    onSelectConversation: (id: string) => void;
    currentUser: User;
    users: User[];
    onOpenNewConversationModal: () => void;
}

export const ConversationList: React.FC<ConversationListProps> = ({ conversations, selectedConversationId, onSelectConversation, currentUser, users, onOpenNewConversationModal }) => {
    const [activeTab, setActiveTab] = useState('All Conversations');
    
    const filteredConversations = conversations.filter(c => {
        if (activeTab === 'All Conversations') {
            return !c.isArchived;
        }
        if (activeTab === 'Team') {
            return c.type === 'team' && !c.isArchived;
        }
        if (activeTab === 'Archived') {
            return c.isArchived;
        }
        return false;
    });

    return (
        <div className="relative w-full md:w-96 bg-white dark:bg-slate-800/50 border-r border-slate-200 dark:border-slate-700/50 flex flex-col h-full">
            <div className="p-6">
                {/* Desktop Header */}
                <div className="hidden md:flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Messages</h1>
                    <div className="relative text-slate-500">
                        <Icon name="search" className="w-5 h-5 absolute top-1/2 left-3 -translate-y-1/2" />
                        <input type="text" placeholder="Search" className="pl-10 pr-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500 w-full"/>
                    </div>
                </div>
                
                {/* Mobile Header */}
                <div className="flex md:hidden justify-between items-center mb-4">
                     <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Messages</h1>
                     <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-10 h-10 rounded-full" />
                </div>
                
                {/* Mobile Search */}
                <div className="md:hidden relative text-slate-500 mb-4">
                     <Icon name="search" className="w-5 h-5 absolute top-1/2 left-3 -translate-y-1/2" />
                     <input type="text" placeholder="Search" className="pl-10 pr-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500 w-full"/>
                </div>

                <div className="flex space-x-4 border-b border-slate-200 dark:border-slate-700">
                    {['All Conversations', 'Team', 'Archived'].map(tab => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`py-2 px-1 text-sm font-semibold transition-colors duration-200 ${activeTab === tab ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
                        >
                          {tab}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 space-y-2 no-scrollbar">
                {filteredConversations.length > 0 ? (
                    <div className="space-y-1">
                        {filteredConversations.map(conv => (
                            <ConversationListItem
                                key={conv.id}
                                conversation={conv}
                                isSelected={conv.id === selectedConversationId}
                                onSelect={onSelectConversation}
                                currentUser={currentUser}
                                users={users}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <p className="text-slate-500">No conversations in this view.</p>
                    </div>
                )}
            </div>
            <button
                onClick={onOpenNewConversationModal}
                className="absolute bottom-8 right-4 md:right-8 bg-primary-600 text-white rounded-full p-4 shadow-lg hover:bg-primary-700 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 z-10"
                aria-label="Create new conversation"
            >
                <Icon name="plus" className="w-6 h-6" />
            </button>
        </div>
    )
}