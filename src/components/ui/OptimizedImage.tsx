'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ImageIcon, AlertCircle } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  quality?: number;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  sizes?: string;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  onLoad?: () => void;
  onError?: () => void;
}

/**
 * Composant d'image optimisé avec Next.js Image
 * Supporte WebP, AVIF, lazy loading, et placeholder blur
 */
export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  quality = 85,
  placeholder = 'empty',
  blurDataURL,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  objectFit = 'cover',
  onLoad,
  onError,
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoading(false);
    onLoad?.();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    onError?.();
  };

  // Générer un placeholder blur automatique si pas fourni
  const generateBlurDataURL = (w: number, h: number) => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, '#8b5cf6');
      gradient.addColorStop(1, '#a855f7');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    }
    return canvas.toDataURL();
  };

  const defaultBlurDataURL = blurDataURL || (width && height ? generateBlurDataURL(width, height) : undefined);

  if (hasError) {
    return (
      <div 
        className={`flex flex-col items-center justify-center bg-charbon-clair/10 border border-violet-500/20 rounded-lg ${className}`}
        style={{ width, height }}
      >
        <AlertCircle className="w-8 h-8 text-violet-400 mb-2" />
        <p className="text-violet-300 text-sm text-center px-2">
          Impossible de charger l'image
        </p>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Loading placeholder */}
      {isLoading && (
        <div 
          className="absolute inset-0 flex items-center justify-center bg-charbon-clair/10 border border-violet-500/20 rounded-lg animate-pulse"
          style={{ width, height }}
        >
          <ImageIcon className="w-8 h-8 text-violet-400" />
        </div>
      )}
      
      {/* Image optimisée */}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        quality={quality}
        placeholder={placeholder}
        blurDataURL={defaultBlurDataURL}
        sizes={sizes}
        className={`transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'} ${className}`}
        style={{ objectFit }}
        onLoad={handleLoad}
        onError={handleError}
        // Optimisations avancées Next.js 14+
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
      
      {/* Badge d'optimisation */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute top-2 right-2 bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">
          Optimisé
        </div>
      )}
    </div>
  );
}

/**
 * Composant d'avatar optimisé
 */
export function OptimizedAvatar({
  src,
  alt,
  size = 40,
  className = '',
}: {
  src?: string | null;
  alt: string;
  size?: number;
  className?: string;
}) {
  const fallbackSrc = `https://ui-avatars.com/api/?name=${encodeURIComponent(alt)}&background=8b5cf6&color=ffffff&size=${size}`;
  
  return (
    <OptimizedImage
      src={src || fallbackSrc}
      alt={alt}
      width={size}
      height={size}
      className={`rounded-full ${className}`}
      quality={90}
      priority={false}
      sizes={`${size}px`}
      objectFit="cover"
    />
  );
}

/**
 * Composant de galerie d'images optimisée
 */
export function OptimizedGallery({
  images,
  className = '',
}: {
  images: Array<{ src: string; alt: string; width?: number; height?: number }>;
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 gap-4 ${className}`}>
      {images.map((image, index) => (
        <OptimizedImage
          key={`${image.src}-${index}`}
          src={image.src}
          alt={image.alt}
          width={image.width || 300}
          height={image.height || 300}
          className="rounded-lg hover:scale-105 transition-transform duration-200"
          priority={index < 3} // Prioriser les 3 premières images
          quality={80}
          sizes="(max-width: 768px) 50vw, 33vw"
        />
      ))}
    </div>
  );
}
