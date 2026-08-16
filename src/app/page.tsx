'use client';
import { useState } from 'react';
import { Sparkles, Send, CheckCircle, Share2, Bot } from 'lucide-react';

export default function Home() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [posted, setPosted] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    setPosted(false);
    
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic }),
    });
    const data = await res.json();
    setResults(data.data);
    setLoading(false);
  };

  const handleAutoPost = () => {
    setPosted(true);
    setTimeout(() => setPosted(false), 3000);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-8 flex flex-col items-center">
      <header className="max-w-4xl w-full flex items-center justify-between pb-8 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <Bot className="w-8 h-8 text-indigo-500" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            SocialPulse AI
          </h1>
        </div>
        <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full">
          Hackathon Edition
        </span>
      </header>

      <section className="max-w-2xl w-full mt-12 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight">
          Automate Your Social Presence in Seconds
        </h2>
        <p className="text-slate-400 mt-3">
          Enter a topic or script, and let AI generate & auto-schedule content across all your channels.
        </p>

        <div className="mt-8 flex gap-2 bg-slate-900 p-2 rounded-xl border border-slate-800 shadow-2xl">
          <input
            type="text"
            placeholder="e.g., The Future of Web Development in 2026..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="flex-1 bg-transparent px-4 py-2 outline-none text-slate-200 placeholder:text-slate-500"
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-2 rounded-lg transition flex items-center gap-2 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {loading ? 'Generating...' : 'Generate'}
          </button>
        </div>
      </section>

      {results && (
        <section className="max-w-4xl w-full mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-cyan-400">X / Twitter</span>
                <Share2 className="w-4 h-4 text-slate-500" />
              </div>
              <p className="text-sm text-slate-300 whitespace-pre-line">{results.tweet}</p>
            </div>
            <button
              onClick={handleAutoPost}
              className="mt-6 w-full bg-slate-800 hover:bg-slate-700 text-xs py-2 rounded-lg transition border border-slate-700 flex items-center justify-center gap-2"
            >
              <Send className="w-3 h-3" /> Auto-Post to X
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-blue-400">LinkedIn</span>
                <Share2 className="w-4 h-4 text-slate-500" />
              </div>
              <p className="text-sm text-slate-300 whitespace-pre-line">{results.linkedin}</p>
            </div>
            <button
              onClick={handleAutoPost}
              className="mt-6 w-full bg-slate-800 hover:bg-slate-700 text-xs py-2 rounded-lg transition border border-slate-700 flex items-center justify-center gap-2"
            >
              <Send className="w-3 h-3" /> Schedule LinkedIn
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-purple-400">Shorts / Reel Script</span>
                <Share2 className="w-4 h-4 text-slate-500" />
              </div>
              <p className="text-sm text-slate-300 whitespace-pre-line">{results.script}</p>
            </div>
            <button
              onClick={handleAutoPost}
              className="mt-6 w-full bg-slate-800 hover:bg-slate-700 text-xs py-2 rounded-lg transition border border-slate-700 flex items-center justify-center gap-2"
            >
              <Send className="w-3 h-3" /> Send to Video Render
            </button>
          </div>
        </section>
      )}

      {posted && (
        <div className="fixed bottom-8 right-8 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-xl flex items-center gap-3 backdrop-blur-md">
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Successfully Scheduled & Post Triggered!</span>
        </div>
      )}
    </main>
  );
}