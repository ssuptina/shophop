'use client';

import Link from "next/link";
import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage('Password reset email sent! Check your inbox.');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-serif text-slate-900 flex flex-col justify-center items-center p-4">
      {/* The Vintage Password Reset Card */}
      <div className="bg-slate-50 p-8 md:p-12 rounded-sm shadow-xl border-2 border-slate-200 max-w-md w-full relative">
        {/* Decorative corner accents */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-red-800/40"></div>
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-red-800/40"></div>
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-red-800/40"></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-red-800/40"></div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-widest uppercase text-blue-950 mb-2">
            Reset Password
          </h1>
          <p className="text-slate-500 italic font-sans text-sm">
            Enter your email to receive reset instructions
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleResetPassword}>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-transparent border-b-2 border-slate-300 focus:border-blue-950 outline-none font-sans transition-colors"
              placeholder="you@example.com"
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
            {loading ? 'Sending...' : 'Send Reset Email'}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-slate-200 pt-6">
          <p className="text-slate-500 font-sans text-sm">
            Remember your password?{" "}
            <Link
              href="/login"
              className="text-blue-950 font-bold border-b border-blue-950 hover:text-red-300 transition-colors"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>

      <Link
        href="/"
        className="mt-8 text-slate-400 hover:text-slate-600 transition-colors font-sans text-sm uppercase tracking-wider flex items-center gap-2"
      >
        ← Back to Catalog
      </Link>
    </div>
  );
}