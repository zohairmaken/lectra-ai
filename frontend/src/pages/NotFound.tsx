import { Link } from 'react-router-dom';
import { ArrowLeft, FileQuestion, LayoutDashboard } from 'lucide-react';
import { getToken } from '../lib/api';

export function NotFound() {
  const isLoggedIn = !!getToken();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-20 h-20 bg-surface2 rounded-full flex items-center justify-center mb-8">
        <FileQuestion className="w-9 h-9 text-muted" />
      </div>
      <h1 className="font-serif text-6xl font-semibold tracking-tight mb-4 text-text">404</h1>
      <h2 className="text-xl font-medium mb-4 text-muted">Page not found</h2>
      <p className="text-muted max-w-md mb-8 leading-relaxed">
        Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        {isLoggedIn && (
          <Link
            to="/app/dashboard"
            className="inline-flex items-center gap-2 border border-border hover:bg-surface2 text-text px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <LayoutDashboard className="w-4 h-4 text-primary" />
            Go to Dashboard
          </Link>
        )}
      </div>
    </div>
  );
}
