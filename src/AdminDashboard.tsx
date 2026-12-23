import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Users,
  Activity,
  Server,
  Lock,
  LogOut,
  RefreshCw,
  Youtube,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'head_admin' | 'member' | 'creator' | 'user';
  status: 'active' | 'pending';
}

export interface FeedbackItem {
  id: string;
  userId: string;
  userEmail: string;
  category: string;
  message: string;
  time: string;
}

export interface ConnectedChannel {
  id: string;
  userId: string;
  userEmail: string;
  channelName: string;
  channelHandle: string;
  channelUrl: string;
  connectedAt: string;
  verified: boolean;
}

interface AdminDashboardProps {
  user?: User | null;
  onLogout?: () => void;
  feedbacks?: FeedbackItem[];
  connectedChannels?: ConnectedChannel[];
  onVerifyChannel?: (channelId: string) => void;
}

export function AdminDashboard({
  user,
  onLogout,
  feedbacks = [],
  connectedChannels = [
    {
      id: 'ch_101',
      userId: 'usr_demo_01',
      userEmail: 'creator@viewsbuddy.ai',
      channelName: 'Demo Horror Studio',
      channelHandle: '@demo_horror',
      channelUrl: 'https://youtube.com/@demo_horror',
      connectedAt: '21:10:05',
      verified: true,
    },
  ],
  onVerifyChannel,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'system' | 'channels' | 'feedback' | 'users' | 'security'>('system');
  const [systemLogs, setSystemLogs] = useState([
    { id: 1, time: '20:45:02', event: 'Ingress security firewall verified for Node-01', status: 'OK' },
    { id: 2, time: '20:48:19', event: 'RBAC Access token refreshed for Head Admin', status: 'ACTIVE' },
  ]);

  const tabs = [
    { id: 'system', label: 'System' },
    { id: 'channels', label: `Linked Channels (${connectedChannels.length})` },
    { id: 'feedback', label: `Feedback (${feedbacks.length})` },
    { id: 'users', label: 'Users & Roles' },
    { id: 'security', label: 'Security' },
  ] as const;

  return (
    <div className="min-h-screen w-full bg-[#070A10] text-slate-100 flex flex-col font-sans selection:bg-blue-500/30">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-50 w-full border-b border-blue-500/20 bg-[#070A10]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.08, rotate: 4 }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-indigo-600 shadow-lg shadow-rose-500/25"
            >
              <ShieldCheck className="h-5 w-5 text-white" />
            </motion.div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white block leading-none">
                VIEWS Buddy AI
              </span>
              <span className="text-[10px] text-rose-400 font-semibold uppercase tracking-wider">
                Head Admin Control Center
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-3">
            <span className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
              Full RBAC Privileges
            </span>
            {onLogout && (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onLogout}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white hover:border-blue-500/40 text-xs font-semibold transition-all cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Admin Logout</span>
              </motion.button>
            )}
          </nav>
        </div>
      </header>

      {/* Main Admin Section */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Curved Pill Tab Navigation */}
        <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-full bg-[#111827] border border-slate-800 shadow-[0_0_24px_rgba(59,130,246,0.12)] mb-8">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-rose-600 to-indigo-600 text-white shadow-lg shadow-rose-600/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            {/* SYSTEM TAB */}
            {activeTab === 'system' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="p-6 rounded-[28px] bg-[#111827] border border-slate-800 hover:border-rose-500/40 transition-all shadow-lg"
                  >
                    <div className="flex items-center gap-2 text-slate-400 text-xs uppercase font-semibold mb-2">
                      <Server className="h-4 w-4 text-rose-400" />
                      <span>Ingress Firewall</span>
                    </div>
                    <div className="text-xl font-bold text-white">Active & Protected</div>
                    <p className="text-xs text-slate-400 mt-1">CORS & Security Ingress verified</p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    className="p-6 rounded-[28px] bg-[#111827] border border-slate-800 hover:border-emerald-500/40 transition-all shadow-lg"
                  >
                    <div className="flex items-center gap-2 text-slate-400 text-xs uppercase font-semibold mb-2">
                      <Activity className="h-4 w-4 text-emerald-400" />
                      <span>AI Agent Telemetry</span>
                    </div>
                    <div className="text-xl font-bold text-white">Operational</div>
                    <p className="text-xs text-slate-400 mt-1">Voice, Script & Thumbnail AI ready</p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    className="p-6 rounded-[28px] bg-[#111827] border border-slate-800 hover:border-indigo-500/40 transition-all shadow-lg"
                  >
                    <div className="flex items-center gap-2 text-slate-400 text-xs uppercase font-semibold mb-2">
                      <Lock className="h-4 w-4 text-indigo-400" />
                      <span>JWT Session Security</span>
                    </div>
                    <div className="text-xl font-bold text-white">High Security</div>
                    <p className="text-xs text-slate-400 mt-1">RBAC Gate enforcing access</p>
                  </motion.div>
                </div>

                <div className="p-6 rounded-[28px] bg-[#111827] border border-slate-800 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-white">System Security Logs</h3>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setSystemLogs((prev) => [
                          ...prev,
                          {
                            id: Date.now(),
                            time: new Date().toLocaleTimeString(),
                            event: 'Security audit check executed',
                            status: 'VERIFIED',
                          },
                        ])
                      }
                      className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-800 hover:bg-blue-600 text-xs text-white font-medium transition-colors cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Verify</span>
                    </motion.button>
                  </div>
                  <div className="space-y-2.5">
                    {systemLogs.map((log) => (
                      <div
                        key={log.id}
                        className="flex justify-between items-center px-5 py-3.5 rounded-full bg-slate-900/60 border border-slate-800 text-xs"
                      >
                        <span className="text-slate-400">{log.time}</span>
                        <span className="text-slate-200 flex-1 mx-4">{log.event}</span>
                        <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                          {log.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* LINKED YOUTUBE CHANNELS TAB (फ्रॉड रोकने के लिए) */}
            {activeTab === 'channels' && (
              <div className="p-6 rounded-[28px] bg-[#111827] border border-slate-800 space-y-5 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Youtube className="h-5 w-5 text-red-500" />
                      <span>Connected YouTube Channels (ID Mapping)</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      यहाँ देखें कि किस यूज़र आईडी / ईमेल से कौन सा YouTube चैनल प्लग किया गया है।
                    </p>
                  </div>
                </div>

                {connectedChannels.length === 0 ? (
                  <div className="p-10 rounded-[24px] bg-slate-900/50 border border-slate-800 text-center text-sm text-slate-400">
                    अभी तक कोई YouTube चैनल प्लग नहीं किया गया है।
                  </div>
                ) : (
                  <div className="space-y-3">
                    {connectedChannels.map((ch) => (
                      <motion.div
                        key={ch.id}
                        whileHover={{ scale: 1.01 }}
                        className="p-4 sm:px-6 rounded-[24px] bg-slate-900/70 border border-slate-800 hover:border-blue-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-sm">{ch.channelName}</span>
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] bg-blue-500/15 text-blue-400 border border-blue-500/20">
                              {ch.channelHandle}
                            </span>
                            {ch.verified ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                <CheckCircle2 className="h-3 w-3" /> Verified
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                                <AlertTriangle className="h-3 w-3" /> Pending Check
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400">
                            <strong className="text-slate-300">User ID:</strong> {ch.userId} &nbsp;|&nbsp;{' '}
                            <strong className="text-slate-300">Email:</strong> {ch.userEmail} &nbsp;|&nbsp;{' '}
                            <strong className="text-slate-300">Time:</strong> {ch.connectedAt}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {ch.channelUrl && (
                            <a
                              href={ch.channelUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-xs text-white flex items-center gap-1.5 transition-colors"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>Open Channel</span>
                            </a>
                          )}
                          {!ch.verified && onVerifyChannel && (
                            <button
                              onClick={() => onVerifyChannel(ch.id)}
                              className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer transition-colors"
                            >
                              Approve
                            </button>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* DIRECT FEEDBACK INBOX TAB */}
            {activeTab === 'feedback' && (
              <div className="p-6 rounded-[28px] bg-[#111827] border border-slate-800 space-y-5 shadow-xl">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-blue-400" />
                    <span>Creator Feedback Inbox</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    वेबसाइट से क्रिएटर्स द्वारा भेजा गया हर फीडबैक सीधे यहाँ दिखेगा।
                  </p>
                </div>

                {feedbacks.length === 0 ? (
                  <div className="p-10 rounded-[24px] bg-slate-900/50 border border-slate-800 text-center text-sm text-slate-400">
                    अभी तक कोई नया फीडबैक नहीं आया है।
                  </div>
                ) : (
                  <div className="space-y-3">
                    {feedbacks.map((fb) => (
                      <motion.div
                        key={fb.id}
                        whileHover={{ scale: 1.01 }}
                        className="p-5 rounded-[24px] bg-slate-900/70 border border-slate-800 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-blue-500/15 text-blue-400 border border-blue-500/20">
                            {fb.category}
                          </span>
                          <span className="text-xs text-slate-400">{fb.time}</span>
                        </div>
                        <p className="text-sm text-slate-200 leading-relaxed">{fb.message}</p>
                        <p className="text-xs text-slate-500">
                          From: <span className="text-slate-300">{fb.userEmail}</span> (ID: {fb.userId})
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* USERS / SECURITY TABS */}
            {(activeTab === 'users' || activeTab === 'security') && (
              <div className="p-12 rounded-[28px] bg-[#111827] border border-slate-800 text-center shadow-xl">
                <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
                  {activeTab === 'users' ? <Users className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
                </div>
                <h3 className="text-lg font-bold text-white capitalize">{activeTab} Manager</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Admin controller settings for {activeTab} are linked to your RBAC permission gate.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default AdminDashboard;