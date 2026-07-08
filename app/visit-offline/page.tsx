import Link from 'next/link';
import { MapPin, ArrowLeft } from 'lucide-react';

export default function VisitOfflinePage() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="max-w-3xl mx-auto p-6">
        <div className="bg-slate-50 border-2 border-slate-300 shadow-inner rounded-sm p-8">
          <h1 className="text-3xl font-bold uppercase tracking-widest text-blue-950 flex items-center gap-2">
            <MapPin className="w-7 h-7" />
            Visit Shop Offline
          </h1>
          <p className="mt-4 text-slate-600 font-sans">
            Offline visit page is ready. You can list physical store addresses and route plans here.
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
