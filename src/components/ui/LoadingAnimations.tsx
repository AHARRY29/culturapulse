'use client';

import React from 'react';
import { Loader2, Music, Shirt, MessageCircle, Heart, Sparkles } from 'lucide-react';

// Animation de loading pulsante avec gradient
export function PulseLoader({ size = 'md', color = 'purple' }: { size?: 'sm' | 'md' | 'lg', color?: 'purple' | 'blue' | 'teal' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12'
  };
  
  const colorClasses = {
    purple: 'from-purple-500 to-pink-500',
    blue: 'from-blue-500 to-indigo-500',
    teal: 'from-teal-500 to-cyan-500'
  };

  return (
    <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-r ${colorClasses[color]} animate-pulse`}>
      <div className="w-full h-full rounded-full bg-gray-900 animate-ping opacity-75"></div>
    </div>
  );
}

// Animation de loading avec rotation et particules
export function SparkleLoader({ text = "Chargement..." }: { text?: string }) {
  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 w-16 h-16 border-4 border-pink-500/20 border-r-pink-500 rounded-full animate-spin animate-reverse"></div>
        <Sparkles className="absolute inset-0 w-8 h-8 text-neon animate-pulse m-4" />
      </div>
      <p className="text-gray-300 text-sm animate-pulse">{text}</p>
    </div>
  );
}

// Loader spécifique pour les playlists
export function PlaylistLoader() {
  return (
    <div className="flex items-center space-x-3 p-4 bg-gray-800/50 rounded-xl animate-pulse">
      <div className="relative">
        <Music className="w-8 h-8 text-purple-400 animate-bounce" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full animate-ping"></div>
      </div>
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
        <div className="h-3 bg-gray-700 rounded w-3/4 animate-pulse"></div>
      </div>
    </div>
  );
}

// Loader spécifique pour les looks
export function LookLoader() {
  return (
    <div className="flex items-center space-x-3 p-4 bg-gray-800/50 rounded-xl animate-pulse">
      <div className="relative">
        <Shirt className="w-8 h-8 text-teal-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-teal-500 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
      </div>
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
        <div className="h-3 bg-gray-700 rounded w-2/3 animate-pulse"></div>
      </div>
    </div>
  );
}

// Loader pour les posts sociaux
export function SocialPostLoader() {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl shadow-lg mb-6 border border-gray-800 animate-pulse">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-11 h-11 bg-gray-700 rounded-full animate-pulse"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-700 rounded w-1/4 animate-pulse"></div>
          <div className="h-3 bg-gray-700 rounded w-1/6 animate-pulse"></div>
        </div>
      </div>
      <div className="space-y-3 mb-4">
        <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
        <div className="h-4 bg-gray-700 rounded w-5/6 animate-pulse"></div>
        <div className="h-4 bg-gray-700 rounded w-3/4 animate-pulse"></div>
      </div>
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <Heart className="w-5 h-5 text-gray-600 animate-pulse" />
          <div className="h-4 w-8 bg-gray-700 rounded animate-pulse"></div>
        </div>
        <div className="flex items-center space-x-2">
          <MessageCircle className="w-5 h-5 text-gray-600 animate-pulse" />
          <div className="h-4 w-8 bg-gray-700 rounded animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}

// Animation de transition en slide
export function SlideTransition({ 
  children, 
  direction = 'right',
  isVisible = true 
}: { 
  children: React.ReactNode,
  direction?: 'left' | 'right' | 'up' | 'down',
  isVisible?: boolean 
}) {
  const directionClasses = {
    left: isVisible ? 'translate-x-0' : '-translate-x-full',
    right: isVisible ? 'translate-x-0' : 'translate-x-full',
    up: isVisible ? 'translate-y-0' : '-translate-y-full',
    down: isVisible ? 'translate-y-0' : 'translate-y-full'
  };

  return (
    <div className={`transform transition-transform duration-500 ease-in-out ${directionClasses[direction]} ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {children}
    </div>
  );
}

// Animation de fade avec échelle
export function FadeScaleTransition({ 
  children, 
  isVisible = true,
  delay = 0 
}: { 
  children: React.ReactNode,
  isVisible?: boolean,
  delay?: number 
}) {
  return (
    <div 
      className={`transform transition-all duration-500 ease-out ${
        isVisible 
          ? 'opacity-100 scale-100 translate-y-0' 
          : 'opacity-0 scale-95 translate-y-4'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Animation de loading avec barres de progression
export function ProgressBarLoader({ progress = 0, text = "Chargement..." }: { progress?: number, text?: string }) {
  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-gray-300 text-sm">{text}</span>
        <span className="text-neon text-sm font-medium">{Math.round(progress)}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300 ease-out relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}

// Animation de chargement avec des points qui bougent
export function DotLoader({ color = 'purple' }: { color?: 'purple' | 'blue' | 'teal' }) {
  const colorClasses = {
    purple: 'bg-purple-500',
    blue: 'bg-blue-500', 
    teal: 'bg-teal-500'
  };

  return (
    <div className="flex space-x-2">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={`w-3 h-3 ${colorClasses[color]} rounded-full animate-bounce`}
          style={{ animationDelay: `${i * 0.2}s` }}
        ></div>
      ))}
    </div>
  );
}

// Animation pour les notifications/toasts
export function NotificationSlide({ 
  children, 
  isVisible = true,
  type = 'info' 
}: { 
  children: React.ReactNode,
  isVisible?: boolean,
  type?: 'success' | 'error' | 'info' | 'warning'
}) {
  const typeClasses = {
    success: 'from-green-500 to-emerald-500',
    error: 'from-red-500 to-pink-500',
    info: 'from-blue-500 to-purple-500',
    warning: 'from-amber-500 to-orange-500'
  };

  return (
    <div className={`transform transition-all duration-300 ease-in-out ${
      isVisible 
        ? 'translate-x-0 opacity-100' 
        : 'translate-x-full opacity-0'
    }`}>
      <div className={`bg-gradient-to-r ${typeClasses[type]} p-1 rounded-lg shadow-lg`}>
        <div className="bg-gray-900 rounded-md p-4">
          {children}
        </div>
      </div>
    </div>
  );
}

// Composant d'animation de skeleton pour les cartes
export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div className="bg-gray-800/50 p-6 rounded-xl animate-pulse">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-12 h-12 bg-gray-700 rounded-full"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-700 rounded w-1/3"></div>
          <div className="h-3 bg-gray-700 rounded w-1/4"></div>
        </div>
      </div>
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className={`h-4 bg-gray-700 rounded ${i === lines - 1 ? 'w-2/3' : 'w-full'}`}></div>
        ))}
      </div>
    </div>
  );
}
