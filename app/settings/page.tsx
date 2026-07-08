import Link from 'next/link';
import { Settings, ArrowLeft } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="max-w-3xl mx-auto p-6">
        <div className="bg-slate-50 border-2 border-slate-300 shadow-inner rounded-sm p-8">
          <h1 className="text-3xl font-bold uppercase tracking-widest text-blue-950 flex items-center gap-2">
            <Settings className="w-7 h-7" />
            User Settings
          </h1>
          <p className="mt-4 text-slate-600 font-sans">
            Settings page is ready. You can extend this with notifications, privacy, and preferences.
          </p>

          <Link
            href="/dashboard"
            className="inline-flex mt-6 bg-blue-950 text-slate-50 px-5 py-2 rounded-md uppercase tracking-wider text-xs font-bold items-center gap-2 hover:bg-blue-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
