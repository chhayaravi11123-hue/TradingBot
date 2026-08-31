import React, { useState } from 'react';
import { 
  X, Heart, MessageCircle, Send, Bookmark, MoreHorizontal, 
  Sparkles, Music2, Share2, Volume2, VolumeX 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FILTER_PRESETS } from '../data/mockData';

export const PostDetailModal: React.FC = () => {
  const { 
    selectedPostDetail, 
    setSelectedPostDetail, 
    likePost, 
    savePost, 
    addComment, 
    currentUser, 
    setSharePostData,
    openCreateModal 
  } = useApp();

  const [commentText, setCommentText] = useState('');

  if (!selectedPostDetail) return null;

  const activeFilterPreset = FILTER_PRESETS.find(f => f.id === selectedPostDetail.filterId);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(selectedPostDetail.id, commentText.trim());
    setCommentText('');
  };

  return (
    <div 
      id="post-detail-modal"
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-2 sm:p-6 select-none"
    >
      <button
        onClick={() => setSelectedPostDetail(null)}
        className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white transition-all hover:scale-110"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="relative w-full max-w-5xl h-full max-h-[90vh] bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        {/* Left Media Column (7 Cols) */}
        <div className="lg:col-span-7 bg-black flex items-center justify-center relative overflow-hidden">
          {selectedPostDetail.mediaType === 'video' ? (
            <video 
              src={selectedPostDetail.mediaUrl}
              autoPlay
              loop
              playsInline
              controls
              className={`w-full h-full object-contain max-h-[85vh] ${activeFilterPreset?.cssClass || ''}`}
            />
          ) : (
            <img 
              src={selectedPostDetail.mediaUrl} 
              alt={selectedPostDetail.caption}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-contain max-h-[85vh] ${activeFilterPreset?.cssClass || ''}`}
            />
          )}

          {activeFilterPreset?.overlayEffect === 'scanlines' && (
            <div className="absolute inset-0 vhs-scanlines pointer-events-none" />
          )}

          {activeFilterPreset && activeFilterPreset.id !== 'normal' && (
            <button
              onClick={() => {
                setSelectedPostDetail(null);
                openCreateModal(selectedPostDetail.mediaType === 'video' ? 'video' : 'photo');
              }}
              className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 bg-black/70 hover:bg-black/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-rose-300 border border-rose-500/40"
            >
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              <span>Use {activeFilterPreset.name} Filter</span>
            </button>
          )}
        </div>

        {/* Right Info & Comments Column (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col h-full bg-neutral-900 border-t lg:border-t-0 lg:border-l border-neutral-800">
          {/* Creator Header */}
          <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={selectedPostDetail.user.avatar} 
                alt={selectedPostDetail.user.username}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-rose-500/40" 
              />
              <div>
                <div className="font-bold text-xs text-white flex items-center gap-1">
                  {selectedPostDetail.user.username}
                  {selectedPostDetail.user.verified && (
                    <span className="text-[9px] bg-blue-500 text-white rounded-full px-1">✓</span>
                  )}
                </div>
                {selectedPostDetail.location && (
                  <span className="text-[10px] text-neutral-400">{selectedPostDetail.location}</span>
                )}
              </div>
            </div>
            <button className="text-neutral-400 hover:text-white">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Comments Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
            {/* Caption as first comment */}
            {selectedPostDetail.caption && (
              <div className="flex items-start gap-3">
                <img 
                  src={selectedPostDetail.user.avatar} 
                  alt={selectedPostDetail.user.username}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0" 
                />
                <div>
                  <span className="font-bold text-white mr-1.5">{selectedPostDetail.user.username}</span>
                  <span className="text-neutral-200">{selectedPostDetail.caption}</span>
                  <div className="text-[10px] text-neutral-500 mt-1">{selectedPostDetail.createdAt}</div>
                </div>
              </div>
            )}

            {/* Other comments */}
            {selectedPostDetail.comments.map(c => (
              <div key={c.id} className="flex items-start gap-3">
                <img 
                  src={c.user.avatar} 
                  alt={c.user.username}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0" 
                />
                <div className="flex-1">
                  <span className="font-bold text-white mr-1.5">{c.user.username}</span>
                  <span className="text-neutral-300">{c.text}</span>
                  <div className="flex items-center gap-3 text-[10px] text-neutral-500 mt-1">
                    <span>{c.createdAt}</span>
                    <button className="font-semibold hover:text-neutral-300">Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Bar & Comment Box */}
          <div className="p-4 border-t border-neutral-800 bg-neutral-950/50">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => likePost(selectedPostDetail.id)}
                  className={`p-1 ${selectedPostDetail.isLiked ? 'text-rose-500' : 'text-neutral-300 hover:text-white'}`}
                >
                  <Heart className={`w-6 h-6 ${selectedPostDetail.isLiked ? 'fill-rose-500' : ''}`} />
                </button>
                <button 
                  onClick={() => setSharePostData(selectedPostDetail)}
                  className="p-1 text-neutral-300 hover:text-white"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={() => savePost(selectedPostDetail.id)}
                className={`p-1 ${selectedPostDetail.isSaved ? 'text-amber-400' : 'text-neutral-300 hover:text-white'}`}
              >
                <Bookmark className={`w-6 h-6 ${selectedPostDetail.isSaved ? 'fill-amber-400' : ''}`} />
              </button>
            </div>

            <div className="font-bold text-xs text-white mb-2">
              {selectedPostDetail.likesCount.toLocaleString()} likes
            </div>

            <form onSubmit={handleAddComment} className="flex items-center gap-2">
              <input 
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-rose-500/50"
              />
              <button
                type="submit"
                disabled={!commentText.trim()}
                className="text-xs font-bold text-rose-500 hover:text-rose-400 disabled:opacity-40"
              >
                Post
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
