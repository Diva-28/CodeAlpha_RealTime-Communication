
import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Message } from '../types';

interface AIPanelProps {
  messages: Message[];
  onClose: () => void;
}

const AIPanel: React.FC<AIPanelProps> = ({ messages, onClose }) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateSummary = async () => {
    if (messages.length === 0) {
      setError("Not enough discussion context for analysis.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const prompt = `
        You are an elite meeting assistant. Based on the following chat logs, provide:
        1. A concise executive summary of the conversation.
        2. Key decisions made.
        3. A bulleted list of actionable follow-up items.
        
        Chat Log:
        ${messages.map(m => `${m.senderName}: ${m.text}`).join('\n')}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setSummary(response.text || "Failed to generate summary.");
    } catch (err: any) {
      console.error(err);
      setError("AI Service temporarily unavailable. Please check your network or API Key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-950/40">
      <div className="p-4 border-b border-slate-900 flex justify-between items-center bg-indigo-600/10">
        <h3 className="text-white font-bold flex items-center gap-2">
          <i className="fa-solid fa-wand-magic-sparkles text-indigo-400"></i>
          AI Intelligence
        </h3>
        <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
            <h4 className="text-sm font-bold text-white mb-2 uppercase tracking-widest flex items-center gap-2">
              <i className="fa-solid fa-bolt text-indigo-400"></i>
              Real-Time Insight
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              I'm monitoring the conversation. Click below to generate a smart summary of current discussion points.
            </p>
            <button 
              onClick={generateSummary}
              disabled={loading}
              className="mt-4 w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <i className="fa-solid fa-spinner animate-spin"></i>
                  Analyzing Context...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-sparkles"></i>
                  Generate Meeting Summary
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center">
              {error}
            </div>
          )}

          {summary && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="p-5 rounded-2xl bg-slate-900 border border-indigo-500/30 shadow-2xl prose prose-invert prose-xs max-w-none">
                <div className="text-slate-200 text-sm whitespace-pre-line leading-relaxed">
                  {summary}
                </div>
              </div>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(summary);
                  alert("Summary copied to clipboard!");
                }}
                className="mt-3 text-[10px] text-slate-500 hover:text-indigo-400 flex items-center gap-1 font-bold uppercase tracking-wider mx-auto"
              >
                <i className="fa-solid fa-copy"></i>
                Copy to Clipboard
              </button>
            </div>
          )}
        </div>

        <div className="border-t border-slate-900 pt-6">
          <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">AI Suggested Topics</h4>
          <div className="flex flex-wrap gap-2">
            {['Next Steps', 'Budget Review', 'Project Timeline', 'Resource Allocation'].map(topic => (
              <span key={topic} className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-[10px] text-slate-400">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900/50 text-center">
        <p className="text-[10px] text-slate-600 font-medium">
          Powered by Gemini 3 Flash Preview
        </p>
      </div>
    </div>
  );
};

export default AIPanel;
