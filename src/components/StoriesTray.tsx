import React from 'react';
import { Plus, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { User } from '../types';

export const StoriesTray: React.FC = () => {
  const { currentUser, stories, openStoryViewer, openCreateModal } = useApp();

  // Find user's own story if any
  const myStory = stories.find(s => s.user.id === currentUser.id);

  // Group other unique creators with stories
  const otherStoriesUsers: User[] = [];
  const seenUserIds = new Set<string>();

  stories.forEach(s => {
    if (s.user.id !== currentUser.id && !seenUserIds.has(s.user.id)) {
      seenUserIds.add(s.user.id);
      otherStoriesUsers.push(s.user);
    }
  });

  return (
    <div 
      id="stories-tray-container"
      className="w-full bg-neutral-900/40 backdrop-blur-md rounded-2xl border border-neutral-800/80 p-3 sm:p-4 mb-6 shadow-sm overflow-hidden"
    >
      <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-1 pt-1">
        {/* Your Story button */}
        <div 
          id="story-item-self"
          className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group"
          onClick={() => {
            if (myStory) {
              openStoryViewer(currentUser);
            } else {
              openCreateModal('story');
            }
          }}
        >
          <div className="relative">
            <div className={`w-16 h-16 sm:w-18 sm:h-18 rounded-full p-[2.5px] transition-transform duration-300 group-hover:scale-105 ${
              myStory 
                ? 'bg-gradient-to-tr from-rose-500 via-purple-500 to-amber-400 animate-spin-slow' 
                : 'bg-neutral-800'
            }`}>
              <img 
                src={currentUser.avatar} 
                alt="Your Story"
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-full object-cover border-2 border-neutral-950" 
              />
            </div>
            {!myStory && (
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-gradient-to-tr from-rose-500 to-pink-500 rounded-full border-2 border-neutral-950 flex items-center justify-center text-white shadow-md">
                <Plus className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
          <span className="text-[11px] font-medium text-neutral-300 max-w-[70px] truncate text-center group-hover:text-white">
            Your Story
          </span>
        </div>

        {/* Other Creators' Stories */}
        {otherStoriesUsers.map((user) => (
          <div 
            key={user.id}
            id={`story-item-${user.username}`}
            className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group"
            onClick={() => openStoryViewer(user)}
          >
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full p-[2.5px] bg-gradient-to-tr from-rose-500 via-purple-500 to-amber-400 group-hover:scale-105 transition-transform duration-300 shadow-md shadow-rose-500/10">
              <img 
                src={user.avatar} 
                alt={user.displayName}
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-full object-cover border-2 border-neutral-950" 
              />
            </div>
            <span className="text-[11px] font-medium text-neutral-300 max-w-[70px] truncate text-center group-hover:text-rose-300">
              {user.username}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
