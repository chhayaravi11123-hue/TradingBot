import React, { useState, useRef } from 'react';
import { 
  Heart, MessageCircle, Send, Bookmark, MoreHorizontal, 
  Volume2, VolumeX, Music2, Sparkles, Check, Share2, Play, Pause
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Post } from '../types';
import { FILTER_PRESETS } from '../data/mockData';

interface PostCardProps {
  post: Post;
  onOpenComments?: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onOpenComments }) => {
  const { 
    likePost, 
    savePost, 
    addComment, 
    followUser, 
    currentUser, 
    setSharePostData,
    openCreateModal,
    setSelectedPostDetail
  } = useApp();

  const [commentInput, setCommentInput] = useState('');
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeFilterPreset = FILTER_PRESETS.find(f => f.id === post.filterId);

  // Double tap to like
  const handleDoubleTap = () => {
    if (!post.isLiked) {
      likePost(post.id);
    }
    setShowHeartOverlay(true);
    setTimeout(() => setShowHeartOverlay(false), 900);
  };

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addComment(post.id, commentInput);
    setCommentInput('');
  };

  const isOwnPost = post.user.id === currentUser.id;

  return (
    <article 
      id={`post-card-${post.id}`}
      className="bg-neutral-900/50 backdrop-blur-md rounded-3xl border border-neutral-800/80 overflow-hidden mb-6 shadow-sm transition-all hover:border-neutral-750"
    >
      {/* Post Header */}
      <div className="px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative cursor-pointer">
            <img 
              src={post.user.avatar} 
              alt={post.user.username}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover ring-2 ring-rose-500/40" 
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xs text-neutral-100 hover:text-rose-400 cursor-pointer">
                {post.user.username}
              </span>
              {post.user.verified && (
                <span className="w-3.5 h-3.5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[8px] font-black">
                  ✓
                </span>
              )}
              {!isOwnPost && !post.user.isFollowing && (
                <>
                  <span className="text-neutral-500 text-xs">•</span>
                  <button 
                    onClick={() => followUser(post.user.id)}
                    className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                  >
                    Follow
                  </button>
                </>
              )}
            </div>
            {post.location && (
              <span className="text-[10px] text-neutral-400">
                {post.location}
              </span>
            )}
          </div>
        </div>

        {/* Options & Time */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-neutral-500">
            {post.createdAt}
          </span>
          <button 
            onClick={() => setShowOptionsMenu(!showOptionsMenu)}
            className="text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Media Viewport */}
      <div 
        className="relative w-full aspect-square bg-black overflow-hidden flex items-center justify-center cursor-pointer select-none"
        onDoubleClick={handleDoubleTap}
      >
        {post.mediaType === 'video' ? (
          <div className="relative w-full h-full">
            <video 
              ref={videoRef}
              src={post.mediaUrl}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className={`w-full h-full object-cover ${activeFilterPreset?.cssClass || ''}`}
            />
            {/* Play/Pause overlay toggle */}
            <div 
              onClick={handleTogglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity"
            >
              <div className="p-3 rounded-full bg-black/60 text-white backdrop-blur-md">
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </div>
            </div>

            {/* Mute button */}
            <button
              onClick={handleToggleMute}
              className="absolute bottom-3 right-3 z-20 p-2 rounded-full bg-black/70 text-white backdrop-blur-md hover:bg-black/90 transition-transform active:scale-95"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-rose-400" />}
            </button>
          </div>
        ) : (
          <img 
            src={post.mediaUrl} 
            alt={post.caption}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all ${activeFilterPreset?.cssClass || ''}`}
          />
        )}

        {/* Scanlines overlay effect if 90s VHS */}
        {activeFilterPreset?.overlayEffect === 'scanlines' && (
          <div className="absolute inset-0 vhs-scanlines z-10 pointer-events-none" />
        )}

        {/* Double-tap heart animation */}
        {showHeartOverlay && (
          <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none animate-ping duration-300">
            <Heart className="w-24 h-24 text-rose-500 fill-rose-500 drop-shadow-2xl" />
          </div>
        )}

        {/* Filter Tag Pill (Clickable to use filter) */}
        {activeFilterPreset && activeFilterPreset.id !== 'normal' && (
          <div 
            onClick={(e) => {
              e.stopPropagation();
              openCreateModal(post.mediaType === 'video' ? 'video' : 'photo');
            }}
            className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 bg-black/70 hover:bg-black/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-semibold text-rose-300 border border-rose-500/30 transition-all hover:scale-105"
          >
            <Sparkles className="w-3 h-3 text-rose-400" />
            <span>{activeFilterPreset.name}</span>
          </div>
        )}
      </div>

      {/* Interactive Action Bar */}
      <div className="p-4 pb-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {/* Like */}
            <button 
              id={`like-btn-${post.id}`}
              onClick={() => likePost(post.id)}
              className={`p-1.5 rounded-full transition-transform active:scale-125 ${
                post.isLiked ? 'text-rose-500' : 'text-neutral-300 hover:text-white'
              }`}
            >
              <Heart className={`w-6 h-6 ${post.isLiked ? 'fill-rose-500' : ''}`} />
            </button>

            {/* Comment */}
            <button 
              id={`comment-btn-${post.id}`}
              onClick={() => {
                if (onOpenComments) onOpenComments();
                else setSelectedPostDetail(post);
              }}
              className="p-1.5 text-neutral-300 hover:text-white transition-transform active:scale-110"
            >
              <MessageCircle className="w-6 h-6" />
            </button>

            {/* Share to Direct Message */}
            <button 
              id={`share-btn-${post.id}`}
              onClick={() => setSharePostData(post)}
              className="p-1.5 text-neutral-300 hover:text-white transition-transform active:scale-110"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>

          {/* Bookmark / Save */}
          <button 
            id={`save-btn-${post.id}`}
            onClick={() => savePost(post.id)}
            className={`p-1.5 transition-transform active:scale-110 ${
              post.isSaved ? 'text-amber-400' : 'text-neutral-300 hover:text-white'
            }`}
          >
            <Bookmark className={`w-6 h-6 ${post.isSaved ? 'fill-amber-400' : ''}`} />
          </button>
        </div>

        {/* Likes Count */}
        <div className="font-bold text-xs text-neutral-200 mb-1.5">
          {post.likesCount.toLocaleString()} {post.likesCount === 1 ? 'like' : 'likes'}
        </div>

        {/* Caption */}
        <div className="text-xs text-neutral-200 leading-relaxed mb-2">
          <span className="font-bold mr-1.5 text-white">
            {post.user.username}
          </span>
          <span>{post.caption}</span>
        </div>

        {/* Music Track Badge */}
        {post.musicTrack && (
          <div className="flex items-center gap-1.5 text-[11px] text-neutral-400 mb-2">
            <Music2 className="w-3 h-3 text-rose-400 animate-spin-slow" />
            <span className="truncate">{post.musicTrack.title} • {post.musicTrack.artist}</span>
          </div>
        )}

        {/* Comments Section Preview */}
        {post.comments.length > 0 && (
          <div className="space-y-1 mb-2">
            {post.comments.slice(0, 2).map((comment) => (
              <div key={comment.id} className="text-xs text-neutral-300 flex items-start gap-1.5">
                <span className="font-semibold text-white">{comment.user.username}</span>
                <span className="text-neutral-300">{comment.text}</span>
              </div>
            ))}
          </div>
        )}

        {post.commentsCount > 2 && (
          <button 
            onClick={() => setSelectedPostDetail(post)}
            className="text-[11px] font-medium text-neutral-500 hover:text-neutral-300 mb-3 block"
          >
            View all {post.commentsCount} comments
          </button>
        )}

        {/* Inline Comment Input Box */}
        <form 
          onSubmit={handlePostComment}
          className="flex items-center gap-2 pt-2 border-t border-neutral-800/80 mt-2"
        >
          <img 
            src={currentUser.avatar} 
            alt={currentUser.username}
            referrerPolicy="no-referrer"
            className="w-6 h-6 rounded-full object-cover"
          />
          <input 
            type="text"
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            placeholder="Add a comment on this visual..."
            className="flex-1 bg-transparent text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none"
          />
          {commentInput.trim() && (
            <button 
              type="submit"
              className="text-xs font-bold text-rose-500 hover:text-rose-400 transition-colors"
            >
              Post
            </button>
          )}
        </form>
      </div>
    </article>
  );
};
