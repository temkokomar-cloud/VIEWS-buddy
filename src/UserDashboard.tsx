import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  BarChart3,
  Mic,
  Plus,
  UploadCloud,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  Phone,
  Mail,
  MessageCircle,
  LogOut,
  ChevronDown,
  AudioWaveform,
  X,
  Send,
  Loader2,
  Download,
  FileText,
  ShieldAlert,
  Briefcase,
  Users,
  Search,
  Tag,
  Bell,
  Lock,
  Youtube,
  User as UserIcon,
} from 'lucide-react';
import { FeedbackItem, ConnectedChannel } from './AdminDashboard';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'head_admin' | 'member' | 'creator' | 'user';
  status: 'active' | 'pending';
  photoURL?: string;
  category?: string;
}

interface UserDashboardProps {
  channelName?: string;
  subscriberCount?: number;
  isDemo?: boolean;
  user?: User | null;
  onExitDemo?: () => void;
  onLoginRedirect?: () => void;
  onLogout?: () => void;
  onSendFeedback?: (item: FeedbackItem) => void;
  onConnectChannel?: (channel: ConnectedChannel) => void;
}

type TabKey =
  | 'dashboard'
  | 'mentor'
  | 'analytics'
  | 'thumbnails'
  | 'script'
  | 'moderation'
  | 'deals'
  | 'team'
  | 'seo';

