'use client';

import React from 'react';

const LookCardSkeleton = () => {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 animate-pulse">
      {/* Hero section squelette */}
      <div className="relative h-80 bg-gray-800">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6">
          {/* Titre squelette */}
          <div className="h-7 bg-gray-700 rounded w-3/4 mb-3" />
          
          {/* Tags squelettes */}
          <div className="flex flex-wrap gap-2 mt-2">
            <div className="h-6 bg-pink-800/30 rounded-full w-16" />
            <div className="h-6 bg-pink-800/30 rounded-full w-20" />
            <div className="h-6 bg-pink-800/30 rounded-full w-14" />
          </div>
        </div>
      </div>
      
      {/* Items squelettes */}
      <div className="p-6">
        <div className="h-6 bg-gray-800 rounded w-32 mb-4" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="group block bg-white/5 p-3 rounded-lg">
              <div className="h-32 bg-gray-800 rounded-md mb-3" />
              <div className="h-4 bg-gray-800 rounded w-5/6 mb-1" />
              <div className="h-3 bg-gray-800 rounded w-1/2 mb-1" />
              <div className="h-4 bg-gray-800 rounded w-1/4" />
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer squelette */}
      <div className="p-4 bg-gray-900/50 flex justify-end items-center gap-2">
        <div className="h-8 w-8 bg-gray-800 rounded-full" />
        <div className="h-8 w-8 bg-gray-800 rounded-full" />
      </div>
    </div>
  );
};

export default LookCardSkeleton;
