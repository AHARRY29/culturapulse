'use client';

import React from 'react';
const { createContext, useContext, useState, useCallback, useEffect } = React;
import { AnimatePresence, motion } from 'framer-motion';
// Chemin d'importation corrigé
import Toast from '@/components/ui/Toast';

// Types pour les notifications
export type ToastType = 'success' | 'error' | 'warning' | 'info';
export type ToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

export interface ToastProps {
  id: string;
  type: ToastType;
  message: string;
  title?: string;
  duration?: number; // Durée en millisecondes
  dismissible?: boolean; // Si l'utilisateur peut fermer le toast manuellement
  createdAt: number; // Timestamp pour le tri
}

interface ToastContextType {
  toasts: ToastProps[];
  addToast: (toast: Omit<ToastProps, 'id' | 'createdAt'>) => string;
  removeToast: (id: string) => void;
  removeAllToasts: () => void;
  position: ToastPosition;
  setPosition: (position: ToastPosition) => void;
  maxToasts: number; // Nombre maximum de toasts affichés simultanément
}

interface ToastProviderProps {
  children: React.ReactNode;
  defaultPosition?: ToastPosition;
  maxToasts?: number;
  defaultDuration?: number;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast doit être utilisé à l\'intérieur de ToastProvider');
  }
  return context;
};

export function ToastProvider({
  children,
  defaultPosition = 'bottom-right',
  maxToasts = 5,
  defaultDuration = 5000
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastProps[]>([]);
  const [position, setPosition] = useState<ToastPosition>(defaultPosition);
  
  // Helper pour déterminer la position CSS en fonction de la configuration
  const getPositionClasses = useCallback((pos: ToastPosition): string => {
    switch (pos) {
      case 'top-left':
        return 'top-4 left-4 items-start';
      case 'top-right':
        return 'top-4 right-4 items-end';
      case 'bottom-left':
        return 'bottom-4 left-4 items-start';
      case 'bottom-right':
        return 'bottom-4 right-4 items-end';
      case 'top-center':
        return 'top-4 left-1/2 -translate-x-1/2 items-center';
      case 'bottom-center':
        return 'bottom-4 left-1/2 -translate-x-1/2 items-center';
      default:
        return 'bottom-4 right-4 items-end';
    }
  }, []);

  // Limiter le nombre de toasts affichés
  useEffect(() => {
    if (toasts.length > maxToasts) {
      // Supprimer les toasts les plus anciens
      const toastsToKeep = [...toasts]
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, maxToasts);
      setToasts(toastsToKeep);
    }
  }, [toasts, maxToasts]);

  // Ajouter une nouvelle notification
  const addToast = useCallback((toast: Omit<ToastProps, 'id' | 'createdAt'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastProps = {
      ...toast,
      id,
      dismissible: toast.dismissible ?? true,
      duration: toast.duration || defaultDuration,
      createdAt: Date.now()
    };

    setToasts((prev: ToastProps[]) => [...prev, newToast]);

    // Auto-dismiss après la durée spécifiée
    if (newToast.duration) {
      setTimeout(() => {
        removeToast(id);
      }, newToast.duration);
    }

    return id;
  }, [defaultDuration]);

  // Supprimer une notification
  const removeToast = useCallback((id: string) => {
    setToasts((prev: ToastProps[]) => prev.filter((toast: ToastProps) => toast.id !== id));
  }, []);
  
  // Supprimer toutes les notifications
  const removeAllToasts = useCallback(() => {
    setToasts([]);
  }, []);

  // Animation variants pour framer-motion
  const toastVariants = {
    initial: (pos: ToastPosition) => ({
      opacity: 0,
      y: pos.startsWith('top') ? -20 : 20,
      scale: 0.9
    }),
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3
      }
    },
    exit: (pos: ToastPosition) => ({
      opacity: 0,
      y: pos.startsWith('top') ? -20 : 20,
      scale: 0.9,
      transition: {
        duration: 0.2
      }
    })
  };

  return (
    <ToastContext.Provider value={{
      toasts,
      addToast,
      removeToast,
      removeAllToasts,
      position,
      setPosition,
      maxToasts
    }}>
      {children}
      <div 
        className={`fixed z-50 flex flex-col gap-2 ${getPositionClasses(position)}`}
        aria-live="polite"
      >
        <AnimatePresence mode="sync">
          {toasts.map((toast: ToastProps) => (
            <motion.div
              key={toast.id}
              custom={position}
              variants={toastVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              layout
            >
              <Toast
                type={toast.type}
                title={toast.title}
                message={toast.message}
                onClose={() => toast.dismissible && removeToast(toast.id)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export default ToastProvider;
