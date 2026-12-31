import React from 'react';
import { ArrowLeft, ShieldCheck, Mail } from 'lucide-react';

export const ChildSafetyPage: React.FC = () => {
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
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Child Safety Standards
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                FlutterFlirt Connect • Official Safety Policy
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
              1. Zero Tolerance for Child Sexual Abuse and Exploitation (CSAE)
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              FlutterFlirt Connect strictly prohibits any form of Child Sexual Abuse and Exploitation
              (CSAE) and Child Sexual Abuse Material (CSAM). Using our communication platform to
              create, store, share, solicit, or distribute CSAM or engage in CSAE is strictly
              forbidden.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-indigo-600">
              2. Reporting &amp; In-App User Safety Controls
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users can immediately block abusive senders directly inside the app and report any
              suspected CSAE/CSAM or safety violations to our dedicated Child Safety team. We review
              all reports promptly, suspend or permanently terminate offending accounts, and preserve
              and report evidence to relevant law enforcement and child protection authorities (such
              as NCMEC) as required by applicable law.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-indigo-600">
              3. Child Safety Point of Contact
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              For child safety inquiries, abuse reports, or law enforcement requests, contact our
              Child Safety Officer at:
            </p>
            <a
              href="mailto:info@flutterflirt.com"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500 bg-indigo-50 px-3.5 py-2 rounded-xl border border-indigo-100 transition-colors"
            >
              <Mail className="w-4 h-4" />
              info@flutterflirt.com
            </a>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-indigo-600">
              4. Compliance with Laws
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              FLUTTER FLIRT (OPC) PRIVATE LIMITED complies with all applicable local, national, and
              international child safety laws and regulations.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
