import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  X, Heart, Send, Music2, Sparkles, ChevronLeft, ChevronRight, 
  Pause, Play, Clock, ChevronDown, ArrowDown, Smile, Flame
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FILTER_PRESETS } from '../data/mockData';

interface FloatingParticle {
  id: string;
  emoji: string;
  startX: number; // percentage from left
  floatX: number; // offset drift in px
  floatRotate: number;
  scale: number;
  delayMs: number;
}

const QUICK_REACTIONS = [
  { emoji: '❤️', label: 'Love', color: 'from-rose-500 to-pink-600' },
  { emoji: '🔥', label: 'Fire', color: 'from-orange-500 to-amber-500' },
  { emoji: '😂', label: 'Laugh', color: 'from-amber-400 to-yellow-500' },
  { emoji: '😮', label: 'Wow', color: 'from-sky-400 to-blue-500' },
  { emoji: '👏', label: 'Clap', color: 'from-emerald-400 to-teal-500' },
  { emoji: '🎉', label: 'Party', color: 'from-purple-500 to-indigo-500' },
  { emoji: '💯', label: '100', color: 'from-red-500 to-rose-600' },
  { emoji: '✨', label: 'Sparkle', color: 'from-yellow-300 to-amber-400' },
];

export const StoryViewer: React.FC = () => {
  const { 
    selectedStoryIndex, 
    storyGroupUsers, 
    closeStoryViewer, 
    stories, 
    sendMessage, 
    startConversationWith,
    currentUser 
  } = useApp();

  const [currentUserIndex, setCurrentUserIndex] = useState<number>(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [replyText, setReplyText] = useState<string>('');
  const [showHeartBurst, setShowHeartBurst] = useState<boolean>(false);
  const [floatingParticles, setFloatingParticles] = useState<FloatingParticle[]>([]);
  const [showReactionTray, setShowReactionTray] = useState<boolean>(false);
  const [reactionFeedback, setReactionFeedback] = useState<string | null>(null);

  // Swipe-down gesture state
  const [dragY, setDragY] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isDismissing, setIsDismissing] = useState<boolean>(false);

  const startTouchYRef = useRef<number | null>(null);
  const startTouchXRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const hasMovedRef = useRef<boolean>(false);

  const progressIntervalRef = useRef<number | null>(null);
  const feedbackTimeoutRef = useRef<number | null>(null);
  const STORY_DURATION_MS = 5000; // 5 seconds per slide

  const DISMISS_THRESHOLD_PX = 110;

  useEffect(() => {
    if (selectedStoryIndex !== null) {
      setCurrentUserIndex(selectedStoryIndex);
      setCurrentSlideIndex(0);
      setProgress(0);
      setDragY(0);
      setIsDragging(false);
      setIsDismissing(false);
      setFloatingParticles([]);
      setShowReactionTray(false);
    }
  }, [selectedStoryIndex]);

  if (selectedStoryIndex === null || storyGroupUsers.length === 0) return null;

  const currentTargetUser = storyGroupUsers[currentUserIndex] || storyGroupUsers[0];
  const userStories = stories.filter(s => s.user.id === currentTargetUser.id);
  const currentStoriesList = userStories.length > 0 ? userStories : [{
    id: 's_default',
    user: currentTargetUser,
    mediaType: 'image' as const,
    mediaUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1080&auto=format&fit=crop&q=80',
    filterId: 'golden-hour',
    caption: 'Sunset moments ✨',
    createdAt: '2h ago',
    expiresAt: '22h',
    viewed: true
  }];

  const activeStory = currentStoriesList[currentSlideIndex] || currentStoriesList[0];
  const activeFilterPreset = FILTER_PRESETS.find(f => f.id === activeStory.filterId);

  // Time remaining calculation
  const remainingSeconds = Math.max(0, (STORY_DURATION_MS * (1 - progress / 100)) / 1000);

  // Timer loop for auto advance
  useEffect(() => {
    if (isPaused || isDragging || isDismissing) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      return;
    }

    const interval = 40; // update every 40ms for smooth progress bar animation
    const step = (interval / STORY_DURATION_MS) * 100;

    progressIntervalRef.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNextSlide();
          return 0;
        }
        return prev + step;
      });
    }, interval);

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [currentUserIndex, currentSlideIndex, isPaused, isDragging, isDismissing, currentStoriesList.length]);

  const handleNextSlide = () => {
    setProgress(0);
    if (currentSlideIndex < currentStoriesList.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    } else if (currentUserIndex < storyGroupUsers.length - 1) {
      setCurrentUserIndex(prev => prev + 1);
      setCurrentSlideIndex(0);
    } else {
      triggerDismiss();
    }
  };

  const handlePrevSlide = () => {
    setProgress(0);
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    } else if (currentUserIndex > 0) {
      setCurrentUserIndex(prev => prev - 1);
      setCurrentSlideIndex(0);
    }
  };

  const triggerDismiss = useCallback(() => {
    setIsDismissing(true);
    setTimeout(() => {
      closeStoryViewer();
      setIsDismissing(false);
      setDragY(0);
    }, 200);
  }, [closeStoryViewer]);

  // Swipe Down Gestures
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    startTouchYRef.current = clientY;
    startTouchXRef.current = clientX;
    startTimeRef.current = Date.now();
    hasMovedRef.current = false;
    setIsPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (startTouchYRef.current === null) return;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const deltaY = clientY - startTouchYRef.current;
    const deltaX = clientX - (startTouchXRef.current || 0);

    // If moving vertically downward more than horizontal jitter
    if (deltaY > 8 && deltaY > Math.abs(deltaX)) {
      hasMovedRef.current = true;
      setIsDragging(true);
      // Soft elastic dampening when pulling down
      setDragY(deltaY);
    }
  };

  const handleTouchEnd = () => {
    setIsPaused(false);
    if (startTouchYRef.current === null) return;

    const currentDrag = dragY;
    const elapsed = Date.now() - startTimeRef.current;
    const isQuickFlick = currentDrag > 50 && elapsed < 250;

    if (currentDrag >= DISMISS_THRESHOLD_PX || isQuickFlick) {
      triggerDismiss();
    } else {
      // Snap back smoothly
      setDragY(0);
      setIsDragging(false);
    }

    startTouchYRef.current = null;
    startTouchXRef.current = null;
  };

  const spawnFloatingParticles = useCallback((emoji: string, originXPercent: number = 50) => {
    const particleCount = 10;
    const newParticles: FloatingParticle[] = [];
    const timestamp = Date.now();

    for (let i = 0; i < particleCount; i++) {
      const randomSpread = (Math.random() - 0.5) * 40; // Spread from origin
      const startX = Math.max(15, Math.min(85, originXPercent + randomSpread));
      const floatX = (Math.random() - 0.5) * 120; // horizontal drift px
      const floatRotate = (Math.random() - 0.5) * 45; // rotation deg
      const scale = 0.9 + Math.random() * 0.9; // random scale
      const delayMs = i * 65; // staggered rise

      newParticles.push({
        id: `particle_${timestamp}_${i}`,
        emoji,
        startX,
        floatX,
        floatRotate,
        scale,
        delayMs
      });
    }

    setFloatingParticles((prev) => [...prev, ...newParticles]);

    // Automatically remove finished particles
    setTimeout(() => {
      setFloatingParticles((prev) => prev.filter(p => !newParticles.some(np => np.id === p.id)));
    }, 2200);
  }, []);

  const handleQuickReaction = (emoji: string, label: string, originXPercent: number = 50) => {
    const convId = startConversationWith(currentTargetUser);
    sendMessage(convId, `${emoji} Reacted to your story`);
    
    spawnFloatingParticles(emoji, originXPercent);

    // Show temporary feedback toast
    if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current);
    setReactionFeedback(`Sent ${emoji} to @${currentTargetUser.username}`);
    feedbackTimeoutRef.current = window.setTimeout(() => {
      setReactionFeedback(null);
    }, 2000);
  };

  const handleHeartReaction = (e?: React.MouseEvent) => {
    let originX = 85;
    if (e && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      originX = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
    }
    handleQuickReaction('❤️', 'Love', originX);
    setShowHeartBurst(true);
    setTimeout(() => setShowHeartBurst(false), 1200);
  };

  // Double tap to like on story media
  const lastTapRef = useRef<number>(0);
  const handleMediaTap = (e: React.MouseEvent) => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = ((e.clientX - rect.left) / rect.width) * 100;
      handleQuickReaction('❤️', 'Love', clickX);
      setShowHeartBurst(true);
      setTimeout(() => setShowHeartBurst(false), 1200);
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const convId = startConversationWith(currentTargetUser);
    sendMessage(convId, `Replied to your story: "${replyText.trim()}"`);
    setReplyText('');
    spawnFloatingParticles('✨', 50);
    
    if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current);
    setReactionFeedback(`Sent reply to @${currentTargetUser.username}`);
    feedbackTimeoutRef.current = window.setTimeout(() => {
      setReactionFeedback(null);
    }, 2000);
  };

  // Dynamic visual calculations for drag
  const backdropOpacity = Math.max(0.15, 1 - dragY / 380);
  const cardScale = Math.max(0.86, 1 - dragY / 1000);
  const cardTranslateY = isDismissing ? window.innerHeight : dragY;

  return (
    <div 
      id="story-viewer-modal"
      className="fixed inset-0 z-50 flex items-center justify-center select-none overflow-hidden transition-colors duration-150"
      style={{
        backgroundColor: `rgba(0, 0, 0, ${backdropOpacity * 0.95})`,
        backdropFilter: 'blur(20px)'
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseMove={handleTouchMove}
      onMouseUp={handleTouchEnd}
    >
      {/* Visual pull down dismiss hint indicator */}
      <div 
        className={`absolute top-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-neutral-900/90 border border-white/15 text-white/90 text-xs font-semibold backdrop-blur-xl shadow-xl transition-all duration-200 pointer-events-none ${
          dragY > 20 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-90'
        }`}
      >
        <ArrowDown className={`w-3.5 h-3.5 ${dragY >= DISMISS_THRESHOLD_PX ? 'text-rose-400 animate-bounce' : 'text-neutral-400'}`} />
        <span>
          {dragY >= DISMISS_THRESHOLD_PX ? 'Release to close' : 'Swipe down to close'}
        </span>
      </div>

      {/* Top Close button */}
      <button
        id="close-story-viewer-btn"
        onClick={triggerDismiss}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-2.5 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white transition-all hover:scale-110 shadow-lg border border-white/10"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Nav Chevrons for desktop */}
      {(currentUserIndex > 0 || currentSlideIndex > 0) && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handlePrevSlide();
          }}
          className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white hover:scale-110 transition-all border border-white/10 shadow-xl"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {(currentUserIndex < storyGroupUsers.length - 1 || currentSlideIndex < currentStoriesList.length - 1) && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleNextSlide();
          }}
          className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white hover:scale-110 transition-all border border-white/10 shadow-xl"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Story Stage Card */}
      <div 
        id="story-stage-card"
        className={`relative w-full max-w-sm sm:max-w-md h-full max-h-[92vh] sm:rounded-3xl overflow-hidden bg-neutral-900 flex flex-col justify-between shadow-2xl border border-neutral-800 touch-none ${
          isDragging ? '' : 'transition-transform duration-200 ease-out'
        }`}
        style={{
          transform: `translate3d(0, ${cardTranslateY}px, 0) scale(${cardScale})`,
          transformOrigin: 'top center'
        }}
      >
        {/* Top Swipe Bar Handle */}
        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-40 w-12 h-1 bg-white/40 rounded-full pointer-events-none" />

        {/* Visual Progress Bars & Time Left at the Top */}
        <div className="absolute top-4 left-3 right-3 z-30 flex flex-col gap-1.5 pointer-events-none">
          {/* Segmented Progress Track */}
          <div className="flex items-center gap-1.5 w-full">
            {currentStoriesList.map((_, idx) => {
              let segmentFillWidth = 0;
              if (idx < currentSlideIndex) {
                segmentFillWidth = 100;
              } else if (idx === currentSlideIndex) {
                segmentFillWidth = progress;
              }

              return (
                <div 
                  key={idx} 
                  className="flex-1 h-1.5 bg-black/40 backdrop-blur-md rounded-full overflow-hidden border border-white/10"
                >
                  <div 
                    className="h-full bg-gradient-to-r from-rose-400 via-rose-500 to-white rounded-full transition-all duration-75 ease-linear shadow-[0_0_8px_rgba(244,63,94,0.6)]"
                    style={{ width: `${segmentFillWidth}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* Time Left Countdown Badge */}
          <div className="flex items-center justify-between px-0.5">
            <div className="flex items-center gap-1.5">
              <div className="inline-flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/15 text-[10px] font-semibold text-white shadow-sm">
                <Clock className="w-3 h-3 text-rose-400 animate-pulse" />
                <span className="font-mono">{remainingSeconds.toFixed(1)}s left</span>
              </div>
              {currentStoriesList.length > 1 && (
                <span className="text-[10px] font-bold text-neutral-300 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10">
                  {currentSlideIndex + 1}/{currentStoriesList.length}
                </span>
              )}
            </div>

            {isPaused && (
              <div className="inline-flex items-center gap-1 bg-rose-500/80 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] font-bold text-white shadow-md animate-pulse">
                <Pause className="w-2.5 h-2.5" />
                <span>PAUSED</span>
              </div>
            )}
          </div>
        </div>

        {/* Story Header */}
        <div className="absolute top-13 left-3 right-3 z-30 flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-2.5">
            <img 
              src={currentTargetUser.avatar} 
              alt={currentTargetUser.displayName}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover ring-2 ring-rose-500 shadow-md" 
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xs text-white drop-shadow-md">
                  {currentTargetUser.username}
                </span>
                <span className="text-[10px] text-neutral-300 drop-shadow-md">
                  • {activeStory.createdAt}
                </span>
              </div>
              
              {/* Filter badge */}
              {activeFilterPreset && activeFilterPreset.id !== 'normal' && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-300 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-full border border-rose-500/30 w-max mt-0.5 shadow-sm">
                  <Sparkles className="w-2.5 h-2.5 text-rose-400" />
                  {activeFilterPreset.name} Filter
                </span>
              )}
            </div>
          </div>

          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsPaused(!isPaused);
            }}
            title={isPaused ? "Resume Story" : "Pause Story"}
            className="p-1.5 rounded-full bg-black/50 backdrop-blur-md text-white/80 hover:text-white border border-white/10 hover:scale-105 transition-transform"
          >
            {isPaused ? <Play className="w-4 h-4 text-rose-400" /> : <Pause className="w-4 h-4" />}
          </button>
        </div>

        {/* Floating Reaction Particles Layer */}
        <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
          {floatingParticles.map((particle) => (
            <div
              key={particle.id}
              className="absolute bottom-16 text-3xl sm:text-4xl animate-float-reaction drop-shadow-xl select-none"
              style={{
                left: `${particle.startX}%`,
                animationDelay: `${particle.delayMs}ms`,
                '--float-x': `${particle.floatX}px`,
                '--float-rotate': `${particle.floatRotate}deg`,
              } as React.CSSProperties}
            >
              {particle.emoji}
            </div>
          ))}
        </div>

        {/* Reaction Toast Feedback */}
        {reactionFeedback && (
          <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 bg-black/80 backdrop-blur-xl border border-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-2xl animate-reaction-pop pointer-events-none flex items-center gap-2 whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>{reactionFeedback}</span>
          </div>
        )}

        {/* Media Container */}
        <div 
          className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden bg-black cursor-pointer"
          onClick={handleMediaTap}
        >
          {activeStory.mediaType === 'video' ? (
            <video 
              src={activeStory.mediaUrl}
              autoPlay
              loop
              muted
              playsInline
              className={`w-full h-full object-cover ${activeFilterPreset?.cssClass || ''}`}
            />
          ) : (
            <img 
              src={activeStory.mediaUrl}
              alt="Story"
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover transition-all ${activeFilterPreset?.cssClass || ''}`}
            />
          )}

          {/* VHS scanlines overlay if vintage */}
          {activeFilterPreset?.overlayEffect === 'scanlines' && (
            <div className="absolute inset-0 vhs-scanlines z-10" />
          )}

          {/* Tap Zones for Next/Prev (guarded against swipes) */}
          <div 
            className="absolute left-0 top-16 bottom-20 w-1/3 z-20 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              if (!hasMovedRef.current) {
                handlePrevSlide();
              }
            }}
          />
          <div 
            className="absolute right-0 top-16 bottom-20 w-1/3 z-20 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              if (!hasMovedRef.current) {
                handleNextSlide();
              }
            }}
          />

          {/* Heart burst floating animation */}
          {showHeartBurst && (
            <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none animate-ping">
              <Heart className="w-28 h-28 text-rose-500 fill-rose-500 drop-shadow-2xl" />
            </div>
          )}

          {/* Story Caption / Music Overlay */}
          <div className="absolute bottom-24 left-4 right-4 z-20 flex flex-col gap-2">
            {activeStory.caption && (
              <div className="bg-black/60 backdrop-blur-md px-3.5 py-2 rounded-xl text-white text-xs font-medium border border-white/10 max-w-fit shadow-lg">
                {activeStory.caption}
              </div>
            )}
            {activeStory.musicTrack && (
              <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[11px] text-rose-300 border border-rose-500/30 max-w-fit shadow-md">
                <Music2 className="w-3.5 h-3.5 animate-bounce text-rose-400" />
                <span>{activeStory.musicTrack.title} • {activeStory.musicTrack.artist}</span>
              </div>
            )}
          </div>
        </div>

        {/* Story Bottom Quick Reaction Tray & Reply Controls */}
        <div 
          className="relative z-30 px-3 pt-2 pb-3 bg-gradient-to-t from-black via-black/90 to-transparent flex flex-col gap-2"
          onClick={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          {/* Quick Reaction Emoji Row */}
          <div className="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar py-0.5 px-0.5">
            {QUICK_REACTIONS.map((item, idx) => (
              <button
                key={item.emoji}
                id={`quick-reaction-${idx}`}
                type="button"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const originX = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
                  handleQuickReaction(item.emoji, item.label, originX);
                }}
                className="group relative flex-1 min-w-[36px] h-9 rounded-xl bg-white/10 hover:bg-white/20 active:bg-rose-500/30 border border-white/10 hover:border-white/25 flex items-center justify-center text-lg transition-all duration-150 transform hover:scale-125 active:scale-95 shadow-sm"
                title={`React with ${item.label}`}
              >
                <span className="group-hover:animate-bounce transition-transform">
                  {item.emoji}
                </span>
              </button>
            ))}
          </div>

          {/* Text Reply input & Action Buttons */}
          <div className="flex items-center gap-2">
            <form 
              onSubmit={handleSendReply}
              className="flex-1 relative flex items-center"
            >
              <input 
                id="story-reply-input"
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={`Send reply to ${currentTargetUser.username}...`}
                className="w-full bg-neutral-900/90 border border-neutral-700/80 focus:border-rose-500 text-white placeholder-neutral-400 text-xs rounded-full pl-4 pr-10 py-2.5 focus:outline-none backdrop-blur-md transition-colors"
              />
              {replyText.trim() && (
                <button 
                  type="submit"
                  className="absolute right-2 text-rose-400 hover:text-rose-300 p-1.5 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
            </form>

            <button
              id="story-heart-reaction-btn"
              onClick={handleHeartReaction}
              title="Quick Love Reaction"
              className="p-2.5 rounded-full bg-neutral-900/90 border border-neutral-700/80 hover:border-rose-500/50 text-rose-400 hover:text-rose-300 hover:scale-110 active:scale-95 transition-all shadow-md"
            >
              <Heart className="w-5 h-5 fill-rose-500/20" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
