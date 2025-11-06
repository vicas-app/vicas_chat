import React, { useState } from 'react';
import { Icon } from './Icon';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../App';


interface LoginPageProps {
    onSwitchToSignUp: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onSwitchToSignUp }) => {
    const [email, setEmail] = useState('you@example.com');
    const [password, setPassword] = useState('password');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        signInWithEmailAndPassword(auth, email, password)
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
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome Back!</h1>
                <p className="text-slate-500">Sign in to continue to your account.</p>
            </div>
            <form onSubmit={handleLogin}>
                <div className="space-y-4">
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
                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center">
                        <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                        <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900 dark:text-slate-300">Remember me</label>
                    </div>
                    <div className="text-sm">
                        <a href="#" className="font-medium text-primary-600 hover:text-primary-500">Forgot password?</a>
                    </div>
                </div>
                <button type="submit" disabled={isLoading} className="w-full mt-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg disabled:bg-primary-400">
                    {isLoading ? 'Logging in...' : 'Log In'}
                </button>
            </form>
            <p className="mt-8 text-center text-sm text-slate-500">
                Don't have an account?{' '}
                <button onClick={onSwitchToSignUp} className="font-medium text-primary-600 hover:text-primary-500">Sign up</button>
            </p>
        </div>
    );
};