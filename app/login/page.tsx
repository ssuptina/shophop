'use client';

import Link from "next/link";
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [identifier, setIdentifier] = useState(''); // Can be email or username
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Check if identifier is email or username
    const isEmail = identifier.includes('@');
    let emailToUse = identifier;

    if (!isEmail) {
      // It's a username, look up the email
      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .select('email')
        .eq('username', identifier)
        .single();

      if (profileError || !profile) {
        setError('Invalid username or password');
        setLoading(false);
        return;
      }

      emailToUse = profile.email;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: emailToUse,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      router.push('/dashboard');
    }

    setLoading(false);
  };
  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#1A1A1A] flex flex-col justify-center items-center p-4">
      {/* The Vintage Login Card */}
      <div className="bg-[#fdfbf6] p-8 md:p-12 shadow-xl border border-[#002147]/30 max-w-md w-full relative">
        {/* Decorative corner accents */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-red-800/40"></div>
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-red-800/40"></div>
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-red-800/40"></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-red-800/40"></div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-black tracking-widest uppercase text-[#002147] mb-2">
            ShopHop
          </h1>
          <p className="text-[#002147]/75 italic font-sans text-sm">
            Welcome back.
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleLogin}>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Email or Username
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full p-3 bg-transparent border-b-2 border-[#002147]/35 focus:border-[#002147] outline-none font-sans transition-colors"
              placeholder="you@example.com or username"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-transparent border-b-2 border-[#002147]/35 focus:border-[#002147] outline-none font-sans transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm font-sans">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full bg-[#A50000] text-white font-bold uppercase tracking-widest py-4 hover:bg-[#8a0000] transition-colors shadow-md disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

          <div className="text-center mt-4">
            <Link
              href="/forgot-password"
              className="text-slate-500 hover:text-blue-950 font-sans text-sm underline"
            >
              Forgot your password?
            </Link>
          </div>
        </form>

        <div className="mt-8 text-center border-t border-[#002147]/15 pt-6">
          <p className="text-slate-500 font-sans text-sm">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="text-[#002147] font-bold border-b border-[#002147] hover:text-[#A50000] transition-colors"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}
