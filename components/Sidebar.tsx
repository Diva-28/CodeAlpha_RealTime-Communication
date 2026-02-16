
import React, { useState } from 'react';
import { Message, User } from '../types';

interface SidebarProps {
  user: User;
  messages: Message[];
  onSendMessage: (text: string) => void;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, messages, onSendMessage, onClose }) => {
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-950/40">
      <div className="p-4 border-b border-slate-900 flex justify-between items-center">
        <h3 className="text-white font-bold flex items-center gap-2">
          <i className="fa-solid fa-comments text-indigo-400"></i>
          Meeting Chat
        </h3>
        <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full opacity-30 text-center px-6">
            <i className="fa-solid fa-message text-4xl mb-2"></i>
            <p className="text-sm">No messages yet. Start the conversation!</p>
          </div>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.senderId === user.id ? 'items-end' : 'items-start'}`}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">
                {msg.senderId === user.id ? 'You' : msg.senderName} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div className={`px-4 py-2 rounded-2xl max-w-[90%] break-words text-sm shadow-sm ${
              msg.senderId === user.id ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-200 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="p-4 border-t border-slate-900">
        <div className="flex gap-2 bg-slate-900/50 rounded-2xl border border-slate-800 p-1 focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-transparent border-none px-4 py-2 text-white text-sm focus:outline-none"
          />
          <button type="button" className="text-slate-400 hover:text-indigo-400 p-2 transition-colors">
            <i className="fa-solid fa-paperclip"></i>
          </button>
          <button 
            type="submit"
            disabled={!input.trim()}
            className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-500 disabled:opacity-50 transition-colors"
          >
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>
      </form>
    </div>
  );
};

export default Sidebar;
