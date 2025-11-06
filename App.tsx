
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ConversationList } from './components/ConversationList';
import { ChatWindow } from './components/ChatWindow';
import { DetailsSidebar } from './components/DetailsSidebar';
import { TeamPage } from './components/TeamPage';
import { SettingsPage } from './components/SettingsPage';
import type { Conversation, User, Message, Team } from './types';
import { BottomNavBar } from './components/BottomNavBar';
import { SplashScreen } from './components/SplashScreen';
import { LoginPage } from './components/LoginPage';
import { SignUpPage } from './components/SignUpPage';
import { AuthLayout } from './components/AuthLayout';
import { CreateTeamPage } from './components/CreateTeamPage';
import { TeamChatWindow } from './components/TeamChatWindow';
import { AddUsersModal } from './components/AddUsersModal';
import { NewConversationModal } from './components/NewConversationModal';
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { getDatabase, ref, onValue, set, push, update, remove } from 'firebase/database';


type ActiveView = 'chats' | 'team' | 'settings';
type AuthScreen = 'login' | 'signup';
type TeamView = 'list' | 'create';

const firebaseConfig = {
  apiKey: "AIzaSyA7EVM5F-1bHcGRV-sw7giTjonSqX9wLts",
  authDomain: "nuga-games-16ea5.firebaseapp.com",
  databaseURL: "https://nuga-games-16ea5-default-rtdb.firebaseio.com",
  projectId: "nuga-games-16ea5",
  storageBucket: "nuga-games-16ea5.firebasestorage.app",
  messagingSenderId: "870739228463",
  appId: "1:870739228463:web:37d05da14f17ef584ad3da"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [authScreen, setAuthScreen] = useState<AuthScreen>('login');

  const [darkMode, setDarkMode] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showConversationList, setShowConversationList] = useState(true);
  const [activeView, setActiveView] = useState<ActiveView>('chats');
  const [teams, setTeams] = useState<Team[]>([]);
  const [teamView, setTeamView] = useState<TeamView>('list');
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [addUsersModal, setAddUsersModal] = useState<{
    isOpen: boolean;
    conversationId: string | null;
    teamId?: string | null;
  }>({ isOpen: false, conversationId: null, teamId: null });
  const [isNewConversationModalOpen, setIsNewConversationModalOpen] = useState(false);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, user => {
      setFirebaseUser(user);
      if (!user) {
        setCurrentUser(null);
        setSelectedConversationId(null);
        setActiveView('chats');
      }
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!firebaseUser) {
      setUsers([]);
      setConversations([]);
      setTeams([]);
      setCurrentUser(null);
      return;
    }

    const userRef = ref(db, `users/${firebaseUser.uid}`);
    const usersRef = ref(db, 'users');
    const conversationsRef = ref(db, 'conversations');
    const teamsRef = ref(db, 'teams');

    const unsubUser = onValue(userRef, (snapshot) => {
        if(snapshot.exists()) {
            setCurrentUser({ id: firebaseUser.uid, ...snapshot.val() });
        }
    });

    const unsubUsers = onValue(usersRef, (snapshot) => {
        const data = snapshot.val() || {};
        const userList = Object.keys(data).map(key => ({ id: key, ...data[key] }));
        setUsers(userList);
    });
    
    const unsubConversations = onValue(conversationsRef, (snapshot) => {
        const data = snapshot.val() || {};
        const convoList: Conversation[] = Object.keys(data)
            .map(key => ({ 
                id: key, 
                ...data[key],
                messages: data[key].messages ? Object.keys(data[key].messages).map(msgKey => ({ id: msgKey, ...data[key].messages[msgKey] })) : [],
            }))
            .filter(c => c.participants.includes(firebaseUser.uid));
        setConversations(convoList.reverse()); // Show newest first
    });

    const unsubTeams = onValue(teamsRef, (snapshot) => {
        const data = snapshot.val() || {};
        const teamList = Object.keys(data).map(key => ({ id: key, ...data[key] }));
        setTeams(teamList);
    });

    return () => {
        unsubUser();
        unsubUsers();
        unsubConversations();
        unsubTeams();
    };

  }, [firebaseUser]);


  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const selectedConversation = conversations.find(c => c.id === selectedConversationId);

  const handleSendMessage = (conversationId: string, content: string, type: Message['type'], media?: { images?: string[], fileInfo?: { name: string, type: string }}) => {
    if (!conversationId || !currentUser) return;

    const messagesRef = ref(db, `conversations/${conversationId}/messages`);
    const newMessageRef = push(messagesRef);
    
    const newMessagePayload = {
      senderId: currentUser.id,
      content,
      timestamp: new Date().toISOString(),
      type,
      ...(media || {}),
    };
    
    set(newMessageRef, newMessagePayload);
  };
  
  const handleSelectConversation = (id: string) => {
    setSelectedConversationId(id);
    setSelectedTeam(null);
    setActiveView('chats');
    if (window.innerWidth < 768) {
        setShowConversationList(false);
    }
  }

  const handleCreateTeam = (newTeamData: Omit<Team, 'id' | 'creatorId'>) => {
    if(!currentUser) return;
    const teamsRef = ref(db, 'teams');
    const newTeamRef = push(teamsRef);
    const newTeamId = newTeamRef.key;

    if (!newTeamId) return;

    const newTeam: Team = {
      id: newTeamId,
      creatorId: currentUser.id,
      ...newTeamData,
    };
    set(newTeamRef, newTeamData); // Set data without id

    // Create a conversation for the team
    const newConversationRef = push(ref(db, 'conversations'));
    const newConversation = {
      type: 'team',
      name: newTeamData.name,
      groupAvatar: newTeamData.avatar,
      participants: newTeamData.members,
      teamId: newTeamId,
      messages: {},
    };
    set(newConversationRef, newConversation);

    setTeamView('list');
  };

  const handleSelectTeam = (team: Team) => {
    const conversationForTeam = conversations.find(c => c.teamId === team.id);
    if (conversationForTeam) {
      setSelectedConversationId(conversationForTeam.id);
      setSelectedTeam(team);
      setActiveView('team');
    } else {
      console.warn(`No conversation found for team ${team.id}`);
    }
  };

  const handleRemoveMember = (teamId: string, memberId: string) => {
    const teamConversation = conversations.find(c => c.teamId === teamId);
    if (!teamConversation) return;

    const updates = {};
    const newMembers = teams.find(t => t.id === teamId)?.members.filter(id => id !== memberId);
    const newParticipants = teamConversation.participants.filter(id => id !== memberId);

    updates[`/teams/${teamId}/members`] = newMembers;
    updates[`/conversations/${teamConversation.id}/participants`] = newParticipants;
    
    update(ref(db), updates);
  };

  const handleOpenAddUsersModal = (conversationId: string, teamId?: string) => {
    setAddUsersModal({ isOpen: true, conversationId, teamId: teamId || null });
  };

  const handleAddUsers = (userIds: string[]) => {
    if (!addUsersModal.conversationId) return;
    
    const conversation = conversations.find(c => c.id === addUsersModal.conversationId);
    if (!conversation) return;

    const updates = {};
    const newParticipants = [...new Set([...conversation.participants, ...userIds])];
    updates[`/conversations/${addUsersModal.conversationId}/participants`] = newParticipants;

    if (addUsersModal.teamId) {
      const team = teams.find(t => t.id === addUsersModal.teamId);
      if (team) {
        const newMembers = [...new Set([...team.members, ...userIds])];
        updates[`/teams/${addUsersModal.teamId}/members`] = newMembers;
      }
    }
    
    update(ref(db), updates);
    setAddUsersModal({ isOpen: false, conversationId: null, teamId: null });
  };

  const handleStartNewConversation = (userId: string) => {
    if(!currentUser) return;
    const existingConversation = conversations.find(
      c => c.type === 'personal' && c.participants.length === 2 && c.participants.includes(userId) && c.participants.includes(currentUser.id)
    );

    if (existingConversation) {
      handleSelectConversation(existingConversation.id);
    } else {
      const newConversationRef = push(ref(db, 'conversations'));
      const newConversation = {
        type: 'personal',
        participants: [currentUser.id, userId],
        messages: {},
      };
      set(newConversationRef, newConversation);
      // The onValue listener will add it to state and trigger a re-render.
      // We can optimistically select it if we get the key.
      if (newConversationRef.key) {
        handleSelectConversation(newConversationRef.key);
      }
    }
    setIsNewConversationModalOpen(false);
  };
  
  const handleAddNewContact = (name: string, email: string) => {
    if(!currentUser) return;
    // Note: This is a simplified "add contact". In a real app, you would likely send an invite
    // or search for existing users by email before creating a new one. This creates a placeholder user.
    const newUserRef = push(ref(db, 'users'));
    const newUserId = newUserRef.key;
    if (!newUserId) return;
    
    const newUser = {
        name,
        email,
        avatarUrl: `https://i.pravatar.cc/150?u=${newUserId}`,
        isOnline: false,
    };
    set(newUserRef, newUser);

    const newConversationRef = push(ref(db, 'conversations'));
    const newConversation = {
        type: 'personal',
        participants: [currentUser.id, newUserId],
        messages: {},
    };
    set(newConversationRef, newConversation).then(() => {
        if (newConversationRef.key) {
             const welcomeMessage = {
                senderId: currentUser.id,
                content: `Hi ${name}! I've added you to the chat.`,
                timestamp: new Date().toISOString(),
                type: 'text',
            };
            push(ref(db, `conversations/${newConversationRef.key}/messages`), welcomeMessage);
            handleSelectConversation(newConversationRef.key);
        }
    });

    setIsNewConversationModalOpen(false);
  };


  const renderActiveView = () => {
    if (!currentUser) return null;
    switch (activeView) {
      case 'team':
        if (selectedTeam) {
            const conversationForTeam = conversations.find(c => c.teamId === selectedTeam.id);
            if (conversationForTeam) {
                return <TeamChatWindow
                    team={selectedTeam}
                    conversation={conversationForTeam}
                    currentUser={currentUser}
                    users={users}
                    onSendMessage={handleSendMessage}
                    onBack={() => setSelectedTeam(null)}
                    onRemoveMember={handleRemoveMember}
                    onOpenAddUsersModal={handleOpenAddUsersModal}
                />
            }
        }
        if (teamView === 'create') {
          return <CreateTeamPage onBack={() => setTeamView('list')} onCreate={handleCreateTeam} />;
        }
        return <TeamPage teams={teams} users={users} onGoToCreate={() => setTeamView('create')} onSelectTeam={handleSelectTeam} />;
      case 'settings':
        return <SettingsPage currentUser={currentUser} />;
      case 'chats':
      default:
        return (
          <>
            <div className={`w-full md:w-auto flex-shrink-0 ${showConversationList ? 'block' : 'hidden'} md:block`}>
              <ConversationList
                conversations={conversations}
                selectedConversationId={selectedConversationId}
                onSelectConversation={handleSelectConversation}
                currentUser={currentUser}
                users={users}
                onOpenNewConversationModal={() => setIsNewConversationModalOpen(true)}
              />
            </div>
            {selectedConversation && (
              <div className={`flex-1 ${!showConversationList ? 'block' : 'hidden'} md:block`}>
                <ChatWindow
                  conversation={selectedConversation}
                  currentUser={currentUser}
                  users={users}
                  onSendMessage={handleSendMessage}
                  onBack={() => setShowConversationList(true)}
                  onOpenAddUsersModal={handleOpenAddUsersModal}
                />
              </div>
            )}
            {selectedConversation && (
              <div className="flex-shrink-0">
                 <DetailsSidebar conversation={selectedConversation} users={users} />
              </div>
            )}
          </>
        );
    }
  };
  
  if (isLoading) {
    return <SplashScreen />;
  }

  if (!firebaseUser) {
    return (
      <AuthLayout>
        {authScreen === 'login' ? (
          <LoginPage onSwitchToSignUp={() => setAuthScreen('signup')} />
        ) : (
          <SignUpPage onSwitchToLogin={() => setAuthScreen('login')} />
        )}
      </AuthLayout>
    );
  }

  const conversationForAddModal = conversations.find(c => c.id === addUsersModal.conversationId);

  return (
    <div className="flex bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 h-screen font-sans">
      <div className="hidden md:block flex-shrink-0">
        {currentUser && <Sidebar 
            darkMode={darkMode} 
            setDarkMode={setDarkMode}
            activeView={activeView}
            setActiveView={(view) => {
                setActiveView(view);
                setSelectedTeam(null);
                setTeamView('list');
            }}
        />}
      </div>
      <main className="flex-1 flex max-w-full overflow-hidden pb-20 md:pb-0">
        {renderActiveView()}
      </main>
      {currentUser && <BottomNavBar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        activeView={activeView}
        setActiveView={(view) => {
            setActiveView(view);
            setSelectedTeam(null);
            setTeamView('list');
        }}
      />}
      {addUsersModal.isOpen && conversationForAddModal && (
        <AddUsersModal
          onClose={() => setAddUsersModal({ isOpen: false, conversationId: null, teamId: null })}
          onAddUsers={handleAddUsers}
          currentParticipants={conversationForAddModal.participants}
          users={users.filter(u => u.id !== currentUser?.id)}
        />
      )}
      {isNewConversationModalOpen && currentUser && (
        <NewConversationModal
          currentUser={currentUser}
          users={users}
          onClose={() => setIsNewConversationModalOpen(false)}
          onStartConversation={handleStartNewConversation}
          onAddNewContact={handleAddNewContact}
        />
      )}
    </div>
  );
};

export default App;