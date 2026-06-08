import { useState } from 'react';
import { Folder, Code, User } from 'lucide-react';

export default function LandingPage({ onAnalyze, isLoading }) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const sampleProfiles = ["gaearon", "yyx990803", "tj", "shadcn", "leerob"];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    let username = url.trim();
    if (username.includes('github.com/')) {
      const segments = username.split('github.com/');
      if (segments[1]) {
        username = segments[1].split('/')[0].split('?')[0];
      }
    }

    if (!username || username.match(/[^a-zA-Z0-9-]/)) {
      setError('Please enter a valid GitHub username.');
      return;
    }

    onAnalyze(username);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 pt-20 md:pt-32">
      {/* Hero Section */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-5xl font-semibold text-white tracking-tight">
          GitDecode
        </h1>
        <p className="text-sm md:text-base text-zinc-400 max-w-lg mx-auto leading-relaxed">
          Understand what your GitHub profile communicates to recruiters and engineering teams.
        </p>

        {/* Minimal URL Input Box */}
        <form onSubmit={handleSubmit} className="pt-6 max-w-md mx-auto">
          <div className="flex bg-zinc-900 rounded-md border border-zinc-800 focus-within:border-zinc-700 transition-all p-1">
            <input 
              type="text" 
              placeholder="github.com/username"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isLoading}
              className="flex-1 bg-transparent px-3 py-2 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none"
            />
            <button 
              type="submit"
              disabled={isLoading}
              className="bg-white hover:bg-zinc-200 text-black font-medium text-xs px-4 py-2 rounded transition cursor-pointer disabled:opacity-55"
            >
              Analyze
            </button>
          </div>
          {error && <p className="text-left text-xs text-red-400 mt-2 ml-1">{error}</p>}
        </form>

        {/* Examples */}
        <div className="pt-2 flex items-center justify-center flex-wrap gap-2 text-xs text-zinc-500">
          <span>Try profiles:</span>
          {sampleProfiles.map((p) => (
            <button
              key={p}
              onClick={() => { setUrl(p); onAnalyze(p); }}
              className="text-zinc-400 hover:text-white underline underline-offset-4 decoration-zinc-700 transition"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Profile Features Grid */}
      <div className="mt-32 space-y-4">
        <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-500">Analysis Modules</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-lg space-y-2">
            <Code className="h-4 w-4 text-zinc-400" />
            <h3 className="text-sm font-medium text-zinc-200">Repository Analysis</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">Evaluates repository structure, documentation depth, and maintenance frequency.</p>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-lg space-y-2">
            <Folder className="h-4 w-4 text-zinc-400" />
            <h3 className="text-sm font-medium text-zinc-200">Technology Breakdown</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">Aggregates language distributions, framework choices, and specialized tool usage.</p>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-lg space-y-2">
            <User className="h-4 w-4 text-zinc-400" />
            <h3 className="text-sm font-medium text-zinc-200">Recruiter Perspective</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">Translates codebase patterns into evidence-based hiring observations.</p>
          </div>
        </div>
      </div>
    </div>
  );
}