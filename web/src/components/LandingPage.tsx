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
  CheckCircle2,
  Lock,
  Calendar,
} from 'lucide-react';
import { User, Workspace } from '../types';
import { ScheduleMeetingModal } from './ScheduleMeetingModal';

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
  const [showScheduleMeet, setShowScheduleMeet] = React.useState(false);
  return (
    <div className="h-screen overflow-y-auto bg-[#F8FAFC] text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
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
              <button
                type="button"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="hover:text-slate-900 transition-colors cursor-pointer"
              >
                Features
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('channels')?.scrollIntoView({ behavior: 'smooth' })}
                className="hover:text-slate-900 transition-colors cursor-pointer"
              >
                Channels & Meet
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('security')?.scrollIntoView({ behavior: 'smooth' })}
                className="hover:text-slate-900 transition-colors cursor-pointer"
              >
                Security
              </button>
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

      {/* Slack-Style Centered Hero + App Mockup */}
      <section className="relative overflow-hidden pt-14 pb-20 px-6 bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#312E81] text-white">
        {/* Soft Floating Light Gradient Orbs */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-400/25 blur-3xl animate-pulse" />
        <div className="pointer-events-none absolute top-20 -right-24 w-96 h-96 rounded-full bg-violet-300/20 blur-3xl animate-pulse" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-sky-300/15 blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
            Made for people.{' '}
            <span className="bg-gradient-to-r from-indigo-300 to-violet-200 bg-clip-text text-transparent">
              Built for teamwork.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Bring your team together in organized channels, real-time direct messages, live huddles, and instant Google Meet-style video calls—across Web and Android.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            {user && workspaces.length > 0 ? (
              <button
                onClick={() => onLaunchWorkspace?.(workspaces[0])}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
              >
                Launch {workspaces[0].name} <ArrowRight className="w-4 h-4" />
              </button>
            ) : user ? (
              <button
                onClick={onCreateWorkspace}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
              >
                Create Workspace <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => onOpenAuth('register')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
              >
                Get Started Free <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {onInstantMeet && (
              <button
                onClick={onInstantMeet}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
              >
                <Video className="w-4 h-4 text-indigo-300" /> Start Instant Meeting
              </button>
            )}
            <button
              onClick={() => setShowScheduleMeet(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-indigo-300" /> Schedule Meeting
            </button>
          </div>

          {/* Logged-in Slack-style Workspace Picker */}
          {user && (
            <div className="max-w-2xl mx-auto mt-6 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 text-left space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-200">
                  Workspaces for {user.email}
                </span>
                {onCreateWorkspace && (
                  <button
                    onClick={onCreateWorkspace}
                    className="text-xs font-semibold text-indigo-200 hover:text-white cursor-pointer"
                  >
                    + New Workspace
                  </button>
                )}
              </div>
              {workspaces.length === 0 ? (
                <div className="text-xs text-slate-300 px-1 py-2">No workspaces yet. Create one to get started!</div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
                  {workspaces.map((ws) => (
                    <div
                      key={ws.id}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-between gap-2.5 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shrink-0">
                          {ws.name[0]?.toUpperCase() || 'W'}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">{ws.name}</div>
                          <div className="text-[10px] text-slate-300 capitalize">{ws.role || 'member'}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => onLaunchWorkspace?.(ws)}
                        className="px-3 py-1 rounded-lg bg-white text-slate-900 hover:bg-indigo-50 text-[11px] font-bold shrink-0 cursor-pointer transition-colors"
                      >
                        Launch →
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Slack-Style Workspace Window Mockup */}
        <div className="max-w-5xl mx-auto mt-12 rounded-2xl border border-white/15 shadow-2xl overflow-hidden bg-white grid grid-cols-1 md:grid-cols-12 transition-all duration-300 hover:-translate-y-1">
          {/* Dark-Slate Sidebar */}
          <div className="md:col-span-4 bg-[#1E293B] text-slate-200 p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
                  F
                </div>
                <span className="font-bold text-sm text-white">FlutterFlirt</span>
              </div>
              <span className="text-[11px] text-emerald-400 font-semibold">● Online</span>
            </div>
            <div className="space-y-1 text-xs">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Channels</div>
              <div className="px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white font-semibold flex items-center gap-2">
                <Hash className="w-3.5 h-3.5" /> general
              </div>
              <div className="px-2.5 py-1.5 rounded-lg text-slate-300 flex items-center gap-2">
                <Hash className="w-3.5 h-3.5" /> engineering
              </div>
              <div className="px-2.5 py-1.5 rounded-lg text-slate-300 flex items-center gap-2">
                <Lock className="w-3.5 h-3.5" /> leadership
              </div>
            </div>
            <div className="space-y-1 text-xs">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Quick Sync</div>
              <div className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-indigo-300 font-medium flex items-center gap-2">
                <Headphones className="w-3.5 h-3.5" /> Live Huddle
              </div>
            </div>
          </div>

          {/* White Chat Pane */}
          <div className="md:col-span-8 p-6 flex flex-col justify-between bg-white space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <Hash className="w-4 h-4 text-slate-400" /> general
              </div>
              <span className="text-xs text-slate-400">Real-time · Polls · Threads</span>
            </div>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shrink-0">P</div>
                <div>
                  <div className="font-bold text-slate-900 text-xs">Pranjal Soni <span className="font-normal text-slate-400 ml-1">10:15 AM</span></div>
                  <p className="text-slate-600 text-xs mt-0.5">Uploaded the new release build and shared the meeting code in #general.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800 text-white font-bold flex items-center justify-center text-xs shrink-0">S</div>
                <div>
                  <div className="font-bold text-slate-900 text-xs">Suman Kumar <span className="font-normal text-slate-400 ml-1">10:16 AM</span></div>
                  <p className="text-slate-600 text-xs mt-0.5">Joining the instant meeting now — looks super clean!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (3-Step Gradient Band) */}
      <section className="py-16 px-6 bg-gradient-to-b from-[#312E81]/10 via-[#EEF2FF]/80 to-[#F8FAFC]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">How It Works</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              Up and running in minutes
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Create a Workspace', desc: 'Set up your organization workspace and invite teammates via email links.' },
              { step: '02', title: 'Organize Channels & DMs', desc: 'Keep projects focused in public/private channels, threads, and 1:1 DMs.' },
              { step: '03', title: 'Meet & Huddle Live', desc: 'Launch Google Meet-style video calls or quick audio huddles in one click.' },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white/90 backdrop-blur border border-indigo-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-300"
              >
                <span className="inline-block px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-extrabold mb-3">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slack-Style Alternating Feature Sections */}
      <section id="features" className="relative overflow-hidden py-20 px-6 bg-gradient-to-b from-[#F8FAFC] via-[#EEF2FF]/60 to-[#E0E7FF]/50">
        <div className="pointer-events-none absolute top-10 -left-20 w-72 h-72 rounded-full bg-indigo-200/50 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 -right-20 w-80 h-80 rounded-full bg-violet-200/50 blur-3xl" />
        <div className="relative z-10 max-w-6xl mx-auto space-y-20">
        {/* Feature 1: Channels & DMs */}
        <div id="channels" className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Channels & Direct Messages</span>
            <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
              Move faster with organized channels and instant DMs
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Create public or private channels for every team, reply in threads, run quick polls, and message teammates 1:1 with real-time Socket.IO delivery and unread badges.
            </p>
            <ul className="space-y-2 text-xs font-medium text-slate-700 pt-1">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Real-time channels, threads, and polls</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Global search across messages and people</li>
            </ul>
          </div>
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-indigo-50 border border-indigo-100">
              <MessageSquare className="w-5 h-5 text-indigo-600" />
              <div className="text-xs font-semibold text-slate-800">Instant Socket.IO delivery across Web & Android</div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <Users className="w-5 h-5 text-slate-700" />
              <div className="text-xs font-semibold text-slate-800">Directories & email workspace invites</div>
            </div>
          </div>
        </div>

        {/* Feature 2: Instant Meetings & Huddles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 p-8 rounded-3xl bg-[#202124] text-white shadow-xl space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="px-3 py-1 rounded-full bg-[#292a2d] font-semibold">abc-defg-hij</span>
              <span className="text-emerald-400 font-semibold">Live HD Call</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="h-24 rounded-xl bg-[#292a2d] flex items-center justify-center font-bold text-indigo-300">Host</div>
              <div className="h-24 rounded-xl bg-[#292a2d] flex items-center justify-center font-bold text-emerald-300">Guest</div>
            </div>
            <div className="text-xs text-slate-400 text-center">Waiting room Admit/Decline · Raise Hand · Reactions · In-call Chat</div>
          </div>
          <div className="order-1 md:order-2 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Video & Huddles</span>
            <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
              Google Meet-style video calls and quick Huddles
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Start an instant meeting with a shareable code, admit or decline guests from the host waiting room, raise hands, send emoji reactions, or start a quick Huddle in one click.
            </p>
          </div>
        </div>

        {/* Feature 3: Security & S3 */}
        <div id="security" className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Security & Storage</span>
            <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
              Built for secure, persistent collaboration
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every workspace is tenant-isolated with role-based access, 7-day persistent sessions, and presigned AWS S3 uploads for profile avatars and chat attachments.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <div className="text-xs font-semibold text-slate-800">7-day persistent encrypted sessions</div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <FolderLock className="w-5 h-5 text-indigo-600" />
              <div className="text-xs font-semibold text-slate-800">Presigned AWS S3 file & avatar storage</div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Soft Light-Gradient CTA Banner */}
      <section className="py-16 px-6 bg-gradient-to-r from-[#EEF2FF] via-[#E0E7FF] to-[#F5F3FF] border-t border-indigo-100/80">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Ready to bring your team together?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Start a free workspace on Web or Android and collaborate in real time.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => (user && workspaces.length > 0 ? onLaunchWorkspace?.(workspaces[0]) : onOpenAuth('register'))}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              {user && workspaces.length > 0 ? `Open ${workspaces[0].name}` : 'Get Started Free'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Minimal Light Footer */}
      <footer className="bg-[#F8FAFC] border-t border-slate-200/80 py-8 px-6">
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
            <a href="/privacy-policy" className="hover:text-indigo-600 font-medium transition-colors">
              Privacy Policy
            </a>
            <a href="/child-safety" className="hover:text-indigo-600 font-medium transition-colors">
              Child Safety
            </a>
            <a href="mailto:info@flutterflirt.com" className="hover:text-indigo-600 font-medium transition-colors">
              info@flutterflirt.com
            </a>
            <span>© {new Date().getFullYear()} FlutterFlirt Private Limited</span>
          </div>
        </div>
      </footer>

      {showScheduleMeet && (
        <ScheduleMeetingModal onClose={() => setShowScheduleMeet(false)} />
      )}
    </div>
  );
};
