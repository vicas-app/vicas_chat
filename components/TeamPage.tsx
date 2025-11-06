
import React, { useState } from 'react';
import type { Team, User } from '../types';
import { Icon } from './Icon';

const TeamCard: React.FC<{ team: Team; onSelectTeam: (team: Team) => void; users: User[] }> = ({ team, onSelectTeam, users }) => {
    const teamMembers = team.members.map(id => users.find(u => u.id === id)).filter(Boolean);
    return (
        <div 
            onClick={() => onSelectTeam(team)}
            className="bg-white dark:bg-slate-800/50 p-4 rounded-xl shadow-sm transition-all hover:shadow-md hover:-translate-y-1 flex flex-col justify-between cursor-pointer"
        >
            <div>
                <div className="flex items-center mb-3">
                    <div className="w-12 h-12 rounded-full bg-indigo-200 dark:bg-indigo-800 flex items-center justify-center text-2xl mr-4">
                        {team.avatar}
                    </div>
                    <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-100">{team.name}</p>
                        <p className="text-sm text-slate-500">{team.members.length} Members</p>
                    </div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 h-10">{team.description}</p>
            </div>
            <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                    {teamMembers.slice(0, 4).map(member => (
                        member && <img key={member.id} src={member.avatarUrl} alt={member.name} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800" />
                    ))}
                    {teamMembers.length > 4 && (
                        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-semibold text-slate-600 dark:text-slate-300 border-2 border-white dark:border-slate-800">
                            +{teamMembers.length - 4}
                        </div>
                    )}
                </div>
                 <div className="p-2 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400">
                    <Icon name="messages" className="w-5 h-5" />
                </div>
            </div>
        </div>
    );
};

interface TeamPageProps {
    teams: Team[];
    users: User[];
    onGoToCreate: () => void;
    onSelectTeam: (team: Team) => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({ teams, users, onGoToCreate, onSelectTeam }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTeams = teams.filter(team =>
        team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        team.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="relative flex-1 bg-slate-50 dark:bg-slate-900/70 h-full flex flex-col">
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 sm:p-6 lg:p-8">
                <header className="mb-8">
                     <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Teams</h1>
                            <p className="text-slate-500 mt-1">Organize your projects and conversations.</p>
                        </div>
                        <div className="relative mt-4 sm:mt-0 text-slate-500 w-full sm:w-64">
                            <Icon name="search" className="w-5 h-5 absolute top-1/2 left-3 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Search teams..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 w-full rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500 border border-slate-200 dark:border-slate-700/50"
                            />
                        </div>
                    </div>
                </header>
                
                {filteredTeams.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredTeams.map(team => <TeamCard key={team.id} team={team} onSelectTeam={onSelectTeam} users={users} />)}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <p className="text-slate-500">No teams found for "{searchTerm}".</p>
                    </div>
                )}
            </div>

            <button
                onClick={onGoToCreate}
                className="absolute bottom-8 right-8 bg-primary-600 text-white rounded-full p-4 shadow-lg hover:bg-primary-700 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                aria-label="Create new team"
            >
                <Icon name="plus" className="w-6 h-6" />
            </button>
        </div>
    );
};
