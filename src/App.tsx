import React, { useState } from 'react';
import { Sparkles, Search, Tag, ArrowRight } from 'lucide-react';
import { TeamMeeting, MeetingHandoffData } from './TeamMeeting';

type ActiveView = 'home' | 'seo' | 'tag' | 'meeting';

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [handoffData, setHandoffData] = useState<MeetingHandoffData | null>(null);

  const handleOpenEditor = (data: MeetingHandoffData) => {
    setHandoffData(data);
    setActiveView('home');
  };

  if (activeView === 'meeting') {
    return (
      <TeamMeeting
        onClose={() => setActiveView('home')}
        onOpenEditor={handleOpenEditor}
        channelName="VIEWS Buddy Studio"
      />
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#070A10] text-slate-100 p-4 sm:p-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight">VIEWS Buddy Studio</h1>
            <p className="text-xs text-slate-400">AI SEO, Tag Generator & Team Meeting</p>
          </div>

          {/* Action Buttons: AI SEO, Tag, Team Meeting */}
          <nav className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setActiveView('seo')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                activeView === 'seo'
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-600/25'
                  : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-emerald-500/50'
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              AI SEO
            </button>

            <button
              onClick={() => setActiveView('tag')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                activeView === 'tag'
                  ? 'bg-cyan-600 border-cyan-500 text-white shadow-lg shadow-cyan-600/25'
                  : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-500/50'
              }`}
            >
              <Tag className="h-3.5 w-3.5" />
              Tag
            </button>

            <button
              onClick={() => setActiveView('meeting')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Team Meeting
            </button>
          </nav>
        </header>

        {/* Main Content Area */}
        <main className="space-y-4">
          {handoffData && activeView === 'home' && (
            <section className="p-5 rounded-2xl bg-[#111827] border border-indigo-500/40 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-indigo-300">Latest Meeting Handoff</h2>
                <button
                  onClick={() => setHandoffData(null)}
                  className="text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
              <p className="text-sm font-semibold">{handoffData.title}</p>
              <p className="text-xs text-slate-300">{handoffData.hook}</p>
              <pre className="text-xs text-slate-400 whitespace-pre-wrap bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                {handoffData.script}
              </pre>
              <div className="flex flex-wrap gap-1.5">
                {handoffData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-[11px] bg-slate-800 text-slate-300 border border-slate-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </section>
          )}

          {activeView === 'home' && (
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => setActiveView('seo')}
                className="p-5 rounded-2xl bg-[#111827] border border-slate-800 hover:border-emerald-500/50 text-left space-y-2 transition-all cursor-pointer"
              >
                <Search className="h-5 w-5 text-emerald-400" />
                <h3 className="font-bold text-sm">AI SEO</h3>
                <p className="text-xs text-slate-400">Optimize titles, descriptions, and keywords.</p>
              </button>

              <button
                onClick={() => setActiveView('tag')}
                className="p-5 rounded-2xl bg-[#111827] border border-slate-800 hover:border-cyan-500/50 text-left space-y-2 transition-all cursor-pointer"
              >
                <Tag className="h-5 w-5 text-cyan-400" />
                <h3 className="font-bold text-sm">Tag</h3>
                <p className="text-xs text-slate-400">Generate and manage trending video tags.</p>
              </button>

              <button
                onClick={() => setActiveView('meeting')}
                className="p-5 rounded-2xl bg-[#111827] border border-indigo-500/40 hover:border-indigo-400 text-left space-y-2 transition-all cursor-pointer"
              >
                <Sparkles className="h-5 w-5 text-indigo-400" />
                <h3 className="font-bold text-sm inline-flex items-center gap-1">
                  Team Meeting <ArrowRight className="h-3.5 w-3.5" />
                </h3>
                <p className="text-xs text-slate-400">Start your daily standup with the 4 agents.</p>
              </button>
            </section>
          )}

          {activeView === 'seo' && (
            <section className="p-6 rounded-2xl bg-[#111827] border border-slate-800 space-y-2">
              <h2 className="text-lg font-bold">AI SEO</h2>
              <p className="text-sm text-slate-400">Place your existing AI SEO component here.</p>
            </section>
          )}

          {activeView === 'tag' && (
            <section className="p-6 rounded-2xl bg-[#111827] border border-slate-800 space-y-2">
              <h2 className="text-lg font-bold">Tag</h2>
              <p className="text-sm text-slate-400">Place your existing Tag component here.</p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;