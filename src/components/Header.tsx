import React, { useState } from 'react';
import { Sparkles, MessageCircle, Heart, Video, Search, Bell, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header: React.FC = () => {
  const { 
    setActiveTab, 
    unreadMessagesCount, 
    unreadNotificationsCount, 
    openCreateModal,
    activeSearchQuery,
    setActiveSearchQuery,
    notifications,
    markNotificationsAsRead
  } = useApp();

  const [showNotifs, setShowNotifs] = useState(false);

  return (
    <header 
      id="main-top-header"
      className="sticky top-0 z-20 w-full bg-neutral-950/85 backdrop-blur-xl border-b border-neutral-900/80 px-4 py-3 flex items-center justify-between gap-4"
    >
      {/* Brand logo (visible on mobile / tablet with stylish typography) */}
      <div 
        id="header-brand-logo"
        onClick={() => setActiveTab('feed')}
        className="flex items-center gap-2.5 cursor-pointer md:hidden group select-none"
      >
        <div className="relative w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 via-purple-600 to-amber-400 p-[1.5px] shadow-lg shadow-rose-500/25 group-hover:scale-105 transition-all duration-300">
          <div className="w-full h-full bg-neutral-950 rounded-[10px] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="font-stylish font-black text-2xl tracking-tighter brand-stylish-gradient drop-shadow-sm">
            Zevto
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-rose-500 to-fuchsia-500 animate-pulse" />
        </div>
      </div>

      {/* Global Quick Search Bar */}
      <div className="flex-1 max-w-md relative hidden sm:block">
        <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input 
          id="global-search-input"
          type="text"
          value={activeSearchQuery}
          onChange={(e) => setActiveSearchQuery(e.target.value)}
          placeholder="Search creators, #filters, visuals, audio..."
          className="w-full bg-neutral-900/90 hover:bg-neutral-900 border border-neutral-800 focus:border-rose-500/50 rounded-full pl-9 pr-4 py-1.5 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none transition-all"
        />
        {activeSearchQuery && (
          <button 
            onClick={() => setActiveSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white text-xs"
          >
            ✕
          </button>
        )}
      </div>

      {/* Action shortcuts */}
      <div className="flex items-center gap-2.5 relative">
        <button
          id="header-video-filter-studio-btn"
          onClick={() => openCreateModal('video')}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-500/20 to-purple-500/20 hover:from-rose-500/30 hover:to-purple-500/30 border border-rose-500/40 text-rose-300 text-xs font-semibold shadow-sm transition-all"
        >
          <Video className="w-3.5 h-3.5 text-rose-400" />
          <span>Filter Studio</span>
        </button>

        {/* Notifications Icon Button */}
        <button
          id="header-notif-btn"
          onClick={() => {
            setShowNotifs(!showNotifs);
            if (!showNotifs) markNotificationsAsRead();
          }}
          className="relative p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors"
        >
          <Bell className="w-5 h-5" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {unreadNotificationsCount}
            </span>
          )}
        </button>

        {/* Notifications Dropdown for Header */}
        {showNotifs && (
          <div 
            id="header-notifications-dropdown"
            className="absolute top-12 right-0 w-80 max-w-[90vw] bg-neutral-900/95 backdrop-blur-2xl border border-neutral-800 p-3 rounded-2xl shadow-2xl z-50 animate-in fade-in"
          >
            <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
              <span className="font-bold text-xs text-white flex items-center gap-1.5">
                <Bell className="w-3.5 h-3.5 text-rose-400" /> Notifications
              </span>
              <button 
                onClick={() => setShowNotifs(false)}
                className="text-xs text-neutral-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto py-2 space-y-2">
              {notifications.map((notif) => (
                <div key={notif.id} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-neutral-800 transition-colors text-xs">
                  <img 
                    src={notif.user.avatar} 
                    alt={notif.user.username} 
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <span className="font-bold text-white mr-1">{notif.user.username}</span>
                    <span className="text-neutral-300">{notif.text}</span>
                    <div className="text-[10px] text-neutral-500 mt-0.5">{notif.createdAt}</div>
                  </div>
                  {notif.targetMediaUrl && (
                    <img 
                      src={notif.targetMediaUrl} 
                      alt="target" 
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Direct Messages Shortcut */}
        <button
          id="header-dm-btn"
          onClick={() => setActiveTab('messages')}
          className="relative p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          {unreadMessagesCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {unreadMessagesCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
