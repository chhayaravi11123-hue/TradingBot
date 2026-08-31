export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio?: string;
  website?: string;
  verified?: boolean;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  isFollowing?: boolean;
  isOnline?: boolean;
  lastActive?: string;
}

export interface Comment {
  id: string;
  postId: string;
  user: User;
  text: string;
  createdAt: string;
  likesCount: number;
  isLiked?: boolean;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  audioUrl?: string;
  coverArt?: string;
}

export type MediaType = 'image' | 'video';

export interface FilterPreset {
  id: string;
  name: string;
  category: 'cinematic' | 'vintage' | 'cyber' | 'moody' | 'natural';
  cssClass: string;
  filterStyle: {
    filter: string;
  };
  overlayEffect?: 'scanlines' | 'vignette' | 'grain' | 'chromatic' | 'none';
  description: string;
  color: string;
}

export interface Post {
  id: string;
  user: User;
  mediaType: MediaType;
  mediaUrl: string;
  thumbnailUrl?: string;
  filterId?: string;
  caption: string;
  tags: string[];
  location?: string;
  musicTrack?: MusicTrack;
  likesCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  commentsCount: number;
  comments: Comment[];
  createdAt: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape';
}

export interface Story {
  id: string;
  user: User;
  mediaType: MediaType;
  mediaUrl: string;
  filterId?: string;
  caption?: string;
  createdAt: string;
  expiresAt: string;
  viewed: boolean;
  musicTrack?: MusicTrack;
}

export interface Reel {
  id: string;
  user: User;
  videoUrl: string;
  thumbnailUrl: string;
  filterId?: string;
  caption: string;
  musicTrack: MusicTrack;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  comments: Comment[];
}

export interface DirectMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text?: string;
  mediaUrl?: string;
  mediaType?: MediaType;
  filterId?: string;
  audioUrl?: string;
  audioDuration?: number;
  timestamp: string;
  read: boolean;
  readAt?: string;
  reactions?: {
    emoji: string;
    count: number;
    userLiked?: boolean;
  }[];
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage: DirectMessage;
  unreadCount: number;
  messages: DirectMessage[];
  isTyping?: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'story_reply';
  user: User;
  targetPostId?: string;
  targetMediaUrl?: string;
  text: string;
  createdAt: string;
  read: boolean;
}

export type ActiveTab = 'feed' | 'explore' | 'reels' | 'messages' | 'profile';
