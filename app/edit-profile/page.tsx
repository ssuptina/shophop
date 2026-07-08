'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function EditProfile() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  // Form state
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [searchRadius, setSearchRadius] = useState(5.0);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (profile) {
          setProfile(profile);
          setFullName(profile.full_name || '');
          setUsername(profile.username || '');
          setSearchRadius(profile.search_radius || 5.0);
        }
      }

      setLoading(false);
    };

    getUser();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSaving(true);
    setError('');
    setMessage('');

    try {
      // Check if username is unique (if changed)
      if (username !== profile?.username) {
        const { data: existingUser } = await supabase
          .from('user_profiles')
          .select('id')
          .eq('username', username)
          .neq('id', user.id)
          .single();

        if (existingUser) {
          setError('Username is already taken');
          setSaving(false);
          return;
        }
      }

      // Update profile
      const { error: updateError } = await supabase
        .from('user_profiles')
        .update({
          full_name: fullName,
          username: username,
          search_radius: searchRadius,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      if (updateError) {
        setError(updateError.message);
      } else {
        setMessage('Profile updated successfully!');
        // Update local profile state
        setProfile({
          ...profile,
          full_name: fullName,
          username: username,
          search_radius: searchRadius,
        });
      }
    } catch (err) {
      setError('An unexpected error occurred');
    }

    setSaving(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F6F0] flex items-center justify-center">
        <div className="text-[#002147] text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F9F6F0] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#002147] mb-4">Access Denied</h1>
          <p className="text-[#1A1A1A]/70 mb-4">Please sign in to edit your profile.</p>
          <Link
            href="/login"
            className="bg-[#A50000] text-white px-6 py-3 uppercase tracking-widest font-bold hover:bg-[#8a0000] transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#1A1A1A]">
      {/* Header */}
      <header className="bg-[#002147] text-white p-5 shadow-md border-b-4 border-[#A50000]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-3xl font-black tracking-widest uppercase">
              ShopHop
            </h1>
            <p className="text-[#f4c5c5] text-sm italic mt-1 font-sans">
              Edit Profile
            </p>
          </div>
          <Link
            href="/dashboard"
            className="bg-[#A50000] text-white px-6 py-2 uppercase tracking-widest text-sm font-bold hover:bg-[#8a0000] transition-colors shadow-lg flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto p-6">
        <div className="bg-[#fdfbf6] p-8 border border-[#002147]/25 shadow-inner">
          <h2 className="text-3xl font-black text-[#002147] uppercase tracking-widest mb-6 text-center">
            Edit Your Profile
          </h2>

          {message && (
            <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md">
              {message}
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
              {error}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block text-sm font-bold uppercase tracking-wider text-slate-600 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-3 bg-white border border-[#002147]/30 focus:border-[#002147] outline-none font-sans transition-colors"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-bold uppercase tracking-wider text-slate-600 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 bg-white border border-[#002147]/30 focus:border-[#002147] outline-none font-sans transition-colors"
                placeholder="Choose a unique username"
              />
              <p className="text-xs text-slate-500 mt-1 font-sans">
                This will be your login username
              </p>
            </div>

            <div>
              <label className="block text-sm font-bold uppercase tracking-wider text-slate-600 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full p-3 bg-[#f6f2e9] border border-[#002147]/20 text-slate-500 font-sans cursor-not-allowed"
                placeholder="your@email.com"
              />
              <p className="text-xs text-slate-500 mt-1 font-sans">
                Email cannot be changed here
              </p>
            </div>

            <div>
              <label className="block text-sm font-bold uppercase tracking-wider text-slate-600 mb-2">
                Search Radius (km)
              </label>
              <input
                type="number"
                min="1"
                max="50"
                step="0.5"
                value={searchRadius}
                onChange={(e) => setSearchRadius(parseFloat(e.target.value))}
                className="w-full p-3 bg-white border border-[#002147]/30 focus:border-[#002147] outline-none font-sans transition-colors"
              />
              <p className="text-xs text-slate-500 mt-1 font-sans">
                How far you're willing to travel for shopping (in kilometers)
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-[#A50000] text-white py-3 uppercase tracking-widest text-sm font-bold hover:bg-[#8a0000] transition-colors shadow-md disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <Link
                href="/dashboard"
                className="flex-1 bg-[#002147] text-white py-3 uppercase tracking-widest text-sm font-bold hover:bg-[#001634] transition-colors shadow-md text-center flex items-center justify-center"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}