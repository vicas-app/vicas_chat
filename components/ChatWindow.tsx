
import React, { useState, useRef, useEffect } from 'react';
import type { Conversation, User, Message } from '../types';
import { Icon } from './Icon';
import { format, parseISO } from 'date-fns';
import { AttachmentMenu } from './AttachmentMenu';

interface MessageBubbleProps {
  message: Message;
  isCurrentUser: boolean;
  sender?: User;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isCurrentUser, sender }) => {
  const alignment = isCurrentUser ? 'justify-end' : 'justify-start';
  const bubbleColor = isCurrentUser ? 'bg-primary-600 text-white' : 'bg-white dark:bg-slate-700';
  const bubbleRadius = isCurrentUser ? 'rounded-br-none' : 'rounded-bl-none';

  const renderContent = () => {
    switch(message.type) {
      case 'text':
        return <p className="whitespace-pre-wrap break-words">{message.content}</p>;
      case 'image':
        return (
          <div className="grid grid-cols-2 gap-2 mt-2">
            {message.images?.map((img, index) => (
              <img key={index} src={img} alt={`attachment ${index}`} className="rounded-lg w-full h-auto object-cover" />
            ))}
          </div>
        );
      case 'file':
        return (
             <a href={message.content} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 underline">
                <Icon name="document" className="w-6 h-6" />
                <span>{message.fileInfo?.name || 'View File'}</span>
             </a>
        )
      default:
        return null;
    }
  };

  return (
    <div className={`flex items-end gap-3 my-2 ${alignment}`}>
      {!isCurrentUser && sender && (
        <img src={sender.avatarUrl} alt={sender.name} className="w-8 h-8 rounded-full" />
      )}
      <div className="flex flex-col max-w-sm md:max-w-md">
        <div className={`px-4 py-3 rounded-2xl ${bubbleColor} ${bubbleRadius} shadow-sm`}>
          {renderContent()}
        </div>
        <span className={`text-xs text-slate-400 mt-1 ${isCurrentUser ? 'text-right' : 'text-left'}`}>
          {format(parseISO(message.timestamp), 'p')}
        </span>
      </div>
       {isCurrentUser && sender && (
        <img src={sender.avatarUrl} alt={sender.name} className="w-8 h-8 rounded-full" />
      )}
    </div>
  );
};


interface ChatWindowProps {
  conversation: Conversation;
  currentUser: User;
  users: User[];
  onSendMessage: (conversationId: string, content: string, type: Message['type'], media?: { images?: string[]; fileInfo?: { name: string; type: string; }; }) => void;
  onBack: () => void;
  onOpenAddUsersModal: (conversationId: string) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ conversation, currentUser, users, onSendMessage, onBack, onOpenAddUsersModal }) => {
  const [message, setMessage] = useState('');
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const attachmentMenuRef = useRef<HTMLDivElement>(null);
  const attachmentButtonRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const otherParticipantId = conversation.participants.find(p => p !== currentUser.id);
  const participant = users.find(u => u.id === (conversation.type === 'personal' ? otherParticipantId : undefined));
  const conversationName = conversation.name || participant?.name || 'Unknown';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
  };

  useEffect(scrollToBottom, [conversation.messages]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        showAttachmentMenu &&
        attachmentMenuRef.current &&
        !attachmentMenuRef.current.contains(event.target as Node) &&
        attachmentButtonRef.current &&
        !attachmentButtonRef.current.contains(event.target as Node)
      ) {
        setShowAttachmentMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAttachmentMenu]);
  
    const handleSend = () => {
        if (message.trim()) {
            onSendMessage(conversation.id, message, 'text');
            setMessage('');
        }
    };

    const handleAttachmentClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.accept = '*/*';
            fileInputRef.current.click();
        }
        setShowAttachmentMenu(false);
    };

    const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // In a real app, you'd show a loading indicator here
        const cloudName = 'dhojhfbsz';
        const uploadPreset = 'vicaschat';
        const url = `https://api.cloudinary.com/v1_1/${cloudName}/upload`;
        
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);
        
        try {
            const response = await fetch(url, { method: 'POST', body: formData });
            const data = await response.json();
            
            if (data.secure_url) {
                const isImage = file.type.startsWith('image/');
                if (isImage) {
                    onSendMessage(conversation.id, '', 'image', { images: [data.secure_url] });
                } else {
                    onSendMessage(conversation.id, data.secure_url, 'file', { fileInfo: { name: file.name, type: file.type } });
                }
            }
        } catch (error) {
            console.error('Upload error:', error);
            alert('File upload failed.');
        }

        if (event.target) event.target.value = '';
    };

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900/70">
      <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/50">
        <div className="flex items-center">
            <button onClick={onBack} className="md:hidden mr-4 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
                <Icon name="arrowLeft" className="w-6 h-6" />
            </button>
          <div className="relative mr-4">
             {participant?.avatarUrl && !conversation.groupAvatar && <img src={participant.avatarUrl} alt={conversationName} className="w-10 h-10 rounded-full" />}
             {conversation.groupAvatar && (
                 <div className="w-10 h-10 rounded-full bg-indigo-200 dark:bg-indigo-800 flex items-center justify-center text-lg">
                    {conversation.groupAvatar}
                 </div>
             )}
            {participant?.isOnline && <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-white dark:border-slate-800"></span>}
          </div>
          <div>
            <h2 className="font-semibold text-slate-800 dark:text-slate-100">{conversationName}</h2>
             {conversation.type !== 'personal' && <p className="text-xs text-slate-500">{conversation.participants.length} members</p>}
          </div>
        </div>
      </header>
      
      <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
        {conversation.messages.map(msg => {
          const sender = users.find(u => u.id === msg.senderId);
          return (
            <MessageBubble
              key={msg.id}
              message={msg}
              isCurrentUser={msg.senderId === currentUser.id}
              sender={sender}
            />
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <footer className="relative p-4 bg-white dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700/50">
        <input type="file" ref={fileInputRef} onChange={handleFileSelect} hidden />
        {showAttachmentMenu && <AttachmentMenu menuRef={attachmentMenuRef} onSelectAttachment={handleAttachmentClick} />}
        <div className="flex items-center bg-slate-100 dark:bg-slate-700 rounded-xl p-2">
          <button ref={attachmentButtonRef} onClick={() => setShowAttachmentMenu(prev => !prev)} className="p-2 text-slate-500 hover:text-primary-500">
            <Icon name="paperclip" />
          </button>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 bg-transparent px-4 py-2 focus:outline-none text-slate-800 dark:text-slate-100 placeholder-slate-500"
          />
          <button className="p-2 text-slate-500 hover:text-primary-500"><Icon name="emoji" /></button>
          <button onClick={handleSend} className="p-2 bg-primary-600 text-white rounded-lg ml-2 hover:bg-primary-700 transition-colors">
            <Icon name="send" className="w-6 h-6" />
          </button>
        </div>
      </footer>
    </div>
  );
};