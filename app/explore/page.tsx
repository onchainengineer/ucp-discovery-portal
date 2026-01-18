"use client";

import { useState } from "react";
import { Globe, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProfileViewer } from "@/components/discovery/profile-viewer";
import type { UCPProfile, DiscoveryResponse } from "@/lib/types/ucp";

export default function ExplorePage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<UCPProfile | null>(null);
  const [source, setSource] = useState<"live" | "mock" | null>(null);

  const handleDiscover = async () => {
    if (!url.trim()) {
      setError("Please enter a URL");
      return;
    }

    setLoading(true);
    setError(null);
    setProfile(null);
    setSource(null);

    try {
      const response = await fetch("/api/discover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data: DiscoveryResponse = await response.json();

      if (data.success && data.profile) {
        setProfile(data.profile);
        setSource(data.source);
      } else {
        setError(data.error || "Failed to fetch discovery profile");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleDiscover();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-light rounded-2xl mb-4">
          <Globe className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
          Explore Any Merchant
        </h1>
        <p className="text-lg text-text-secondary max-w-xl mx-auto">
          Enter a merchant URL to fetch their UCP discovery profile and explore
          their capabilities, services, and payment handlers.
        </p>
      </div>

      {/* Search form */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Enter merchant domain (e.g., target.com)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              icon={<Globe className="w-5 h-5" />}
              error={error || undefined}
            />
          </div>
          <Button
            onClick={handleDiscover}
            loading={loading}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Discover
          </Button>
        </div>

        {/* Example URLs */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-sm text-text-muted">Try:</span>
          {["target.com", "shopify.com", "stripe.com"].map((example) => (
            <button
              key={example}
              onClick={() => setUrl(example)}
              className="text-sm text-primary hover:underline"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      {/* Error display */}
      {error && !profile && (
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-800">
                Discovery Failed
              </p>
              <p className="text-sm text-red-600 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Profile viewer */}
      {profile && (
        <div className="animate-fade-in">
          {/* Source indicator */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <CheckCircle2 className="w-5 h-5 text-success" />
            <span className="text-sm text-text-secondary">
              Profile loaded from{" "}
              <span className="font-medium">
                {source === "live" ? "live endpoint" : "demo data"}
              </span>
            </span>
          </div>

          <ProfileViewer profile={profile} merchantDomain={url} />
        </div>
      )}

      {/* Empty state */}
      {!profile && !error && !loading && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-surface-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Globe className="w-12 h-12 text-text-muted" />
          </div>
          <p className="text-text-secondary">
            Enter a merchant URL above to explore their UCP profile
          </p>
        </div>
      )}
    </div>
  );
}
