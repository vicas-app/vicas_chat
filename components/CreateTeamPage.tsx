
import React, { useState } from 'react';
import { Icon } from './Icon';
import type { Team } from '../types';

interface CreateTeamPageProps {
    onBack: () => void;
    onCreate: (newTeamData: Omit<Team, 'id'>) => void;
}

export const CreateTeamPage: React.FC<CreateTeamPageProps> = ({ onBack, onCreate }) => {
    const [teamName, setTeamName] = useState('');
    const [description, setDescription] = useState('');
    const [pin, setPin] = useState('');
    const [avatar, setAvatar] = useState('🚀');

    const popularAvatars = ['🚀', '💡', '🎯', '🎉', '💼', '📈'];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (teamName.trim() && pin.length === 4 && /^\d{4}$/.test(pin)) {
            onCreate({
                name: teamName,
                description,
                avatar,
                members: ['user-1'], // The creator is the first member
                pin,
            });
        } else {
            alert('Please fill in a team name and a valid 4-digit PIN.');
        }
    };

    return (
        <div className="flex-1 bg-slate-50 dark:bg-slate-900/70 h-full overflow-y-auto no-scrollbar">
            <header className="p-4 sm:p-6 flex items-center gap-4 border-b border-slate-200 dark:border-slate-700/50">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
                    <Icon name="arrowLeft" className="w-6 h-6" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create New Team</h1>
                    <p className="text-slate-500 text-sm">Set up a new space for your projects.</p>
                </div>
            </header>
            <main className="p-4 sm:p-6 lg:p-8">
                <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Team Name</label>
                        <input
                            type="text"
                            placeholder="e.g., Q4 Project Launch"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            required
                            className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Description (Optional)</label>
                        <textarea
                            placeholder="What's this team about?"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={2}
                            className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Team Icon</label>
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 text-xl rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                                    {avatar}
                                </div>
                                {popularAvatars.map(av => (
                                    <button
                                        key={av}
                                        type="button"
                                        onClick={() => setAvatar(av)}
                                        className={`w-8 h-8 text-lg rounded-full transition-all ${avatar === av ? 'ring-2 ring-primary-500' : 'hover:bg-slate-200 dark:hover:bg-slate-600'}`}
                                    >
                                        {av}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="flex-1">
                            <label htmlFor="team-pin" className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">4-Digit PIN</label>
                            <input
                                id="team-pin"
                                type="text"
                                value={pin}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    if (/^\d{0,4}$/.test(val)) {
                                        setPin(val);
                                    }
                                }}
                                placeholder="1234"
                                maxLength={4}
                                required
                                pattern="\d{4}"
                                title="PIN must be 4 digits."
                                className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                    </div>
                    
                     <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onBack}
                            className="px-6 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-200 dark:hover:bg-slate-600"
                        >
                            Cancel
                        </button>
                         <button
                            type="submit"
                            className="px-6 py-2 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700"
                        >
                            Create Team
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
};
