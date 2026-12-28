import React, { useState, useRef, useEffect } from 'react';
import { X, User as UserIcon, Camera } from 'lucide-react';
import { apiRequest } from '../api';
import { User } from '../types';

interface ProfileModalProps {
  user: User;
  onClose: () => void;
  onUpdated: (user: User) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ user, onClose, onUpdated }) => {
  const [fullName, setFullName] = useState(user.full_name || '');
  const [title, setTitle] = useState(user.title || '');
  const [statusEmoji, setStatusEmoji] = useState(user.status_emoji || '💻');
  const [statusText, setStatusText] = useState(user.status_text || '');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(user.avatar_url || null);
  const [resolvedAvatarUrl, setResolvedAvatarUrl] = useState<string | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  useEffect(() => {
    if (!avatarUrl) {
      setResolvedAvatarUrl(null);
      return;
    }
    if (avatarUrl.includes('/files/') && avatarUrl.includes('/download')) {
      const idx = avatarUrl.indexOf('/files/');
      apiRequest<{ download_url?: string }>(avatarUrl.slice(idx))
        .then((res) => {
          if (res?.download_url) setResolvedAvatarUrl(res.download_url);
        })
        .catch(() => setResolvedAvatarUrl(null));
    } else {
      setResolvedAvatarUrl(avatarUrl);
    }
  }, [avatarUrl]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const me = await apiRequest<{ workspaces?: { id: string }[] }>('/auth/me');
      const wsId = me.workspaces?.[0]?.id;
      if (!wsId) throw new Error('No workspace found');
      const presign = await apiRequest<{ file_id: string; upload_url: string }>('/files/upload-url', {
        method: 'POST',
        body: JSON.stringify({
          workspace_id: wsId,
          filename: file.name,
          mime_type: file.type || 'image/jpeg',
          size_bytes: file.size,
        }),
      });
      await fetch(presign.upload_url, {
        method: 'PUT',
        headers: { 'Content-Type': file.type || 'image/jpeg' },
        body: file,
      });
      await apiRequest(`/files/${presign.file_id}/complete`, { method: 'POST' });
      const base = (import.meta as any).env?.VITE_API_URL || 'https://flutterflirt-connect-1.onrender.com/api/v1';
      setAvatarUrl(`${base}/files/${presign.file_id}/download`);
    } catch (err) {
      console.error('Avatar upload failed:', err);
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updated = await apiRequest<User>('/auth/me', {
        method: 'PATCH',
        body: JSON.stringify({
          full_name: fullName,
          title: title || null,
          status_emoji: statusEmoji || null,
          status_text: statusText || null,
          avatar_url: avatarUrl,
        }),
      });
      onUpdated(updated);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <UserIcon className="w-4 h-4 text-indigo-600" />
            <h3 className="font-bold text-slate-900 text-base">Edit Profile & Status</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center overflow-hidden text-white font-bold text-2xl shrink-0">
              {resolvedAvatarUrl ? (
                <img src={resolvedAvatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                (fullName || user.email || 'U')[0].toUpperCase()
              )}
            </div>
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingAvatar}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Camera className="w-3.5 h-3.5" />
                {uploadingAvatar ? 'Uploading to S3...' : 'Upload Profile Photo'}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Title / Role</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Senior Engineer"
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Custom Status</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={statusEmoji}
                onChange={(e) => setStatusEmoji(e.target.value)}
                className="w-14 text-center px-2 py-2 border border-slate-200 rounded-xl text-sm"
                maxLength={4}
              />
              <input
                type="text"
                value={statusText}
                onChange={(e) => setStatusText(e.target.value)}
                placeholder="What's your status?"
                className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
