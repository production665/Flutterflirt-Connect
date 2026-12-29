import React, { useState } from 'react';
import { X, Calendar, Copy, Check, Video, Download } from 'lucide-react';
import { toast } from './Toaster';

interface ScheduleMeetingModalProps {
  onClose: () => void;
}

const genCode = () => {
  const seg = (n: number) =>
    Array.from({ length: n }, () => 'abcdefghijkmnopqrstuvwxyz'[Math.floor(Math.random() * 25)]).join('');
  return `${seg(3)}-${seg(4)}-${seg(3)}`;
};

const toGCalTime = (d: Date) =>
  d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

export const ScheduleMeetingModal: React.FC<ScheduleMeetingModalProps> = ({ onClose }) => {
  const [title, setTitle] = useState('Team Sync');
  const [dateTime, setDateTime] = useState(() => {
    const d = new Date(Date.now() + 3600000);
    d.setMinutes(0, 0, 0);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  });
  const [durationMin, setDurationMin] = useState(30);
  const [roomCode] = useState(() => {
    const code = genCode();
    try { localStorage.setItem(`ff_meet_host_${code}`, '1'); } catch {}
    return code;
  });
  const [copied, setCopied] = useState(false);

  const start = new Date(dateTime || Date.now());
  const end = new Date(start.getTime() + durationMin * 60000);
  const meetUrl = `${typeof window !== 'undefined' ? window.location.origin : 'https://www.flutterflirt.si'}/meet/${roomCode}?t=${start.getTime()}&title=${encodeURIComponent(title || 'Scheduled Meeting')}`;

  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    title || 'FlutterFlirt Meet'
  )}&dates=${toGCalTime(start)}/${toGCalTime(end)}&details=${encodeURIComponent(
    `Join FlutterFlirt Connect Meeting:\n${meetUrl}\n\nMeeting Code: ${roomCode}`
  )}&location=${encodeURIComponent(meetUrl)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${title}\nJoin: ${meetUrl}\nCode: ${roomCode}`);
    setCopied(true);
    toast.success('Meeting details copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//FlutterFlirt Connect//EN',
      'BEGIN:VEVENT',
      `UID:${roomCode}@flutterflirt.si`,
      `DTSTAMP:${toGCalTime(new Date())}`,
      `DTSTART:${toGCalTime(start)}`,
      `DTEND:${toGCalTime(end)}`,
      `SUMMARY:${title || 'FlutterFlirt Meet'}`,
      `DESCRIPTION:Join meeting: ${meetUrl}`,
      `LOCATION:${meetUrl}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${roomCode}.ics`;
    a.click();
    toast.success('Calendar invite (.ics) downloaded!');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <h3 className="font-bold text-slate-900 text-base">Schedule a Meeting</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Meeting Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900"
              placeholder="e.g. Sprint Planning"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Date & Time</label>
              <input
                type="datetime-local"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Duration</label>
              <select
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 bg-white"
              >
                <option value={15}>15 minutes</option>
                <option value={30}>30 minutes</option>
                <option value={45}>45 minutes</option>
                <option value={60}>1 hour</option>
              </select>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Video className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="text-xs font-semibold text-slate-700 truncate">{meetUrl}</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-indigo-50 text-xs font-semibold text-indigo-600 flex items-center gap-1 shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <a
              href={gcalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 transition-colors"
            >
              <Calendar className="w-4 h-4" /> Add to Google Calendar
            </a>
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" /> .ics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
