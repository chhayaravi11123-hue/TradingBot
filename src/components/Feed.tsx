import React from 'react';
import { StoriesTray } from './StoriesTray';
import { PostCard } from './PostCard';
import { useApp } from '../context/AppContext';
import { Sparkles, Video, Compass, TrendingUp, UserPlus, Check } from 'lucide-react';
import { FILTER_PRESETS } from '../data/mockData';

export const Feed: React.FC = () => {
  const { 
    posts, 
    currentUser, 
    users, 
    followUser, 
    setActiveTab, 
    openCreateModal,
    activeSearchQuery 
  } = useApp();

  const filteredPosts = activeSearchQuery.trim()
    ? posts.filter(p => 
        p.caption.toLowerCase().includes(activeSearchQuery.toLowerCase()) ||
        p.user.username.toLowerCase().includes(activeSearchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(activeSearchQuery.toLowerCase())) ||
        (p.location && p.location.toLowerCase().includes(activeSearchQuery.toLowerCase()))
      )
    : posts;

  // Suggested users
  const suggestedCreators = users.filter(u => u.id !== currentUser.id && !u.isFollowing).slice(0, 4);

  return (
    <div id="feed-view" className="w-full max-w-5xl mx-auto px-2 sm:px-4 py-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Center Feed Column (8 Cols on Desktop) */}
      <main className="lg:col-span-8 flex flex-col items-center">
        {/* Stories Tray */}
        <StoriesTray />

        {/* Feed Posts */}
        <div className="w-full max-w-lg flex flex-col gap-2">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <div className="text-center py-16 px-4 bg-neutral-900/30 rounded-3xl border border-neutral-800">
              <Sparkles className="w-10 h-10 text-rose-500 mx-auto mb-3 animate-bounce" />
              <h3 className="font-bold text-base text-neutral-200">No posts found</h3>
              <p className="text-xs text-neutral-400 mt-1 max-w-xs mx-auto">
                Try searching for something else or create your own visual with Zevto video filters!
              </p>
              <button
                onClick={() => openCreateModal('photo')}
                className="mt-4 px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xs transition-colors"
              >
                Create First Post
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Right Sidebar (4 Cols on Desktop) */}
      <aside className="hidden lg:flex lg:col-span-4 flex-col gap-6 sticky top-20 h-fit">
        {/* Current User Card */}
        <div 
          onClick={() => setActiveTab('profile')}
          className="flex items-center justify-between p-3.5 rounded-2xl bg-neutral-900/40 border border-neutral-800/80 hover:bg-neutral-900/70 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.displayName}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover ring-2 ring-rose-500/50" 
            />
            <div className="flex flex-col">
              <span className="font-bold text-sm text-neutral-100">
                {currentUser.username}
              </span>
              <span className="text-xs text-neutral-400">
                {currentUser.displayName}
              </span>
            </div>
          </div>
          <button className="text-xs font-semibold text-rose-400 hover:text-rose-300">
            Switch
          </button>
        </div>

        {/* Video Filters Studio Showcase Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-neutral-900 via-neutral-900 to-rose-950/40 border border-rose-500/20 relative overflow-hidden shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400">
              <Video className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              Real-time Filter Studio
            </span>
          </div>
          <h4 className="font-brand font-bold text-sm text-white mb-1">
            Capture with 90s VHS & Cyberpunk
          </h4>
          <p className="text-[11px] text-neutral-400 leading-relaxed mb-3">
            Record live video directly from your webcam with analog scanlines, chromatic shifts & instant audio sync.
          </p>
          <button
            onClick={() => openCreateModal('video')}
            className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Launch Video Studio</span>
          </button>
        </div>

        {/* Suggested Creators */}
        <div className="p-4 rounded-2xl bg-neutral-900/30 border border-neutral-800/80 flex flex-col gap-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
              Suggested for you
            </span>
            <button 
              onClick={() => setActiveTab('explore')}
              className="text-xs font-semibold text-rose-400 hover:text-rose-300"
            >
              See All
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {suggestedCreators.map((user) => (
              <div key={user.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img 
                    src={user.avatar} 
                    alt={user.username}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover" 
                  />
                  <div className="flex flex-col">
                    <span className="font-semibold text-xs text-neutral-200">
                      {user.username}
                    </span>
                    <span className="text-[10px] text-neutral-400 truncate max-w-[120px]">
                      {user.displayName}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => followUser(user.id)}
                  className="text-xs font-bold text-rose-400 hover:text-white px-2.5 py-1 rounded-lg hover:bg-rose-500 transition-all"
                >
                  Follow
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className="text-[11px] text-neutral-500 flex flex-col gap-1 px-1">
          <div className="flex flex-wrap gap-x-2 gap-y-1 text-neutral-500">
            <span>About</span> • <span>Help</span> • <span>Privacy</span> • <span>Terms</span> • <span>Locations</span> • <span>Language</span>
          </div>
          <span className="mt-2 text-neutral-600">
            © 2026 ZEVTO FROM VISUAL LABS
          </span>
        </div>
      </aside>
    </div>
  );
};
