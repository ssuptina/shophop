'use client';

import Link from "next/link";
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';

export default function SignUp() {
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ fullName?: string; username?: string; email?: string; password?: string }>({});
  const router = useRouter();

  const getPasswordStrength = (value: string) => {
    const hasLower = /[a-z]/.test(value);
    const hasUpper = /[A-Z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[^A-Za-z\d]/.test(value);
    let score = 0;

    if (value.length >= 8) score += 1;
    if (value.length >= 12) score += 1;
    if (hasLower && hasUpper) score += 1;
    if (hasNumber) score += 1;
    if (hasSymbol) score += 1;

    if (value.length === 0) return { label: '', score: 0 };
    if (score <= 2) return { label: 'Weak', score: 1 };
    if (score <= 4) return { label: 'Medium', score: 2 };
    return { label: 'Strong', score: 3 };
  };

  const strength = getPasswordStrength(password);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    setFieldErrors({});

    const nextFieldErrors: { fullName?: string; username?: string; email?: string; password?: string } = {};
    if (!fullName.trim()) nextFieldErrors.fullName = 'Please enter your full name.';
    if (!username.trim()) nextFieldErrors.username = 'Please enter a username.';
    if (!email.trim()) nextFieldErrors.email = 'Please enter your email.';
    if (!password) nextFieldErrors.password = 'Please enter a password.';

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          username: username,
        },
      }
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage('Account created successfully! You can now sign in.');
      // Clear the form
      setFullName('');
      setUsername('');
      setEmail('');
      setPassword('');
    }

    setLoading(false);
  };
  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#1A1A1A] flex flex-col justify-center items-center p-4">
      {/* The Vintage Sign Up Card */}
      <div className="bg-[#fdfbf6] p-8 md:p-12 shadow-xl border border-[#002147]/30 max-w-md w-full relative">
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-red-800/40"></div>
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-red-800/40"></div>
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-red-800/40"></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-red-800/40"></div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-black tracking-widest uppercase text-[#002147] mb-2">
            Join ShopHop
          </h1>
          <p className="text-[#002147]/75 italic font-sans text-sm">
            Start curating your local finds.
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSignUp}>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full p-3 bg-transparent border-b-2 border-[#002147]/35 focus:border-[#002147] outline-none font-sans transition-colors"
              placeholder="Type your full name"
            />
            {fieldErrors.fullName && (
              <p className="mt-2 text-red-600 text-sm font-sans">{fieldErrors.fullName}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 bg-transparent border-b-2 border-[#002147]/35 focus:border-[#002147] outline-none font-sans transition-colors"
              placeholder="Choose a username"
            />
            {fieldErrors.username && (
              <p className="mt-2 text-red-600 text-sm font-sans">{fieldErrors.username}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-transparent border-b-2 border-[#002147]/35 focus:border-[#002147] outline-none font-sans transition-colors"
              placeholder="Enter your email"
            />
            {fieldErrors.email && (
              <p className="mt-2 text-red-600 text-sm font-sans">{fieldErrors.email}</p>
            )}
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
            />
            {fieldErrors.password && (
              <p className="mt-2 text-red-600 text-sm font-sans">{fieldErrors.password}</p>
            )}
            <div className="mt-2 flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    strength.score === 1
                      ? 'w-1/3 bg-red-500'
                      : strength.score === 2
                        ? 'w-2/3 bg-amber-500'
                        : strength.score === 3
                          ? 'w-full bg-emerald-600'
                          : 'w-0'
                  }`}
                />
              </div>
              <span className="text-xs font-sans text-slate-500 min-w-14">
                {strength.label}
              </span>
            </div>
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
            className="mt-4 w-full bg-[#A50000] text-white font-bold uppercase tracking-widest py-4 hover:bg-[#8a0000] transition-colors shadow-md disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-[#002147]/15 pt-6">
          <p className="text-slate-500 font-sans text-sm">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[#002147] font-bold border-b border-[#002147] hover:text-[#A50000] transition-colors"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}
