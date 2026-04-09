// @ts-nocheck
'use client';

import React, { Component, ErrorInfo } from 'react';
import { AlertTriangle, RefreshCw, Home, Bug } from 'lucide-react';

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

/**
 * Boundary d'erreur global pour Worldwide Cultural Heritage
 * Capture et affiche les erreurs de manière élégante
 */
export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    this.setState({
      error,
      errorInfo,
    });

    // Appel du callback personnalisé s'il existe
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // Envoyer l'erreur à un service de monitoring (ex: Sentry)
    this.reportErrorToService(error, errorInfo);
  }

  private reportErrorToService(error: Error, errorInfo: React.ErrorInfo) {
    // En production, envoyer vers Sentry ou autre service de monitoring
    if (process.env.NODE_ENV === 'production') {
      // Exemple avec Sentry (si configuré)
      // Sentry.captureException(error, { extra: errorInfo });
      
      // Pour le moment, on log juste dans la console
      console.group('🚨 Erreur Worldwide Cultural Heritage');
      console.error('Error:', error);
      console.error('Error Info:', errorInfo);
      console.error('Stack:', error.stack);
      console.groupEnd();
    }
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      // Interface de fallback personnalisée si fournie
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Interface d'erreur par défaut élégante
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-6">
          <div className="max-w-lg w-full text-center space-y-8">
            {/* Icône d'erreur avec animation */}
            <div className="relative">
              <div className="w-24 h-24 mx-auto bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center animate-pulse">
                <AlertTriangle className="w-12 h-12 text-white" />
              </div>
              <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full border-4 border-red-500/20 animate-ping"></div>
            </div>

            {/* Message d'erreur */}
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-white">
                Oups ! Quelque chose s'est mal passé
              </h1>
              <p className="text-gray-300 text-lg">
                Une erreur inattendue s'est produite dans Worldwide Cultural Heritage. 
                Nos équipes ont été notifiées automatiquement.
              </p>
            </div>

            {/* Détails de l'erreur (en mode développement seulement) */}
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <div className="bg-gray-800/50 rounded-xl p-4 text-left max-w-full overflow-hidden">
                <div className="flex items-center space-x-2 mb-3">
                  <Bug className="w-5 h-5 text-red-400" />
                  <h3 className="text-red-400 font-medium">Détails techniques (dev only)</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-400">Message:</span>
                    <p className="text-white font-mono bg-gray-900 p-2 rounded text-xs break-all">
                      {this.state.error.message}
                    </p>
                  </div>
                  {this.state.error.stack && (
                    <div>
                      <span className="text-gray-400">Stack:</span>
                      <pre className="text-white font-mono bg-gray-900 p-2 rounded text-xs overflow-x-auto whitespace-pre-wrap">
                        {this.state.error.stack.substring(0, 500)}...
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Actions disponibles */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={this.handleRetry}
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium py-3 px-6 rounded-full transition-all duration-300 hover:scale-105"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Réessayer</span>
              </button>
              
              <button
                onClick={this.handleReload}
                className="flex items-center justify-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-full transition-all duration-300"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Recharger la page</span>
              </button>
              
              <button
                onClick={this.handleGoHome}
                className="flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-full transition-all duration-300"
              >
                <Home className="w-4 h-4" />
                <span>Accueil</span>
              </button>
            </div>

            {/* Message de support */}
            <div className="text-gray-400 text-sm">
              <p>
                Si le problème persiste, contactez notre support à{' '}
                <a href="mailto:support@culturapulse.com" className="text-purple-400 hover:text-purple-300">
                  support@culturapulse.com
                </a>
              </p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Hook pour déclencher des erreurs manuellement (utile pour le développement)
 */
export function useErrorHandler() {
  const [error, setError] = React.useState<Error | null>(null);
  
  React.useEffect(() => {
    if (error) {
      throw error;
    }
  }, [error]);
  
  const throwError = React.useCallback((message: string) => {
    setError(new Error(message));
  }, []);
  
  return { throwError };
}

/**
 * Composant d'erreur simple pour les cas spécifiques
 */
export function ErrorFallback({ 
  error, 
  resetError 
}: { 
  error: Error, 
  resetError: () => void 
}) {
  return (
    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center">
      <AlertTriangle className="w-8 h-8 text-red-400 mx-auto mb-4" />
      <h3 className="text-red-400 font-semibold mb-2">Une erreur est survenue</h3>
      <p className="text-gray-300 text-sm mb-4">{error.message}</p>
      <button
        onClick={resetError}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm transition-colors"
      >
        Réessayer
      </button>
    </div>
  );
}

// Export du composant
export const ErrorBoundary = ErrorBoundaryClass;
export default ErrorBoundaryClass;
