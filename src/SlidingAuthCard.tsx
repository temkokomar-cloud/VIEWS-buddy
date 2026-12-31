import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Lock,
  User,
  ShieldCheck,
  ArrowRight,
  ChevronRight,
  Youtube,
  Award,
  BarChart3,
  AlertCircle,
} from 'lucide-react';

export type UserRole = 'creator' | 'member' | 'head_admin';

interface SlidingAuthCardProps {
  onLoginSuccess: (role: UserRole, userData?: { name?: string; email: string }) => void;
  onRegisterSuccess?: () => void;
  onGoogleAuth?: () => void;
  onDemoAccess?: () => void;
  onLaunchDemo?: () => void;
  initialView?: 'login' | 'register';
}

const API_BASE_URL = 'https://views-buddy-gold.vercel.app/';

export function SlidingAuthCard({
  onLoginSuccess,
  onRegisterSuccess,
  onGoogleAuth,
  onDemoAccess,
  onLaunchDemo,
  initialView = 'login',
}: SlidingAuthCardProps) {
  const [isSignUp, setIsSignUp] = useState(initialView === 'register');
  const [role, setRole] = useState<UserRole>('creator');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsSignUp(initialView === 'register');
  }, [initialView]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const endpoint = isSignUp ? '/api/v1/auth/register' : '/api/v1/auth/login';
      const payload = isSignUp
        ? { name, email, password, role }
        : { email, password, role };

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || 'Authentication failed. Please check your credentials.');
        setLoading(false);
        return;
      }

      if (isSignUp) {
        setIsSignUp(false);
        setPassword('');
        if (onRegisterSuccess) {
          onRegisterSuccess();
        }
        return;
      }

      onLoginSuccess(data.role as UserRole, {
        name: data.name || name,
        email: data.email || email,
      });
    } catch (err) {
      setError('Server connection error. Make sure main.py is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleClick = () => {
    setError(null);
    if (onGoogleAuth) {
      onGoogleAuth();
    } else {
      onLoginSuccess('creator');
    }
  };

  const handleDemoClick = () => {
    if (onLaunchDemo) {
      onLaunchDemo();
    } else if (onDemoAccess) {
      onDemoAccess();
    } else {
      onLoginSuccess('creator');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 bg-[#0B0F19] relative overflow-hidden font-sans">
      {/* Soft Ambient Glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-cyan-900/10 blur-3xl" />

      {/* Main Split-Screen Card */}
      <div className="relative z-10 w-full max-w-[960px] rounded-[24px] overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border border-slate-800 bg-[#111827] grid grid-cols-1 md:grid-cols-2">
        {/* Left Pane: Sign In / Sign Up */}
        <div className="p-8 sm:p-11 flex flex-col justify-center bg-[#111827]">
          {/* Updated Brand Logo: Shield with Checkmark */}
          <div className="flex items-center gap-3 mb-7">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
              <svg 
                className="h-6 w-6 text-white" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              VIEWS Buddy AI
            </span>
          </div>

          {/* Heading */}
          <div className="mb-6">
            <h1 className="text-[26px] font-bold tracking-tight text-white leading-tight">
              {isSignUp ? 'Create your account' : 'Sign in to VIEWS Buddy AI'}
            </h1>
            <p className="text-slate-400 text-sm mt-1.5">
              {isSignUp
                ? 'Set up your role-based access'
                : 'Sign in to access your dashboard & analytics'}
            </p>
          </div>

          {/* Login / Sign Up Pill Toggle */}
          <div className="flex bg-[#1E293B] p-1 rounded-full mb-5 relative border border-slate-800">
            <motion.div
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-blue-600 rounded-full shadow-md shadow-blue-600/30"
              animate={{ x: isSignUp ? '100%' : '0%' }}
            />
            <button
              type="button"
              onClick={() => {
                setIsSignUp(false);
                setError(null);
              }}
              className={`relative z-10 w-1/2 py-2 text-sm font-semibold transition-colors ${
                !isSignUp ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setIsSignUp(true);
                setError(null);
              }}
              className={`relative z-10 w-1/2 py-2 text-sm font-semibold transition-colors ${
                isSignUp ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Continue with Google Button */}
          <button
            type="button"
            onClick={handleGoogleClick}
            className="w-full py-2.5 px-4 bg-[#1E293B] hover:bg-slate-700/80 text-white font-semibold text-sm rounded-xl border border-slate-700/80 transition-colors flex items-center justify-center gap-3 cursor-pointer"
          >
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="relative my-5 flex items-center">
            <div className="flex-grow border-t border-slate-800" />
            <span className="mx-3 text-xs font-medium text-slate-500">Or</span>
            <div className="flex-grow border-t border-slate-800" />
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-3.5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-red-400 text-xs">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Email & Password Form */}
          <AnimatePresence mode="wait">
            <motion.form
              key={isSignUp ? 'signup' : 'login'}
              initial={{ opacity: 0, x: isSignUp ? 14 : -14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isSignUp ? -14 : 14 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-3.5"
            >
              {isSignUp && (
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-colors"
                  />
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-colors"
                />
              </div>

              {/* Role Dropdown */}
              <div className="relative">
                <ShieldCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full pl-10 pr-9 py-2.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-colors cursor-pointer"
                >
                  <option value="creator" className="bg-[#111827]">
                    Creator Login
                  </option>
                  <option value="member" className="bg-[#111827]">
                    Group Member
                  </option>
                  <option value="head_admin" className="bg-[#111827]">
                    Admin Control
                  </option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 mt-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 cursor-pointer"
              >
                <span>
                  {loading
                    ? 'Please wait...'
                    : isSignUp
                    ? 'Create Account'
                    : 'Next'}
                </span>
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </motion.form>
          </AnimatePresence>
        </div>

        {/* Center Chevron Divider Button */}
        <button
          type="button"
          onClick={() => {
            setIsSignUp((prev) => !prev);
            setError(null);
          }}
          aria-label="Toggle Login or Sign Up"
          className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-[#1E293B] border border-slate-700 shadow-md text-slate-400 hover:text-white hover:border-slate-500 hover:scale-105 transition-all cursor-pointer"
        >
          <ChevronRight
            className={`h-5 w-5 transition-transform duration-200 ${
              isSignUp ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Right Pane: Try Demo Access */}
        <div className="relative bg-gradient-to-br from-[#1E293B]/60 via-[#1E1B4B]/50 to-[#0F172A]/80 p-8 sm:p-11 flex flex-col items-center justify-between text-center border-t md:border-t-0 md:border-l border-slate-800 overflow-hidden">
          <div className="flex-1 flex flex-col items-center justify-center pt-6 pb-8">
            <h2 className="text-[28px] font-bold text-white mb-3 tracking-tight">
              Try Demo Access
            </h2>
            <p className="text-slate-400 text-[15px] max-w-[280px] leading-relaxed mb-7">
              Explore YouTube content protection & analytics instantly. No sign-up required.
            </p>
            <button
              type="button"
              onClick={handleDemoClick}
              className="px-7 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              Launch Demo Mode
            </button>
          </div>

          <div className="relative w-full max-w-[340px] h-32 mt-2 select-none pointer-events-none">
            <div className="absolute inset-x-4 bottom-0 h-24 rounded-t-2xl bg-white/5 border border-white/10 backdrop-blur-sm" />

            <div className="absolute left-0 top-1 flex items-center gap-2.5 bg-[#1E293B]/90 backdrop-blur-md border border-slate-700 rounded-xl px-3 py-2 shadow-lg">
              <div className="h-7 w-7 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400">
                <Youtube className="h-4 w-4" />
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-16 rounded-full bg-slate-600" />
                <div className="h-1.5 w-10 rounded-full bg-slate-700" />
              </div>
            </div>

            <div className="absolute right-0 top-0 flex items-center gap-2 bg-[#1E293B]/90 backdrop-blur-md border border-slate-700 rounded-xl px-3 py-2 shadow-lg">
              <div className="h-7 w-7 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400">
                <Award className="h-4 w-4" />
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-14 rounded-full bg-slate-600" />
                <div className="h-1.5 w-9 rounded-full bg-slate-700" />
              </div>
            </div>

            <div className="absolute right-4 bottom-3 flex items-center gap-2.5 bg-[#1E293B]/95 backdrop-blur-md border border-slate-700 rounded-xl px-3 py-2 shadow-lg">
              <div className="h-7 w-7 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400">
                <BarChart3 className="h-4 w-4" />
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-14 rounded-full bg-slate-600" />
                <div className="h-1.5 w-20 rounded-full bg-slate-700" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SlidingAuthCard;