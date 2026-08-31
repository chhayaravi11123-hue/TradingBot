import React, { useState } from 'react';
import { X, Send, Search, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Post } from '../types';

export const ShareModal: React.FC = () => {
  const { 
    sharePostData, 
    setSharePostData, 
    users, 
    currentUser, 
    startConversationWith, 
    sendMessage 
  } = useApp();

  const [search, setSearch] = useState('');
  const [sentUserIds, setSentUserIds] = useState<string[]>([]);

  if (!sharePostData) return null;

  const filteredUsers = users.filter(u => 
    u.id !== currentUser.id && 
    (u.displayName.toLowerCase().includes(search.toLowerCase()) || 
     u.username.toLowerCase().includes(search.toLowerCase()))
  );

  const handleShareTo = (user: typeof users[0]) => {
    const convId = startConversationWith(user);
    sendMessage(
      convId, 
      `Check out this visual on Zevto: "${sharePostData.caption || 'Shared post'}"`,
      sharePostData.mediaUrl,
      sharePostData.mediaType,
      sharePostData.filterId
    );
    setSentUserIds(prev => [...prev, user.id]);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-neutral-900 border border-neutral-800 rounded-3xl p-5 shadow-2xl flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
          <h3 className="font-bold text-sm text-white">Share Post via Direct Message</h3>
          <button 
            onClick={() => setSharePostData(null)}
            className="text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="py-3">
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search people..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-rose-500/50"
            />
          </div>
        </div>

        {/* User list */}
        <div className="space-y-2 max-h-64 overflow-y-auto py-1">
          {filteredUsers.map(u => {
            const isSent = sentUserIds.includes(u.id);
            return (
              <div 
                key={u.id}
                className="flex items-center justify-between p-2 rounded-xl hover:bg-neutral-800 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <img 
                    src={u.avatar} 
                    alt={u.username}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover" 
                  />
                  <div>
                    <div className="text-xs font-semibold text-white">{u.displayName}</div>
                    <div className="text-[10px] text-neutral-400">@{u.username}</div>
                  </div>
                </div>

                <button
                  onClick={() => handleShareTo(u)}
                  disabled={isSent}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                    isSent 
                      ? 'bg-neutral-800 text-emerald-400 flex items-center gap-1' 
                      : 'bg-rose-500 hover:bg-rose-600 text-white shadow-sm'
                  }`}
                >
                  {isSent ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Sent</span>
                    </>
                  ) : (
                    'Send'
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
