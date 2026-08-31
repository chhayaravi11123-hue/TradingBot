import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, Edit, Phone, Video, Info, Image as ImageIcon, 
  Smile, Mic, Send, Heart, Play, Pause, Sparkles, Check, CheckCheck, MoreVertical, X, Eye
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Conversation, User, DirectMessage } from '../types';
import { FILTER_PRESETS } from '../data/mockData';

export const DirectMessaging: React.FC = () => {
  const { 
    conversations, 
    activeConversationId, 
    setActiveConversationId, 
    currentUser, 
    sendMessage, 
    users, 
    startConversationWith,
    markConversationAsRead
  } = useApp();

  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [filterActiveOnly, setFilterActiveOnly] = useState(false);
  const [selectedFilterForUpload, setSelectedFilterForUpload] = useState('normal');
  const [showFilterPickerForUpload, setShowFilterPickerForUpload] = useState(false);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [voiceSeconds, setVoiceSeconds] = useState(0);
  const [callNotice, setCallNotice] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Default to first conversation if none active
  useEffect(() => {
    if (!activeConversationId && conversations.length > 0) {
      setActiveConversationId(conversations[0].id);
    }
  }, [conversations, activeConversationId, setActiveConversationId]);

  // Mark active conversation as read when selected or received new messages
  useEffect(() => {
    if (activeConversationId) {
      const activeConv = conversations.find(c => c.id === activeConversationId);
      if (activeConv && (activeConv.unreadCount > 0 || activeConv.messages.some(m => m.receiverId === currentUser.id && !m.read))) {
        markConversationAsRead(activeConversationId);
      }
    }
  }, [activeConversationId, conversations, currentUser.id, markConversationAsRead]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversationId, conversations]);

  const activeConversation = conversations.find(c => c.id === activeConversationId) || conversations[0];
  const otherUser = activeConversation 
    ? activeConversation.participants.find(p => p.id !== currentUser.id) || users[0]
    : users[0];

  const onlineUsers = users.filter(u => u.id !== currentUser.id && u.isOnline);

  const filteredConversations = conversations.filter(conv => {
    const partner = conv.participants.find(p => p.id !== currentUser.id);
    const matchesSearch = partner?.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          partner?.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesOnlineFilter = !filterActiveOnly || partner?.isOnline;
    return matchesSearch && matchesOnlineFilter;
  });

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!messageText.trim() || !activeConversation) return;

    sendMessage(activeConversation.id, messageText.trim());
    setMessageText('');
  };

  const handleSendQuickMedia = (imageUrl: string, filterId: string) => {
    if (!activeConversation) return;
    sendMessage(
      activeConversation.id, 
      undefined, 
      imageUrl, 
      'image', 
      filterId
    );
    setShowFilterPickerForUpload(false);
  };

  // Voice note timer
  useEffect(() => {
    let interval: number;
    if (isRecordingVoice) {
      interval = window.setInterval(() => setVoiceSeconds(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRecordingVoice]);

  const handleSendVoiceNote = () => {
    if (!activeConversation) return;
    sendMessage(
      activeConversation.id,
      `🎤 Voice note (0:${voiceSeconds < 10 ? '0' : ''}${voiceSeconds})`
    );
    setIsRecordingVoice(false);
    setVoiceSeconds(0);
  };

  const triggerCallSimulation = (type: 'video' | 'voice') => {
    setCallNotice(`${type === 'video' ? '📹 Video Calling' : '📞 Voice Calling'} ${otherUser.displayName}...`);
    setTimeout(() => {
      setCallNotice(null);
    }, 3000);
  };

  return (
    <div 
      id="direct-messaging-view"
      className="w-full max-w-6xl mx-auto h-[calc(100vh-4rem)] p-2 sm:p-4 flex gap-4"
    >
      {/* Left Sidebar: Conversations List (Hidden on mobile if in chat) */}
      <div className={`w-full md:w-80 lg:w-96 bg-neutral-900/50 backdrop-blur-xl border border-neutral-800/80 rounded-3xl flex flex-col overflow-hidden ${
        activeConversationId ? 'hidden md:flex' : 'flex'
      }`}>
        {/* Header */}
        <div className="p-4 border-b border-neutral-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-brand font-bold text-base text-white">
              {currentUser.username}
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-800/40">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {onlineUsers.length} Online
            </span>
          </div>
          <button
            onClick={() => setShowNewChatModal(true)}
            className="p-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors"
            title="New Direct Message"
          >
            <Edit className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Active Filter Tabs */}
        <div className="p-3 border-b border-neutral-800/80 space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search direct messages..."
              className="w-full bg-neutral-950/80 border border-neutral-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-rose-500/50"
            />
          </div>

          <div className="flex items-center gap-1 bg-neutral-950/60 p-1 rounded-xl border border-neutral-800/60">
            <button
              onClick={() => setFilterActiveOnly(false)}
              className={`flex-1 py-1 text-[11px] font-semibold rounded-lg transition-all ${
                !filterActiveOnly 
                  ? 'bg-neutral-800 text-white shadow-sm' 
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              All Messages
            </button>
            <button
              onClick={() => setFilterActiveOnly(true)}
              className={`flex-1 py-1 text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                filterActiveOnly 
                  ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/50 shadow-sm' 
                  : 'text-neutral-400 hover:text-emerald-400'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Active Now ({onlineUsers.length})</span>
            </button>
          </div>
        </div>

        {/* Horizontal Active Creators Quick Rail */}
        <div className="px-3 py-2.5 border-b border-neutral-800/60 overflow-x-auto no-scrollbar flex items-center gap-3">
          <div 
            onClick={() => setShowNewChatModal(true)}
            className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-full border border-dashed border-neutral-700 flex items-center justify-center text-neutral-400 group-hover:border-rose-500 group-hover:text-rose-400 transition-colors">
              <Edit className="w-4 h-4" />
            </div>
            <span className="text-[10px] text-neutral-400 group-hover:text-white">New</span>
          </div>

          {onlineUsers.map(user => (
            <div
              key={user.id}
              onClick={() => {
                const convId = startConversationWith(user);
                setActiveConversationId(convId);
              }}
              className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer group"
            >
              <div className="relative">
                <img 
                  src={user.avatar} 
                  alt={user.username} 
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-emerald-500/80 ring-offset-2 ring-offset-neutral-900 group-hover:scale-105 transition-transform"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-neutral-900 rounded-full" />
              </div>
              <span className="text-[10px] font-medium text-neutral-300 group-hover:text-white max-w-[54px] truncate text-center">
                {user.displayName.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredConversations.length > 0 ? (
            filteredConversations.map((conv) => {
              const partner = conv.participants.find(p => p.id !== currentUser.id) || users[0];
              const isActive = conv.id === activeConversationId;
              const isPartnerOnline = partner.isOnline;

              return (
                <div
                  key={conv.id}
                  onClick={() => setActiveConversationId(conv.id)}
                  className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all ${
                    isActive 
                      ? 'bg-neutral-800/90 text-white shadow-md' 
                      : 'hover:bg-neutral-800/40 text-neutral-300'
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <img 
                      src={partner.avatar} 
                      alt={partner.username}
                      referrerPolicy="no-referrer"
                      className={`w-12 h-12 rounded-full object-cover ring-2 ${
                        isPartnerOnline ? 'ring-emerald-500/50' : 'ring-neutral-700/50'
                      }`} 
                    />
                    {isPartnerOnline ? (
                      <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-neutral-900 rounded-full ring-2 ring-emerald-500/20" />
                    ) : (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-neutral-600 border-2 border-neutral-900 rounded-full" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-semibold text-xs truncate text-neutral-100">
                        {partner.displayName}
                      </span>
                      <span className="text-[10px] text-neutral-500 flex-shrink-0 ml-1">
                        {conv.lastMessage?.timestamp || 'now'}
                      </span>
                    </div>

                    {/* Real-Time Activity Status Line */}
                    <div className="flex items-center gap-1.5 mb-1">
                      {isPartnerOnline ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded-md border border-emerald-800/40">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Active now
                        </span>
                      ) : (
                        <span className="text-[10px] text-neutral-500 font-medium">
                          {partner.lastActive || 'Active recently'}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 min-w-0 flex-1">
                        {conv.lastMessage?.senderId === currentUser.id && (
                          <span className="flex-shrink-0">
                            {conv.lastMessage.read ? (
                              <CheckCheck className="w-3 h-3 text-rose-400 inline" title={conv.lastMessage.readAt || 'Seen'} />
                            ) : (
                              <Check className="w-3 h-3 text-neutral-500 inline" title="Delivered" />
                            )}
                          </span>
                        )}
                        <p className={`text-xs truncate ${conv.unreadCount > 0 ? 'font-bold text-white' : 'text-neutral-400'}`}>
                          {conv.isTyping ? (
                            <span className="text-rose-400 font-semibold animate-pulse">Typing...</span>
                          ) : (
                            conv.lastMessage?.text || 'Sent an attachment'
                          )}
                        </p>
                      </div>
                      {conv.unreadCount > 0 && (
                        <span className="w-2 h-2 bg-rose-500 rounded-full flex-shrink-0 ml-1.5" />
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-xs text-neutral-500">
              No direct messages matching criteria
            </div>
          )}
        </div>
      </div>

      {/* Right Area: Active Chat Viewport */}
      {activeConversation ? (
        <div className={`flex-1 bg-neutral-900/50 backdrop-blur-xl border border-neutral-800/80 rounded-3xl flex flex-col overflow-hidden ${
          !activeConversationId ? 'hidden md:flex' : 'flex'
        }`}>
          {/* Active Chat Header */}
          <div className="px-5 py-3.5 border-b border-neutral-800/80 flex items-center justify-between bg-neutral-950/40">
            <div className="flex items-center gap-3">
              {/* Back button on mobile */}
              <button 
                onClick={() => setActiveConversationId(null)}
                className="md:hidden p-1.5 rounded-lg text-neutral-400 hover:text-white"
              >
                ✕
              </button>
              <div className="relative">
                <img 
                  src={otherUser.avatar} 
                  alt={otherUser.username}
                  referrerPolicy="no-referrer"
                  className={`w-10 h-10 rounded-full object-cover ring-2 ${
                    otherUser.isOnline ? 'ring-emerald-500/60' : 'ring-neutral-700'
                  }`} 
                />
                {otherUser.isOnline ? (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-neutral-950 rounded-full" />
                ) : (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-neutral-600 border-2 border-neutral-950 rounded-full" />
                )}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs text-white">
                    {otherUser.displayName}
                  </span>
                  {otherUser.verified && (
                    <span className="text-[9px] bg-blue-500 text-white rounded-full px-1">✓</span>
                  )}
                </div>
                
                {/* Header Real-Time Activity Status Badge */}
                <div className="flex items-center gap-1.5 mt-0.5">
                  {otherUser.isOnline ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Active now
                    </span>
                  ) : (
                    <span className="text-[10px] text-neutral-400">
                      {otherUser.lastActive || 'Active recently'}
                    </span>
                  )}
                  <span className="text-[10px] text-neutral-600">•</span>
                  <span className="text-[10px] text-neutral-400">@{otherUser.username}</span>
                </div>
              </div>
            </div>

            {/* Quick Action Icons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => triggerCallSimulation('voice')}
                className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                title="Voice Call"
              >
                <Phone className="w-4 h-4" />
              </button>
              <button
                onClick={() => triggerCallSimulation('video')}
                className="p-2 rounded-xl text-neutral-400 hover:text-rose-400 hover:bg-neutral-800 transition-colors"
                title="Video Call"
              >
                <Video className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Call notice toast */}
          {callNotice && (
            <div className="bg-rose-500 text-white text-xs font-semibold py-1.5 px-4 text-center animate-pulse">
              {callNotice}
            </div>
          )}

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {/* Top user intro banner */}
            <div className="flex flex-col items-center py-6 text-center">
              <img 
                src={otherUser.avatar} 
                alt={otherUser.username}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover ring-4 ring-rose-500/30 mb-2" 
              />
              <h3 className="font-bold text-sm text-white">{otherUser.displayName}</h3>
              <p className="text-xs text-neutral-400">@{otherUser.username} • Zevto Creator</p>
              <p className="text-[11px] text-neutral-500 max-w-xs mt-1">{otherUser.bio}</p>
            </div>

            {/* Messages */}
            {activeConversation.messages.map((msg) => {
              const isMine = msg.senderId === currentUser.id;
              const filterPreset = FILTER_PRESETS.find(f => f.id === msg.filterId);

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                >
                  <div className={`max-w-[75%] rounded-2xl p-3 shadow-md ${
                    isMine 
                      ? 'bg-gradient-to-r from-rose-500 to-purple-600 text-white rounded-br-none' 
                      : 'bg-neutral-800 text-neutral-100 rounded-bl-none border border-neutral-700/50'
                  }`}>
                    {/* Media Attachment if present */}
                    {msg.mediaUrl && (
                      <div className="relative rounded-xl overflow-hidden mb-2 max-w-xs aspect-square bg-black">
                        <img 
                          src={msg.mediaUrl} 
                          alt="Attachment"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${filterPreset?.cssClass || ''}`}
                        />
                        {filterPreset && filterPreset.id !== 'normal' && (
                          <span className="absolute bottom-2 left-2 text-[9px] font-bold bg-black/70 text-rose-300 px-2 py-0.5 rounded-full backdrop-blur-md">
                            ✨ {filterPreset.name}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Text */}
                    {msg.text && (
                      <p className="text-xs leading-relaxed break-words">
                        {msg.text}
                      </p>
                    )}
                  </div>

                  {/* Timestamp & Read Receipt Status */}
                  <div className="flex items-center gap-1.5 mt-1 px-1 text-[10px] text-neutral-500">
                    <span>{msg.timestamp}</span>
                    {isMine && (
                      <div className="flex items-center gap-1">
                        {msg.read ? (
                          <div className="flex items-center gap-1 text-rose-300/90 font-medium">
                            <CheckCheck className="w-3.5 h-3.5 text-rose-400" />
                            <span>{msg.readAt || 'Seen'}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-neutral-500">
                            <Check className="w-3.5 h-3.5 text-neutral-500" />
                            <span>Delivered</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {activeConversation.isTyping && (
              <div className="flex items-center gap-2 p-2 bg-neutral-800/70 rounded-2xl w-fit text-xs text-neutral-300">
                <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                <span className="text-[11px] ml-1">{otherUser.displayName} is typing...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Photo Filter Attachment Drawer */}
          {showFilterPickerForUpload && (
            <div className="p-3 bg-neutral-950 border-t border-neutral-800 flex flex-col gap-2 animate-in slide-in-from-bottom">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Send Filtered Snapshot
                </span>
                <button 
                  onClick={() => setShowFilterPickerForUpload(false)}
                  className="text-xs text-neutral-500 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                {FILTER_PRESETS.slice(0, 6).map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => handleSendQuickMedia(
                      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
                      filter.id
                    )}
                    className="flex flex-col items-center gap-1 p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex-shrink-0"
                  >
                    <div 
                      className="w-8 h-8 rounded-full border border-white/20"
                      style={{ backgroundColor: filter.color }}
                    />
                    <span className="text-[10px] text-neutral-300 font-semibold">{filter.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message Input Controls */}
          <div className="p-3 sm:p-4 border-t border-neutral-800/80 bg-neutral-950/60">
            {isRecordingVoice ? (
              <div className="flex items-center justify-between bg-neutral-900 p-2.5 rounded-2xl border border-rose-500/40 animate-pulse">
                <div className="flex items-center gap-2 text-rose-400 text-xs font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                  <span>Recording Voice Note... {voiceSeconds}s</span>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      setIsRecordingVoice(false);
                      setVoiceSeconds(0);
                    }}
                    className="text-xs text-neutral-400 hover:text-white px-2 py-1"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSendVoiceNote}
                    className="px-3 py-1 rounded-xl bg-rose-500 text-white font-bold text-xs shadow-md"
                  >
                    Send Note
                  </button>
                </div>
              </div>
            ) : (
              <form 
                onSubmit={handleSendMessage}
                className="flex items-center gap-2"
              >
                {/* Photo filter attachment button */}
                <button
                  type="button"
                  onClick={() => setShowFilterPickerForUpload(!showFilterPickerForUpload)}
                  className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-rose-400 border border-neutral-800 transition-colors"
                  title="Attach filtered photo"
                >
                  <ImageIcon className="w-4 h-4" />
                </button>

                {/* Voice note mic */}
                <button
                  type="button"
                  onClick={() => setIsRecordingVoice(true)}
                  className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-rose-400 border border-neutral-800 transition-colors"
                  title="Record voice note"
                >
                  <Mic className="w-4 h-4" />
                </button>

                {/* Text input */}
                <input 
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Message..."
                  className="flex-1 bg-neutral-950/80 border border-neutral-800 focus:border-rose-500/50 rounded-2xl px-4 py-2.5 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none"
                />

                {/* Quick heart send or send button */}
                {messageText.trim() ? (
                  <button
                    type="submit"
                    className="p-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white shadow-md transition-all active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (!activeConversation) return;
                      sendMessage(activeConversation.id, '❤️');
                    }}
                    className="p-2 rounded-xl text-rose-500 hover:scale-110 active:scale-90 transition-all"
                  >
                    <Heart className="w-5 h-5 fill-rose-500" />
                  </button>
                )}
              </form>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 hidden md:flex flex-col items-center justify-center bg-neutral-900/30 rounded-3xl border border-neutral-800 p-8 text-center">
          <Sparkles className="w-12 h-12 text-rose-500 mb-3" />
          <h3 className="font-bold text-lg text-white">Your Direct Messages</h3>
          <p className="text-xs text-neutral-400 max-w-sm mt-1">
            Send private photos, filtered clips, voice notes, and chat with creators on Zevto.
          </p>
          <button
            onClick={() => setShowNewChatModal(true)}
            className="mt-4 px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold shadow-md"
          >
            Send Message
          </button>
        </div>
      )}

      {/* New Chat Modal */}
      {showNewChatModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-3xl p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <div>
                <h3 className="font-bold text-sm text-white">New Message</h3>
                <p className="text-[11px] text-neutral-400">Choose a creator to start a conversation</p>
              </div>
              <button 
                onClick={() => setShowNewChatModal(false)}
                className="text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800"
              >
                ✕
              </button>
            </div>
            <div className="py-3">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                  Creators ({users.filter(u => u.id !== currentUser.id).length})
                </span>
                <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {onlineUsers.length} active now
                </span>
              </div>
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {users.filter(u => u.id !== currentUser.id).map(user => (
                  <div
                    key={user.id}
                    onClick={() => {
                      const convId = startConversationWith(user);
                      setActiveConversationId(convId);
                      setShowNewChatModal(false);
                    }}
                    className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-neutral-800/80 cursor-pointer transition-colors border border-transparent hover:border-neutral-700/60"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img 
                          src={user.avatar} 
                          alt={user.username}
                          referrerPolicy="no-referrer"
                          className={`w-10 h-10 rounded-full object-cover ring-2 ${
                            user.isOnline ? 'ring-emerald-500/50' : 'ring-neutral-700/50'
                          }`}
                        />
                        {user.isOnline ? (
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-neutral-900 rounded-full" />
                        ) : (
                          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-neutral-600 border-2 border-neutral-900 rounded-full" />
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white flex items-center gap-1">
                          {user.displayName}
                          {user.verified && (
                            <span className="text-[9px] bg-blue-500 text-white rounded-full px-1">✓</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] text-neutral-400">@{user.username}</span>
                          <span className="text-neutral-600 text-[10px]">•</span>
                          {user.isOnline ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Active now
                            </span>
                          ) : (
                            <span className="text-[10px] text-neutral-500">
                              {user.lastActive || 'Offline'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button className="text-xs font-bold px-3 py-1.5 rounded-xl bg-neutral-800 hover:bg-rose-500 hover:text-white text-rose-400 transition-colors">
                      Chat
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
