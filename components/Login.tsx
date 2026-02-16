
import React, { useState } from 'react';

interface LoginProps {
  onLogin: (name: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) onLogin(name);
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-slate-950 px-4">
      <div className="glass p-10 rounded-3xl w-full max-w-md shadow-2xl space-y-8">
        <div className="text-center">
          <div className="inline-block p-4 rounded-2xl bg-indigo-600/20 mb-4">
            <i className="fa-solid fa-cloud-bolt text-4xl text-indigo-400"></i>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">NexusMeet AI</h1>
          <p className="text-slate-400 mt-2">The future of collaborative communication</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Display Name</label>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-slate-500"
              placeholder="How should we call you?"
            />
          </div>
          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02]"
          >
            Enter Workspace
          </button>
        </form>

        <div className="text-center">
          <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
            Enterprise Grade Encryption Enabled
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
