
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { User, RoomView, SignalingMessage, Message } from '../types';
import Sidebar from './Sidebar';
import Whiteboard from './Whiteboard';
import Controls from './Controls';
import VideoGrid from './VideoGrid';
import AIPanel from './AIPanel';

interface VideoRoomProps {
  user: User;
  roomId: string;
  onLeave: () => void;
}

const VideoRoom: React.FC<VideoRoomProps> = ({ user, roomId, onLeave }) => {
  const [view, setView] = useState<RoomView>(RoomView.GALLERY);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);
  const [activeSidebar, setActiveSidebar] = useState<'chat' | 'ai' | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [peers, setPeers] = useState<User[]>([]);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [whiteboardData, setWhiteboardData] = useState<any[]>([]);

  const channelRef = useRef<BroadcastChannel | null>(null);

  // Initialize Media
  useEffect(() => {
    async function setupMedia() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, 
          audio: true 
        });
        setLocalStream(stream);
      } catch (err) {
        console.error("Error accessing media devices.", err);
      }
    }
    setupMedia();

    // Setup Local Signaling via BroadcastChannel for multi-tab simulation
    const channel = new BroadcastChannel(`room-${roomId}`);
    channelRef.current = channel;

    channel.onmessage = (event) => {
      const msg = event.data as SignalingMessage;
      handleSignaling(msg);
    };

    // Broadcast Join
    channel.postMessage({
      type: 'join',
      from: user.id,
      payload: { name: user.name, avatar: user.avatar }
    });

    return () => {
      channel.close();
      localStream?.getTracks().forEach(track => track.stop());
    };
  }, [roomId]);

  const handleSignaling = useCallback((msg: SignalingMessage) => {
    switch (msg.type) {
      case 'join':
        setPeers(prev => {
           if (prev.some(p => p.id === msg.from)) return prev;
           // Reply to the joiner so they know we are here
           channelRef.current?.postMessage({
             type: 'join-reply',
             from: user.id,
             payload: { name: user.name, avatar: user.avatar }
           });
           return [...prev, { id: msg.from, ...msg.payload }];
        });
        break;
      case 'join-reply' as any:
        setPeers(prev => {
          if (prev.some(p => p.id === msg.from)) return prev;
          return [...prev, { id: msg.from, ...msg.payload }];
        });
        break;
      case 'chat':
        setMessages(prev => [...prev, msg.payload]);
        break;
      case 'stroke':
        setWhiteboardData(prev => [...prev, msg.payload]);
        break;
    }
  }, [user]);

  const sendMessage = (text: string) => {
    const newMsg: Message = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: user.id,
      senderName: user.name,
      text,
      timestamp: Date.now(),
      type: 'text'
    };
    setMessages(prev => [...prev, newMsg]);
    channelRef.current?.postMessage({ type: 'chat', from: user.id, payload: newMsg });
  };

  const handleWhiteboardSync = (stroke: any) => {
    channelRef.current?.postMessage({ type: 'stroke', from: user.id, payload: stroke });
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-slate-950 relative">
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header with Room Info */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-900 glass z-20">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <i className="fa-solid fa-shield-halved text-white text-xs"></i>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">Meeting Room: {roomId}</h3>
              <p className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                End-to-End Encrypted
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setView(RoomView.GALLERY)}
              className={`p-2 rounded-lg transition-colors ${view === RoomView.GALLERY ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <i className="fa-solid fa-table-cells-large"></i>
            </button>
            <button 
              onClick={() => setView(RoomView.WHITEBOARD)}
              className={`p-2 rounded-lg transition-colors ${view === RoomView.WHITEBOARD ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <i className="fa-solid fa-chalkboard"></i>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <main className="flex-1 relative overflow-hidden p-4">
          {view === RoomView.GALLERY && (
            <VideoGrid 
              localStream={localStream} 
              user={user} 
              peers={peers} 
              isCamOn={isCamOn} 
              isMicOn={isMicOn} 
            />
          )}
          {view === RoomView.WHITEBOARD && (
            <Whiteboard 
              onSync={handleWhiteboardSync} 
              remoteData={whiteboardData}
            />
          )}
        </main>

        {/* Bottom Controls */}
        <Controls 
          isMicOn={isMicOn} 
          isCamOn={isCamOn} 
          onToggleMic={() => setIsMicOn(!isMicOn)}
          onToggleCam={() => setIsCamOn(!isCamOn)}
          onLeave={onLeave}
          onToggleChat={() => setActiveSidebar(activeSidebar === 'chat' ? null : 'chat')}
          onToggleAI={() => setActiveSidebar(activeSidebar === 'ai' ? null : 'ai')}
          activeSidebar={activeSidebar}
        />
      </div>

      {/* Sidebars */}
      <div className={`transition-all duration-300 ease-in-out border-l border-slate-900 glass ${activeSidebar ? 'w-80 md:w-96' : 'w-0 overflow-hidden'}`}>
        {activeSidebar === 'chat' && (
          <Sidebar 
            user={user}
            messages={messages} 
            onSendMessage={sendMessage} 
            onClose={() => setActiveSidebar(null)} 
          />
        )}
        {activeSidebar === 'ai' && (
          <AIPanel 
            messages={messages}
            onClose={() => setActiveSidebar(null)}
          />
        )}
      </div>
    </div>
  );
};

export default VideoRoom;
