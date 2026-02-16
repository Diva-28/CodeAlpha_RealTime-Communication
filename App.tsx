
import React, { useState, useEffect, useCallback } from 'react';
import { User, RoomView } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import VideoRoom from './components/VideoRoom';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);

  const handleLogin = (name: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      avatar: `https://picsum.photos/seed/${name}/200`,
      isMe: true
    };
    setUser(newUser);
  };

  const handleJoinRoom = (id: string) => {
    setRoomId(id);
  };

  const handleLeaveRoom = () => {
    setRoomId(null);
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col font-sans">
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : !roomId ? (
        <Dashboard user={user} onJoinRoom={handleJoinRoom} onLogout={() => setUser(null)} />
      ) : (
        <VideoRoom user={user} roomId={roomId} onLeave={handleLeaveRoom} />
      )}
    </div>
  );
};

export default App;
