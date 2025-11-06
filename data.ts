
import type { User, Conversation, Team } from './types';

export const mockUsers: User[] = [
  { id: 'user-1', name: 'You', email: 'you@example.com', avatarUrl: `https://i.pravatar.cc/150?u=user-1` },
  { id: 'user-2', name: 'Cuberto', email: 'cuberto@example.com', avatarUrl: `https://i.pravatar.cc/150?u=user-2`, isOnline: true },
  { id: 'user-3', name: 'UI Art Design Team', email: 'ui-art@example.com', avatarUrl: `https://i.pravatar.cc/150?u=user-3` },
  { id: 'user-4', name: 'Fia Steinle', email: 'fia@example.com', avatarUrl: `https://i.pravatar.cc/150?u=user-4`, isOnline: true },
  { id: 'user-5', name: 'Sarah-D', email: 'sarah.d@example.com', avatarUrl: `https://i.pravatar.cc/150?u=user-5` },
  { id: 'user-6', name: 'Sergey Horbachev', email: 'sergey@example.com', avatarUrl: `https://i.pravatar.cc/150?u=user-6` },
  { id: 'user-7', name: 'Nasir Uddin', email: 'nasir@example.com', avatarUrl: `https://i.pravatar.cc/150?u=nasir`, isOnline: true },
];

export const mockTeams: Team[] = [
  {
    id: 'team-1',
    name: 'UI Art Design',
    description: 'The creative force behind the visuals.',
    avatar: '🎨',
    members: ['user-1', 'user-3', 'user-7'],
    pin: '1234',
    creatorId: 'user-1'
  },
  {
    id: 'team-2',
    name: 'Frontend Wizards',
    description: 'Making the magic happen in the browser.',
    avatar: '🧙',
    members: ['user-1', 'user-4', 'user-5'],
    pin: '5678',
    creatorId: 'user-1'
  },
  {
    id: 'team-3',
    name: 'QA Avengers',
    description: 'Ensuring quality and squashing bugs.',
    avatar: '🛡️',
    members: ['user-1', 'user-6'],
    pin: '9876',
    creatorId: 'user-1'
  }
];

export const mockConversations: Conversation[] = [
  {
    id: '1',
    type: 'personal',
    participants: ['user-1', 'user-2'],
    unreadCount: 2,
    messages: [
      { id: 'msg-1-1', senderId: 'user-2', content: 'If you are going to use passage of Lorem Ipsum.', timestamp: '2024-07-29T10:00:00Z', type: 'text' },
    ],
  },
  {
    id: '2',
    type: 'team',
    name: 'UI Art Design',
    groupAvatar: '🎨',
    participants: ['user-1', 'user-3', 'user-7'],
    teamId: 'team-1',
    messages: [
      { id: 'msg-2-1', senderId: 'user-3', content: 'By the readable content.', timestamp: '2024-07-28T14:30:00Z', type: 'text' },
      { id: 'msg-2-2', senderId: 'user-1', content: 'The point of using Lorem Ipsum.', timestamp: '2024-07-28T14:32:00Z', type: 'text' },
      { id: 'msg-2-3', senderId: 'user-7', content: 'There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration 😜', timestamp: '2024-07-27T11:00:00Z', type: 'text' },
      { id: 'msg-2-4', senderId: 'user-7', content: '', timestamp: '2024-07-27T11:01:00Z', type: 'image', images: ['https://picsum.photos/id/101/400/300', 'https://picsum.photos/id/102/400/300', 'https://picsum.photos/id/103/400/300'] },
      { id: 'msg-2-6', senderId: 'user-3', content: 'That sounds great! 😄', timestamp: '2024-07-26T09:17:00Z', type: 'text' },
    ],
  },
  {
    id: '3',
    type: 'personal',
    participants: ['user-1', 'user-4'],
    unreadCount: 1,
    messages: [
      { id: 'msg-3-1', senderId: 'user-4', content: 'Good afternoon! How may...', timestamp: '2024-07-29T11:05:00Z', type: 'text' },
    ],
  },
  {
    id: '4',
    type: 'personal',
    participants: ['user-1', 'user-5'],
    messages: [
      { id: 'msg-4-1', senderId: 'user-5', content: 'Please hold on for one moment...', timestamp: '2024-07-27T18:20:00Z', type: 'text' },
    ],
  },
  {
    id: '5',
    type: 'personal',
    participants: ['user-1', 'user-6'],
    messages: [
      { id: 'msg-5-1', senderId: 'user-6', content: 'Just checking in!', timestamp: '2024-07-27T10:00:00Z', type: 'text' },
    ],
  },
  {
    id: '6',
    type: 'team',
    name: 'Frontend Wizards',
    groupAvatar: '🧙',
    participants: ['user-1', 'user-4', 'user-5'],
    teamId: 'team-2',
    messages: [
       { id: 'msg-6-1', senderId: 'user-4', content: 'Hey team, new PR is up for review!', timestamp: '2024-07-29T15:00:00Z', type: 'text' },
       { id: 'msg-6-2', senderId: 'user-1', content: 'Awesome, will take a look now.', timestamp: '2024-07-29T15:02:00Z', type: 'text' },
    ],
  },
  {
    id: '7',
    type: 'team',
    name: 'QA Avengers',
    groupAvatar: '🛡️',
    participants: ['user-1', 'user-6'],
    teamId: 'team-3',
    messages: [
       { id: 'msg-7-1', senderId: 'user-6', content: 'Found a new bug on the staging server. P1.', timestamp: '2024-07-29T16:30:00Z', type: 'text' },
    ],
  }
];
