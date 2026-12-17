import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  fallbackTitle = 'Pentingsari Tourism Village',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#EBE6DC] ${aspectClass} ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFEAE0] via-[#E5DEC9] to-[#D6CEBE] p-6 text-center">
          <Mountain className="h-8 w-8 text-[#1B4332]" strokeWidth={1.5} aria-hidden="true" />
          <p className="font-serif text-sm font-medium text-[#1C1917]">{fallbackTitle}</p>
        </div>
      )}
    </div>
  );
}
