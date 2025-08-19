'use client';

import React from 'react';

const PlaylistCardSkeleton = () => {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 animate-pulse">
      <div className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Image squelette */}
          <div className="md:w-1/3 flex-shrink-0">
            <div className="bg-gray-800 rounded-lg h-48 w-full" />
          </div>
          
          <div className="flex-grow">
            {/* Titre squelette */}
            <div className="h-7 bg-gray-800 rounded w-3/4 mb-3" />
            
            {/* Description squelette */}
            <div className="h-4 bg-gray-800 rounded w-full mb-2" />
            <div className="h-4 bg-gray-800 rounded w-5/6 mb-2" />
            <div className="h-4 bg-gray-800 rounded w-4/6" />
            
            {/* Tags squelettes */}
            <div className="flex flex-wrap gap-2 mt-4">
              <div className="h-6 bg-purple-800/30 rounded-full w-16" />
              <div className="h-6 bg-purple-800/30 rounded-full w-20" />
              <div className="h-6 bg-purple-800/30 rounded-full w-14" />
            </div>
          </div>
        </div>
      </div>

      {/* Tracks squelettes */}
      <div className="px-6 pb-6">
        <div className="h-6 bg-gray-800 rounded w-24 mb-4" />
        <div className="space-y-3">
          {[...Array(4)].map((_, idx) => (
            <div key={idx} className="flex items-center p-2">
              <div className="flex-shrink-0 mr-4 bg-gray-800 h-10 w-10 rounded" />
              <div className="flex-grow">
                <div className="h-4 bg-gray-800 rounded w-5/6 mb-1" />
                <div className="h-3 bg-gray-800 rounded w-1/2" />
              </div>
              <div className="h-3 bg-gray-800 rounded w-10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlaylistCardSkeleton;
