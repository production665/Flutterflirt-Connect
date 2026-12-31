import React from 'react';
import { ArrowLeft, ShieldCheck, Mail } from 'lucide-react';

export const ChildSafetyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </a>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 sm:p-10 shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Child Safety Standards
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                FlutterFlirt Connect
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-sm space-y-1">
            <p>
              <span className="font-semibold text-white">App Name:</span>{' '}
              <span className="text-slate-300">FlutterFlirt Connect</span>
            </p>
            <p>
              <span className="font-semibold text-white">Developer:</span>{' '}
              <span className="text-slate-300">FLUTTER FLIRT (OPC) PRIVATE LIMITED</span>
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-indigo-400">
              1. Zero Tolerance for Child Sexual Abuse and Exploitation (CSAE)
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              FlutterFlirt Connect strictly prohibits any form of Child Sexual Abuse and Exploitation
              (CSAE) and Child Sexual Abuse Material (CSAM). Using our communication platform to
              create, store, share, solicit, or distribute CSAM or engage in CSAE is strictly
              forbidden.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-indigo-400">
              2. Reporting &amp; In-App User Safety Controls
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Users can immediately block abusive senders directly inside the app and report any
              suspected CSAE/CSAM or safety violations to our dedicated Child Safety team. We review
              all reports promptly, suspend or permanently terminate offending accounts, and preserve
              and report evidence to relevant law enforcement and child protection authorities (such
              as NCMEC) as required by applicable law.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-indigo-400">
              3. Child Safety Point of Contact
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              For child safety inquiries, abuse reports, or law enforcement requests, contact our
              Child Safety Officer at:
            </p>
            <a
              href="mailto:info@flutterflirt.com"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300"
            >
              <Mail className="w-4 h-4" />
              info@flutterflirt.com
            </a>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-indigo-400">
              4. Compliance with Laws
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              FLUTTER FLIRT (OPC) PRIVATE LIMITED complies with all applicable local, national, and
              international child safety laws and regulations.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
