'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    // Check if we have a valid session for password reset
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setError('Invalid or expired reset link. Please request a new password reset.');
      }
    };

    checkSession();
  }, []);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.updateUser({
      password: password
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage('Password updated successfully! Redirecting...');
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-serif text-slate-900 flex flex-col justify-center items-center p-4">
      {/* The Vintage Password Update Card */}
      <div className="bg-slate-50 p-8 md:p-12 rounded-sm shadow-xl border-2 border-slate-200 max-w-md w-full relative">
        {/* Decorative corner accents */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-red-800/40"></div>
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-red-800/40"></div>
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-red-800/40"></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-red-800/40"></div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-widest uppercase text-blue-950 mb-2">
            New Password
          </h1>
          <p className="text-slate-500 italic font-sans text-sm">
            Enter your new password below
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleUpdatePassword}>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-transparent border-b-2 border-slate-300 focus:border-blue-950 outline-none font-sans transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-3 bg-transparent border-b-2 border-slate-300 focus:border-blue-950 outline-none font-sans transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm font-sans">{error}</p>
          )}

          {message && (
            <p className="text-green-600 text-sm font-sans">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full bg-blue-950 text-slate-50 font-bold uppercase tracking-widest py-4 hover:bg-blue-900 transition-colors shadow-md disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
}