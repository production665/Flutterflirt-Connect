import React, { useEffect, useState } from 'react';
import { X, BarChart2, Plus, CheckCircle2, Trash2, Pencil } from 'lucide-react';
import { apiRequest } from '../api';

interface PollsModalProps {
  channelId: string;
  channelName: string;
  onClose: () => void;
}

export const PollsModal: React.FC<PollsModalProps> = ({ channelId, channelName, onClose }) => {
  const [polls, setPolls] = useState<any[]>([]);
  const [question, setQuestion] = useState('');
  const [optionsText, setOptionsText] = useState('Yes\nNo');
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editQuestion, setEditQuestion] = useState('');
  const [editOptionsText, setEditOptionsText] = useState('');

  const loadPolls = () => {
    setLoading(true);
    apiRequest<any[]>(`/channels/${channelId}/polls`)
      .then((d) => setPolls(Array.isArray(d) ? d : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPolls();
  }, [channelId]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const options = optionsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    if (!question.trim() || options.length < 2) return;
    await apiRequest(`/channels/${channelId}/polls`, {
      method: 'POST',
      body: JSON.stringify({ question, options }),
    });
    setQuestion('');
    loadPolls();
  };

  const handleVote = async (pollId: string, optionIndex: number) => {
    await apiRequest(`/polls/${pollId}/vote`, {
      method: 'POST',
      body: JSON.stringify({ option_index: optionIndex }),
    });
    loadPolls();
  };

  const handleDeletePoll = async (pollId: string) => {
    try {
      await apiRequest(`/polls/${pollId}`, { method: 'DELETE' });
      setPolls((prev) => prev.filter((p) => p.id !== pollId));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveEdit = async (pollId: string) => {
    const opts = editOptionsText.split('\n').map((s) => s.trim()).filter(Boolean);
    if (!editQuestion.trim() || opts.length < 2) return;
    try {
      await apiRequest(`/polls/${pollId}`, {
        method: 'PATCH',
        body: JSON.stringify({ question: editQuestion.trim(), options: opts }),
      });
      setEditingId(null);
      loadPolls();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden border border-slate-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-indigo-600" />
            <h3 className="font-bold text-slate-900 text-base">Polls in #{channelName}</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <form onSubmit={handleCreate} className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Create a Poll</div>
            <input
              type="text"
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask a question..."
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none"
            />
            <textarea
              rows={3}
              value={optionsText}
              onChange={(e) => setOptionsText(e.target.value)}
              placeholder="One option per line..."
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none"
            />
            <button
              type="submit"
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Post Poll
            </button>
          </form>

          {loading ? (
            <div className="text-center text-xs text-slate-400 py-4">Loading polls...</div>
          ) : polls.length === 0 ? (
            <div className="text-center text-xs text-slate-400 py-4">No polls in this channel yet.</div>
          ) : (
            <div className="space-y-4">
              {polls.map((p) => {
                const opts: string[] = Array.isArray(p.options) ? p.options : [];
                return (
                  <div key={p.id} className="p-4 border border-slate-200 rounded-xl space-y-2.5">
                    {editingId === p.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editQuestion}
                          onChange={(e) => setEditQuestion(e.target.value)}
                          className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white"
                        />
                        <textarea
                          value={editOptionsText}
                          onChange={(e) => setEditOptionsText(e.target.value)}
                          rows={2}
                          className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-white"
                        />
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => setEditingId(null)}
                            className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 text-slate-600 cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleSaveEdit(p.id)}
                            className="px-2.5 py-1 text-xs rounded-lg bg-indigo-600 text-white font-semibold cursor-pointer"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-bold text-sm text-slate-900 break-words min-w-0 flex-1">{p.question}</div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => {
                              setEditingId(p.id);
                              setEditQuestion(p.question || '');
                              setEditOptionsText((p.options || []).join('\n'));
                            }}
                            title="Edit poll"
                            className="p-1 text-slate-400 hover:text-indigo-600 rounded cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeletePoll(p.id)}
                            title="Delete poll"
                            className="p-1 text-slate-400 hover:text-rose-600 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                    <div className="space-y-1.5">
                      {opts.map((opt, idx) => {
                        const voteRow = (p.votes || []).find((v: any) => v.option_index === idx);
                        const count = voteRow ? voteRow.count : 0;
                        const isMine = p.my_vote === idx;
                        return (
                          <button
                            key={idx}
                            onClick={() => handleVote(p.id, idx)}
                            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer overflow-hidden ${
                              isMine
                                ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                                : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <span className="flex items-center gap-1.5 min-w-0 flex-1 text-left break-all">
                              {isMine && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />}
                              <span className="break-all">{opt}</span>
                            </span>
                            <span className="font-bold shrink-0">{count}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