export function UserDashboard({
  channelName,
  subscriberCount = 12450,
  isDemo = false,
  user,
  onExitDemo,
  onLoginRedirect,
  onLogout,
  onSendFeedback,
  onConnectChannel,
}: UserDashboardProps) {
  const getRealName = () => {
    if (isDemo) return 'Demo Creator';
    if (user?.name && user.name.trim()) return user.name.trim();
    if (user?.email) {
      const prefix = user.email.split('@')[0].replace(/[._-]+/g, ' ');
      return prefix.charAt(0).toUpperCase() + prefix.slice(1);
    }
    return channelName || 'Creator';
  };

  const displayName = getRealName();
  const userInitial = displayName.charAt(0).toUpperCase();

  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');
  const [showContactMenu, setShowContactMenu] = useState(false);
  const [showPluginModal, setShowPluginModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [newChannelUrl, setNewChannelUrl] = useState('');
  const [linkedChannelName, setLinkedChannelName] = useState<string>(channelName || 'Not connected yet');

  // AI SEO State
  const [videoTitle, setVideoTitle] = useState('');
  const [seoResult, setSeoResult] = useState<{ optimizedTitle: string; tags: string[] } | null>(null);

  // Profile Preferences
  const [aiAlerts, setAiAlerts] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);

  // Unified AI Agent State
  const [promptInput, setPromptInput] = useState<string>('');
  const [isMicTyping, setIsMicTyping] = useState<boolean>(false);
  const [isLiveVoiceAgent, setIsLiveVoiceAgent] = useState<boolean>(false);
  const [conversation, setConversation] = useState<
    Array<{ sender: 'user' | 'agent'; text: string; isSpeech?: boolean }>
  >([
    {
      sender: 'agent',
      text: `Hello ${displayName}! I am your VIEWS Buddy AI Growth Agent. Type anything or click the blue voice wave icon to talk.`,
    },
  ]);

  // AI Shorts Thumbnail Generator State
  const [thumbTopic, setThumbTopic] = useState('');
  const [thumbLoading, setThumbLoading] = useState(false);
  const [generatedThumb, setGeneratedThumb] = useState<string | null>(null);

  // Script & Cold Open State
  const [scriptTopic, setScriptTopic] = useState('');
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);

  // Comment Moderation State
  const [comments, setComments] = useState([
    { id: 1, author: '@rahul_yt', text: 'Amazing editing! Part 2 kab aayega?', status: 'clean' },
    { id: 2, author: '@free_sub_bot', text: 'FREE SUBS CLICK LINK bit.ly/xyz', status: 'spam' },
    { id: 3, author: '@viewer_99', text: 'Audio was slightly low in the middle.', status: 'review' },
  ]);

  // Brand Deals State
  const [deals, setDeals] = useState([
    { id: 1, brand: 'TechGear India', amount: '₹15,000', status: 'Negotiating' },
    { id: 2, brand: 'AppBoost Studio', amount: '₹8,500', status: 'Paid' },
  ]);
  const [newBrand, setNewBrand] = useState('');
  const [newAmount, setNewAmount] = useState('');

  // Team Roles State
  const [team, setTeam] = useState([
    { id: 1, name: displayName, email: user?.email || 'creator@viewsbuddy.ai', role: 'Owner' },
    { id: 2, name: 'Video Editor', email: 'editor@viewsbuddy.ai', role: 'Editor' },
  ]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Editor');

  const handleSend = () => {
    if (!promptInput.trim()) return;
    const userText = promptInput;
    setConversation((prev) => [...prev, { sender: 'user', text: userText, isSpeech: isMicTyping }]);
    setPromptInput('');
    setIsMicTyping(false);

    setTimeout(() => {
      setConversation((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: `Analysis complete for "${userText}". Keep your first 5-second hook punchy to boost both CTR and retention.`,
          isSpeech: isLiveVoiceAgent,
        },
      ]);
    }, 600);
  };

  const handlePlugInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChannelUrl.trim()) return;

    const cleanInput = newChannelUrl.trim();
    const isHandle = cleanInput.startsWith('@');
    const resolvedName = isHandle ? cleanInput : '@' + (cleanInput.split('/').pop() || 'channel');
    setLinkedChannelName(resolvedName);

    const channelData: ConnectedChannel = {
      id: 'ch_' + Date.now(),
      userId: user?.id || 'usr_demo',
      userEmail: user?.email || 'creator@viewsbuddy.ai',
      channelName: isHandle ? cleanInput.replace('@', '') : 'Connected YouTube Channel',
      channelHandle: isHandle ? cleanInput : '@' + cleanInput.split('/').pop(),
      channelUrl: cleanInput.startsWith('http')
        ? cleanInput
        : `https://youtube.com/${cleanInput}`,
      connectedAt: new Date().toLocaleTimeString(),
      verified: false,
    };

    if (onConnectChannel) {
      onConnectChannel(channelData);
    }

    setShowPluginModal(false);
    setNewChannelUrl('');
    setConversation((prev) => [
      ...prev,
      {
        sender: 'agent',
        text: `Channel (${cleanInput}) plugged in! It has been mapped to your User ID and sent to the Admin Control Center for verification.`,
      },
    ]);
  };

  const handleGenerateThumbnail = async () => {
    if (!thumbTopic.trim()) return;
    setThumbLoading(true);
    try {
      const res = await fetch('http://localhost:8000/api/v1/thumbnail/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: thumbTopic, format: 'shorts_9_16' }),
      });
      const data = await res.json();
      setGeneratedThumb(data.image_url || null);
    } catch {
      setGeneratedThumb(
        `https://placehold.co/360x640/0f172a/60a5fa?text=${encodeURIComponent(
          'AI Shorts\n' + thumbTopic.slice(0, 24)
        )}`
      );
    } finally {
      setThumbLoading(false);
    }
  };

  const handleGenerateScript = () => {
    if (!scriptTopic.trim()) return;
    setGeneratedScript(
      `[0:00 - 0:05 COLD OPEN HOOK]\n"Stop scrolling! Almost 90% of creators make this one mistake with ${scriptTopic}..."\n\n[0:05 - 0:25 MAIN VALUE]\nQuickly show the problem, contrast it with the exact fix, and keep cuts under 2.5 seconds.\n\n[0:25 - 0:35 CALL TO ACTION]\n"Subscribe for Part 2 and drop your question below!"`
    );
  };

  const handleOptimizeSeo = () => {
    if (!videoTitle.trim()) return;
    setSeoResult({
      optimizedTitle: `${videoTitle.trim()} | VIRAL HACK 🔥`,
      tags: [
        'viral',
        'youtube growth',
        'content creation',
        'trending',
        'tips and tricks',
        'views booster',
        'creator economy',
      ],
    });
  };

  const handleAddDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrand.trim() || !newAmount.trim()) return;
    setDeals((prev) => [
      { id: Date.now(), brand: newBrand.trim(), amount: newAmount.trim(), status: 'Negotiating' },
      ...prev,
    ]);
    setNewBrand('');
    setNewAmount('');
  };

  const handleInviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setTeam((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: inviteEmail.split('@')[0],
        email: inviteEmail.trim(),
        role: inviteRole,
      },
    ]);
    setInviteEmail('');
  };

  const tabs: Array<{ id: TabKey; label: string }> = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'mentor', label: 'AI Mentor' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'thumbnails', label: 'Shorts Thumbnail AI' },
    { id: 'script', label: 'Script & Hook' },
    { id: 'moderation', label: 'Comments' },
    { id: 'deals', label: 'Brand Deals' },
    { id: 'team', label: 'Team Roles' },
    { id: 'seo', label: 'AI SEO & Tags' },
  ];

  const renderAgentInputBar = () => (
    <div className="flex items-center gap-2 bg-[#141a29]/90 border border-blue-500/25 rounded-full px-3 py-2 shadow-[0_0_28px_rgba(59,130,246,0.22)] backdrop-blur-xl">
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        type="button"
        onClick={() => setShowPluginModal(true)}
        className="h-9 w-9 flex items-center justify-center rounded-full text-slate-300 hover:bg-slate-700/70 hover:text-white transition-colors cursor-pointer shrink-0"
        title="Plug-in new channel"
      >
        <Plus className="h-5 w-5" />
      </motion.button>

      <input
        type="text"
        value={promptInput}
        onChange={(e) => setPromptInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        placeholder={
          isLiveVoiceAgent
            ? 'Live Voice Agent ON...'
            : isMicTyping
            ? 'Listening for voice-to-text...'
            : 'Ask ...'
        }
        className="flex-1 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none px-1 min-w-0"
      />

      {promptInput.trim() ? (
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          type="button"
          onClick={handleSend}
          className="h-9 w-9 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer shrink-0 shadow-lg shadow-blue-500/30"
          title="Send"
        >
          <Send className="h-4 w-4" />
        </motion.button>
      ) : (
        <>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => {
              setIsMicTyping(!isMicTyping);
              setIsLiveVoiceAgent(false);
            }}
            className={`h-9 w-9 flex items-center justify-center rounded-full transition-colors cursor-pointer shrink-0 ${
              isMicTyping
                ? 'bg-amber-500/20 text-amber-400 animate-pulse'
                : 'text-slate-300 hover:bg-slate-700/70 hover:text-white'
            }`}
            title="Voice Typing"
          >
            <Mic className="h-4 w-4" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => {
              setIsLiveVoiceAgent(!isLiveVoiceAgent);
              setIsMicTyping(false);
            }}
            className={`h-9 w-9 flex items-center justify-center rounded-full transition-all cursor-pointer shrink-0 ${
              isLiveVoiceAgent
                ? 'bg-blue-500 text-white ring-4 ring-blue-500/30 animate-pulse'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.45)]'
            }`}
            title="Direct AI Voice Agent"
          >
            <AudioWaveform className="h-4 w-4" />
          </motion.button>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-[#070A10] text-slate-100 flex flex-col font-sans selection:bg-blue-500/30">
      {/* Top Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#070A10]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.08, rotate: 4 }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25"
            >
              <ShieldCheck className="h-5 w-5 text-white" />
            </motion.div>
            <span className="text-lg font-bold tracking-tight text-white">
              VIEWS Buddy AI
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isDemo ? 'Demo Mode' : 'Creator Verified'}
            </span>
          </div>

          <nav className="flex items-center gap-2.5 text-sm relative">
            <div className="relative">
              <button
                onClick={() => setShowContactMenu(!showContactMenu)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/40 transition-all cursor-pointer text-xs font-semibold"
              >
                <HelpCircle className="h-4 w-4 text-blue-400" />
                <span className="hidden sm:inline">Help & Contact</span>
                <ChevronDown className="h-3 w-3" />
              </button>

              {showContactMenu && (
                <div className="absolute right-0 mt-2 w-60 rounded-[24px] bg-[#111827] border border-slate-800 shadow-2xl p-2 z-50 space-y-1">
                  <div className="px-3 py-2 text-xs font-semibold text-slate-400 border-b border-slate-800">
                    Support & FAQ
                  </div>
                  <a
                    href="tel:+919876543210"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-full text-xs text-slate-300 hover:bg-slate-800/70"
                  >
                    <Phone className="h-3.5 w-3.5 text-blue-400" />
                    <span>Call Support</span>
                  </a>
                  <a
                    href="mailto:support@viewsbuddy.ai"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-full text-xs text-slate-300 hover:bg-slate-800/70"
                  >
                    <Mail className="h-3.5 w-3.5 text-blue-400" />
                    <span>Email Support</span>
                  </a>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-full text-xs text-slate-300 hover:bg-slate-800/70 cursor-pointer">
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                    <span>WhatsApp Support</span>
                  </div>
                </div>
              )}
            </div>

            {isDemo && onLoginRedirect && (
              <button
                onClick={onLoginRedirect}
                className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Login
              </button>
            )}

            {(onLogout || onExitDemo) && (
              <button
                onClick={isDemo && onExitDemo ? onExitDemo : onLogout}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{isDemo ? 'Exit Demo' : 'Logout'}</span>
              </button>
            )}

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setShowProfileModal(true)}
              title="Open Profile"
              className="h-9 w-9 rounded-full overflow-hidden border-2 border-blue-500/60 bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-[0_0_14px_rgba(59,130,246,0.4)] cursor-pointer shrink-0"
            >
              {user?.photoURL ? (
                <img src={user.photoURL} alt={displayName} className="h-full w-full object-cover" />
              ) : (
                <span>{userInitial}</span>
              )}
            </motion.button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Welcome back, {displayName}
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              {user?.category ? `${user.category} Creator • ` : ''}
              AI Growth Engine managing {subscriberCount.toLocaleString()} Subscribers.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowPluginModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-[0_0_24px_rgba(59,130,246,0.35)] transition-all cursor-pointer w-fit"
          >
            <UploadCloud className="h-4 w-4" />
            <span>Plug-In New Channel</span>
          </motion.button>
        </div>

        {/* Tab Selection Bar */}
        <div className="flex gap-2 p-1.5 rounded-full bg-[#111827] border border-slate-800 shadow-[0_0_24px_rgba(59,130,246,0.1)] mb-8 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {activeTab === 'dashboard' && (
                  <>
                    <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-6 shadow-xl">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <BarChart3 className="h-5 w-5 text-blue-400" />
                            Impression-to-Click Ratio (CTR) Diagnostic
                          </h2>
                          <p className="text-xs text-slate-400 mt-1">
                            Benchmark: 8%–12% | Below 4% flagged for optimization
                          </p>
                        </div>
                        <div className="h-11 w-11 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                          <AlertTriangle className="h-5 w-5" />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-400">Current CTR: 3.4%</span>
                          <span className="text-emerald-400">Target: 8.5%</span>
                        </div>
                        <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full w-[34%] bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
                        </div>
                      </div>
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-[24px] bg-slate-900/50 border border-slate-800">
                          <h3 className="text-sm font-semibold text-slate-200 mb-1">
                            Critical Drop-off Window
                          </h3>
                          <p className="text-xs text-slate-400">
                            Detected an 8.5% viewer drop-off between{' '}
                            <strong className="text-slate-200">00:05 - 00:10</strong>.
                          </p>
                        </div>
                        <div className="p-4 rounded-[24px] bg-slate-900/50 border border-slate-800">
                          <h3 className="text-sm font-semibold text-slate-200 mb-1">
                            Hook Optimization
                          </h3>
                          <p className="text-xs text-slate-400">
                            Replace open introduction with an immediate visual loop to boost retention.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-6 shadow-xl">
                      <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                        <Lightbulb className="h-5 w-5 text-amber-400" />
                        Daily Trending Topics & Production Suggestions
                      </h2>
                      <div className="space-y-3">
                        {[
                          {
                            title: 'Why Most Creators Fail in Q1 (And How to Fix It)',
                            type: 'Long-Form Video',
                            hook: 'Start directly with the failed metric, then reveal the pivot.',
                          },
                          {
                            title: 'Secret Hack to Triple CTR in 60 Seconds',
                            type: 'YouTube Short',
                            hook: 'Show the before/after thumbnail in the first 2 seconds.',
                          },
                        ].map((item, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-[24px] bg-slate-900/50 border border-slate-800 hover:border-blue-500/40 transition-colors"
                          >
                            <div className="flex justify-between items-center gap-2 mb-1">
                              <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                              <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                {item.type}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400">{item.hook}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'mentor' && (
                  <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-6 shadow-xl flex flex-col h-[540px]">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-blue-400" />
                        AI Voice & Text Mentor
                      </h2>
                      {isLiveVoiceAgent && (
                        <span className="text-xs font-semibold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full animate-pulse">
                          Voice Agent Active
                        </span>
                      )}
                    </div>
                    <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2">
                      {conversation.map((msg, i) => (
                        <div
                          key={i}
                          className={`flex ${
                            msg.sender === 'user' ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-[24px] px-4 py-3 text-sm ${
                              msg.sender === 'user'
                                ? 'bg-blue-600 text-white rounded-br-sm'
                                : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-sm'
                            }`}
                          >
                            {msg.isSpeech && (
                              <AudioWaveform className="h-3.5 w-3.5 inline mr-1.5 text-blue-300" />
                            )}
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>
                    {renderAgentInputBar()}
                  </div>
                )}

                {activeTab === 'analytics' && (
                  <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-6 shadow-xl space-y-6">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-emerald-400" />
                      Deep Channel Analytics
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-5 rounded-[24px] bg-slate-900/60 border border-slate-800">
                        <span className="text-xs text-slate-400">Impressions (28d)</span>
                        <div className="text-2xl font-bold text-white mt-1">45.2K</div>
                      </div>
                      <div className="p-5 rounded-[24px] bg-slate-900/60 border border-slate-800">
                        <span className="text-xs text-slate-400">Avg View Duration</span>
                        <div className="text-2xl font-bold text-white mt-1">2m 48s</div>
                      </div>
                      <div className="p-5 rounded-[24px] bg-slate-900/60 border border-slate-800">
                        <span className="text-xs text-slate-400">Subscribers Gained</span>
                        <div className="text-2xl font-bold text-emerald-400 mt-1">+312</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'thumbnails' && (
                  <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-6 shadow-xl space-y-5">
                    <div>
                      <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-blue-400" />
                        AI Shorts Thumbnail Generator (9:16)
                      </h2>
                      <p className="text-xs text-slate-400 mt-1">
                        No upload needed—enter your low-CTR Short topic and AI will generate a high-click thumbnail.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#141a29] border border-blue-500/30 shadow-[0_0_24px_rgba(59,130,246,0.2)]">
                      <input
                        type="text"
                        value={thumbTopic}
                        onChange={(e) => setThumbTopic(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleGenerateThumbnail()}
                        placeholder="Enter Shorts topic (e.g., Haunted Room 304 Part 5)..."
                        className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none"
                      />
                      <button
                        onClick={handleGenerateThumbnail}
                        disabled={thumbLoading}
                        className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        {thumbLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Sparkles className="h-4 w-4" />
                        )}
                        <span>Generate</span>
                      </button>
                    </div>

                    {generatedThumb && (
                      <div className="flex flex-col items-center gap-4 pt-3">
                        <img
                          src={generatedThumb}
                          alt="Generated Shorts Thumbnail"
                          className="w-56 rounded-[24px] border border-slate-700 shadow-2xl"
                        />
                        <a
                          href={generatedThumb}
                          download="shorts-thumbnail.png"
                          className="px-5 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white flex items-center gap-2"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download Thumbnail</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'script' && (
                  <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-6 shadow-xl space-y-5">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <FileText className="h-5 w-5 text-indigo-400" />
                      YouTube Script & Cold Open Generator
                    </h2>
                    <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#141a29] border border-slate-700">
                      <input
                        type="text"
                        value={scriptTopic}
                        onChange={(e) => setScriptTopic(e.target.value)}
                        placeholder="Enter video topic for a 5-second viral hook..."
                        className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none"
                      />
                      <button
                        onClick={handleGenerateScript}
                        className="px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
                      >
                        Write Hook
                      </button>
                    </div>
                    {generatedScript && (
                      <pre className="p-5 rounded-[24px] bg-[#0B0F19] border border-slate-800 text-xs text-slate-200 whitespace-pre-wrap leading-relaxed font-sans">
                        {generatedScript}
                      </pre>
                    )}
                  </div>
                )}

                {activeTab === 'moderation' && (
                  <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-6 shadow-xl space-y-4">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <ShieldAlert className="h-5 w-5 text-rose-400" />
                      Automated Comment Moderation
                    </h2>
                    <div className="space-y-3">
                      {comments.map((c) => (
                        <div
                          key={c.id}
                          className="p-4 rounded-[24px] bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-3"
                        >
                          <div>
                            <div className="text-xs font-semibold text-white">{c.author}</div>
                            <p className="text-xs text-slate-300 mt-0.5">{c.text}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                                c.status === 'spam'
                                  ? 'bg-rose-500/15 text-rose-400'
                                  : c.status === 'review'
                                  ? 'bg-amber-500/15 text-amber-400'
                                  : 'bg-emerald-500/15 text-emerald-400'
                              }`}
                            >
                              {c.status}
                            </span>
                            {c.status === 'spam' && (
                              <button
                                onClick={() =>
                                  setComments((prev) => prev.filter((item) => item.id !== c.id))
                                }
                                className="px-3 py-1 rounded-full bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white text-[10px] font-semibold cursor-pointer"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'deals' && (
                  <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-6 shadow-xl space-y-5">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-emerald-400" />
                      Brand Deal & Sponsor Tracker
                    </h2>
                    <form onSubmit={handleAddDeal} className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={newBrand}
                        onChange={(e) => setNewBrand(e.target.value)}
                        placeholder="Brand name"
                        className="flex-1 px-4 py-2.5 rounded-full bg-[#0B0F19] border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                      />
                      <input
                        type="text"
                        value={newAmount}
                        onChange={(e) => setNewAmount(e.target.value)}
                        placeholder="Amount (e.g. ₹10,000)"
                        className="sm:w-44 px-4 py-2.5 rounded-full bg-[#0B0F19] border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                      />
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
                      >
                        Add Deal
                      </button>
                    </form>
                    <div className="space-y-2.5">
                      {deals.map((d) => (
                        <div
                          key={d.id}
                          className="px-5 py-3.5 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs"
                        >
                          <span className="font-semibold text-white">{d.brand}</span>
                          <span className="text-emerald-400 font-bold">{d.amount}</span>
                          <span className="px-3 py-1 rounded-full bg-blue-500/15 text-blue-400">
                            {d.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'team' && (
                  <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-6 shadow-xl space-y-5">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-400" />
                      Team Roles & Access
                    </h2>
                    <form onSubmit={handleInviteMember} className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        placeholder="Invite member email..."
                        className="flex-1 px-4 py-2.5 rounded-full bg-[#0B0F19] border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                      />
                      <select
                        value={inviteRole}
                        onChange={(e) => setInviteRole(e.target.value)}
                        className="px-4 py-2.5 rounded-full bg-[#0B0F19] border border-slate-800 text-sm text-white focus:outline-none"
                      >
                        <option value="Editor">Editor</option>
                        <option value="Analyst">Analyst</option>
                        <option value="Manager">Manager</option>
                      </select>
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
                      >
                        Invite
                      </button>
                    </form>
                    <div className="space-y-2.5">
                      {team.map((m) => (
                        <div
                          key={m.id}
                          className="px-5 py-3.5 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs"
                        >
                          <div>
                            <div className="font-semibold text-white">{m.name}</div>
                            <div className="text-slate-400">{m.email}</div>
                          </div>
                          <span className="px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-400 font-semibold">
                            {m.role}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI TITLE & SEO TAG OPTIMIZER */}
                {activeTab === 'seo' && (
                  <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-6 shadow-xl space-y-5">
                    <div>
                      <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Tag className="h-5 w-5 text-blue-400" />
                        AI Title & SEO Tag Optimizer
                      </h2>
                      <p className="text-xs text-slate-400 mt-1">
                        Turn regular ideas into viral YouTube titles and keyword ranks.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 px-1">Initial Video Title</label>
                        <input
                          type="text"
                          value={videoTitle}
                          onChange={(e) => setVideoTitle(e.target.value)}
                          placeholder="e.g. How I made an indie horror game in 30 days..."
                          className="w-full px-5 py-3.5 rounded-full bg-[#0B0F19] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <button
                        onClick={handleOptimizeSeo}
                        className="w-full py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors cursor-pointer shadow-lg shadow-blue-500/25"
                      >
                        Optimize for Viral Algorithm
                      </button>
                    </div>

                    {seoResult && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-5 rounded-[24px] bg-[#0B0F19] border border-slate-800 space-y-4"
                      >
                        <div>
                          <span className="text-[11px] font-semibold text-blue-400 uppercase">Optimized Title</span>
                          <p className="text-sm font-bold text-white mt-1">{seoResult.optimizedTitle}</p>
                        </div>
                        <div>
                          <span className="text-[11px] font-semibold text-indigo-400 uppercase">Rankable SEO Tags</span>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {seoResult.tags.map((t, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 rounded-full text-xs bg-slate-800 text-slate-300 border border-slate-700"
                              >
                                #{t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {activeTab !== 'mentor' && (
            <div className="rounded-[32px] border border-slate-800 bg-[#111827] p-5 shadow-xl flex flex-col h-[500px]">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-400" />
                  <h2 className="text-base font-bold text-white">AI Growth Agent</h2>
                </div>
                {isLiveVoiceAgent && (
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500 animate-ping" />
                )}
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-1">
                {conversation.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[90%] rounded-[22px] px-3.5 py-2.5 text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-blue-600 text-white rounded-br-sm'
                          : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-sm'
                      }`}
                    >
                      {msg.isSpeech && (
                        <AudioWaveform className="h-3 w-3 inline mr-1 text-blue-300" />
                      )}
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {renderAgentInputBar()}
            </div>
          )}
        </div>
      </div>

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111827] border border-slate-800 rounded-[32px] w-full max-w-md p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <UserIcon className="h-5 w-5 text-blue-400" />
                My Profile
              </h3>
              <button
                onClick={() => setShowProfileModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-[24px] bg-[#0B0F19] border border-slate-800">
              <div className="h-14 w-14 rounded-full overflow-hidden border-2 border-blue-500/60 bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shrink-0">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt={displayName} className="h-full w-full object-cover" />
                ) : (
                  <span>{userInitial}</span>
                )}
              </div>
              <div className="min-w-0">
                <div className="text-base font-bold text-white truncate">{displayName}</div>
                <div className="text-xs text-slate-400 truncate">
                  {user?.email || 'demo@viewsbuddy.ai'}
                </div>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/15 text-blue-400 uppercase">
                    {user?.role || 'creator'}
                  </span>
                  {user?.category && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/15 text-indigo-300">
                      {user.category}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between px-4 py-3 rounded-full bg-slate-900/70 border border-slate-800">
                <span className="flex items-center gap-2 text-slate-300">
                  <Youtube className="h-4 w-4 text-red-500" />
                  Linked Channel
                </span>
                <span className="text-white font-semibold truncate max-w-[160px]">
                  {linkedChannelName}
                </span>
              </div>

              <button
                onClick={() => setAiAlerts((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-full bg-slate-900/70 border border-slate-800 cursor-pointer"
              >
                <span className="flex items-center gap-2 text-slate-300">
                  <Sparkles className="h-4 w-4 text-blue-400" />
                  AI Growth Alerts
                </span>
                <span className={`font-bold ${aiAlerts ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {aiAlerts ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                onClick={() => setEmailNotifications((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-full bg-slate-900/70 border border-slate-800 cursor-pointer"
              >
                <span className="flex items-center gap-2 text-slate-300">
                  <Bell className="h-4 w-4 text-amber-400" />
                  Email Notifications
                </span>
                <span
                  className={`font-bold ${
                    emailNotifications ? 'text-emerald-400' : 'text-slate-500'
                  }`}
                >
                  {emailNotifications ? 'ON' : 'OFF'}
                </span>
              </button>

              <div className="flex items-center justify-between px-4 py-3 rounded-full bg-slate-900/70 border border-slate-800">
                <span className="flex items-center gap-2 text-slate-300">
                  <Lock className="h-4 w-4 text-emerald-400" />
                  Account Security
                </span>
                <span className="text-emerald-400 font-semibold">Protected</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Plug-In New Channel Modal */}
      {showPluginModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111827] border border-slate-800 rounded-[32px] w-full max-w-md p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Plug-In New Channel</h3>
              <button
                onClick={() => setShowPluginModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handlePlugInSubmit} className="space-y-4">
              <input
                type="text"
                required
                value={newChannelUrl}
                onChange={(e) => setNewChannelUrl(e.target.value)}
                placeholder="Enter YouTube Channel URL or @handle"
                className="w-full bg-[#0B0F19] border border-slate-700 rounded-full px-5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm transition-colors cursor-pointer shadow-lg shadow-blue-500/25"
              >
                Connect Channel
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default UserDashboard;