import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Sparkles,
  TrendingUp,
  Clapperboard,
  DollarSign,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Copy,
  Check,
  Volume2,
  VolumeX,
  User as UserIcon,
} from 'lucide-react';

export interface MeetingHandoffData {
  title: string;
  hook: string;
  script: string;
  tags: string[];
}

interface TeamMeetingProps {
  onClose?: () => void;
  onOpenEditor?: (data: MeetingHandoffData) => void;
  channelName?: string;
}

type AgentId = 'analytics' | 'script' | 'editor' | 'seo';

interface AgentConfig {
  id: AgentId;
  name: string;
  role: string;
  color: string;
  borderGlow: string;
  badgeBg: string;
  icon: React.ReactNode;
  pitch: number;
  rate: number;
  lang: string;
}

interface DialogueLine {
  agent: AgentId | 'boss';
  text: string;
  previewCard?: {
    label: string;
    value: string;
    sub: string;
  };
}

const AGENTS: AgentConfig[] = [
  {
    id: 'analytics',
    name: 'Arjun',
    role: 'Analytics & Growth Agent',
    color: 'from-blue-500 to-cyan-500',
    borderGlow: 'border-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.35)]',
    badgeBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    icon: <BarChart3 className="h-5 w-5" />,
    pitch: 0.9,
    rate: 1.05,
    lang: 'hi-IN',
  },
  {
    id: 'script',
    name: 'Riya',
    role: 'Trend & Script Agent',
    color: 'from-purple-500 to-pink-500',
    borderGlow: 'border-pink-400 shadow-[0_0_25px_rgba(244,114,182,0.35)]',
    badgeBg: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    icon: <TrendingUp className="h-5 w-5" />,
    pitch: 1.15,
    rate: 1.08,
    lang: 'hi-IN',
  },
  {
    id: 'editor',
    name: 'Kabir',
    role: 'Pro Editor Agent',
    color: 'from-amber-500 to-orange-500',
    borderGlow: 'border-amber-400 shadow-[0_0_25px_rgba(251,191,36,0.35)]',
    badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    icon: <Clapperboard className="h-5 w-5" />,
    pitch: 0.85,
    rate: 1.0,
    lang: 'hi-IN',
  },
  {
    id: 'seo',
    name: 'Neha',
    role: 'Revenue & SEO Agent',
    color: 'from-emerald-500 to-teal-500',
    borderGlow: 'border-emerald-400 shadow-[0_0_25px_rgba(52,211,153,0.35)]',
    badgeBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    icon: <DollarSign className="h-5 w-5" />,
    pitch: 1.2,
    rate: 1.02,
    lang: 'hi-IN',
  },
];

const QUICK_STANDUP_SCRIPT: DialogueLine[] = [
  {
    agent: 'analytics',
    text: 'Good evening Boss! Pichle 24 ghante mein channel par views steady hain, aur Shorts retention 68% chal raha hai. Best upload time aaj shaam 7:30 PM rahega.',
    previewCard: {
      label: 'Peak Upload Slot',
      value: '7:30 PM IST',
      sub: 'Retention +14% higher on evening drops',
    },
  },
  {
    agent: 'script',
    text: 'Maine aaj ka top trending horror-suspense topic lock kar diya hai. 3-second ka opening hook aur 3-clip script ready karke Kabir ko bhej di hai.',
    previewCard: {
      label: 'Hook Ready',
      value: '3-Sec Cold Open',
      sub: 'Doors & sudden sound suspense trope',
    },
  },
  {
    agent: 'editor',
    text: 'Script mil gayi hai Boss! Title 58 characters ke andar optimize kar diya hai aur pacing ke hisaab se SFX timeline set hai. Pro Editor mein open karne ke liye ready hai.',
    previewCard: {
      label: 'Title Status',
      value: '54 / 60 Chars',
      sub: 'Optimal CTR length achieved',
    },
  },
  {
    agent: 'seo',
    text: 'SEO score 92/100 hai. Tags aur description ready hain. Ek week tak agar CTR 6% se kam raha, to hum thumbnail aur title auto-swap kar denge.',
    previewCard: {
      label: 'SEO Score',
      value: '92 / 100',
      sub: 'High-intent keywords mapped',
    },
  },
];

