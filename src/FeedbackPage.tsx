import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  Send,
  CheckCircle2,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { FeedbackItem } from './AdminDashboard';

interface FeedbackPageProps {
  userId: string;
  userEmail: string;
  onSendFeedback: (item: FeedbackItem) => void;
}

const CATEGORIES = [
  'Feature Request',
  'Bug Report',
  'Shorts Thumbnail AI',
  'Script / Voice Agent',
  'General Feedback',
];

export function FeedbackPage({
  userId,
  userEmail,
  onSendFeedback,
}: FeedbackPageProps) {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setError('Please enter your feedback or suggestion.');
      return;
    }

    setError(null);
    const newFeedback: FeedbackItem = {
      id: 'fb_' + Date.now(),
      userId: userId || 'usr_guest',
      userEmail: userEmail || 'creator@viewsbuddy.ai',
      category,
      message: message.trim(),
      time: new Date().toLocaleTimeString(),
    };

    onSendFeedback(newFeedback);
    setMessage('');
    setSent(true);

    setTimeout(() => setSent(false), 3500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-2xl mx-auto p-6 sm:p-8 rounded-[32px] bg-[#111827] border border-slate-800 shadow-[0_0_40px_rgba(59,130,246,0.12)] relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-blue-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="relative z-10">
        <div className="flex items-center gap-3.5 mb-6">
          <motion.div
            whileHover={{ scale: 1.08, rotate: -4 }}
            className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25"
          >
            <MessageSquare className="h-5 w-5" />
          </motion.div>
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>Send Feedback to Admin</span>
              <Sparkles className="h-4 w-4 text-blue-400" />
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Your message goes directly to the Head Admin Control Center.
            </p>
          </div>
        </div>

        <AnimatePresence>
          {sent && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              className="mb-5 px-5 py-3.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Your feedback has been sent to the admin successfully!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <div className="mb-5 px-5 py-3 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2.5 px-1">
              Select Category
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <motion.button
                  key={cat}
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    category === cat
                      ? 'bg-blue-600/20 text-blue-300 border-blue-500/50 shadow-[0_0_16px_rgba(59,130,246,0.25)]'
                      : 'bg-[#0B0F19] text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2 px-1">
              Your Feedback
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Write a bug report, feature idea, or suggestion here..."
              className="w-full px-5 py-4 rounded-[28px] bg-[#0B0F19] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-none"
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_0_28px_rgba(59,130,246,0.35)] transition-all cursor-pointer"
          >
            <Send className="h-4 w-4" />
            <span>Submit Feedback</span>
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}

export default FeedbackPage;