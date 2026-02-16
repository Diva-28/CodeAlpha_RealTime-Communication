
import React, { useEffect, useRef } from 'react';
import { User } from '../types';

interface VideoGridProps {
  localStream: MediaStream | null;
  user: User;
  peers: User[];
  isCamOn: boolean;
  isMicOn: boolean;
}

const VideoGrid: React.FC<VideoGridProps> = ({ localStream, user, peers, isCamOn, isMicOn }) => {
  const localVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  const totalParticipants = peers.length + 1;
  const gridCols = totalParticipants > 4 ? 'grid-cols-3' : totalParticipants > 1 ? 'grid-cols-2' : 'grid-cols-1';

  return (
    <div className={`video-grid grid ${gridCols} h-full w-full content-center items-center`}>
      {/* Local Video */}
      <div className="relative group rounded-3xl overflow-hidden bg-slate-900 border-2 border-indigo-500/20 aspect-video shadow-xl">
        {!isCamOn ? (
           <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800 text-slate-400">
             <img src={user.avatar} className="w-24 h-24 rounded-full border-4 border-slate-700 mb-4" alt="avatar" />
             <p className="font-bold">{user.name} (You)</p>
           </div>
        ) : (
          <video 
            ref={localVideoRef} 
            autoPlay 
            muted 
            playsInline 
            className="w-full h-full object-cover mirror transform -scale-x-100" 
          />
        )}
        <div className="absolute bottom-4 left-4 bg-slate-950/60 backdrop-blur-md px-3 py-1.5 rounded-xl text-white text-xs font-medium flex items-center gap-2">
          <span>{user.name} (You)</span>
          {!isMicOn && <i className="fa-solid fa-microphone-slash text-red-500"></i>}
        </div>
      </div>

      {/* Remote Peer Mockups (Simulated Visuals) */}
      {peers.map((peer) => (
        <div key={peer.id} className="relative group rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 aspect-video shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/40 to-slate-900"></div>
          <img 
            src={`https://picsum.photos/seed/${peer.id}/800/450`} 
            className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700" 
            alt="Remote Peer" 
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <img src={peer.avatar} className="w-20 h-20 rounded-full border-2 border-indigo-500/50 mb-3" alt="avatar" />
            <p className="text-white font-bold drop-shadow-lg">{peer.name}</p>
          </div>
          <div className="absolute bottom-4 left-4 bg-slate-950/60 backdrop-blur-md px-3 py-1.5 rounded-xl text-white text-xs font-medium">
            {peer.name}
          </div>
        </div>
      ))}

      {/* Fill Grid if empty */}
      {peers.length === 0 && (
        <div className="hidden md:flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800 rounded-3xl aspect-video">
           <i className="fa-solid fa-user-plus text-4xl mb-4 opacity-20"></i>
           <p className="text-sm">Waiting for others to join...</p>
        </div>
      )}
    </div>
  );
};

export default VideoGrid;
