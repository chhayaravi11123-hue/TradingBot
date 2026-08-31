import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, Post, Story, Reel, Conversation, NotificationItem, 
  ActiveTab, DirectMessage, Comment
} from '../types';
import { 
  CURRENT_USER, MOCK_USERS, INITIAL_POSTS, INITIAL_STORIES, 
  INITIAL_REELS, INITIAL_CONVERSATIONS, INITIAL_NOTIFICATIONS 
} from '../data/mockData';

interface AppContextType {
  currentUser: User;
  updateCurrentUser: (updates: Partial<User>) => void;
  users: User[];
  posts: Post[];
  stories: Story[];
  reels: Reel[];
  conversations: Conversation[];
  notifications: NotificationItem[];
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  selectedStoryIndex: number | null;
  storyGroupUsers: User[];
  openStoryViewer: (user: User) => void;
  closeStoryViewer: () => void;
  isCreateModalOpen: boolean;
  setIsCreateModalOpen: (open: boolean) => void;
  createModalMode: 'photo' | 'video' | 'story' | 'reel';
  openCreateModal: (mode?: 'photo' | 'video' | 'story' | 'reel') => void;
  likePost: (postId: string) => void;
  savePost: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  likeReel: (reelId: string) => void;
  saveReel: (reelId: string) => void;
  followUser: (userId: string) => void;
  sendMessage: (conversationId: string, text?: string, mediaUrl?: string, mediaType?: 'image' | 'video', filterId?: string) => void;
  startConversationWith: (user: User) => string;
  createPost: (postData: Partial<Post>) => void;
  createStory: (storyData: Partial<Story>) => void;
  createReel: (reelData: Partial<Reel>) => void;
  selectedPostDetail: Post | null;
  setSelectedPostDetail: (post: Post | null) => void;
  sharePostData: Post | null;
  setSharePostData: (post: Post | null) => void;
  unreadMessagesCount: number;
  unreadNotificationsCount: number;
  markNotificationsAsRead: () => void;
  markConversationAsRead: (conversationId: string) => void;
  activeSearchQuery: string;
  setActiveSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('zevto_current_user');
    return saved ? JSON.parse(saved) : CURRENT_USER;
  });

  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('zevto_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [stories, setStories] = useState<Story[]>(() => {
    const saved = localStorage.getItem('zevto_stories');
    return saved ? JSON.parse(saved) : INITIAL_STORIES;
  });

  const [reels, setReels] = useState<Reel[]>(() => {
    const saved = localStorage.getItem('zevto_reels');
    return saved ? JSON.parse(saved) : INITIAL_REELS;
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('zevto_conversations');
    return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [activeTab, setActiveTab] = useState<ActiveTab>('feed');
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  
  // Stories Modal state
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);
  const [storyGroupUsers, setStoryGroupUsers] = useState<User[]>([]);

  // Create Modal state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createModalMode, setCreateModalMode] = useState<'photo' | 'video' | 'story' | 'reel'>('photo');

  // Detail & Share Modals
  const [selectedPostDetail, setSelectedPostDetail] = useState<Post | null>(null);
  const [sharePostData, setSharePostData] = useState<Post | null>(null);

  const [activeSearchQuery, setActiveSearchQuery] = useState('');

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('zevto_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('zevto_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('zevto_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('zevto_reels', JSON.stringify(reels));
  }, [reels]);

  useEffect(() => {
    localStorage.setItem('zevto_conversations', JSON.stringify(conversations));
  }, [conversations]);

  const updateCurrentUser = (updates: Partial<User>) => {
    setCurrentUser(prev => ({ ...prev, ...updates }));
  };

  const openCreateModal = (mode: 'photo' | 'video' | 'story' | 'reel' = 'photo') => {
    setCreateModalMode(mode);
    setIsCreateModalOpen(true);
  };

  const openStoryViewer = (user: User) => {
    // Unique list of users who have stories
    const userMap = new Map<string, User>();
    stories.forEach(s => userMap.set(s.user.id, s.user));
    const storyUsers = Array.from(userMap.values());
    
    // Ensure current selected user is in the list
    const index = storyUsers.findIndex(u => u.id === user.id);
    if (index !== -1) {
      setStoryGroupUsers(storyUsers);
      setSelectedStoryIndex(index);
    } else {
      setStoryGroupUsers([user]);
      setSelectedStoryIndex(0);
    }
  };

  const closeStoryViewer = () => {
    setSelectedStoryIndex(null);
  };

  const likePost = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        return {
          ...post,
          isLiked,
          likesCount: isLiked ? post.likesCount + 1 : Math.max(0, post.likesCount - 1)
        };
      }
      return post;
    }));

    if (selectedPostDetail && selectedPostDetail.id === postId) {
      setSelectedPostDetail(prev => {
        if (!prev) return null;
        const isLiked = !prev.isLiked;
        return {
          ...prev,
          isLiked,
          likesCount: isLiked ? prev.likesCount + 1 : Math.max(0, prev.likesCount - 1)
        };
      });
    }
  };

  const savePost = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return { ...post, isSaved: !post.isSaved };
      }
      return post;
    }));

    if (selectedPostDetail && selectedPostDetail.id === postId) {
      setSelectedPostDetail(prev => prev ? { ...prev, isSaved: !prev.isSaved } : null);
    }
  };

  const addComment = (postId: string, text: string) => {
    if (!text.trim()) return;
    const newComment: Comment = {
      id: 'c_' + Date.now(),
      postId,
      user: currentUser,
      text: text.trim(),
      createdAt: 'Just now',
      likesCount: 0
    };

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          commentsCount: post.commentsCount + 1,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));

    if (selectedPostDetail && selectedPostDetail.id === postId) {
      setSelectedPostDetail(prev => {
        if (!prev) return null;
        return {
          ...prev,
          commentsCount: prev.commentsCount + 1,
          comments: [...prev.comments, newComment]
        };
      });
    }
  };

  const likeReel = (reelId: string) => {
    setReels(prev => prev.map(reel => {
      if (reel.id === reelId) {
        const isLiked = !reel.isLiked;
        return {
          ...reel,
          isLiked,
          likesCount: isLiked ? reel.likesCount + 1 : Math.max(0, reel.likesCount - 1)
        };
      }
      return reel;
    }));
  };

  const saveReel = (reelId: string) => {
    setReels(prev => prev.map(reel => {
      if (reel.id === reelId) {
        return { ...reel, isSaved: !reel.isSaved };
      }
      return reel;
    }));
  };

  const followUser = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const isFollowing = !u.isFollowing;
        return {
          ...u,
          isFollowing,
          followersCount: isFollowing ? u.followersCount + 1 : Math.max(0, u.followersCount - 1)
        };
      }
      return u;
    }));

    setPosts(prev => prev.map(p => {
      if (p.user.id === userId) {
        return {
          ...p,
          user: {
            ...p.user,
            isFollowing: !p.user.isFollowing
          }
        };
      }
      return p;
    }));
  };

  const startConversationWith = (targetUser: User): string => {
    const existing = conversations.find(c => 
      c.participants.some(p => p.id === targetUser.id)
    );

    if (existing) {
      setActiveConversationId(existing.id);
      setActiveTab('messages');
      return existing.id;
    }

    const newConvId = 'conv_' + Date.now();
    const newConversation: Conversation = {
      id: newConvId,
      participants: [currentUser, targetUser],
      unreadCount: 0,
      lastMessage: {
        id: 'msg_init_' + Date.now(),
        senderId: currentUser.id,
        receiverId: targetUser.id,
        text: 'Started a new conversation',
        timestamp: 'Just now',
        read: true
      },
      messages: []
    };

    setConversations(prev => [newConversation, ...prev]);
    setActiveConversationId(newConvId);
    setActiveTab('messages');
    return newConvId;
  };

  const sendMessage = (
    conversationId: string, 
    text?: string, 
    mediaUrl?: string, 
    mediaType?: 'image' | 'video', 
    filterId?: string
  ) => {
    const targetConv = conversations.find(c => c.id === conversationId);
    if (!targetConv) return;

    const otherUser = targetConv.participants.find(p => p.id !== currentUser.id) || MOCK_USERS[0];

    const newMessage: DirectMessage = {
      id: 'msg_' + Date.now(),
      senderId: currentUser.id,
      receiverId: otherUser.id,
      text: text?.trim(),
      mediaUrl,
      mediaType,
      filterId,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: true
    };

    setConversations(prev => prev.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          lastMessage: newMessage,
          messages: [...c.messages, newMessage]
        };
      }
      return c;
    }));

    // 1. Mark existing outgoing messages as 'Seen' after recipient views it
    setTimeout(() => {
      const formattedSeenTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setConversations(prev => prev.map(c => {
        if (c.id === conversationId) {
          const updatedMessages = c.messages.map(m => {
            if (m.senderId === currentUser.id && !m.readAt) {
              return { ...m, read: true, readAt: `Seen at ${formattedSeenTime}` };
            }
            return m;
          });
          return {
            ...c,
            messages: updatedMessages,
            lastMessage: updatedMessages[updatedMessages.length - 1] || c.lastMessage,
            isTyping: true
          };
        }
        return c;
      }));
    }, 700);

    // 2. Auto smart response from creator bot to make the DM experience lively!
    setTimeout(() => {
      const autoResponses = [
        `That looks super clean! 🔥 Are you editing that in Zevto video studio?`,
        `Obsessed with this color tone! What filter preset did you dial in? ✨`,
        `Thanks for sharing! Let's definitely collaborate on the next reel 🎬`,
        `Love the aesthetic! Keep posting those visuals 🚀`,
        `Super sharp! The 90s VHS and Cyberpunk filters in Zevto are game changers 📼✨`
      ];
      const randomResponse = autoResponses[Math.floor(Math.random() * autoResponses.length)];
      
      const replyMessage: DirectMessage = {
        id: 'reply_' + Date.now(),
        senderId: otherUser.id,
        receiverId: currentUser.id,
        text: randomResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false
      };

      setConversations(prev => prev.map(c => {
        if (c.id === conversationId) {
          return {
            ...c,
            lastMessage: replyMessage,
            messages: [...c.messages, replyMessage],
            isTyping: false
          };
        }
        return c;
      }));
    }, 1800);
  };

  const markConversationAsRead = (conversationId: string) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setConversations(prev => prev.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          unreadCount: 0,
          lastMessage: c.lastMessage ? { ...c.lastMessage, read: true } : c.lastMessage,
          messages: c.messages.map(m => {
            if (m.receiverId === currentUser.id && !m.read) {
              return { ...m, read: true, readAt: `Seen at ${nowTime}` };
            }
            return m;
          })
        };
      }
      return c;
    }));
  };

  const createPost = (postData: Partial<Post>) => {
    const newPost: Post = {
      id: 'post_' + Date.now(),
      user: currentUser,
      mediaType: postData.mediaType || 'image',
      mediaUrl: postData.mediaUrl || 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1080&auto=format&fit=crop&q=80',
      thumbnailUrl: postData.thumbnailUrl,
      filterId: postData.filterId || 'normal',
      caption: postData.caption || '',
      tags: postData.tags || [],
      location: postData.location || '',
      musicTrack: postData.musicTrack,
      likesCount: 1,
      isLiked: true,
      isSaved: false,
      commentsCount: 0,
      comments: [],
      createdAt: 'Just now',
      aspectRatio: postData.aspectRatio || 'square'
    };

    setPosts(prev => [newPost, ...prev]);
    setCurrentUser(prev => ({ ...prev, postsCount: prev.postsCount + 1 }));
    setActiveTab('feed');
    setIsCreateModalOpen(false);
  };

  const createStory = (storyData: Partial<Story>) => {
    const newStory: Story = {
      id: 'story_' + Date.now(),
      user: currentUser,
      mediaType: storyData.mediaType || 'image',
      mediaUrl: storyData.mediaUrl || 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1080&auto=format&fit=crop&q=80',
      filterId: storyData.filterId || 'normal',
      caption: storyData.caption,
      createdAt: 'Just now',
      expiresAt: '24h',
      viewed: false,
      musicTrack: storyData.musicTrack
    };

    setStories(prev => [newStory, ...prev]);
    setIsCreateModalOpen(false);
  };

  const createReel = (reelData: Partial<Reel>) => {
    const newReel: Reel = {
      id: 'reel_' + Date.now(),
      user: currentUser,
      videoUrl: reelData.videoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      thumbnailUrl: reelData.thumbnailUrl || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
      filterId: reelData.filterId || 'vintage-vhs',
      caption: reelData.caption || 'New Reel on Zevto 🎬✨',
      musicTrack: reelData.musicTrack || { id: 'm1', title: 'Original Audio', artist: currentUser.displayName },
      likesCount: 1,
      commentsCount: 0,
      sharesCount: 0,
      isLiked: true,
      isSaved: false,
      comments: []
    };

    setReels(prev => [newReel, ...prev]);
    setActiveTab('reels');
    setIsCreateModalOpen(false);
  };

  const unreadMessagesCount = conversations.reduce((acc, c) => acc + (c.unreadCount || 0), 0);
  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        updateCurrentUser,
        users,
        posts,
        stories,
        reels,
        conversations,
        notifications,
        activeTab,
        setActiveTab,
        activeConversationId,
        setActiveConversationId,
        selectedStoryIndex,
        storyGroupUsers,
        openStoryViewer,
        closeStoryViewer,
        isCreateModalOpen,
        setIsCreateModalOpen,
        createModalMode,
        openCreateModal,
        likePost,
        savePost,
        addComment,
        likeReel,
        saveReel,
        followUser,
        sendMessage,
        startConversationWith,
        createPost,
        createStory,
        createReel,
        selectedPostDetail,
        setSelectedPostDetail,
        sharePostData,
        setSharePostData,
        unreadMessagesCount,
        unreadNotificationsCount,
        markNotificationsAsRead,
        markConversationAsRead,
        activeSearchQuery,
        setActiveSearchQuery
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
