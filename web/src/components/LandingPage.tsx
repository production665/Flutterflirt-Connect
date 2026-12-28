import React from 'react';
import {
  Hash,
  Video,
  Headphones,
  MessageSquare,
  ShieldCheck,
  ArrowRight,
  Users,
  FolderLock,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { User, Workspace } from '../types';

interface LandingPageProps {
  user?: User | null;
  workspaces?: Workspace[];
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLaunchWorkspace?: (ws: Workspace) => void;
  onCreateWorkspace?: () => void;
  onSwitchAccount?: () => void;
  onOpenProfile?: () => void;
  onInstantMeet?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  user,
  workspaces = [],
  onOpenAuth,
  onLaunchWorkspace,
  onCreateWorkspace,
  onSwitchAccount,
  onOpenProfile,
  onInstantMeet,
}) => {
  return (
    <div className="h-screen overflow-y-auto bg-[#F8FAFC] text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-8 min-w-0">
            <a href="/" className="flex items-center gap-2.5 flex-shrink-0">
              <img
                src="/logo.png"
                alt="FlutterFlirt Connect"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl shadow-md shadow-indigo-600/15 object-cover"
              />
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 whitespace-nowrap">
                FlutterFlirt <span className="text-indigo-600">Connect</span>
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
              <a href="#features" className="hover:text-slate-900 transition-colors">
                Features
              </a>
              <a href="#channels" className="hover:text-slate-900 transition-colors">
                Channels & Meet
              </a>
              <a href="#security" className="hover:text-slate-900 transition-colors">
                Security
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {user ? (
              <>
                <button
                  onClick={onOpenProfile}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-600 bg-slate-100 hover:bg-indigo-50 border border-slate-200 rounded-xl transition-all cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-[11px]">
                    {user.full_name?.charAt(0)?.toUpperCase() || 'U'}
                  </span>
                  <span className="hidden sm:inline">{user.full_name}</span>
                </button>
                <button
                  onClick={onSwitchAccount}
                  className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-xl transition-all cursor-pointer"
                >
                  Switch Account
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onOpenAuth('login')}
                  className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 rounded-xl transition-colors cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => onOpenAuth('register')}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-[#131735] to-indigo-950 text-white pt-16 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
              Team Chat, Instant Meetings & Live Huddles
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
              Where teams{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-300 bg-clip-text text-transparent">
                chat, meet, and ship
              </span>{' '}
              together.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Organize conversations in channels, message teammates in real time, launch Google Meet-style video calls, and collaborate in one unified workspace.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {user && workspaces.length > 0 ? (
                <button
                  onClick={() => onLaunchWorkspace?.(workspaces[0])}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
                >
                  Open {workspaces[0].name} <ArrowRight className="w-4 h-4" />
                </button>
              ) : user ? (
                <button
                  onClick={onCreateWorkspace}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
                >
                  Create Workspace <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => onOpenAuth('register')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
                >
                  Start Free Workspace <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {onInstantMeet && (
                <button
                  onClick={onInstantMeet}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-all cursor-pointer"
                >
                  <Video className="w-4 h-4 text-indigo-300" /> Instant Meeting
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Real-time Channels & DMs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> HD Video Meetings
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Web & Android App
              </span>
            </div>
          </div>

          {/* Sleek Product Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-slate-900/90 border border-white/10 shadow-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-xs font-semibold text-slate-400"># general · FlutterFlirt Connect</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-300">
                    <Hash className="w-4 h-4" /> Team Channels
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Keep projects organized with public/private channels, threads, polls, and pinned updates.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                    <Video className="w-4 h-4" /> Instant Meetings
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Share a clean meeting code, admit guests from the waiting room, and collaborate live.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Built for Teams</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Everything your team needs in one place
          </h2>
          <p className="text-sm text-slate-600 mt-3">
            No switching between separate chat and video apps. Everything works together seamlessly.
          </p>
        </div>

        <div id="channels" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: MessageSquare,
              title: 'Channels & Direct Messages',
              desc: 'Real-time Socket.IO messaging with threaded replies, polls, unread badges, and global search.',
            },
            {
              icon: Video,
              title: 'Instant Video Meetings',
              desc: 'Google Meet-style calls with shareable codes, host admit/decline, raise hand, reactions, and in-call chat.',
            },
            {
              icon: Headphones,
              title: 'Live Huddles',
              desc: 'Jump into quick audio/video huddles directly from any channel without scheduling a meeting.',
            },
            {
              icon: Users,
              title: 'Multi-Workspace & Directories',
              desc: 'Switch between organization workspaces, browse people & channels, and invite teammates by email.',
            },
            {
              icon: FolderLock,
              title: 'Secure S3 File & Avatar Storage',
              desc: 'Upload profile photos and share attachments securely using presigned AWS S3 URLs.',
            },
            {
              icon: ShieldCheck,
              title: 'Workspace Security',
              desc: 'Tenant-isolated workspaces, role-based access, and 7-day persistent encrypted sessions.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              id={title === 'Workspace Security' ? 'security' : undefined}
              className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="FlutterFlirt Connect" className="w-7 h-7 rounded-lg object-cover" />
            <span className="font-bold text-sm text-slate-900">
              FlutterFlirt <span className="text-indigo-600">Connect</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href="/terms" className="hover:text-indigo-600 font-medium transition-colors">
              Terms & Conditions
            </a>
            <a href="mailto:info@flutterflirt.com" className="hover:text-indigo-600 font-medium transition-colors">
              info@flutterflirt.com
            </a>
            <span>© {new Date().getFullYear()} FlutterFlirt Private Limited</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
