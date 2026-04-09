'use client';

import React, { useEffect, useRef, useState } from 'react';

// Types pour les différents sons
export type SoundType = 
  | 'click' 
  | 'hover' 
  | 'success' 
  | 'error' 
  | 'notification' 
  | 'like' 
  | 'comment' 
  | 'swipe'
  | 'refresh';

/**
 * Service audio pour Worldwide Cultural Heritage
 * Gère les effets sonores et micro-interactions audio
 */
export class AudioFeedbackService {
  private static audioContext: AudioContext | null = null;
  private static enabled = true;
  
  // Initialisation du contexte audio
  private static getAudioContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  // Activer/désactiver les sons
  static setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('culturapulse-audio-enabled', enabled.toString());
    }
  }

  static isEnabled(): boolean {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('culturapulse-audio-enabled');
      return stored ? stored === 'true' : true;
    }
    return this.enabled;
  }

  // Génération de sons synthétiques
  private static playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.1) {
    if (!this.isEnabled()) return;
    
    try {
      const ctx = this.getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
      oscillator.type = type;
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch (error) {
      console.warn('Audio feedback non disponible:', error);
    }
  }

  // Sons spécifiques pour chaque interaction
  static playSound(type: SoundType) {
    if (!this.isEnabled()) return;

    switch (type) {
      case 'click':
        this.playTone(800, 0.1, 'square', 0.05);
        break;
      case 'hover':
        this.playTone(1200, 0.05, 'sine', 0.03);
        break;
      case 'success':
        // Accord majeur
        this.playTone(523, 0.15, 'sine', 0.08); // C
        setTimeout(() => this.playTone(659, 0.15, 'sine', 0.08), 50); // E
        setTimeout(() => this.playTone(784, 0.2, 'sine', 0.08), 100); // G
        break;
      case 'error':
        this.playTone(300, 0.2, 'sawtooth', 0.06);
        break;
      case 'notification':
        this.playTone(880, 0.1, 'sine', 0.04);
        setTimeout(() => this.playTone(1760, 0.1, 'sine', 0.04), 100);
        break;
      case 'like':
        // Son "cœur qui bat"
        this.playTone(440, 0.08, 'sine', 0.06);
        setTimeout(() => this.playTone(660, 0.12, 'sine', 0.08), 80);
        break;
      case 'comment':
        this.playTone(950, 0.08, 'triangle', 0.04);
        break;
      case 'swipe':
        // Glissando
        const ctx = this.getAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.frequency.setValueAtTime(200, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.2);
        oscillator.type = 'triangle';
        
        gainNode.gain.setValueAtTime(0.02, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.2);
        break;
      case 'refresh':
        // Son de rotation/rafraîchissement
        this.playTone(600, 0.05, 'sine', 0.03);
        setTimeout(() => this.playTone(700, 0.05, 'sine', 0.03), 50);
        setTimeout(() => this.playTone(800, 0.05, 'sine', 0.03), 100);
        break;
    }
  }
}

/**
 * Hook pour utiliser les effets audio
 */
export function useAudioFeedback() {
  const [enabled, setEnabled] = useState(AudioFeedbackService.isEnabled());

  const playSound = (type: SoundType) => {
    AudioFeedbackService.playSound(type);
  };

  const toggleAudio = () => {
    const next = !enabled;
    AudioFeedbackService.setEnabled(next);
    setEnabled(next);
    return next;
  };

  return {
    playSound,
    toggleAudio,
    isEnabled: enabled,
  };
}

/**
 * Composant de contrôle audio global
 */
export default function AudioFeedback() {
  const { toggleAudio, isEnabled } = useAudioFeedback();

  return (
    <button
      onClick={() => {
        AudioFeedbackService.playSound('click');
        toggleAudio();
      }}
      className={`fixed bottom-4 right-4 z-50 p-3 rounded-full transition-all duration-300 ${
        isEnabled 
          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-purple-500/25' 
          : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
      }`}
      title={isEnabled ? 'Désactiver les sons' : 'Activer les sons'}
    >
      {isEnabled ? (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.759L4.894 13.3a1 1 0 00-.632-.228H2a1 1 0 01-1-1V8a1 1 0 011-1h2.262a1 1 0 00.632-.228l3.489-3.459A1 1 0 019.383 3.076zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.759L4.894 13.3a1 1 0 00-.632-.228H2a1 1 0 01-1-1V8a1 1 0 011-1h2.262a1 1 0 00.632-.228l3.489-3.459A1 1 0 019.383 3.076zM11.5 5.5a1 1 0 011.414 0L14 6.586l1.293-1.293a1 1 0 111.414 1.414L15.414 8l1.293 1.293a1 1 0 01-1.414 1.414L14 9.414l-1.293 1.293a1 1 0 01-1.414-1.414L12.586 8l-1.293-1.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      )}
    </button>
  );
}
