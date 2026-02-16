
import React from 'react';

interface ControlsProps {
  isMicOn: boolean;
  isCamOn: boolean;
  onToggleMic: () => void;
  onToggleCam: () => void;
  onLeave: () => void;
  onToggleChat: () => void;
  onToggleAI: () => void;
  activeSidebar: 'chat' | 'ai' | null;
}

const Controls: React.FC<ControlsProps> = ({ 
  isMicOn, isCamOn, onToggleMic, onToggleCam, onLeave, onToggleChat, onToggleAI, activeSidebar 
}) => {
  return (
    <div className="h-24 flex items-center justify-center gap-4 px-6 z-30 pointer-events-none">
      <div className="glass px-6 py-4 rounded-3xl flex items-center gap-4 shadow-2xl pointer-events-auto border-white/5">
        <button 
          onClick={onToggleMic}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${isMicOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-red-500/20 text-red-500'}`}
        >
          <i className={`fa-solid ${isMicOn ? 'fa-microphone' : 'fa-microphone-slash'}`}></i>
        </button>
        
        <button 
          onClick={onToggleCam}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${isCamOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-red-500/20 text-red-500'}`}
        >
          <i className={`fa-solid ${isCamOn ? 'fa-video' : 'fa-video-slash'}`}></i>
        </button>

        <button className="w-12 h-12 bg-slate-800 text-white hover:bg-slate-700 rounded-2xl flex items-center justify-center transition-all">
          <i className="fa-solid fa-arrow-up-from-bracket"></i>
        </button>

        <div className="w-px h-8 bg-slate-700 mx-2"></div>

        <button 
          onClick={onToggleChat}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${activeSidebar === 'chat' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
        >
          <i className="fa-solid fa-message"></i>
        </button>

        <button 
          onClick={onToggleAI}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all relative ${activeSidebar === 'ai' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
        >
          <i className="fa-solid fa-wand-magic-sparkles"></i>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-indigo-400 rounded-full border-2 border-slate-900 animate-pulse"></span>
        </button>

        <button 
          onClick={onLeave}
          className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-2xl font-bold transition-all flex items-center gap-2"
        >
          <i className="fa-solid fa-phone-slash"></i>
          <span className="hidden sm:inline">Leave</span>
        </button>
      </div>
    </div>
  );
};

export default Controls;
