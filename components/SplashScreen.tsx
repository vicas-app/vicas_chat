import React from 'react';

export const SplashScreen: React.FC = () => {
  return (
    <div className="bg-primary-600 h-screen flex items-center justify-center">
      <div className="animate-pulse bg-white/20 text-white rounded-lg w-24 h-24 flex items-center justify-center text-5xl font-bold">
        V
      </div>
    </div>
  );
};