import React from 'react';

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="text-center space-y-6">
        {/* Animated Kinnow Spinner */}
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 rounded-full border-4 border-orange-100"></div>
          <div className="absolute inset-0 rounded-full border-4 border-orange-500 border-t-transparent animate-spin"></div>
          <div className="absolute inset-3 flex items-center justify-center text-3xl">
            🍊
          </div>
        </div>
        
        <div>
          <p className="text-lg text-gray-900 font-medium mb-1">Loading...</p>
          <p className="text-sm text-gray-600">Fresh kinnow coming your way</p>
        </div>
      </div>
    </div>
  );
}

export function InlineLoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-3 border-orange-100"></div>
        <div className="absolute inset-0 rounded-full border-3 border-orange-500 border-t-transparent animate-spin"></div>
      </div>
    </div>
  );
}
