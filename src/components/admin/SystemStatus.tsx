'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  ClockIcon,
  ServerIcon,
  CpuChipIcon,
  CircleStackIcon
} from '@heroicons/react/24/outline';

interface HealthData {
  status: 'healthy' | 'unhealthy' | 'error';
  timestamp: string;
  version: string;
  environment: string;
  uptime: number;
  responseTime: number;
  services: {
    database: {
      status: string;
      latency: number;
    };
    redis: {
      status: string;
      latency: number;
    };
    external: {
      openai: boolean;
      googleAuth: boolean;
      discordAuth: boolean;
      analytics: boolean;
    };
  };
  system: {
    nodeVersion: string;
    platform: string;
    arch: string;
    memory: {
      used: number;
      total: number;
    };
  };
}

export default function SystemStatus() {
  const t = useTranslations('admin');
  const [healthData, setHealthData] = React.useState<HealthData | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const fetchHealthData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/health');
      const data = await response.json();
      setHealthData(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors de la récupération des données de santé');
      console.error('Health check error:', err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchHealthData();
    
    // Actualiser toutes les 30 secondes
    const interval = setInterval(fetchHealthData, 30000);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (days > 0) {
      return `${days}j ${hours}h ${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'connected':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'unhealthy':
      case 'error':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'connected':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'unhealthy':
      case 'error':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
            <div className="h-3 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !healthData) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-2 text-red-600">
          <XCircleIcon className="h-5 w-5" />
          <span className="font-medium">
            {error || 'Impossible de récupérer les données de santé'}
          </span>
        </div>
        <button
          onClick={fetchHealthData}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Statut global */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">
            Statut du Système
          </h3>
          <button
            onClick={fetchHealthData}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Actualiser
          </button>
        </div>

        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(healthData.status)}`}>
          {getStatusIcon(healthData.status)}
          <span className="ml-2 capitalize">{healthData.status}</span>
        </div>

        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Version</span>
            <p className="font-medium">{healthData.version}</p>
          </div>
          <div>
            <span className="text-gray-500">Environnement</span>
            <p className="font-medium capitalize">{healthData.environment}</p>
          </div>
          <div>
            <span className="text-gray-500">Uptime</span>
            <p className="font-medium">{formatUptime(healthData.uptime)}</p>
          </div>
          <div>
            <span className="text-gray-500">Temps de réponse</span>
            <p className="font-medium">{healthData.responseTime}ms</p>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <ServerIcon className="h-5 w-5 mr-2" />
          Services
        </h3>

        <div className="space-y-4">
          {/* Base de données */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <CircleStackIcon className="h-5 w-5 text-gray-400" />
              <span className="font-medium">Base de données</span>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusIcon(healthData.services.database.status)}
              <span className="text-sm text-gray-500">
                {healthData.services.database.latency}ms
              </span>
            </div>
          </div>

          {/* Redis */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <CpuChipIcon className="h-5 w-5 text-gray-400" />
              <span className="font-medium">Cache Redis</span>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusIcon(healthData.services.redis.status)}
              <span className="text-sm text-gray-500">
                {healthData.services.redis.latency}ms
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Services externes */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Services Externes
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${healthData.services.external.openai ? 'bg-green-100' : 'bg-red-100'}`}>
              {healthData.services.external.openai ? (
                <CheckCircleIcon className="h-5 w-5 text-green-600" />
              ) : (
                <XCircleIcon className="h-5 w-5 text-red-600" />
              )}
            </div>
            <p className="mt-2 text-sm font-medium">OpenAI</p>
          </div>

          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${healthData.services.external.googleAuth ? 'bg-green-100' : 'bg-red-100'}`}>
              {healthData.services.external.googleAuth ? (
                <CheckCircleIcon className="h-5 w-5 text-green-600" />
              ) : (
                <XCircleIcon className="h-5 w-5 text-red-600" />
              )}
            </div>
            <p className="mt-2 text-sm font-medium">Google Auth</p>
          </div>

          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${healthData.services.external.discordAuth ? 'bg-green-100' : 'bg-red-100'}`}>
              {healthData.services.external.discordAuth ? (
                <CheckCircleIcon className="h-5 w-5 text-green-600" />
              ) : (
                <XCircleIcon className="h-5 w-5 text-red-600" />
              )}
            </div>
            <p className="mt-2 text-sm font-medium">Discord Auth</p>
          </div>

          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${healthData.services.external.analytics ? 'bg-green-100' : 'bg-red-100'}`}>
              {healthData.services.external.analytics ? (
                <CheckCircleIcon className="h-5 w-5 text-green-600" />
              ) : (
                <XCircleIcon className="h-5 w-5 text-red-600" />
              )}
            </div>
            <p className="mt-2 text-sm font-medium">Analytics</p>
          </div>
        </div>
      </div>

      {/* Informations système */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Informations Système
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Node.js</span>
            <p className="font-medium">{healthData.system.nodeVersion}</p>
          </div>
          <div>
            <span className="text-gray-500">Plateforme</span>
            <p className="font-medium">{healthData.system.platform}</p>
          </div>
          <div>
            <span className="text-gray-500">Architecture</span>
            <p className="font-medium">{healthData.system.arch}</p>
          </div>
          <div>
            <span className="text-gray-500">Mémoire</span>
            <p className="font-medium">
              {healthData.system.memory.used}MB / {healthData.system.memory.total}MB
            </p>
          </div>
        </div>

        {/* Barre de progression mémoire */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-500 mb-1">
            <span>Utilisation mémoire</span>
            <span>
              {Math.round((healthData.system.memory.used / healthData.system.memory.total) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{
                width: `${(healthData.system.memory.used / healthData.system.memory.total) * 100}%`
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Dernière mise à jour */}
      <div className="text-center text-sm text-gray-500">
        Dernière mise à jour : {new Date(healthData.timestamp).toLocaleString('fr-FR')}
      </div>
    </div>
  );
}
