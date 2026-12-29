import { useEffect, useRef, useState } from 'react';

interface SmoothImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Luxury progressive image component:
 * - Shows a subtle gold-emerald shimmer placeholder while decoding
 * - Reveals smoothly via GPU opacity + micro-scale once loaded
 * - Instantly visible if already cached in browser memory (zero flash)
 */
export function SmoothImage({
  src,
  alt,
  className = '',
  wrapperClassName = 'h-full w-full',
  loading = 'lazy',
  fetchPriority = 'auto',
}: SmoothImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="smooth-img-skeleton pointer-events-none absolute inset-0"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-[opacity,transform] duration-500 ease-out ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
        }`}
      />
    </div>
  );
}
