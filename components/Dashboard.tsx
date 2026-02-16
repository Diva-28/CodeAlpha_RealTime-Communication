
import React, { useState } from 'react';
import { User } from '../types';

interface DashboardProps {
  user: User;
  onJoinRoom: (id: string) => void;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onJoinRoom, onLogout }) => {
  const [roomInput, setRoomInput] = useState('');

  return (
    <div className="flex-1 flex flex-col bg-slate-950 p-6 md:p-12 overflow-y-auto">
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <i className="fa-solid fa-cloud-bolt text-white"></i>
          </div>
          <h2 className="text-xl font-bold text-white">NexusMeet AI</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-white font-medium">{user.name}</p>
            <p className="text-slate-500 text-sm">Nexus Member</p>
          </div>
          <img src={user.avatar} className="w-10 h-10 rounded-full border border-indigo-500/30" alt="avatar" />
          <button onClick={onLogout} className="text-slate-400 hover:text-white transition-colors">
            <i className="fa-solid fa-right-from-bracket text-lg"></i>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto w-full">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Seamless Video <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Collaborations.</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
            Experience high-fidelity video meetings with AI-powered transcriptions, real-time shared whiteboards, and military-grade security.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => onJoinRoom(Math.random().toString(36).substr(2, 6))}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]"
            >
              <i className="fa-solid fa-plus"></i>
              New Meeting
            </button>
            <div className="flex flex-1">
              <input 
                type="text" 
                value={roomInput}
                onChange={(e) => setRoomInput(e.target.value)}
                placeholder="Enter room code"
                className="flex-1 bg-slate-800/50 border border-slate-700 rounded-l-2xl px-4 py-4 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white"
              />
              <button 
                onClick={() => roomInput && onJoinRoom(roomInput)}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 border-l-0 text-white px-6 py-4 rounded-r-2xl font-bold transition-all"
              >
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="hidden lg:block relative">
          <div className="absolute -inset-4 bg-indigo-500/20 blur-3xl rounded-full"></div>
          <div className="glass rounded-3xl overflow-hidden relative border-indigo-500/20 shadow-2xl">
            <img src="https://picsum.photos/seed/workspace/800/600" className="w-full h-auto opacity-80" alt="Meeting Preview" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-2xl flex items-center justify-between">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-10 h-10 rounded-full border-2 border-slate-900" alt="User" />
                ))}
              </div>
              <p className="text-slate-300 text-sm font-medium">+12 others active now</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-auto pt-12 text-slate-500 text-sm text-center border-t border-slate-900">
        © 2024 NexusMeet AI. All communication is end-to-end encrypted.
      </footer>
    </div>
  );
};

export default Dashboard;
