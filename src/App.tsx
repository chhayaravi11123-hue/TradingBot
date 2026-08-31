/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { Header } from './components/Header';
import { Feed } from './components/Feed';
import { ExploreGrid } from './components/ExploreGrid';
import { ReelsViewer } from './components/ReelsViewer';
import { DirectMessaging } from './components/DirectMessaging';
import { ProfileView } from './components/ProfileView';
import { StoryViewer } from './components/StoryViewer';
import { CreateMediaModal } from './components/CreateMediaModal';
import { PostDetailModal } from './components/PostDetailModal';
import { ShareModal } from './components/ShareModal';

const MainLayout: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="flex h-screen w-screen bg-neutral-950 text-neutral-100 overflow-hidden select-none">
      {/* Responsive Navigation: Desktop Sidebar + Mobile Bottom Dock */}
      <Navigation />

      {/* Main App Content Viewport */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top Header */}
        <Header />

        {/* Dynamic Tab View Area */}
        <main className="flex-1 overflow-y-auto pb-16 md:pb-4">
          {activeTab === 'feed' && <Feed />}
          {activeTab === 'explore' && <ExploreGrid />}
          {activeTab === 'reels' && <ReelsViewer />}
          {activeTab === 'messages' && <DirectMessaging />}
          {activeTab === 'profile' && <ProfileView />}
        </main>
      </div>

      {/* Global Interactive Overlays & Modals */}
      <StoryViewer />
      <CreateMediaModal />
      <PostDetailModal />
      <ShareModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
