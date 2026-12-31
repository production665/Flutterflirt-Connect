import React from 'react';
import { ArrowLeft, Lock, Mail } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="h-screen overflow-y-auto bg-gradient-to-br from-slate-50 via-white to-indigo-50/50 text-slate-800 px-4 sm:px-6 py-10 sm:py-14 relative overflow-x-hidden">
      {/* Soft floating pastel gradients */}
      <div className="pointer-events-none fixed -top-28 -left-28 w-96 h-96 rounded-full bg-indigo-200/45 blur-3xl animate-pulse" />
      <div className="pointer-events-none fixed top-1/3 -right-28 w-96 h-96 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-28 left-1/3 w-80 h-80 rounded-full bg-sky-200/35 blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto pb-12">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 hover:text-indigo-500 mb-6 px-3.5 py-2 rounded-full bg-white/80 border border-slate-200/80 shadow-sm transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </a>

        <div className="bg-white/85 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-xl shadow-indigo-500/5 space-y-7">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Privacy Policy
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                FlutterFlirt Connect • Effective December 2026
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-50/80 to-violet-50/60 border border-indigo-100 text-sm space-y-1.5">
            <p>
              <span className="font-semibold text-slate-900">App Name:</span>{' '}
              <span className="text-slate-700">FlutterFlirt Connect</span>
            </p>
            <p>
              <span className="font-semibold text-slate-900">Developer:</span>{' '}
              <span className="text-slate-700">FLUTTER FLIRT (OPC) PRIVATE LIMITED</span>
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-indigo-600">
              1. Information We Collect
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We collect information you provide directly when creating an account or workspace,
              such as your name, email address, profile photo, and messages or files shared within
              your authorized channels and direct messages.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-indigo-600">
              2. How We Use Information
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We use your information to operate, maintain, and secure FlutterFlirt Connect—including
              real-time messaging, huddles, instant video meetings, file sharing, notifications, and
              account authentication. We never sell your personal data to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-indigo-600">
              3. Data Security &amp; Retention
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              All communications are encrypted in transit (HTTPS/TLS) and sessions use rotating
              tokens. We retain your data only as long as your account or workspace remains active,
              or as required by applicable law.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-indigo-600">
              4. Your Rights &amp; Controls
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              You can update your profile, manage workspace memberships, or request deletion of
              your account and associated data at any time by contacting our team.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-indigo-600">
              5. Contact Us
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              For privacy questions or data requests, contact FLUTTER FLIRT (OPC) PRIVATE LIMITED
              at:
            </p>
            <a
              href="mailto:info@flutterflirt.com"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500 bg-indigo-50 px-3.5 py-2 rounded-xl border border-indigo-100 transition-colors"
            >
              <Mail className="w-4 h-4" />
              info@flutterflirt.com
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};
