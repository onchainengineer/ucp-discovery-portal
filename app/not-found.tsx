import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="w-24 h-24 bg-surface-secondary rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Search className="w-12 h-12 text-text-muted" />
        </div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          Merchant Not Found
        </h1>
        <p className="text-text-secondary mb-8 max-w-md mx-auto">
          We couldn&apos;t find the merchant you&apos;re looking for. It may have been
          removed or the URL might be incorrect.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            <Home className="w-4 h-4" />
            Back to Directory
          </Link>
          <Link
            href="/explore"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            Explore Custom URL
          </Link>
        </div>
      </div>
    </div>
  );
}
