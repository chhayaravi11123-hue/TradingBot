import React, { useState } from 'react';
import { 
  Settings, Grid, Film, Bookmark, Edit3, Sparkles, Plus, 
  MapPin, Link as LinkIcon, Check, Heart, MessageCircle, Video
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FILTER_PRESETS } from '../data/mockData';

export const ProfileView: React.FC = () => {
  const { 
    currentUser, 
    updateCurrentUser, 
    posts, 
    reels, 
    setSelectedPostDetail, 
    openCreateModal,
    openStoryViewer 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'posts' | 'reels' | 'saved'>('posts');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // Edit Form State
  const [editDisplayName, setEditDisplayName] = useState(currentUser.displayName);
  const [editUsername, setEditUsername] = useState(currentUser.username);
  const [editBio, setEditBio] = useState(currentUser.bio || '');
  const [editAvatar, setEditAvatar] = useState(currentUser.avatar);

  const myPosts = posts.filter(p => p.user.id === currentUser.id);
  const savedPosts = posts.filter(p => p.isSaved);
  const myReels = reels.filter(r => r.user.id === currentUser.id);

  const storyHighlights = [
    { id: 'h1', title: 'Tokyo 🇯🇵', cover: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=200&auto=format&fit=crop&q=80' },
    { id: 'h2', title: '90s VHS 📼', cover: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=200&auto=format&fit=crop&q=80' },
    { id: 'h3', title: 'Studio 🎨', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&auto=format&fit=crop&q=80' },
    { id: 'h4', title: 'Sunsets 🌅', cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&auto=format&fit=crop&q=80' }
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUser({
      displayName: editDisplayName,
      username: editUsername,
      bio: editBio,
      avatar: editAvatar
    });
    setIsEditModalOpen(false);
  };

  return (
    <div id="profile-view" className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-neutral-800">
        {/* Avatar */}
        <div className="relative group">
          <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-rose-500 via-purple-500 to-amber-400">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.displayName}
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover border-2 border-neutral-950" 
            />
          </div>
          <button 
            onClick={() => setIsEditModalOpen(true)}
            className="absolute bottom-1 right-1 p-1.5 rounded-full bg-neutral-900 border border-neutral-700 text-rose-400 hover:text-white shadow-md transition-transform hover:scale-110"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* User Info & Actions */}
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-bold text-lg text-white">
              {currentUser.username}
            </h2>
            {currentUser.verified && (
              <span className="text-[10px] bg-blue-500 text-white rounded-full px-1.5 py-0.5 font-bold">
                Verified
              </span>
            )}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-semibold text-neutral-200 transition-colors"
              >
                Edit Profile
              </button>
              <button
                onClick={() => openCreateModal('video')}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-xs font-semibold text-white shadow-md transition-all"
              >
                + New Filter Visual
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="flex items-center gap-6 text-xs text-neutral-300">
            <div>
              <span className="font-bold text-white mr-1">{myPosts.length}</span>
              <span className="text-neutral-400">posts</span>
            </div>
            <div>
              <span className="font-bold text-white mr-1">{currentUser.followersCount.toLocaleString()}</span>
              <span className="text-neutral-400">followers</span>
            </div>
            <div>
              <span className="font-bold text-white mr-1">{currentUser.followingCount}</span>
              <span className="text-neutral-400">following</span>
            </div>
          </div>

          {/* Bio */}
          <div className="text-xs text-neutral-200 leading-relaxed">
            <div className="font-bold text-white mb-0.5">{currentUser.displayName}</div>
            <p className="text-neutral-300">{currentUser.bio}</p>
            {currentUser.website && (
              <a 
                href={`https://${currentUser.website}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-rose-400 font-semibold mt-1 hover:underline"
              >
                <LinkIcon className="w-3 h-3" />
                <span>{currentUser.website}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Story Highlights Bar */}
      <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2">
        <div 
          onClick={() => openCreateModal('story')}
          className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group"
        >
          <div className="w-14 h-14 rounded-full border-2 border-dashed border-neutral-700 flex items-center justify-center text-neutral-400 group-hover:border-rose-500 group-hover:text-rose-400 transition-colors">
            <Plus className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-semibold text-neutral-400">New</span>
        </div>

        {storyHighlights.map((hl) => (
          <div 
            key={hl.id}
            onClick={() => openStoryViewer(currentUser)}
            className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group"
          >
            <div className="w-14 h-14 rounded-full p-0.5 border border-neutral-700 group-hover:border-rose-500 transition-colors">
              <img 
                src={hl.cover} 
                alt={hl.title}
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-full object-cover" 
              />
            </div>
            <span className="text-[10px] font-medium text-neutral-300 group-hover:text-white">
              {hl.title}
            </span>
          </div>
        ))}
      </div>

      {/* Profile Tabs */}
      <div className="flex items-center justify-center border-t border-neutral-800">
        <div className="flex items-center gap-8 text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex items-center gap-2 py-3 border-t-2 transition-all ${
              activeTab === 'posts' 
                ? 'border-rose-500 text-white' 
                : 'border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span>Posts ({myPosts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reels')}
            className={`flex items-center gap-2 py-3 border-t-2 transition-all ${
              activeTab === 'reels' 
                ? 'border-rose-500 text-white' 
                : 'border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Film className="w-4 h-4" />
            <span>Reels ({myReels.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('saved')}
            className={`flex items-center gap-2 py-3 border-t-2 transition-all ${
              activeTab === 'saved' 
                ? 'border-rose-500 text-white' 
                : 'border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Saved ({savedPosts.length})</span>
          </button>
        </div>
      </div>

      {/* Grid of Content */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
        {activeTab === 'posts' && (
          myPosts.length > 0 ? (
            myPosts.map((post) => {
              const filterPreset = FILTER_PRESETS.find(f => f.id === post.filterId);
              return (
                <div
                  key={post.id}
                  onClick={() => setSelectedPostDetail(post)}
                  className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-900 cursor-pointer group shadow-sm border border-neutral-800"
                >
                  <img 
                    src={post.mediaUrl} 
                    alt={post.caption}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${filterPreset?.cssClass || ''}`}
                  />
                  {post.mediaType === 'video' && (
                    <div className="absolute top-2 right-2 p-1 rounded-lg bg-black/60 text-white">
                      <Film className="w-3.5 h-3.5" />
                    </div>
                  )}
                  {filterPreset && filterPreset.id !== 'normal' && (
                    <span className="absolute bottom-2 left-2 text-[9px] font-bold bg-black/70 text-rose-300 px-2 py-0.5 rounded-full backdrop-blur-md">
                      ✨ {filterPreset.name}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-bold text-xs">
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4 fill-white" />
                      <span>{post.likesCount}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span>{post.commentsCount}</span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-12 text-neutral-400 text-xs">
              <Sparkles className="w-8 h-8 text-rose-500 mx-auto mb-2" />
              No posts published yet. Start creating with Zevto filters!
            </div>
          )
        )}

        {activeTab === 'reels' && (
          myReels.length > 0 ? (
            myReels.map((reel) => {
              const filterPreset = FILTER_PRESETS.find(f => f.id === reel.filterId);
              return (
                <div
                  key={reel.id}
                  className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-neutral-900 cursor-pointer group shadow-sm border border-neutral-800"
                >
                  <img 
                    src={reel.thumbnailUrl} 
                    alt={reel.caption}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${filterPreset?.cssClass || ''}`}
                  />
                  <div className="absolute top-2 right-2 p-1 rounded-lg bg-black/60 text-white">
                    <Film className="w-3.5 h-3.5" />
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white text-[11px] font-bold drop-shadow-md">
                    <span className="truncate">{reel.likesCount} likes</span>
                    <span className="text-rose-400">{filterPreset?.name}</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-12 text-neutral-400 text-xs">
              <Film className="w-8 h-8 text-rose-500 mx-auto mb-2" />
              No video reels yet. Launch the Video Filter Studio to record one!
            </div>
          )
        )}

        {activeTab === 'saved' && (
          savedPosts.length > 0 ? (
            savedPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => setSelectedPostDetail(post)}
                className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-900 cursor-pointer group shadow-sm border border-neutral-800"
              >
                <img 
                  src={post.mediaUrl} 
                  alt={post.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-neutral-400 text-xs">
              <Bookmark className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              No saved posts yet. Bookmark visuals from your feed to view them here.
            </div>
          )
        )}
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
              <h3 className="font-bold text-base text-white">Edit Profile</h3>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="py-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Display Name</label>
                <input 
                  type="text"
                  value={editDisplayName}
                  onChange={(e) => setEditDisplayName(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Username</label>
                <input 
                  type="text"
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Bio</label>
                <textarea 
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  rows={3}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-rose-500 resize-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Avatar Image URL</label>
                <input 
                  type="text"
                  value={editAvatar}
                  onChange={(e) => setEditAvatar(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold shadow-md"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
