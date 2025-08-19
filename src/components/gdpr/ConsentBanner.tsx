'use client';

import React from 'react';

export default function ConsentBanner() {
  const [show, setShow] = React.useState(true);
  const [consents, setConsents] = React.useState({
    essential: true,
    analytics: false,
    marketing: false
  });

  const handleAcceptAll = () => {
    setConsents({ essential: true, analytics: true, marketing: true });
    setShow(false);
    localStorage.setItem('gdpr-consent', JSON.stringify(consents));
  };

  const handleAcceptSelected = () => {
    setShow(false);
    localStorage.setItem('gdpr-consent', JSON.stringify(consents));
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 p-4 z-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0">
          <div className="flex-1">
            <h3 className="text-white font-semibold mb-2">Gestion des cookies</h3>
            <p className="text-gray-300 text-sm">
              Nous utilisons des cookies pour améliorer votre expérience. 
              Vous pouvez choisir quels cookies accepter.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <button
              onClick={handleAcceptSelected}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500"
            >
              Nécessaires uniquement
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
            >
              Accepter tout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
