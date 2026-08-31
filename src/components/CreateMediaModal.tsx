import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Camera, Video, Upload, Sparkles, Sliders, Music2, MapPin, 
  Tag, Check, RefreshCw, Play, Pause, Film, Layers, Palette, Wand2, Volume2, VolumeX
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { FILTER_PRESETS, MUSIC_TRACKS } from '../data/mockData';
import { FilterPreset, MusicTrack } from '../types';

export const CreateMediaModal: React.FC = () => {
  const { 
    isCreateModalOpen, 
    setIsCreateModalOpen, 
    createModalMode, 
    createPost, 
    createStory, 
    createReel 
  } = useApp();

  const [mode, setMode] = useState<'photo' | 'video' | 'story' | 'reel'>('photo');
  const [selectedFilter, setSelectedFilter] = useState<FilterPreset>(FILTER_PRESETS[0]);
  
  // Media source: 'camera' | 'upload' | 'preset'
  const [sourceType, setSourceType] = useState<'camera' | 'upload' | 'preset'>('preset');
  
  // Active media URL or captured blob URL
  const [mediaUrl, setMediaUrl] = useState<string>('https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1080&auto=format&fit=crop&q=80');
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  
  // Camera & Recording refs
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingSeconds, setRecordingSeconds] = useState<number>(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  // Fine-tuning adjustments
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(100);
  const [saturate, setSaturate] = useState<number>(100);
  const [sepia, setSepia] = useState<number>(0);
  const [vignette, setVignette] = useState<boolean>(false);

  // Metadata
  const [caption, setCaption] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [selectedMusic, setSelectedMusic] = useState<MusicTrack | null>(MUSIC_TRACKS[0]);
  const [isGeneratingCaption, setIsGeneratingCaption] = useState<boolean>(false);
  const [aspectRatio, setAspectRatio] = useState<'square' | 'portrait' | 'landscape'>('square');

  // Sample presets for quick testing
  const sampleMediaPresets = [
    { type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', label: 'Cinematic Flare 🎬' },
    { type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', label: 'Amalfi Coast 🌅' },
    { type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', label: 'Cyberpunk Motion ⚡️' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1080&auto=format&fit=crop&q=80', label: 'Neon Portrait 📸' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1080&auto=format&fit=crop&q=80', label: 'Cyber Shibuya 🏙️' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1080&auto=format&fit=crop&q=80', label: 'Golden Beach 🏖️' }
  ];

  useEffect(() => {
    if (isCreateModalOpen) {
      setMode(createModalMode);
      if (createModalMode === 'video' || createModalMode === 'reel') {
        setMediaType('video');
        setMediaUrl(sampleMediaPresets[0].url);
        setSelectedFilter(FILTER_PRESETS[2]); // Default 90s VHS for video!
      } else {
        setMediaType('image');
        setMediaUrl(sampleMediaPresets[3].url);
        setSelectedFilter(FILTER_PRESETS[1]);
      }
    } else {
      stopCamera();
    }
  }, [isCreateModalOpen, createModalMode]);

  // Start live webcam
  const startCamera = async () => {
    try {
      stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
        audio: true
      });
      setCameraStream(stream);
      setIsCameraActive(true);
      setSourceType('camera');
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.warn('Camera access unavailable, falling back to sample feed:', err);
      alert('Camera access was not granted or not available. Using sample media instead!');
      setSourceType('preset');
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setIsCameraActive(false);
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  // Capture photo snapshot from camera
  const captureSnapshot = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 720;
    canvas.height = videoRef.current.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
    setMediaUrl(dataUrl);
    setMediaType('image');
    setSourceType('upload');
    stopCamera();
  };

  // Start / Stop Video Recording with MediaRecorder
  const toggleRecording = () => {
    if (isRecording) {
      // Stop recording
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      setIsRecording(false);
    } else {
      // Start recording
      if (!cameraStream) {
        startCamera();
        return;
      }
      recordedChunksRef.current = [];
      try {
        const recorder = new MediaRecorder(cameraStream, { mimeType: 'video/webm' });
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) {
            recordedChunksRef.current.push(e.data);
          }
        };
        recorder.onstop = () => {
          const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
          const url = URL.createObjectURL(blob);
          setMediaUrl(url);
          setMediaType('video');
          setSourceType('upload');
          stopCamera();
        };
        recorder.start();
        mediaRecorderRef.current = recorder;
        setIsRecording(true);
        setRecordingSeconds(0);
      } catch (e) {
        console.error('Error starting video recorder:', e);
      }
    }
  };

  // Timer for recording duration
  useEffect(() => {
    let interval: number;
    if (isRecording) {
      interval = window.setInterval(() => {
        setRecordingSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Handle local file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const isVid = file.type.startsWith('video');
    setMediaType(isVid ? 'video' : 'image');
    setMediaUrl(url);
    setSourceType('upload');
    stopCamera();
  };

  // AI Aesthetic Caption Generator
  const handleAIGenerateCaption = () => {
    setIsGeneratingCaption(true);
    setTimeout(() => {
      const aestheticCaptions = [
        `Chasing the vintage light with @Zevto ${selectedFilter.name} filter 📼✨ Every frame tells an analog story. #zevto #visuals #aesthetic #cinematic`,
        `Neon frequencies & late night reflections. Dialed in the ${selectedFilter.name} grade ⚡️🌆 #shibuya #nightlife #cyberaesthetic #tokyo`,
        `Golden moments frozen in time 🌅 Captured with Zevto Studio filters. What's your favorite preset? #goldenhour #cinematography #mood`,
        `Monochrome whispers and editorial angles 🖤 Filtered in ${selectedFilter.name}. #portraitmode #filmphotography #editorial #art`
      ];
      const randomCaption = aestheticCaptions[Math.floor(Math.random() * aestheticCaptions.length)];
      setCaption(randomCaption);
      setIsGeneratingCaption(false);
    }, 600);
  };

  // Submit / Publish Post or Reel or Story
  const handlePublish = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    const combinedFilterStyle = `${selectedFilter.cssClass}`;

    if (mode === 'story') {
      createStory({
        mediaType,
        mediaUrl,
        filterId: selectedFilter.id,
        caption: caption.trim() || undefined,
        musicTrack: selectedMusic || undefined
      });
    } else if (mode === 'video' || mode === 'reel') {
      createReel({
        videoUrl: mediaUrl,
        thumbnailUrl: mediaType === 'image' ? mediaUrl : undefined,
        filterId: selectedFilter.id,
        caption: caption.trim() || 'Visual Reel with ' + selectedFilter.name + ' filter 🎬✨',
        musicTrack: selectedMusic || undefined
      });
    } else {
      createPost({
        mediaType,
        mediaUrl,
        filterId: selectedFilter.id,
        caption: caption.trim(),
        location: location.trim() || undefined,
        musicTrack: selectedMusic || undefined,
        aspectRatio
      });
    }

    setIsCreateModalOpen(false);
  };

  if (!isCreateModalOpen) return null;

  // Custom filter style computed from sliders
  const computedFilterString = `
    brightness(${brightness}%) 
    contrast(${contrast}%) 
    saturate(${saturate}%) 
    sepia(${sepia}%)
  `;

  return (
    <div 
      id="create-media-modal"
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
    >
      <div className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[95vh]">
        {/* Modal Top Bar */}
        <div className="px-5 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-rose-500 to-purple-600 flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-stylish font-black text-base brand-stylish-gradient flex items-center gap-1.5">
                <span>Zevto</span>
                <span className="text-neutral-300 font-brand font-medium text-xs">Creative Studio</span>
              </h2>
              <p className="text-[11px] text-neutral-400">
                Photo sharing, live video filters & stories
              </p>
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center bg-neutral-900 p-1 rounded-xl border border-neutral-800 text-xs">
            <button
              onClick={() => {
                setMode('photo');
                setMediaType('image');
              }}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                mode === 'photo' ? 'bg-rose-500 text-white shadow-sm' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Photo
            </button>
            <button
              onClick={() => {
                setMode('video');
                setMediaType('video');
              }}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                mode === 'video' || mode === 'reel' ? 'bg-rose-500 text-white shadow-sm' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Video Reel
            </button>
            <button
              onClick={() => setMode('story')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                mode === 'story' ? 'bg-rose-500 text-white shadow-sm' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Story
            </button>
          </div>

          <button
            id="close-create-modal-btn"
            onClick={() => {
              stopCamera();
              setIsCreateModalOpen(false);
            }}
            className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Main Content (Grid) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          {/* Left Canvas Preview Area (7 Cols) */}
          <div className="lg:col-span-7 bg-black p-4 sm:p-6 flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[460px] border-b lg:border-b-0 lg:border-r border-neutral-800">
            {/* Live Camera Source or Static Media */}
            <div className={`relative w-full max-w-sm sm:max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl bg-neutral-950 flex items-center justify-center border border-neutral-800 ${
              aspectRatio === 'portrait' ? 'aspect-[4/5]' : aspectRatio === 'landscape' ? 'aspect-[16/9]' : 'aspect-square'
            }`}>
              {/* If camera is active */}
              {isCameraActive ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover ${selectedFilter.cssClass}`}
                  style={{ filter: computedFilterString }}
                />
              ) : mediaType === 'video' ? (
                <video
                  src={mediaUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`w-full h-full object-cover ${selectedFilter.cssClass}`}
                  style={{ filter: computedFilterString }}
                />
              ) : (
                <img
                  src={mediaUrl}
                  alt="Preview"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-all ${selectedFilter.cssClass}`}
                  style={{ filter: computedFilterString }}
                />
              )}

              {/* Scanlines overlay effect if VHS */}
              {selectedFilter.overlayEffect === 'scanlines' && (
                <div className="absolute inset-0 vhs-scanlines z-10" />
              )}

              {/* Vignette overlay */}
              {vignette && (
                <div className="absolute inset-0 vignette-overlay z-10" />
              )}

              {/* VHS Camcorder OSD (On Screen Display) Overlay */}
              {selectedFilter.id === 'vintage-vhs' && (
                <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between text-[11px] font-mono text-emerald-400 font-bold tracking-widest pointer-events-none drop-shadow-md">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                    <span>REC ●</span>
                  </div>
                  <span>SP 00:04:12</span>
                  <span>90s VHS</span>
                </div>
              )}

              {/* Recording indicator */}
              {isRecording && (
                <div className="absolute top-4 left-4 z-30 bg-rose-600/90 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                  <span>RECORDING {recordingSeconds}s</span>
                </div>
              )}
            </div>

            {/* Media Source Quick Toolbar */}
            <div className="flex items-center gap-2.5 mt-4 z-20 flex-wrap justify-center">
              {/* Webcam Trigger */}
              <button
                onClick={() => {
                  if (isCameraActive) {
                    stopCamera();
                  } else {
                    startCamera();
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  isCameraActive 
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                    : 'bg-neutral-800 hover:bg-neutral-700 border-neutral-700 text-neutral-300'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{isCameraActive ? 'Camera ON' : 'Use Webcam'}</span>
              </button>

              {/* Snapshot Photo (if camera active) */}
              {isCameraActive && (
                <button
                  onClick={captureSnapshot}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-rose-500 hover:bg-rose-600 text-white shadow-md"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Snap Photo</span>
                </button>
              )}

              {/* Record Video button */}
              {isCameraActive && (
                <button
                  onClick={toggleRecording}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-md ${
                    isRecording 
                      ? 'bg-red-600 text-white animate-pulse' 
                      : 'bg-rose-500/20 border border-rose-500 text-rose-300 hover:bg-rose-500 hover:text-white'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>{isRecording ? 'Stop Recording' : 'Record Clip'}</span>
                </button>
              )}

              {/* Upload Local File */}
              <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 cursor-pointer transition-all">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload File</span>
                <input 
                  type="file" 
                  accept="image/*,video/*"
                  onChange={handleFileUpload} 
                  className="hidden" 
                />
              </label>

              {/* Aspect Ratio Toggle (Square / 4:5 / 16:9) */}
              <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-full px-2 py-1 gap-1 text-[10px] text-neutral-400">
                <button 
                  onClick={() => setAspectRatio('square')}
                  className={`px-1.5 py-0.5 rounded ${aspectRatio === 'square' ? 'bg-neutral-700 text-white' : ''}`}
                >
                  1:1
                </button>
                <button 
                  onClick={() => setAspectRatio('portrait')}
                  className={`px-1.5 py-0.5 rounded ${aspectRatio === 'portrait' ? 'bg-neutral-700 text-white' : ''}`}
                >
                  4:5
                </button>
                <button 
                  onClick={() => setAspectRatio('landscape')}
                  className={`px-1.5 py-0.5 rounded ${aspectRatio === 'landscape' ? 'bg-neutral-700 text-white' : ''}`}
                >
                  16:9
                </button>
              </div>
            </div>

            {/* Quick Sample Presets Row */}
            <div className="w-full flex items-center gap-2 overflow-x-auto no-scrollbar pt-3 mt-1">
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-semibold whitespace-nowrap">
                Demo Clips:
              </span>
              {sampleMediaPresets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    stopCamera();
                    setMediaType(preset.type as 'image' | 'video');
                    setMediaUrl(preset.url);
                    setSourceType('preset');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[11px] text-neutral-300 hover:text-white whitespace-nowrap transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Controls & Filter Selector Panel (5 Cols) */}
          <div className="lg:col-span-5 p-5 flex flex-col gap-5 overflow-y-auto max-h-[550px] lg:max-h-full">
            {/* Filter Presets Carousel */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-rose-400" />
                  Video & Photo Filters ({FILTER_PRESETS.length})
                </h4>
                <span className="text-[11px] font-semibold text-rose-400">
                  {selectedFilter.name}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto p-1 no-scrollbar">
                {FILTER_PRESETS.map((filter) => {
                  const isSelected = selectedFilter.id === filter.id;
                  return (
                    <button
                      key={filter.id}
                      onClick={() => setSelectedFilter(filter)}
                      className={`flex flex-col items-center p-2 rounded-xl border text-center transition-all ${
                        isSelected 
                          ? 'bg-rose-500/10 border-rose-500 text-white ring-1 ring-rose-500 shadow-md' 
                          : 'bg-neutral-800/60 hover:bg-neutral-800 border-neutral-700/60 text-neutral-300'
                      }`}
                    >
                      <div 
                        className="w-8 h-8 rounded-full mb-1.5 border border-white/20 flex items-center justify-center text-[10px] font-bold"
                        style={{ backgroundColor: filter.color }}
                      >
                        {isSelected && <Check className="w-4 h-4 text-white" />}
                      </div>
                      <span className="text-xs font-semibold leading-tight">
                        {filter.name}
                      </span>
                      <span className="text-[9px] text-neutral-400 truncate max-w-[80px]">
                        {filter.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Adjustments Sliders */}
            <div className="bg-neutral-950/70 p-3.5 rounded-2xl border border-neutral-800/80 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-neutral-300 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-rose-400" />
                  Fine Tune Grade
                </span>
                <button
                  onClick={() => {
                    setBrightness(100);
                    setContrast(100);
                    setSaturate(100);
                    setSepia(0);
                    setVignette(false);
                  }}
                  className="text-[10px] text-neutral-500 hover:text-rose-400 transition-colors"
                >
                  Reset
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[11px]">
                <div>
                  <div className="flex justify-between text-neutral-400 mb-1">
                    <span>Brightness</span>
                    <span>{brightness}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="50" 
                    max="150" 
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full accent-rose-500 h-1 bg-neutral-800 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-neutral-400 mb-1">
                    <span>Contrast</span>
                    <span>{contrast}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="50" 
                    max="160" 
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="w-full accent-rose-500 h-1 bg-neutral-800 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-neutral-400 mb-1">
                    <span>Saturation</span>
                    <span>{saturate}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="200" 
                    value={saturate}
                    onChange={(e) => setSaturate(Number(e.target.value))}
                    className="w-full accent-rose-500 h-1 bg-neutral-800 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-neutral-400 mb-1">
                    <span>Warmth (Sepia)</span>
                    <span>{sepia}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={sepia}
                    onChange={(e) => setSepia(Number(e.target.value))}
                    className="w-full accent-rose-500 h-1 bg-neutral-800 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-neutral-800/80">
                <span className="text-[11px] text-neutral-400">Vignette Corner Shade</span>
                <button
                  onClick={() => setVignette(!vignette)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                    vignette ? 'bg-rose-500 text-white' : 'bg-neutral-800 text-neutral-400'
                  }`}
                >
                  {vignette ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Caption & AI Generator */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-neutral-300">
                  Caption & #Tags
                </label>
                <button
                  onClick={handleAIGenerateCaption}
                  disabled={isGeneratingCaption}
                  className="flex items-center gap-1 text-[11px] text-rose-400 hover:text-rose-300 font-semibold transition-colors disabled:opacity-50"
                >
                  <Wand2 className="w-3 h-3" />
                  <span>{isGeneratingCaption ? 'Generating...' : '✨ AI Caption'}</span>
                </button>
              </div>
              <textarea 
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write a caption, mention @friends or #video..."
                rows={3}
                className="w-full bg-neutral-950/70 border border-neutral-800 focus:border-rose-500/60 rounded-xl p-3 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none resize-none"
              />
            </div>

            {/* Location & Music Tags */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {/* Location Input */}
              <div className="flex items-center bg-neutral-950/70 border border-neutral-800 rounded-xl px-3 py-2">
                <MapPin className="w-3.5 h-3.5 text-neutral-400 mr-2 flex-shrink-0" />
                <input 
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Add location..."
                  className="bg-transparent text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none w-full"
                />
              </div>

              {/* Music Audio Track Select */}
              <div className="flex items-center bg-neutral-950/70 border border-neutral-800 rounded-xl px-3 py-2">
                <Music2 className="w-3.5 h-3.5 text-rose-400 mr-2 flex-shrink-0" />
                <select
                  value={selectedMusic?.id || ''}
                  onChange={(e) => {
                    const found = MUSIC_TRACKS.find(m => m.id === e.target.value);
                    setSelectedMusic(found || null);
                  }}
                  className="bg-transparent text-xs text-neutral-200 focus:outline-none w-full cursor-pointer"
                >
                  <option value="" className="bg-neutral-900 text-neutral-400">No Audio Track</option>
                  {MUSIC_TRACKS.map(track => (
                    <option key={track.id} value={track.id} className="bg-neutral-900 text-white">
                      🎵 {track.title} - {track.artist}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Publish Action Button */}
            <div className="pt-2">
              <button
                id="publish-media-btn"
                onClick={handlePublish}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white font-bold text-sm shadow-xl shadow-rose-500/25 transition-all hover:scale-[1.01] active:scale-98 cursor-pointer flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>
                  Publish to {mode === 'story' ? 'Stories' : mode === 'video' || mode === 'reel' ? 'Reels' : 'Feed'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
