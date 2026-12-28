import React, { useEffect, useState } from 'react';
import { apiRequest } from '../api';

const avatarCache = new Map<string, string>();

interface AvatarProps {
  src?: string | null;
  name?: string | null;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ src, name, className = 'w-9 h-9 rounded-lg' }) => {
  const [resolved, setResolved] = useState<string | null>(() => {
    if (!src) return null;
    if (avatarCache.has(src)) return avatarCache.get(src)!;
    return src.includes('/files/') && src.includes('/download') ? null : src;
  });

  useEffect(() => {
    if (!src) {
      setResolved(null);
      return;
    }
    if (avatarCache.has(src)) {
      setResolved(avatarCache.get(src)!);
      return;
    }
    if (src.includes('/files/') && src.includes('/download')) {
      const idx = src.indexOf('/files/');
      apiRequest<{ download_url?: string }>(src.slice(idx))
        .then((res) => {
          if (res?.download_url) {
            avatarCache.set(src, res.download_url);
            setResolved(res.download_url);
          }
        })
        .catch(() => setResolved(null));
    } else {
      setResolved(src);
    }
  }, [src]);

  const initial = (name || 'U')[0].toUpperCase();

  return (
    <div className={`${className} bg-indigo-600 text-white font-bold flex items-center justify-center overflow-hidden flex-shrink-0`}>
      {resolved ? (
        <img src={resolved} alt={name || 'Avatar'} className="w-full h-full object-cover" />
      ) : (
        <span>{initial}</span>
      )}
    </div>
  );
};
