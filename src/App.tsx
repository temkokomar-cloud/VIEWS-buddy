import React, { useState } from 'react';
import { SlidingAuthCard, UserRole } from './SlidingAuthCard';
import {
  AdminDashboard,
  FeedbackItem,
  ConnectedChannel,
} from './AdminDashboard';
import { UserDashboard } from './UserDashboard';
import { CategorySelect } from './CategorySelect';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: 'head_admin' | 'member' | 'creator' | 'user';
  status: 'active' | 'pending';
  photoURL?: string;
  category?: string;
}

export function App() {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);
  const [showLogin, setShowLogin] = useState<boolean>(true);
  const [needsCategory, setNeedsCategory] = useState<boolean>(false);

  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [connectedChannels, setConnectedChannels] = useState<ConnectedChannel[]>([]);

  const handleLaunchDemo = () => {
    setIsDemoMode(true);
    setCurrentUser(null);
    setNeedsCategory(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsDemoMode(false);
    setNeedsCategory(false);
    setShowLogin(true);
  };

  const handleSendFeedback = (item: FeedbackItem) => {
    setFeedbacks((prev) => [item, ...prev]);
  };

  const handleConnectChannel = (channel: ConnectedChannel) => {
    setConnectedChannels((prev) => [channel, ...prev]);
  };

  const handleVerifyChannel = (channelId: string) => {
    setConnectedChannels((prev) =>
      prev.map((ch) => (ch.id === channelId ? { ...ch, verified: true } : ch))
    );
  };

  const formatNameFromEmail = (email?: string) => {
    if (!email) return 'Creator';
    const raw = email.split('@')[0].replace(/[._-]+/g, ' ');
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  };

  if (isDemoMode) {
    return (
      <UserDashboard
        isDemo={true}
        onExitDemo={() => setIsDemoMode(false)}
        onLoginRedirect={() => {
          setIsDemoMode(false);
          setShowLogin(true);
        }}
        onLogout={handleLogout}
      />
    );
  }

  if (!currentUser) {
    return (
      <SlidingAuthCard
        onLoginSuccess={(
          role: UserRole,
          userData?: { name?: string; email: string; photoURL?: string }
        ) => {
          const email = userData?.email || '';
          const realName =
            userData?.name && userData.name.trim().length > 0
              ? userData.name.trim()
              : formatNameFromEmail(email);

          setCurrentUser({
            id: 'usr_' + Date.now(),
            name: realName,
            email,
            role,
            status: 'active',
            photoURL: userData?.photoURL,
          });
          setIsDemoMode(false);

          // Ask non-admin users to pick their Creator Category once after login
          if (role !== 'head_admin') {
            setNeedsCategory(true);
          }
        }}
        onRegisterSuccess={() => setShowLogin(true)}
        onLaunchDemo={handleLaunchDemo}
        initialView={showLogin ? 'login' : 'register'}
      />
    );
  }

  if (currentUser.role === 'head_admin') {
    return (
      <AdminDashboard
        onLogout={handleLogout}
        user={currentUser}
        feedbacks={feedbacks}
        connectedChannels={connectedChannels}
        onVerifyChannel={handleVerifyChannel}
      />
    );
  }

  if (needsCategory) {
    return (
      <CategorySelect
        userName={currentUser.name}
        onSelectCategory={(category: string) => {
          setCurrentUser((prev) => (prev ? { ...prev, category } : prev));
          setNeedsCategory(false);
        }}
      />
    );
  }

  return (
    <UserDashboard
      isDemo={false}
      user={currentUser}
      onLogout={handleLogout}
      onSendFeedback={handleSendFeedback}
      onConnectChannel={handleConnectChannel}
    />
  );
}

export default App;