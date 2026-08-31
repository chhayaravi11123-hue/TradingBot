import { FilterPreset, User, Post, Story, Reel, Conversation, NotificationItem, MusicTrack } from '../types';

export const FILTER_PRESETS: FilterPreset[] = [
  {
    id: 'normal',
    name: 'Normal',
    category: 'natural',
    cssClass: 'filter-normal',
    filterStyle: { filter: 'none' },
    overlayEffect: 'none',
    description: 'Clean untouched natural look',
    color: '#a3a3a3'
  },
  {
    id: 'clarendon',
    name: 'Clarendon',
    category: 'natural',
    cssClass: 'filter-clarendon',
    filterStyle: { filter: 'contrast(1.2) saturate(1.25) brightness(1.05)' },
    overlayEffect: 'none',
    description: 'Enhanced shadows and vibrant highlights',
    color: '#38bdf8'
  },
  {
    id: 'vintage-vhs',
    name: '90s VHS',
    category: 'vintage',
    cssClass: 'filter-vintage-vhs',
    filterStyle: { filter: 'contrast(1.15) brightness(0.95) saturate(1.3) sepia(0.2)' },
    overlayEffect: 'scanlines',
    description: 'Nostalgic analog camcorder with scanlines',
    color: '#f97316'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    category: 'cyber',
    cssClass: 'filter-cyberpunk',
    filterStyle: { filter: 'hue-rotate(190deg) contrast(1.4) saturate(1.6) brightness(1.1)' },
    overlayEffect: 'chromatic',
    description: 'Electric neon tones and deep synth contrast',
    color: '#ec4899'
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    category: 'cinematic',
    cssClass: 'filter-golden-hour',
    filterStyle: { filter: 'sepia(0.35) saturate(1.45) contrast(1.1) brightness(1.05) hue-rotate(-15deg)' },
    overlayEffect: 'vignette',
    description: 'Warm sunset amber illumination',
    color: '#eab308'
  },
  {
    id: 'noir-cinema',
    name: 'Noir 1940',
    category: 'cinematic',
    cssClass: 'filter-noir-cinema',
    filterStyle: { filter: 'grayscale(1) contrast(1.6) brightness(0.85)' },
    overlayEffect: 'grain',
    description: 'Classic high-contrast silver screen black & white',
    color: '#737373'
  },
  {
    id: 'glitch',
    name: 'Glitch FX',
    category: 'cyber',
    cssClass: 'filter-glitch',
    filterStyle: { filter: 'contrast(1.5) saturate(2) hue-rotate(90deg)' },
    overlayEffect: 'chromatic',
    description: 'Psychedelic digital signal breakdown',
    color: '#8b5cf6'
  },
  {
    id: 'warm-pastel',
    name: 'Tokyo Pastel',
    category: 'moody',
    cssClass: 'filter-warm-pastel',
    filterStyle: { filter: 'brightness(1.1) saturate(1.2) contrast(0.9) sepia(0.15)' },
    overlayEffect: 'none',
    description: 'Dreamy soft pastel aesthetic',
    color: '#fb7185'
  },
  {
    id: 'duotone-rose',
    name: 'Rose Duotone',
    category: 'moody',
    cssClass: 'filter-duotone-rose',
    filterStyle: { filter: 'grayscale(0.8) sepia(0.4) saturate(2.5) hue-rotate(290deg) contrast(1.2)' },
    overlayEffect: 'vignette',
    description: 'Magenta and ultraviolet duotone wash',
    color: '#d946ef'
  },
  {
    id: 'emerald-dream',
    name: 'Emerald Cinema',
    category: 'cinematic',
    cssClass: 'filter-emerald-dream',
    filterStyle: { filter: 'hue-rotate(60deg) saturate(1.4) contrast(1.15)' },
    overlayEffect: 'none',
    description: 'Lush teal and forest cinematic gradient',
    color: '#10b981'
  },
  {
    id: 'faded-film',
    name: 'Portra 400',
    category: 'vintage',
    cssClass: 'filter-faded-film',
    filterStyle: { filter: 'contrast(0.85) brightness(1.15) saturate(0.8) sepia(0.18)' },
    overlayEffect: 'grain',
    description: 'Faded 35mm matte film simulation',
    color: '#d97706'
  },
  {
    id: 'midnight-blue',
    name: 'Midnight',
    category: 'moody',
    cssClass: 'filter-midnight-blue',
    filterStyle: { filter: 'contrast(1.3) brightness(0.8) saturate(1.5) hue-rotate(150deg)' },
    overlayEffect: 'vignette',
    description: 'Moody deep sapphire evening hue',
    color: '#3b82f6'
  }
];

