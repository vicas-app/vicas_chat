import React from 'react';
import { Icon } from './Icon';

const AttachmentMenuItem: React.FC<{ icon: string; label: string; colorClasses: string; onClick?: () => void;}> = ({ icon, label, colorClasses, onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center justify-center text-center p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${colorClasses}`}>
            <Icon name={icon} className="w-6 h-6" />
        </div>
        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{label}</span>
    </button>
);

export const AttachmentMenu: React.FC<{ menuRef: React.RefObject<HTMLDivElement>, onSelectAttachment: () => void }> = ({ menuRef, onSelectAttachment }) => {
    return (
        <div ref={menuRef} className="absolute bottom-[80px] left-4 right-4 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-2 z-10 border border-slate-200 dark:border-slate-700 animate-fade-in-up">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <AttachmentMenuItem icon="camera" label="Camera" colorClasses="bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-400" onClick={onSelectAttachment} />
                <AttachmentMenuItem icon="photo" label="Photo & Video" colorClasses="bg-orange-100 text-orange-600 dark:bg-orange-900/50 dark:text-orange-400" onClick={onSelectAttachment} />
                <AttachmentMenuItem icon="document" label="Document" colorClasses="bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400" onClick={onSelectAttachment} />
                <AttachmentMenuItem icon="location" label="Location" colorClasses="bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-400" onClick={() => alert('Location sharing not implemented.')} />
            </div>
        </div>
    );
};