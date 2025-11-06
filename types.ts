
export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  isOnline?: boolean;
  email?: string;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'file';
  images?: string[];
  fileInfo?: { name: string; type: string };
}

export interface Conversation {
  id: string;
  type: 'personal' | 'group' | 'team';
  name?: string;
  participants: string[];
  messages: Message[];
  unreadCount?: number;
  isArchived?: boolean;
  groupAvatar?: string;
  teamId?: string;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  avatar: string;
  members: string[];
  pin: string;
  creatorId: string;
}
