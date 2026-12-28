import React from 'react';
import { ArrowLeft, ShieldCheck, Lock, Database, Mail } from 'lucide-react';

const SECTIONS = [
  {
    num: '01',
    icon: ShieldCheck,
    title: 'Acceptable Use',
    body: 'You agree to use workspaces, channels, direct messages, live huddles, and instant video meetings responsibly and in compliance with all applicable laws.',
  },
  {
    num: '02',
    icon: Lock,
    title: 'Accounts & Security',
    body: 'You are responsible for maintaining the confidentiality of your account credentials, access tokens, and workspace invite links.',
  },
  {
    num: '03',
    icon: Database,
    title: 'Data & Storage',
    body: "Messages, workspace files, and profile avatars are stored securely for your organization's collaboration.",
  },
  {
    num: '04',
    icon: Mail,
    title: 'Contact',
    body: 'For questions regarding these Terms & Conditions, contact our team at info@flutterflirt.com.',
    isContact: true,
  },
];

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 overflow-y-auto">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="FlutterFlirt Connect" className="w-8 h-8 rounded-xl object-cover shadow-sm" />
            <span className="font-bold text-base tracking-tight text-slate-900">
              FlutterFlirt <span className="text-indigo-600">Connect</span>
            </span>
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </a>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-[#1E1B4B] to-indigo-950 text-white pt-14 pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-[11px] font-bold uppercase tracking-wider mb-4">
            Legal & Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Terms & Conditions</h1>
          <p className="text-sm text-slate-300 mt-3 max-w-xl mx-auto leading-relaxed">
            Operated by <strong className="text-white">FlutterFlirt Private Limited</strong> · Last updated December 2026
          </p>
        </div>
      </div>

      {/* Floating Content Card */}
      <main className="max-w-3xl mx-auto px-6 -mt-12 pb-16">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-10 space-y-6">
          <p className="text-sm text-slate-600 leading-relaxed border-b border-slate-100 pb-6">
            Welcome to <strong className="text-slate-900">FlutterFlirt Connect</strong>. By accessing or using our web and mobile collaboration platform, you agree to be bound by the terms outlined below.
          </p>

          <div className="space-y-4">
            {SECTIONS.map(({ num, icon: Icon, title, body, isContact }) => (
              <div
                key={num}
                className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/60 hover:bg-white hover:border-indigo-200 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold text-indigo-600">{num}</span>
                      <h2 className="text-base font-bold text-slate-900">{title}</h2>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {isContact ? (
                        <>
                          For questions regarding these Terms & Conditions, contact our team at{' '}
                          <a href="mailto:info@flutterflirt.com" className="text-indigo-600 font-semibold hover:underline">
                            info@flutterflirt.com
                          </a>.
                        </>
                      ) : (
                        body
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
