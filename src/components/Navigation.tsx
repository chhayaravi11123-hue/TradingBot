import React, { useState } from 'react';
import { 
  Home, Compass, Film, MessageCircle, Heart, PlusSquare, 
  User as UserIcon, Sparkles, Video, Search, Bell
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';

export const Navigation: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    currentUser, 
    unreadMessagesCount, 
    unreadNotificationsCount,
    openCreateModal,
    markNotificationsAsRead,
    notifications
  } = useApp();

  const [showNotificationsDrawer, setShowNotificationsDrawer] = useState(false);

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'feed', label: 'Feed', icon: <Home className="w-6 h-6" /> },
    { id: 'explore', label: 'Explore', icon: <Compass className="w-6 h-6" /> },
    { id: 'reels', label: 'Reels', icon: <Film className="w-6 h-6" /> },
    { id: 'messages', label: 'Messages', icon: <MessageCircle className="w-6 h-6" />, badge: unreadMessagesCount },
    { id: 'profile', label: 'Profile', icon: <UserIcon className="w-6 h-6" /> }
  ];

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside 
        id="desktop-sidebar"
        className="hidden md:flex flex-col justify-between w-20 lg:w-64 h-screen border-r border-neutral-800 bg-neutral-950/90 backdrop-blur-xl p-3 lg:p-5 select-none z-30 sticky top-0"
      >
        <div className="flex flex-col gap-6">
          {/* Brand Logo */}
          <div 
            id="brand-logo"
            onClick={() => setActiveTab('feed')}
            className="flex items-center gap-3 px-2 py-3 cursor-pointer group select-none"
          >
            <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 via-purple-600 to-amber-400 p-[1.5px] shadow-xl shadow-rose-500/25 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-neutral-950 rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-rose-400 animate-pulse" />
              </div>
            </div>
            <div className="hidden lg:flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-stylish font-black text-2xl tracking-tighter brand-stylish-gradient drop-shadow-sm">
                  Zevto
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-rose-500 to-fuchsia-500 animate-pulse" />
              </div>
              <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-rose-400/90 -mt-0.5 font-stylish">
                Visual Studio
              </span>
            </div>
          </div>

          {/* Nav List */}
          <nav className="flex flex-col gap-1.5 mt-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setShowNotificationsDrawer(false);
                  }}
                  className={`flex items-center gap-4 px-3.5 py-3 rounded-xl transition-all duration-200 group relative ${
                    isActive 
                      ? 'bg-neutral-900 text-white font-semibold shadow-inner' 
                      : 'text-neutral-400 hover:bg-neutral-900/60 hover:text-neutral-100'
                  }`}
                >
                  <div className="relative">
                    <span className={`transition-transform duration-200 ${isActive ? 'scale-110 text-rose-500' : 'group-hover:scale-105'}`}>
                      {item.icon}
                    </span>
                    {item.badge && item.badge > 0 ? (
                      <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-md animate-bounce">
                        {item.badge}
                      </span>
                    ) : null}
                  </div>
                  <span className="hidden lg:inline text-sm">
                    {item.label}
                  </span>
                  {isActive && (
                    <div className="hidden lg:block w-1.5 h-1.5 rounded-full bg-rose-500 ml-auto" />
                  )}
                </button>
              );
            })}

            {/* Notifications Toggle */}
            <button
              id="nav-notifications"
              onClick={() => {
                setShowNotificationsDrawer(!showNotificationsDrawer);
                markNotificationsAsRead();
              }}
              className={`flex items-center gap-4 px-3.5 py-3 rounded-xl transition-all duration-200 group relative ${
                showNotificationsDrawer 
                  ? 'bg-neutral-900 text-white font-semibold' 
                  : 'text-neutral-400 hover:bg-neutral-900/60 hover:text-neutral-100'
              }`}
            >
              <div className="relative">
                <Bell className={`w-6 h-6 transition-transform duration-200 ${showNotificationsDrawer ? 'scale-110 text-rose-500' : 'group-hover:scale-105'}`} />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-md">
                    {unreadNotificationsCount}
                  </span>
                )}
              </div>
              <span className="hidden lg:inline text-sm">Notifications</span>
            </button>

            {/* Create / Studio Action Button */}
            <div className="pt-2">
              <button
                id="nav-create-post"
                onClick={() => openCreateModal('photo')}
                className="w-full flex items-center justify-center lg:justify-start gap-3 px-3.5 py-3 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white font-semibold text-sm shadow-lg shadow-rose-500/25 transition-all duration-300 hover:shadow-rose-500/40 active:scale-98 cursor-pointer"
              >
                <PlusSquare className="w-5 h-5 flex-shrink-0" />
                <span className="hidden lg:inline">Create Post</span>
              </button>

              <button
                id="nav-video-studio"
                onClick={() => openCreateModal('video')}
                className="mt-2 w-full flex items-center justify-center lg:justify-start gap-3 px-3.5 py-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 hover:text-white font-medium text-xs transition-all duration-200 cursor-pointer"
              >
                <Video className="w-4 h-4 flex-shrink-0 text-rose-400" />
                <span className="hidden lg:inline">Video Filter Studio</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Bottom Current User Profile Pill */}
        <div 
          id="sidebar-user-profile"
          onClick={() => setActiveTab('profile')}
          className="flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-900/80 cursor-pointer transition-colors border border-transparent hover:border-neutral-800"
        >
          <div className="relative">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.displayName}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-rose-500/40" 
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-neutral-950 rounded-full" />
          </div>
          <div className="hidden lg:flex flex-col min-w-0">
            <span className="text-xs font-semibold text-neutral-200 truncate">
              {currentUser.displayName}
            </span>
            <span className="text-[11px] text-neutral-400 truncate">
              @{currentUser.username}
            </span>
          </div>
        </div>
      </aside>

      {/* Notifications Drawer (Slide-out) */}
      {showNotificationsDrawer && (
        <div 
          id="notifications-drawer"
          className="fixed left-20 lg:left-64 top-0 h-screen w-80 bg-neutral-900/95 backdrop-blur-2xl border-r border-neutral-800 p-4 z-40 shadow-2xl flex flex-col animate-in slide-in-from-left duration-200"
        >
          <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
            <h3 className="font-bold text-base text-neutral-100 flex items-center gap-2">
              <Bell className="w-4 h-4 text-rose-400" /> Notifications
            </h3>
            <button 
              onClick={() => setShowNotificationsDrawer(false)}
              className="text-xs text-neutral-400 hover:text-white px-2 py-1 rounded-md hover:bg-neutral-800"
            >
              Close
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto py-3 flex flex-col gap-3">
            {notifications.map((notif) => (
              <div 
                key={notif.id}
                className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-neutral-800/60 transition-colors border border-transparent hover:border-neutral-700/50"
              >
                <img 
                  src={notif.user.avatar} 
                  alt={notif.user.username}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0" 
                />
                <div className="flex-1 text-xs">
                  <span className="font-semibold text-neutral-200 mr-1">
                    {notif.user.username}
                  </span>
                  <span className="text-neutral-400">
                    {notif.text}
                  </span>
                  <span className="block text-[10px] text-neutral-500 mt-1">
                    {notif.createdAt}
                  </span>
                </div>
                {notif.targetMediaUrl && (
                  <img 
                    src={notif.targetMediaUrl} 
                    alt="target"
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-lg object-cover flex-shrink-0"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav 
        id="mobile-bottom-dock"
        className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-neutral-950/95 backdrop-blur-xl border-t border-neutral-800/80 flex items-center justify-around px-2 z-40"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`mobile-nav-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`p-2 rounded-xl flex flex-col items-center justify-center relative transition-colors ${
                isActive ? 'text-rose-500' : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {item.icon}
              {item.badge && item.badge > 0 ? (
                <span className="absolute top-1 right-1 bg-rose-500 text-white text-[9px] font-bold px-1 rounded-full min-w-[14px] text-center">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
        
        {/* Mobile quick create button */}
        <button
          id="mobile-nav-create"
          onClick={() => openCreateModal('photo')}
          className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-rose-500/30"
        >
          <PlusSquare className="w-5 h-5" />
        </button>
      </nav>
    </>
  );
};
