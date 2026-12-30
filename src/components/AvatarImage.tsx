import { useState } from 'react';
import { Activity } from 'lucide-react';

interface AvatarImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'initials' | 'running';
}

export function AvatarImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'initials',
}: AvatarImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (fallbackVariant === 'running') {
      return (
        <div
          className={`flex flex-col items-center justify-center gap-2 bg-pastel-mint/60 text-on-surface ${className}`}
          aria-label={alt}
        >
          <Activity className="w-8 h-8" strokeWidth={1.75} />
          <span className="font-mono text-mono-sm font-semibold">1:45 PB</span>
        </div>
      );
    }

    return (
      <div
        className={`flex items-center justify-center bg-pastel-blue/70 text-on-surface font-display font-bold select-none ${className}`}
        aria-label={alt}
      >
        <span className="text-xs sm:text-sm tracking-wider">MN</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
