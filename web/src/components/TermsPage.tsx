import React from 'react';
import { ArrowLeft } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 overflow-y-auto">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="FlutterFlirt Connect" className="w-8 h-8 rounded-xl object-cover" />
            <span className="font-bold text-base tracking-tight text-slate-900">
              FlutterFlirt <span className="text-indigo-600">Connect</span>
            </span>
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Terms & Conditions</h1>
            <p className="text-xs text-slate-500 mt-1">Last updated: December 2026 · FlutterFlirt Private Limited</p>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Welcome to <strong>FlutterFlirt Connect</strong>, operated by <strong>FlutterFlirt Private Limited</strong>. By accessing or using our web and mobile collaboration platform, you agree to be bound by these Terms & Conditions.
          </p>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">1. Acceptable Use</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              You agree to use workspaces, channels, direct messages, live huddles, and instant video meetings responsibly and in compliance with all applicable laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">2. Accounts & Security</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              You are responsible for maintaining the confidentiality of your account credentials, access tokens, and workspace invite links.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">3. Data & Storage</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Messages, workspace files, and profile avatars are stored securely for your organization&apos;s collaboration.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">4. Contact</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              For questions regarding these Terms & Conditions, contact us at{' '}
              <a href="mailto:info@flutterflirt.com" className="text-indigo-600 font-semibold hover:underline">
                info@flutterflirt.com
              </a>.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};
