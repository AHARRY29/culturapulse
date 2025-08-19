import React from 'react';
import DashboardClient from '@/components/dashboard/DashboardClient';

// Loader pour l'interface pendant le chargement
function DashboardLoading() {
  return (
    <div className="bg-charbon min-h-screen flex justify-center items-center">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-24 h-24 border-t-4 border-neon rounded-full animate-spin"></div>
        <p className="text-pur text-xl font-medium">Chargement de ton inspiration...</p>
      </div>
    </div>
  );
}

// Page Dashboard (Composant Serveur)
export default function Dashboard() {
  return (
    <React.Suspense fallback={<DashboardLoading />}>
      <DashboardClient />
    </React.Suspense>
  );
}
