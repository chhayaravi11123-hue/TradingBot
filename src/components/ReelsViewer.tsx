import React, { useState, useRef, useEffect } from 'react';
import { 
  Heart, MessageCircle, Send, Bookmark, Music2, Sparkles, 
  Volume2, VolumeX, ChevronUp, ChevronDown, Play, Pause, Wand2, Share2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FILTER_PRESETS } from '../data/mockData';
import { Reel } from '../types';

export const ReelsViewer: React.FC = () => {
  const { 
    reels, 
    likeReel, 
    saveReel, 
    followUser, 
    setSharePostData, 
    openCreateModal,
    addComment 
  } = useApp();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeFilterOverrides, setActiveFilterOverrides] = useState<Record<string, string>>({});
  const [showCommentsDrawer, setShowCommentsDrawer] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [showFilterPicker, setShowFilterPicker] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const currentReel = reels[activeIndex] || reels[0];
  const activeFilterId = activeFilterOverrides[currentReel.id] || currentReel.filterId || 'normal';
  const activeFilterPreset = FILTER_PRESETS.find(f => f.id === activeFilterId);

  const handleNextReel = () => {
    if (activeIndex < reels.length - 1) {
      setActiveIndex(prev => prev + 1);
    }
  };

  const handlePrevReel = () => {
    if (activeIndex > 0) {
      setActiveIndex(prev => prev - 1);
    }
  };

  const handleTogglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleFilterChange = (filterId: string) => {
    setActiveFilterOverrides(prev => ({
      ...prev,
      [currentReel.id]: filterId
    }));
  };

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addComment(currentReel.id, newComment.trim());
    setNewComment('');
  };

  return (
    <div 
      id="reels-fullscreen-container"
      className="w-full h-[calc(100vh-4rem)] flex items-center justify-center p-2 sm:p-4 select-none relative overflow-hidden"
    >
      {/* Up / Down Navigation Controls */}
      <div className="hidden md:flex flex-col gap-2 absolute right-6 top-1/2 -translate-y-1/2 z-30">
        <button
          onClick={handlePrevReel}
          disabled={activeIndex === 0}
          className="p-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white disabled:opacity-30 transition-all hover:scale-110 shadow-lg"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
        <button
          onClick={handleNextReel}
          disabled={activeIndex === reels.length - 1}
          className="p-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white disabled:opacity-30 transition-all hover:scale-110 shadow-lg"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>

      {/* Main Reel Card Container */}
      <div className="relative w-full max-w-sm sm:max-w-md h-full max-h-[88vh] bg-black rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 flex flex-col justify-between">
        {/* Video Player */}
        <div 
          className="relative w-full h-full cursor-pointer flex items-center justify-center bg-black overflow-hidden"
          onClick={handleTogglePlay}
        >
          <video
            ref={videoRef}
            key={currentReel.id}
            src={currentReel.videoUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className={`w-full h-full object-cover ${activeFilterPreset?.cssClass || ''}`}
          />

          {/* VHS Scanlines if active */}
          {activeFilterPreset?.overlayEffect === 'scanlines' && (
            <div className="absolute inset-0 vhs-scanlines z-10 pointer-events-none" />
          )}

          {/* Camcorder Timestamp if VHS */}
          {activeFilterPreset?.id === 'vintage-vhs' && (
            <div className="absolute top-4 left-4 z-20 font-mono text-xs text-emerald-400 font-bold tracking-widest pointer-events-none drop-shadow-md">
              <span>REC ● SP 00:0{activeIndex + 1}:45</span>
            </div>
          )}

          {/* Pause overlay icon */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 z-20 pointer-events-none">
              <div className="p-4 rounded-full bg-black/60 text-white">
                <Play className="w-8 h-8 fill-white" />
              </div>
            </div>
          )}
        </div>

        {/* Top Controls Bar */}
        <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-2">
            <span className="font-brand font-black text-sm text-white tracking-wider bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-md">
              Reels
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Live Filter Switcher Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowFilterPicker(!showFilterPicker);
              }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 hover:bg-black/80 text-rose-300 border border-rose-500/40 text-xs font-bold backdrop-blur-md transition-transform hover:scale-105"
            >
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              <span>{activeFilterPreset?.name || 'Filters'}</span>
            </button>

            {/* Mute toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMuted(!isMuted);
              }}
              className="p-2 rounded-full bg-black/60 text-white backdrop-blur-md hover:bg-black/80"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-rose-400" />}
            </button>
          </div>
        </div>

        {/* Filter Switcher Popup Overlay */}
        {showFilterPicker && (
          <div 
            onClick={(e) => e.stopPropagation()}
            className="absolute top-16 left-4 right-4 z-40 bg-neutral-950/95 backdrop-blur-xl border border-neutral-800 p-3 rounded-2xl shadow-2xl animate-in fade-in"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-rose-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Live Reel Video Filters
              </span>
              <button 
                onClick={() => setShowFilterPicker(false)}
                className="text-xs text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {FILTER_PRESETS.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => handleFilterChange(filter.id)}
                  className={`flex flex-col items-center p-2 rounded-xl border flex-shrink-0 transition-all ${
                    activeFilterId === filter.id 
                      ? 'bg-rose-500/20 border-rose-500 text-white' 
                      : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                  }`}
                >
                  <div 
                    className="w-6 h-6 rounded-full mb-1 border border-white/20"
                    style={{ backgroundColor: filter.color }}
                  />
                  <span className="text-[10px] font-bold">{filter.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Details & Creator Info Overlay */}
        <div className="absolute bottom-4 left-4 right-16 z-20 flex flex-col gap-2.5 pointer-events-auto">
          {/* Creator */}
          <div className="flex items-center gap-2.5">
            <img 
              src={currentReel.user.avatar} 
              alt={currentReel.user.username}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-rose-500" 
            />
            <span className="font-bold text-xs text-white drop-shadow-md">
              {currentReel.user.username}
            </span>
            {!currentReel.user.isFollowing && (
              <button
                onClick={() => followUser(currentReel.user.id)}
                className="px-2.5 py-0.5 rounded-full border border-white/40 text-[11px] font-semibold text-white bg-black/30 backdrop-blur-sm hover:bg-white hover:text-black transition-colors"
              >
                Follow
              </button>
            )}
          </div>

          {/* Caption */}
          <p className="text-xs text-neutral-100 line-clamp-2 drop-shadow-md">
            {currentReel.caption}
          </p>

          {/* Music Audio */}
          <div className="flex items-center gap-2 text-xs text-white/90">
            <Music2 className="w-3.5 h-3.5 text-rose-400 animate-spin-slow" />
            <span className="text-[11px] truncate">{currentReel.musicTrack.title} • {currentReel.musicTrack.artist}</span>
          </div>
        </div>

        {/* Right Vertical Action Bar */}
        <div className="absolute bottom-4 right-3 z-30 flex flex-col items-center gap-4 pointer-events-auto">
          {/* Like */}
          <button
            onClick={() => likeReel(currentReel.id)}
            className="flex flex-col items-center group"
          >
            <div className={`p-2.5 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 transition-transform active:scale-125 ${
              currentReel.isLiked ? 'text-rose-500' : 'text-white'
            }`}>
              <Heart className={`w-6 h-6 ${currentReel.isLiked ? 'fill-rose-500' : ''}`} />
            </div>
            <span className="text-[11px] font-bold text-white mt-1 drop-shadow-md">
              {currentReel.likesCount}
            </span>
          </button>

          {/* Comments */}
          <button
            onClick={() => setShowCommentsDrawer(!showCommentsDrawer)}
            className="flex flex-col items-center group"
          >
            <div className="p-2.5 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 text-white transition-transform active:scale-110">
              <MessageCircle className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold text-white mt-1 drop-shadow-md">
              {currentReel.commentsCount}
            </span>
          </button>

          {/* Share */}
          <button
            onClick={() => setSharePostData({
              id: currentReel.id,
              user: currentReel.user,
              mediaType: 'video',
              mediaUrl: currentReel.videoUrl,
              filterId: currentReel.filterId,
              caption: currentReel.caption,
              tags: [],
              likesCount: currentReel.likesCount,
              commentsCount: currentReel.commentsCount,
              comments: currentReel.comments,
              createdAt: 'Reel'
            })}
            className="flex flex-col items-center group"
          >
            <div className="p-2.5 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 text-white transition-transform active:scale-110">
              <Send className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold text-white mt-1 drop-shadow-md">
              Share
            </span>
          </button>

          {/* Bookmark */}
          <button
            onClick={() => saveReel(currentReel.id)}
            className="flex flex-col items-center group"
          >
            <div className={`p-2.5 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 transition-transform active:scale-110 ${
              currentReel.isSaved ? 'text-amber-400' : 'text-white'
            }`}>
              <Bookmark className={`w-6 h-6 ${currentReel.isSaved ? 'fill-amber-400' : ''}`} />
            </div>
          </button>

          {/* Remix with filter */}
          <button
            onClick={() => openCreateModal('video')}
            className="p-2 rounded-xl bg-gradient-to-tr from-rose-500 to-purple-600 text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
            title="Create Reel with filters"
          >
            <Sparkles className="w-5 h-5" />
          </button>
        </div>

        {/* Comments Drawer Modal on Reel */}
        {showCommentsDrawer && (
          <div 
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 h-2/3 bg-neutral-900/95 backdrop-blur-2xl border-t border-neutral-800 rounded-t-3xl p-4 z-40 flex flex-col animate-in slide-in-from-bottom"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <h4 className="font-bold text-xs text-white">Comments</h4>
              <button 
                onClick={() => setShowCommentsDrawer(false)}
                className="text-xs text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-3 space-y-3">
              {currentReel.comments.length > 0 ? (
                currentReel.comments.map(c => (
                  <div key={c.id} className="flex items-start gap-2.5 text-xs">
                    <img 
                      src={c.user.avatar} 
                      alt={c.user.username}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover flex-shrink-0" 
                    />
                    <div>
                      <span className="font-bold text-white mr-1.5">{c.user.username}</span>
                      <span className="text-neutral-300">{c.text}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-xs text-neutral-500 py-8">
                  No comments yet. Be the first to comment!
                </div>
              )}
            </div>

            <form onSubmit={handleSendComment} className="flex items-center gap-2 pt-2 border-t border-neutral-800">
              <input 
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment on this reel..."
                className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none"
              />
              <button 
                type="submit"
                className="text-xs font-bold text-rose-500 hover:text-rose-400"
              >
                Post
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
