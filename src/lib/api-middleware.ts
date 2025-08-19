import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { getServerSession } from 'next-auth';
import { getAuthOptions } from '@/lib/auth-helper';
import { SessionUser } from '@/types';

type ApiHandler = (
  req: Request,
  context: { params: Record<string, string> }
) => Promise<Response>;

/**
 * Interface pour les erreurs API standardisées
 */
export interface ApiError {
  code: string;
  message: string;
  details?: unknown;
  path?: string;
  timestamp?: string;
}

/**
 * Énumération des codes d'erreur standards
 */
export enum ErrorCode {
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  BAD_REQUEST = 'BAD_REQUEST',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  NOT_IMPLEMENTED = 'NOT_IMPLEMENTED',
  RATE_LIMITED = 'RATE_LIMITED'
}

/**
 * Logger pour les erreurs API
 */
export const apiLogger = {
  error: (message: string, error?: any) => {
    // En production, on pourrait utiliser un service comme Sentry
    console.error(`[API ERROR] ${message}`, error);
  },
  warn: (message: string, data?: any) => {
    console.warn(`[API WARNING] ${message}`, data);
  },
  info: (message: string, data?: any) => {
    console.info(`[API INFO] ${message}`, data);
  }
};

/**
 * Middleware qui gère les erreurs API de manière cohérente
 * et vérifie l'authentification si nécessaire
 * 
 * @param handler Gestionnaire API à exécuter
 * @param requireAuth Si true, vérifie que l'utilisateur est authentifié
 * @param requiredRole Rôle requis pour accéder à l'API (optionnel)
 */
export function withErrorHandler(
  handler: ApiHandler, 
  requireAuth = true, 
  requiredRole?: string
): ApiHandler {
  return async (req: Request, context: { params: Record<string, string> }) => {
    const path = new URL(req.url).pathname;
    const method = req.method;
    
    try {
      // Log de la requête entrante
      apiLogger.info(`${method} ${path}`);
      
      // Vérification de l'authentification si nécessaire
      if (requireAuth) {
        const session = await getServerSession(getAuthOptions());
        
        if (!session?.user?.id) {
          apiLogger.warn(`Tentative d'accès non authentifiée: ${method} ${path}`);
          
          return NextResponse.json(
            { 
              error: {
                code: ErrorCode.UNAUTHORIZED,
                message: 'Non authentifié',
                path,
                timestamp: new Date().toISOString()
              }
            },
            { status: 401 }
          );
        }
        
        // Vérification du rôle si nécessaire
        if (requiredRole && (session.user as SessionUser)?.role !== requiredRole) {
          apiLogger.warn(`Accès refusé: L'utilisateur ${session.user?.id} n'a pas le rôle ${requiredRole}`);
          
          return NextResponse.json(
            {
              error: {
                code: ErrorCode.FORBIDDEN,
                message: 'Vous n\'avez pas les droits nécessaires',
                path,
                timestamp: new Date().toISOString()
              }
            },
            { status: 403 }
          );
        }
      }

      // Exécution du handler API
      return await handler(req, context);
    } catch (error: unknown) {
      // Log de l'erreur
      apiLogger.error(`Erreur lors du traitement de ${method} ${path}`, error);
      
      // Gestion des erreurs de validation Zod
      if (error instanceof ZodError) {
        return NextResponse.json(
          {
            error: {
              code: ErrorCode.VALIDATION_ERROR,
              message: 'Erreur de validation des données',
              details: error.format(),
              path,
              timestamp: new Date().toISOString()
            }
          },
          { status: 400 }
        );
      }
      
      // Gestion des erreurs standards avec code HTTP
      if (error instanceof Error && 'status' in error && typeof (error as any).status === 'number') {
        const statusCode = (error as any).status as number;
        return NextResponse.json(
          {
            error: {
              code: getErrorCodeFromStatus(statusCode),
              message: error.message || 'Une erreur est survenue',
              path,
              timestamp: new Date().toISOString()
            }
          },
          { status: statusCode }
        );
      }
      
      // Gestion des erreurs personnalisées
      if (typeof error === 'object' && error !== null && 'code' in error && 'message' in error) {
        const apiError = error as ApiError;
        return NextResponse.json(
          { error: apiError },
          { status: getStatusFromErrorCode(apiError.code) }
        );
      }
      
      // Erreurs génériques
      return NextResponse.json(
        {
          error: {
            code: ErrorCode.INTERNAL_ERROR,
            message: error instanceof Error ? error.message : 'Une erreur serveur est survenue',
            path,
            timestamp: new Date().toISOString()
          }
        },
        { status: 500 }
      );
    }
  };
}

/**
 * Convertit un code de statut HTTP en code d'erreur API
 */
function getErrorCodeFromStatus(status: number): ErrorCode {
  switch (status) {
    case 400:
      return ErrorCode.BAD_REQUEST;
    case 401:
      return ErrorCode.UNAUTHORIZED;
    case 403:
      return ErrorCode.FORBIDDEN;
    case 404:
      return ErrorCode.NOT_FOUND;
    case 429:
      return ErrorCode.RATE_LIMITED;
    case 501:
      return ErrorCode.NOT_IMPLEMENTED;
    default:
      return ErrorCode.INTERNAL_ERROR;
  }
}

/**
 * Convertit un code d'erreur API en code de statut HTTP
 */
function getStatusFromErrorCode(code: string): number {
  switch (code) {
    case ErrorCode.BAD_REQUEST:
      return 400;
    case ErrorCode.UNAUTHORIZED:
      return 401;
    case ErrorCode.FORBIDDEN:
      return 403;
    case ErrorCode.NOT_FOUND:
      return 404;
    case ErrorCode.RATE_LIMITED:
      return 429;
    case ErrorCode.NOT_IMPLEMENTED:
      return 501;
    case ErrorCode.VALIDATION_ERROR:
      return 400;
    default:
      return 500;
  }
}

/**
 * Helper pour créer une erreur API avec un code et un message
 */
export function createApiError(code: string, message: string, details?: unknown): ApiError {
  return { 
    code, 
    message, 
    details, 
    timestamp: new Date().toISOString() 
  };
}

// Fin du fichier
