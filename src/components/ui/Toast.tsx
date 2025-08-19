'use client';

import React from 'react';
const { useState, useEffect } = React;
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { ToastType } from './toast/ToastProvider';

interface ToastProps {
  type: ToastType;
  message: string;
  title?: string;
  onClose: () => void;
}

const toastConfig = {
  success: {
    bgColor: 'bg-green-500',
    icon: CheckCircle,
    textColor: 'text-white',
  },
  error: {
    bgColor: 'bg-red-500',
    icon: AlertCircle,
    textColor: 'text-white',
  },
  warning: {
    bgColor: 'bg-amber-500',
    icon: AlertTriangle,
    textColor: 'text-white',
  },
  info: {
    bgColor: 'bg-blue-500',
    icon: Info,
    textColor: 'text-white',
  },
};

export default function Toast({ type, message, title, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);
  const config = toastConfig[type];
  const Icon = config.icon;

  // Animation de sortie
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    const handleClose = () => {
      setIsVisible(false);
      timer = setTimeout(() => {
        onClose();
      }, 300); // Temps pour terminer l'animation
    };

    // Lancement du timer d'expiration après un délai initial
    const closeTimer = setTimeout(handleClose, 4700); // Laisse 300ms pour l'animation de sortie

    return () => {
      clearTimeout(closeTimer);
      clearTimeout(timer);
    };
  }, [onClose]);

  return (
    <div
      className={`flex items-start p-4 rounded-lg shadow-lg transition-all duration-300 ${
        config.bgColor
      } ${config.textColor} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      } max-w-md w-full`}
      role="alert"
    >
      <Icon className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
      <div className="flex-grow">
        {title && (
          <h4 className="font-semibold mb-1 leading-tight">{title}</h4>
        )}
        <p className={`${title ? 'text-sm opacity-90' : ''}`}>{message}</p>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="ml-4 hover:opacity-75 transition-opacity flex-shrink-0 mt-0.5"
        aria-label="Close"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
