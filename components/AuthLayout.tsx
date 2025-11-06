
import React from 'react';

export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-900 font-sans flex items-center justify-center p-4">
             <div className="absolute top-0 left-0 w-full h-full bg-primary-600/5 dark:bg-primary-900/10">
                <svg className="absolute bottom-0 left-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="currentColor" fillOpacity="0.1" d="M0,224L48,229.3C96,235,192,245,288,224C384,203,480,149,576,133.3C672,117,768,139,864,165.3C960,192,1056,224,1152,218.7C1248,213,1344,171,1392,149.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
            </div>
            <div className="w-full max-w-md bg-white dark:bg-slate-800/50 rounded-2xl shadow-xl p-8 z-10 border border-slate-200 dark:border-slate-700/50 backdrop-blur-sm">
                {children}
            </div>
        </div>
    );
};
