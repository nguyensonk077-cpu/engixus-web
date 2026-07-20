import React, { useState } from "react";
import { Play, Volume2, VolumeX, RefreshCw } from "lucide-react";

export default function HeroVideoPanel() {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  
  // Custom YouTube video focused on Vietnam, South Korea & China global chip supply chain
  // This can be easily replaced or customized
  const videoSrc = "https://www.youtube.com/embed/aC87WdHZLDA?autoplay=1&mute=1&loop=1&playlist=aC87WdHZLDA&controls=0&rel=0";

  return (
    <div 
      id="hero-video-panel"
      className="relative w-full max-w-xl mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-white/10 bg-slate-900/40 backdrop-blur-md p-4 shadow-2xl shadow-indigo-500/10 transition-all duration-500 hover:border-indigo-500/30"
    >
      {/* Top Banner: Three Flags Connected by Silicon Networks */}
      <div className="mb-4">
        <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-2 flex items-center justify-between">
          <span>Strategic Silicon Alliance</span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </h4>
        
        {/* Animated Flag Connector Network */}
        <div className="relative h-16 bg-slate-950/60 rounded-lg border border-white/5 p-3 flex items-center justify-between overflow-hidden">
          {/* Pulsating background SVG network */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M 40 32 Q 130 10, 220 32 T 400 32" 
              fill="none" 
              stroke="rgba(129, 140, 248, 0.3)" 
              strokeWidth="1.5" 
              strokeDasharray="4 4"
              className="animate-[dash_10s_linear_infinite]"
            />
            <path 
              d="M 40 32 Q 130 50, 220 32 T 400 32" 
              fill="none" 
              stroke="rgba(168, 85, 247, 0.3)" 
              strokeWidth="1.5" 
              strokeDasharray="4 4"
              className="animate-[dash_15s_linear_infinite]"
            />
            {/* Pulsating electron flow points */}
            <circle r="3" fill="#60a5fa" className="animate-[ping_2s_infinite]">
              <animateMotion dur="4s" repeatCount="indefinite" path="M 40 32 Q 130 10, 220 32 T 400 32" />
            </circle>
            <circle r="3" fill="#a78bfa" className="animate-[ping_2s_infinite]">
              <animateMotion dur="5s" repeatCount="indefinite" path="M 40 32 Q 130 50, 220 32 T 400 32" />
            </circle>
          </svg>

          {/* Flag 1: Vietnam */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-10 h-7 rounded border border-white/10 overflow-hidden shadow-md flex items-center justify-center bg-[#da251d]">
              {/* Simple pure CSS Flag representation */}
              <svg viewBox="0 0 30 20" className="w-full h-full">
                <rect width="30" height="20" fill="#da251d"/>
                <polygon points="15,4 16.1,7.6 19.8,7.6 16.8,9.8 17.9,13.4 15,11.2 12.1,13.4 13.2,9.8 10.2,7.6 13.9,7.6" fill="#ffff00"/>
              </svg>
            </div>
            <span className="text-[10px] font-semibold font-mono text-gray-400 mt-1">VIETNAM</span>
          </div>

          {/* Core connection text */}
          <div className="relative z-10 text-center px-2">
            <div className="text-[10px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 uppercase tracking-widest">
              VN - KR - CN
            </div>
            <div className="text-[8px] font-mono text-indigo-400/70 mt-0.5">Semiconductor Hub</div>
          </div>

          {/* Flag 2: South Korea */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-10 h-7 rounded border border-white/10 overflow-hidden shadow-md flex items-center justify-center bg-white">
              <svg viewBox="0 0 30 20" className="w-full h-full">
                <rect width="30" height="20" fill="#ffffff" />
                <circle cx="15" cy="10" r="4.5" fill="#cd2e3a" />
                <path d="M 11.5,13.5 A 4.5,4.5 0 0,1 18.5,6.5" fill="#0047a0" />
                {/* Simplified Trigrams */}
                <rect x="5" y="4" width="1.5" height="4" transform="rotate(33 5 4)" fill="#000000" />
                <rect x="23.5" y="4" width="1.5" height="4" transform="rotate(-33 23.5 4)" fill="#000000" />
              </svg>
            </div>
            <span className="text-[10px] font-semibold font-mono text-gray-400 mt-1">S. KOREA</span>
          </div>

          {/* Connection dots */}
          <div className="h-1 w-2 rounded-full bg-indigo-500/30"></div>

          {/* Flag 3: China */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-10 h-7 rounded border border-white/10 overflow-hidden shadow-md flex items-center justify-center bg-[#ee1c25]">
              <svg viewBox="0 0 30 20" className="w-full h-full">
                <rect width="30" height="20" fill="#ee1c25"/>
                <polygon points="5,5 4,8.5 7,6 3,6 6,8.5" fill="#ffde00" transform="scale(0.8) translate(1,1)"/>
              </svg>
            </div>
            <span className="text-[10px] font-semibold font-mono text-gray-400 mt-1">CHINA</span>
          </div>
        </div>
      </div>

      {/* Video Stream Container */}
      <div className="relative aspect-video w-full rounded-xl bg-black border border-white/5 overflow-hidden">
        {/* Real YouTube Embedded video */}
        {isPlaying ? (
          <iframe 
            src={isMuted ? videoSrc : videoSrc.replace("mute=1", "mute=0")}
            title="The Semiconductor Collaboration: VN - KR - CN"
            className="w-full h-full pointer-events-none select-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 p-4 text-center">
            <div className="w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400 mb-3 animate-pulse">
              <Play className="w-8 h-8 translate-x-0.5" />
            </div>
            <p className="text-sm font-semibold text-white">Stream is paused</p>
            <p className="text-xs text-gray-400 mt-1 font-mono">Global Semiconductor Collaboration Introduction</p>
          </div>
        )}

        {/* Floating Player Controls Overlay */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2 z-20">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="p-1.5 rounded-md bg-slate-950/80 border border-white/10 text-gray-300 hover:text-white transition-colors"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-md bg-slate-950/80 border border-white/10 text-gray-300 hover:text-white transition-colors text-xs font-mono flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{isPlaying ? "Pause" : "Live Stream"}</span>
          </button>
        </div>
      </div>

      {/* Under-video dynamic branding text */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs font-mono text-indigo-400 font-bold uppercase tracking-widest">
            GLOBAL SEMICONDUCTOR ECOSYSTEM
          </span>
          <span className="text-[10px] text-gray-400 mt-0.5">
            Driving engineering education matching TSMC & Samsung standards
          </span>
        </div>
        
        {/* Pulse indicator */}
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-400/5 px-2 py-0.5 rounded border border-emerald-400/10">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>LIVE FEEDS</span>
        </div>
      </div>
    </div>
  );
}