const SAMPLE_HANDOFF: MeetingHandoffData = {
  title: 'Raat 12 Baje Darwaza Khud Kyun Khula? | Horror Short',
  hook: 'Raat ke 12 bajte hi kamre ka darwaza apne aap teen baar khula—aur andar koi nahi tha.',
  script:
    '[Clip 1 - 0-10s] Camera slowly zooms toward a dark bedroom door. Sudden knock sound. Narrator: "Raat ke 12 bajte hi darwaza khud khulne laga..."\n[Clip 2 - 10-20s] Chair slides slightly across the floor. Bulb flickers and bursts.\n[Clip 3 - 20-30s] Footsteps approach from off-screen. Sudden silence. Part 2 cliffhanger.',
  tags: ['horror short', 'hindi horror story', 'suspense shorts', 'fametum kahani', 'real ghost story'],
};

export const TeamMeeting: React.FC<TeamMeetingProps> = ({
  onClose,
  onOpenEditor,
  channelName = 'VIEWS Buddy Studio',
}) => {
  const [meetingState, setMeetingState] = useState<'lobby' | 'active' | 'ended'>('lobby');
  const [mode, setMode] = useState<'quick' | 'deep'>('quick');
  const [stepIndex, setStepIndex] = useState(-1);
  const [activeSpeaker, setActiveSpeaker] = useState<AgentId | 'boss' | null>(null);
  const [caption, setCaption] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [bossCommand, setBossCommand] = useState('');
  const [savedRules, setSavedRules] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const speakText = (text: string, agentId: AgentId | 'boss', onEnd?: () => void) => {
    if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      timerRef.current = window.setTimeout(() => {
        onEnd?.();
      }, 3200);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const agent = AGENTS.find((a) => a.id === agentId);
    utterance.lang = agent?.lang || 'hi-IN';
    utterance.pitch = agent?.pitch || 1.0;
    utterance.rate = agent?.rate || 1.0;
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (meetingState !== 'active' || stepIndex < 0) return;
    if (stepIndex >= QUICK_STANDUP_SCRIPT.length) {
      setActiveSpeaker(null);
      setCaption('Sabhi agents ne apni report de di hai Boss! Ab aap apna rule ya command de sakte hain.');
      return;
    }

    const line = QUICK_STANDUP_SCRIPT[stepIndex];
    setActiveSpeaker(line.agent);
    setCaption(line.text);

    speakText(line.text, line.agent, () => {
      timerRef.current = window.setTimeout(() => {
        setStepIndex((prev) => prev + 1);
      }, 500);
    });

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meetingState, stepIndex]);

  const startMeeting = () => {
    setMeetingState('active');
    setStepIndex(0);
  };

  const leaveMeeting = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    setActiveSpeaker(null);
    setMeetingState('ended');
  };

  const handleSendCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = bossCommand.trim();
    if (!cmd) return;

    setSavedRules((prev) => [...prev, cmd]);
    setBossCommand('');
    setActiveSpeaker('boss');
    setCaption(`Boss Command: "${cmd}" — Team ne note kar liya hai!`);

    timerRef.current = window.setTimeout(() => {
      setActiveSpeaker('editor');
      const reply = 'Done Boss! Aapka rule apply kar diya gaya hai.';
      setCaption(reply);
      speakText(reply, 'editor', () => setActiveSpeaker(null));
    }, 900);
  };

  const copySummary = () => {
    const notes = [
      `Team Meeting Notes — ${channelName}`,
      `• Arjun (Analytics): Best upload time 7:30 PM IST (68% retention)`,
      `• Riya (Script): 3-sec hook & 3-clip suspense script ready`,
      `• Kabir (Editor): Title optimized (54/60 chars) & SFX timeline set`,
      `• Neha (SEO): Score 92/100; auto-swap thumbnail rule active`,
      ...(savedRules.length ? [`• Boss Rules: ${savedRules.join(' | ')}`] : []),
    ].join('\n');
    navigator.clipboard.writeText(notes);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentLine = stepIndex >= 0 && stepIndex < QUICK_STANDUP_SCRIPT.length ? QUICK_STANDUP_SCRIPT[stepIndex] : null;

  return (
    <div className="min-h-screen w-full bg-[#070A10] text-slate-100 p-4 sm:p-6 flex flex-col justify-between font-sans">
      {/* Top Bar */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">Team Meeting</h1>
            <p className="text-xs text-slate-400">{channelName} • 4 Agents Online</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setVoiceEnabled((v) => !v)}
            className="p-2.5 rounded-full bg-slate-900 border border-slate-700 hover:border-indigo-500/50 text-slate-300 cursor-pointer"
            title={voiceEnabled ? 'Mute Agent Voices' : 'Enable Agent Voices'}
          >
            {voiceEnabled ? <Volume2 className="h-4 w-4 text-emerald-400" /> : <VolumeX className="h-4 w-4 text-rose-400" />}
          </button>
          {onClose && meetingState !== 'active' && (
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-full bg-slate-900 border border-slate-700 text-xs font-semibold hover:bg-slate-800 cursor-pointer"
            >
              Back to Dashboard
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl w-full mx-auto flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {/* LOBBY */}
          {meetingState === 'lobby' && (
            <motion.div
              key="lobby"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              className="max-w-xl mx-auto w-full p-8 rounded-[32px] bg-[#111827] border border-slate-800 text-center shadow-2xl space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Team is ready in the room
              </div>
              <h2 className="text-2xl font-bold">Start Your Daily Creator Standup</h2>
              <p className="text-sm text-slate-400">
                Arjun (Analytics), Riya (Script), Kabir (Pro Editor), aur Neha (SEO) aapko Hinglish mein channel report denge.
              </p>

              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setMode('quick')}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-all ${
                    mode === 'quick'
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  Quick Standup (30s)
                </button>
                <button
                  onClick={() => setMode('deep')}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-all ${
                    mode === 'deep'
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  Deep Strategy (2m)
                </button>
              </div>

              <button
                onClick={startMeeting}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 font-bold text-sm shadow-lg shadow-indigo-600/30 cursor-pointer transition-all"
              >
                Join Team Meeting →
              </button>
            </motion.div>
          )}

          {/* ACTIVE MEETING GRID */}
          {meetingState === 'active' && (
            <motion.div
              key="active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              {/* Top Boss Tile */}
              <div
                className={`mx-auto max-w-sm p-4 rounded-[24px] bg-[#111827] border flex items-center justify-between transition-all ${
                  activeSpeaker === 'boss'
                    ? 'border-indigo-400 shadow-[0_0_24px_rgba(99,102,241,0.35)]'
                    : 'border-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center">
                    <UserIcon className="h-6 w-6 text-indigo-300" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">You (Boss)</div>
                    <div className="text-[11px] text-slate-400">Channel Owner</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  HOST
                </span>
              </div>

              {/* 4 AI Agents Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {AGENTS.map((agent) => {
                  const isSpeaking = activeSpeaker === agent.id;
                  const showPreview = isSpeaking && currentLine?.agent === agent.id && currentLine.previewCard;

                  return (
                    <motion.div
                      key={agent.id}
                      animate={{ scale: isSpeaking ? 1.03 : 1 }}
                      className={`relative p-5 rounded-[28px] bg-[#111827] border transition-all flex flex-col justify-between min-h-[190px] ${
                        isSpeaking ? agent.borderGlow : 'border-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div
                          className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${agent.color} flex items-center justify-center text-white shadow-lg`}
                        >
                          {agent.icon}
                        </div>

                        {/* Sound Wave Indicator */}
                        {isSpeaking && (
                          <div className="flex items-end gap-1 h-5">
                            {[1, 2, 3, 4].map((bar) => (
                              <motion.span
                                key={bar}
                                animate={{ height: ['20%', '100%', '35%'] }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 0.55,
                                  delay: bar * 0.1,
                                }}
                                className="w-1 rounded-full bg-white"
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-4">
                        <h3 className="font-bold text-base text-white">{agent.name}</h3>
                        <span
                          className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${agent.badgeBg}`}
                        >
                          {agent.role}
                        </span>
                      </div>

                      {/* Live Screen-Share Preview Pop-up */}
                      {showPreview && currentLine?.previewCard && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-3 p-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-left"
                        >
                          <div className="text-[10px] text-slate-400 uppercase font-semibold">
                            {currentLine.previewCard.label}
                          </div>
                          <div className="text-xs font-bold text-white">{currentLine.previewCard.value}</div>
                          <div className="text-[10px] text-slate-400">{currentLine.previewCard.sub}</div>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Live Caption Bar */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center min-h-[60px] flex items-center justify-center">
                <p className="text-sm text-slate-200 leading-relaxed">
                  {caption || 'Connecting to your team...'}
                </p>
              </div>
            </motion.div>
          )}

          {/* ENDED / SUMMARY NOTES */}
          {meetingState === 'ended' && (
            <motion.div
              key="ended"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xl mx-auto w-full p-8 rounded-[32px] bg-[#111827] border border-slate-800 shadow-2xl space-y-6"
            >
              <div className="text-center space-y-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 text-rose-400 text-xs font-semibold border border-rose-500/25">
                  You left the meeting
                </span>
                <h2 className="text-2xl font-bold pt-2">Meeting Action Checklist</h2>
              </div>

              <div className="space-y-3 text-sm">
                {[
                  { who: 'Arjun (Analytics)', note: 'Best upload time: aaj shaam 7:30 PM IST' },
                  { who: 'Riya (Script)', note: '3-sec hook & 3-clip horror script sent to Editor' },
                  { who: 'Kabir (Editor)', note: 'Title optimized (54/60 chars) & SFX timeline ready' },
                  { who: 'Neha (SEO)', note: 'SEO Score 92/100; thumbnail auto-swap rule set' },
                ].map((item) => (
                  <div
                    key={item.who}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800"
                  >
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">{item.who}</div>
                      <div className="text-xs text-slate-400">{item.note}</div>
                    </div>
                  </div>
                ))}

                {savedRules.map((rule, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30"
                  >
                    <Sparkles className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-indigo-300">Boss Rule #{i + 1}</div>
                      <div className="text-xs text-slate-300">{rule}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={copySummary}
                  className="flex-1 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Notes Copied!' : 'Copy Summary'}
                </button>
                <button
                  onClick={() => onOpenEditor?.(SAMPLE_HANDOFF)}
                  className="flex-1 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-600/25"
                >
                  Open in Pro Editor
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls Bar (Active Meeting Only) */}
      {meetingState === 'active' && (
        <div className="max-w-4xl w-full mx-auto mt-6 flex flex-col sm:flex-row items-center gap-3">
          <form onSubmit={handleSendCommand} className="flex-1 w-full flex items-center gap-2">
            <input
              value={bossCommand}
              onChange={(e) => setBossCommand(e.target.value)}
              placeholder='Type Boss Rule (e.g. "Title 50 chars ke andar rakho")...'
              className="flex-1 px-5 py-3 rounded-full bg-slate-900 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
              title="Send Rule"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted((m) => !m)}
              className={`p-3 rounded-full border cursor-pointer ${
                isMuted
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                  : 'bg-slate-900 border-slate-700 text-slate-200'
              }`}
              title={isMuted ? 'Unmute Mic' : 'Mute Mic'}
            >
              {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
            <button
              onClick={leaveMeeting}
              className="px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <PhoneOff className="h-4 w-4" />
              Leave Meeting
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamMeeting;