import React, { useState } from 'react';
import { Search, Sparkles, Film, Heart, MessageCircle, Video } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EXPLORE_POSTS, FILTER_PRESETS } from '../data/mockData';
import { Post } from '../types';

export const ExploreGrid: React.FC = () => {
  const { posts, setSelectedPostDetail, activeSearchQuery, setActiveSearchQuery } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Reels', 'Aesthetic', 'Film', 'Travel', 'Fashion', 'Tech', 'Art', 'Music'];

  const filteredExplore = EXPLORE_POSTS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = !activeSearchQuery.trim() || 
      item.category.toLowerCase().includes(activeSearchQuery.toLowerCase()) ||
      item.filter.toLowerCase().includes(activeSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenItem = (item: typeof EXPLORE_POSTS[0]) => {
    const existingPost = posts.find(p => p.id === item.id);
    if (existingPost) {
      setSelectedPostDetail(existingPost);
    } else {
      // Create a temporary viewable post object
      const filterPreset = FILTER_PRESETS.find(f => f.id === item.filter);
      const postObj: Post = {
        id: item.id,
        user: {
          id: 'creator_explore',
          username: 'zevto_creator',
          displayName: 'Zevto Visuals',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
          followersCount: 18400,
          followingCount: 300,
          postsCount: 42
        },
        mediaType: item.type as 'image' | 'video',
        mediaUrl: item.url,
        filterId: item.filter,
        caption: `Visual exploration in ${item.category} with ${filterPreset?.name || 'Zevto'} filter ✨ #visuals #${item.category.toLowerCase()} #zevto`,
        tags: [item.category.toLowerCase(), 'zevto', 'filters'],
        likesCount: item.likes,
        isLiked: false,
        isSaved: false,
        commentsCount: item.comments,
        comments: [],
        createdAt: 'Explore'
      };
      setSelectedPostDetail(postObj);
    }
  };

  return (
    <div id="explore-view" className="w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 flex flex-col gap-5">
      {/* Search Header */}
      <div className="relative">
        <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input 
          type="text"
          value={activeSearchQuery}
          onChange={(e) => setActiveSearchQuery(e.target.value)}
          placeholder="Search trending visual creators, filters, reels..."
          className="w-full bg-neutral-900/80 border border-neutral-800 focus:border-rose-500/50 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none"
        />
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                isActive 
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20' 
                  : 'bg-neutral-900/80 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Explore Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
        {filteredExplore.map((item, index) => {
          const filterPreset = FILTER_PRESETS.find(f => f.id === item.filter);
          const isLarge = index % 5 === 0;

          return (
            <div
              key={item.id}
              onClick={() => handleOpenItem(item)}
              className={`relative rounded-2xl overflow-hidden bg-neutral-900 cursor-pointer group shadow-sm border border-neutral-800/60 ${
                isLarge ? 'row-span-2 aspect-[4/5] sm:aspect-auto' : 'aspect-square'
              }`}
            >
              <img 
                src={item.url} 
                alt="Explore"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${filterPreset?.cssClass || ''}`}
              />

              {/* Scanline if VHS */}
              {filterPreset?.overlayEffect === 'scanlines' && (
                <div className="absolute inset-0 vhs-scanlines pointer-events-none" />
              )}

              {/* Top media badge */}
              <div className="absolute top-2.5 right-2.5 z-10">
                {item.type === 'video' ? (
                  <span className="p-1 rounded-lg bg-black/60 backdrop-blur-md text-white">
                    <Film className="w-3.5 h-3.5" />
                  </span>
                ) : null}
              </div>

              {/* Filter badge */}
              {filterPreset && (
                <div className="absolute bottom-2.5 left-2.5 z-10">
                  <span className="text-[10px] font-semibold text-rose-300 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-rose-500/30">
                    {filterPreset.name}
                  </span>
                </div>
              )}

              {/* Hover Stats Overlay */}
              <div className="absolute inset-0 bg-black/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-bold text-xs">
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4 fill-white" />
                  <span>{item.likes.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{item.comments.toLocaleString()}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
