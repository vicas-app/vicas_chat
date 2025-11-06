import React, { useState } from 'react';
import { Icon } from './Icon';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { ref, set } from 'firebase/database';
import { auth, db } from '../App';

interface SignUpPageProps {
    onSwitchToLogin: () => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({ onSwitchToLogin }) => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSignUp = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                // Create user profile in Realtime Database
                return set(ref(db, 'users/' + user.uid), {
                    name: fullName,
                    email: user.email,
                    avatarUrl: `https://i.pravatar.cc/150?u=${user.uid}`,
                    isOnline: true,
                });
            })
            .catch((err) => {
                 setError(err.message.replace('Firebase: ', ''));
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    return (
        <div>
            <div className="text-center mb-8">
                <div className="inline-block bg-primary-600 text-white rounded-lg w-12 h-12 flex items-center justify-center text-2xl font-bold mb-4">
                    V
                </div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create an Account</h1>
                <p className="text-slate-500">Start your journey with us today.</p>
            </div>
            <form onSubmit={handleSignUp}>
                <div className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Full Name</label>
                        <input type="text" placeholder="Your Name" value={fullName} onChange={e => setFullName(e.target.value)} required className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Email Address</label>
                        <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">Password</label>
                        <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500" />
                    </div>
                </div>
                 {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
                <button type="submit" disabled={isLoading} className="w-full mt-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg disabled:bg-primary-400">
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                </button>
            </form>
             <p className="mt-8 text-center text-sm text-slate-500">
                Already have an account?{' '}
                <button onClick={onSwitchToLogin} className="font-medium text-primary-600 hover:text-primary-500">Log in</button>
            </p>
        </div>
    );
};