export const MUSIC_TRACKS: MusicTrack[] = [
  { id: 'm1', title: 'Midnight City Glow', artist: 'Zevto Synth', coverArt: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80' },
  { id: 'm2', title: 'Sunset Boulevard', artist: 'Aura Waves', coverArt: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&auto=format&fit=crop&q=80' },
  { id: 'm3', title: 'Cyber Drift 2088', artist: 'Neon Pulse', coverArt: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80' },
  { id: 'm4', title: 'Aesthetic Lo-Fi Rain', artist: 'Chillhop Lab', coverArt: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=150&auto=format&fit=crop&q=80' },
  { id: 'm5', title: 'Golden Horizon', artist: 'Solaris', coverArt: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=150&auto=format&fit=crop&q=80' }
];

export const CURRENT_USER: User = {
  id: 'user_me',
  username: 'alex_visuals',
  displayName: 'Alex Rivers',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  bio: 'Visual Creator & Cinematographer 🎬 | Exploring colors and retro video filters ✨ | Tokyo / LA',
  website: 'zevto.me/alexrivers',
  verified: true,
  followersCount: 14200,
  followingCount: 382,
  postsCount: 24,
  isFollowing: false,
  isOnline: true,
  lastActive: 'Active now'
};

export const MOCK_USERS: User[] = [
  {
    id: 'user_1',
    username: 'elena_cinematics',
    displayName: 'Elena Vance',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    bio: 'Director of Photography 🎥 | 35mm film obsessed | Sony FX3',
    website: 'elenavance.films',
    verified: true,
    followersCount: 89400,
    followingCount: 420,
    postsCount: 156,
    isFollowing: true,
    isOnline: true,
    lastActive: 'Active now'
  },
  {
    id: 'user_2',
    username: 'kai_neon_art',
    displayName: 'Kai Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    bio: 'Cyberpunk Aesthetic & 3D Motion ⚡️ | Building virtual worlds on Zevto',
    website: 'kaichen.design',
    verified: true,
    followersCount: 45200,
    followingCount: 215,
    postsCount: 89,
    isFollowing: true,
    isOnline: true,
    lastActive: 'Active now'
  },
  {
    id: 'user_3',
    username: 'maya_travels',
    displayName: 'Maya Lin',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    bio: 'Chasing golden hours across 40+ countries 🌅 | Travel stories & presets',
    website: 'mayalin.travel',
    verified: false,
    followersCount: 31800,
    followingCount: 650,
    postsCount: 210,
    isFollowing: false,
    isOnline: false,
    lastActive: 'Active 14m ago'
  },
  {
    id: 'user_4',
    username: 'sam_soundbeats',
    displayName: 'Sam Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    bio: 'Music Producer & Synth Wave creator 🎹 | DMs open for collab',
    verified: false,
    followersCount: 18900,
    followingCount: 412,
    postsCount: 64,
    isFollowing: false,
    isOnline: true,
    lastActive: 'Active now'
  },
  {
    id: 'user_5',
    username: 'chloe_fashion',
    displayName: 'Chloe Dubois',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&auto=format&fit=crop&q=80',
    bio: 'Parisian street style & editorial moods 🍸 | Vintage fashion archives',
    website: 'chloedubois.style',
    verified: true,
    followersCount: 112000,
    followingCount: 300,
    postsCount: 340,
    isFollowing: true,
    isOnline: false,
    lastActive: 'Active 2h ago'
  }
];

export const INITIAL_STORIES: Story[] = [
  {
    id: 'story_me',
    user: CURRENT_USER,
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1080&auto=format&fit=crop&q=80',
    filterId: 'golden-hour',
    caption: 'Sunset vibes in the studio! 🌇',
    createdAt: '1h ago',
    expiresAt: '23h',
    viewed: false,
    musicTrack: MUSIC_TRACKS[1]
  },
  {
    id: 'story_1',
    user: MOCK_USERS[0],
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1080&auto=format&fit=crop&q=80',
    filterId: 'vintage-vhs',
    caption: 'Testing the 90s VHS filter on modern lenses 📼',
    createdAt: '2h ago',
    expiresAt: '22h',
    viewed: false,
    musicTrack: MUSIC_TRACKS[0]
  },
  {
    id: 'story_2',
    user: MOCK_USERS[1],
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1080&auto=format&fit=crop&q=80',
    filterId: 'cyberpunk',
    caption: 'Late night neon drift through Shibuya ⚡️',
    createdAt: '3h ago',
    expiresAt: '21h',
    viewed: false,
    musicTrack: MUSIC_TRACKS[2]
  },
  {
    id: 'story_3',
    user: MOCK_USERS[2],
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1080&auto=format&fit=crop&q=80',
    filterId: 'warm-pastel',
    caption: 'Morning mist at the Mediterranean coast 🌊',
    createdAt: '5h ago',
    expiresAt: '19h',
    viewed: false,
    musicTrack: MUSIC_TRACKS[4]
  },
  {
    id: 'story_4',
    user: MOCK_USERS[4],
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1080&auto=format&fit=crop&q=80',
    filterId: 'noir-cinema',
    caption: 'Backstage at Paris Fashion Week 🖤',
    createdAt: '6h ago',
    expiresAt: '18h',
    viewed: false,
    musicTrack: MUSIC_TRACKS[3]
  }
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post_1',
    user: MOCK_USERS[0],
    mediaType: 'video',
    mediaUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    filterId: 'vintage-vhs',
    caption: 'Shot on 35mm anamorphic glass with the new Zevto 90s VHS video filter. Notice the subtle color bleed and nostalgic scanlines! What do you guys think? 📼🎬✨ #cinematography #videofilters #vhs #zevto #analog',
    tags: ['cinematography', 'videofilters', 'vhs', 'zevto', 'analog'],
    location: 'Los Angeles, California',
    musicTrack: MUSIC_TRACKS[0],
    likesCount: 1428,
    isLiked: false,
    isSaved: false,
    commentsCount: 38,
    comments: [
      {
        id: 'c1',
        postId: 'post_1',
        user: MOCK_USERS[1],
        text: 'The texture on this grade is insane! Love how the highlights bloom 🔥',
        createdAt: '1h ago',
        likesCount: 12,
        isLiked: false
      },
      {
        id: 'c2',
        postId: 'post_1',
        user: CURRENT_USER,
        text: 'Insane visual work Elena! Did you record this with live camera filter?',
        createdAt: '45m ago',
        likesCount: 4,
        isLiked: true
      }
    ],
    createdAt: '2 hours ago'
  },
  {
    id: 'post_2',
    user: MOCK_USERS[1],
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1080&auto=format&fit=crop&q=80',
    filterId: 'cyberpunk',
    caption: 'Neon rain in the matrix. Dialed in the Cyberpunk filter in Zevto Studio to get those deep magenta shadows and electric blues ⚡️👾 #cyberpunk #neon #nightphotography #tokyo #colorgrading',
    tags: ['cyberpunk', 'neon', 'nightphotography', 'tokyo'],
    location: 'Shinjuku, Tokyo',
    musicTrack: MUSIC_TRACKS[2],
    likesCount: 2840,
    isLiked: true,
    isSaved: true,
    commentsCount: 76,
    comments: [
      {
        id: 'c3',
        postId: 'post_2',
        user: MOCK_USERS[4],
        text: 'The color contrast is unreal Kai! ✨',
        createdAt: '3h ago',
        likesCount: 19,
        isLiked: false
      }
    ],
    createdAt: '4 hours ago'
  },
  {
    id: 'post_3',
    user: MOCK_USERS[4],
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1080&auto=format&fit=crop&q=80',
    filterId: 'noir-cinema',
    caption: 'Monochrome silhouettes and afternoon espresso in Le Marais. Noir filter gives that timeless high-contrast silver halide feel ☕️🖤 #parisfashion #vintage #noir #monochrome #lifestyle',
    tags: ['parisfashion', 'vintage', 'noir', 'monochrome'],
    location: 'Paris, France',
    likesCount: 3910,
    isLiked: false,
    isSaved: false,
    commentsCount: 92,
    comments: [],
    createdAt: '6 hours ago'
  },
  {
    id: 'post_4',
    user: MOCK_USERS[2],
    mediaType: 'video',
    mediaUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    filterId: 'golden-hour',
    caption: 'Dusk over the Amalfi cliffs. Live filter applied while recording on Zevto camera. Golden hour never has to end 🌅💛 #travelreels #amalfi #italy #goldenhour #wanderlust',
    tags: ['travelreels', 'amalfi', 'italy', 'goldenhour'],
    location: 'Amalfi Coast, Italy',
    musicTrack: MUSIC_TRACKS[1],
    likesCount: 5120,
    isLiked: false,
    isSaved: true,
    commentsCount: 114,
    comments: [],
    createdAt: '1 day ago'
  },
  {
    id: 'post_5',
    user: CURRENT_USER,
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1080&auto=format&fit=crop&q=80',
    filterId: 'duotone-rose',
    caption: 'Late night soundstage test with the Duotone Rose preset. Loving the new Zevto update! 🔮🎶 #audiovisual #creative #duotone #rose #stage',
    tags: ['audiovisual', 'creative', 'duotone', 'rose'],
    location: 'Sound City Studios, LA',
    musicTrack: MUSIC_TRACKS[0],
    likesCount: 842,
    isLiked: true,
    isSaved: false,
    commentsCount: 21,
    comments: [],
    createdAt: '2 days ago'
  }
];

export const INITIAL_REELS: Reel[] = [
  {
    id: 'reel_1',
    user: MOCK_USERS[0],
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    filterId: 'vintage-vhs',
    caption: 'Testing 90s VHS Camcorder filter live on set! Check the distortion & audio sync 📼🔥',
    musicTrack: MUSIC_TRACKS[0],
    likesCount: 18400,
    commentsCount: 312,
    sharesCount: 1200,
    isLiked: false,
    isSaved: false,
    comments: [
      {
        id: 'rc1',
        postId: 'reel_1',
        user: MOCK_USERS[1],
        text: 'This video filter is everything! How do you get that warm VHS scanline?',
        createdAt: '2h ago',
        likesCount: 45
      }
    ]
  },
  {
    id: 'reel_2',
    user: MOCK_USERS[1],
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&auto=format&fit=crop&q=80',
    filterId: 'cyberpunk',
    caption: 'Cyberpunk 2077 neon vibes captured with Zevto real-time filter studio ⚡️🏙️',
    musicTrack: MUSIC_TRACKS[2],
    likesCount: 29500,
    commentsCount: 540,
    sharesCount: 3400,
    isLiked: true,
    isSaved: true,
    comments: []
  },
  {
    id: 'reel_3',
    user: MOCK_USERS[2],
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    filterId: 'golden-hour',
    caption: 'The most breathtaking sunset in Santorini with Golden Hour filter ✨🌅',
    musicTrack: MUSIC_TRACKS[1],
    likesCount: 42100,
    commentsCount: 890,
    sharesCount: 5100,
    isLiked: false,
    isSaved: false,
    comments: []
  },
  {
    id: 'reel_4',
    user: MOCK_USERS[4],
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80',
    filterId: 'glitch',
    caption: 'Glitch FX visual runway motion ⚡️ Paris underground art showcase',
    musicTrack: MUSIC_TRACKS[3],
    likesCount: 15300,
    commentsCount: 210,
    sharesCount: 840,
    isLiked: false,
    isSaved: false,
    comments: []
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_1',
    participants: [CURRENT_USER, MOCK_USERS[0]],
    unreadCount: 1,
    lastMessage: {
      id: 'm_1_3',
      senderId: 'user_1',
      receiverId: 'user_me',
      text: 'Have you tried the new 90s VHS video filter in the Zevto Studio? The scanlines look so authentic!',
      timestamp: '10:42 AM',
      read: false
    },
    messages: [
      {
        id: 'm_1_1',
        senderId: 'user_me',
        receiverId: 'user_1',
        text: 'Hey Elena! Loved your recent video reel on the anamorphic lens test.',
        timestamp: '10:30 AM',
        read: true,
        readAt: 'Seen at 10:32 AM'
      },
      {
        id: 'm_1_2',
        senderId: 'user_1',
        receiverId: 'user_me',
        text: 'Thanks Alex! Appreciate the feedback. I recorded the whole thing using the live video filters.',
        timestamp: '10:35 AM',
        read: true,
        readAt: 'Seen at 10:36 AM'
      },
      {
        id: 'm_1_3',
        senderId: 'user_1',
        receiverId: 'user_me',
        text: 'Have you tried the new 90s VHS video filter in the Zevto Studio? The scanlines look so authentic!',
        timestamp: '10:42 AM',
        read: false
      }
    ]
  },
  {
    id: 'conv_2',
    participants: [CURRENT_USER, MOCK_USERS[1]],
    unreadCount: 0,
    lastMessage: {
      id: 'm_2_2',
      senderId: 'user_me',
      receiverId: 'user_2',
      text: 'Sending you the Cyberpunk color preset settings in a minute 🚀',
      timestamp: 'Yesterday',
      read: true,
      readAt: 'Seen at 11:15 PM'
    },
    messages: [
      {
        id: 'm_2_1',
        senderId: 'user_2',
        receiverId: 'user_me',
        text: 'Yo Alex, let’s do a collaborative live reel this weekend with neon visuals!',
        timestamp: 'Yesterday',
        read: true,
        readAt: 'Seen at 11:10 PM'
      },
      {
        id: 'm_2_2',
        senderId: 'user_me',
        receiverId: 'user_2',
        text: 'Sending you the Cyberpunk color preset settings in a minute 🚀',
        timestamp: 'Yesterday',
        read: true,
        readAt: 'Seen at 11:15 PM'
      }
    ]
  },
  {
    id: 'conv_3',
    participants: [CURRENT_USER, MOCK_USERS[3]],
    unreadCount: 0,
    lastMessage: {
      id: 'm_3_1',
      senderId: 'user_4',
      receiverId: 'user_me',
      text: 'Just dropped a new synthwave audio track for your video filters! Feel free to use it in your posts 🎵',
      timestamp: 'Aug 28',
      read: true,
      readAt: 'Seen at Aug 28, 4:20 PM'
    },
    messages: [
      {
        id: 'm_3_1',
        senderId: 'user_4',
        receiverId: 'user_me',
        text: 'Just dropped a new synthwave audio track for your video filters! Feel free to use it in your posts 🎵',
        timestamp: 'Aug 28',
        read: true,
        readAt: 'Seen at Aug 28, 4:20 PM'
      }
    ]
  },
  {
    id: 'conv_4',
    participants: [CURRENT_USER, MOCK_USERS[4]],
    unreadCount: 0,
    lastMessage: {
      id: 'm_4_1',
      senderId: 'user_5',
      receiverId: 'user_me',
      text: 'Loved your Noir cinema photos from the studio shoot! 🖤',
      timestamp: 'Aug 25',
      read: true,
      readAt: 'Seen at Aug 25, 2:10 PM'
    },
    messages: [
      {
        id: 'm_4_1',
        senderId: 'user_5',
        receiverId: 'user_me',
        text: 'Loved your Noir cinema photos from the studio shoot! 🖤',
        timestamp: 'Aug 25',
        read: true,
        readAt: 'Seen at Aug 25, 2:10 PM'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    type: 'like',
    user: MOCK_USERS[0],
    targetPostId: 'post_5',
    targetMediaUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80',
    text: 'liked your post with Duotone Rose filter.',
    createdAt: '15m ago',
    read: false
  },
  {
    id: 'n2',
    type: 'comment',
    user: MOCK_USERS[1],
    targetPostId: 'post_1',
    text: 'commented: "The texture on this grade is insane! 🔥"',
    createdAt: '1h ago',
    read: false
  },
  {
    id: 'n3',
    type: 'follow',
    user: MOCK_USERS[2],
    text: 'started following you.',
    createdAt: '3h ago',
    read: true
  },
  {
    id: 'n4',
    type: 'story_reply',
    user: MOCK_USERS[4],
    text: 'replied to your story: "Obsessed with these colors! ✨"',
    createdAt: '5h ago',
    read: true
  }
];

export const EXPLORE_POSTS = [
  { id: 'exp_1', type: 'video', url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80', filter: 'vintage-vhs', likes: 14200, comments: 240, category: 'Reels' },
  { id: 'exp_2', type: 'image', url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80', filter: 'cyberpunk', likes: 8900, comments: 130, category: 'Aesthetic' },
  { id: 'exp_3', type: 'image', url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&auto=format&fit=crop&q=80', filter: 'noir-cinema', likes: 21300, comments: 480, category: 'Film' },
  { id: 'exp_4', type: 'video', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80', filter: 'golden-hour', likes: 34100, comments: 620, category: 'Travel' },
  { id: 'exp_5', type: 'image', url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=80', filter: 'glitch', likes: 6400, comments: 95, category: 'Fashion' },
  { id: 'exp_6', type: 'image', url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80', filter: 'duotone-rose', likes: 11800, comments: 190, category: 'Art' },
  { id: 'exp_7', type: 'image', url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=600&auto=format&fit=crop&q=80', filter: 'cyberpunk', likes: 15400, comments: 310, category: 'Tech' },
  { id: 'exp_8', type: 'video', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80', filter: 'warm-pastel', likes: 9200, comments: 140, category: 'Music' },
  { id: 'exp_9', type: 'image', url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&auto=format&fit=crop&q=80', filter: 'faded-film', likes: 27900, comments: 530, category: 'Fashion' }
];
