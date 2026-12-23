import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Ghost,
  Cpu,
  Gamepad2,
  Camera,
  GraduationCap,
  Film,
  Briefcase,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export const CREATOR_CATEGORIES = [
  { id: 'horror', label: 'Horror & Suspense', desc: 'Stories, mystery, 2D/3D horror', icon: Ghost },
  { id: 'tech', label: 'Tech & Tutorials', desc: 'Reviews, AI tools, coding', icon: Cpu },
  { id: 'gaming', label: 'Gaming', desc: 'Gameplay, streams, esports', icon: Gamepad2 },
  { id: 'vlogs', label: 'Vlogs & Lifestyle', desc: 'Daily life, travel, food', icon: Camera },
  { id: 'education', label: 'Education', desc: 'Facts, study, explainers', icon: GraduationCap },
  { id: 'entertainment', label: 'Entertainment & Comedy', desc: 'Skits, roasts, reactions', icon: Film },
  { id: 'finance', label: 'Finance & Business', desc: 'Money, startups, tips', icon: Briefcase },
  { id: 'shorts', label: 'Shorts & Memes', desc: 'Fast viral 9:16 content', icon: Sparkles },
];

interface CategorySelectProps {
  userName: string;
  onSelectCategory: (category: string) => void;
}

export function CategorySelect({ userName, onSelectCategory }: CategorySelectProps) {
  const [selected, setSelected] = useState<string>('horror');

  return (
    <div className="min-h-screen w-full bg-[#070A10] text-slate-100 flex items-center justify-center p-4 sm:p-6 font-sans relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-600/15 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-3xl p-6 sm:p-10 rounded-[32px] bg-[#111827] border border-slate-800 shadow-[0_0_50px_rgba(59,130,246,0.12)]"
      >
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
            Step 1 of 1 • Personalize AI
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Welcome, {userName}! What kind of creator are you?
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Select your primary niche so VIEWS Buddy AI can tailor hooks, thumbnails, and analytics for your channel.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {CREATOR_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selected === cat.label;
            return (
              <motion.button
                key={cat.id}
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(cat.label)}
                className={`p-4 rounded-[24px] border text-left transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-blue-600/15 border-blue-500/60 shadow-[0_0_20px_rgba(59,130,246,0.25)]'
                    : 'bg-[#0B0F19] border-slate-800 hover:border-slate-700'
                }`}
              >
                {isSelected && (
                  <CheckCircle2 className="h-4 w-4 text-blue-400 absolute top-3.5 right-3.5" />
                )}
                <div
                  className={`h-9 w-9 rounded-full flex items-center justify-center mb-3 ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-xs font-bold text-white">{cat.label}</div>
                <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">{cat.desc}</div>
              </motion.button>
            );
          })}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectCategory(selected)}
          className="w-full py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_0_28px_rgba(59,130,246,0.35)] transition-all cursor-pointer"
        >
          <span>Continue to Dashboard</span>
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </motion.div>
    </div>
  );
}

export default CategorySelect;