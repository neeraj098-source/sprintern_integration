import React from 'react';

const LoadingFallback = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 animate-pulse" />
        <p className="text-gray-600" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}>
          Loading SPRINTERN...
        </p>
      </div>
    </div>
  );
};

export default LoadingFallback;
