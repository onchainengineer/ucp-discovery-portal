"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Key, Copy, Check, ChevronDown, ChevronUp } from "lucide-react";
import type { JWK } from "@/lib/types/ucp";

interface SigningKeysProps {
  keys?: JWK[];
}

export function SigningKeys({ keys }: SigningKeysProps) {
  if (!keys || keys.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">No signing keys defined</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {keys.map((key) => (
        <SigningKeyCard key={key.kid} jwk={key} />
      ))}
    </div>
  );
}

function SigningKeyCard({ jwk }: { jwk: JWK }) {
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(JSON.stringify(jwk, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card hover={false}>
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
            <Key className="w-6 h-6 text-yellow-700" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold text-text-primary font-mono">
                {jwk.kid}
              </h3>
            </div>
            <p className="text-sm text-text-muted">Key ID</p>
          </div>
        </div>

        <button
          onClick={copyToClipboard}
          className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary-hover transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy JWK
            </>
          )}
        </button>
      </div>

      {/* Key properties */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="bg-surface-secondary rounded-xl p-3">
          <p className="text-xs text-text-muted mb-1">Type</p>
          <Badge variant="primary" size="sm">
            {jwk.kty}
          </Badge>
        </div>

        {jwk.crv && (
          <div className="bg-surface-secondary rounded-xl p-3">
            <p className="text-xs text-text-muted mb-1">Curve</p>
            <p className="font-medium text-text-primary text-sm">{jwk.crv}</p>
          </div>
        )}

        {jwk.use && (
          <div className="bg-surface-secondary rounded-xl p-3">
            <p className="text-xs text-text-muted mb-1">Use</p>
            <p className="font-medium text-text-primary text-sm">
              {jwk.use === "sig" ? "Signature" : jwk.use}
            </p>
          </div>
        )}

        {jwk.alg && (
          <div className="bg-surface-secondary rounded-xl p-3">
            <p className="text-xs text-text-muted mb-1">Algorithm</p>
            <p className="font-medium text-text-primary text-sm">{jwk.alg}</p>
          </div>
        )}
      </div>

      {/* Expandable full JWK */}
      <div className="border-t border-surface-border/50 pt-4">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="flex items-center gap-2 text-sm font-medium text-text-primary hover:text-primary transition-colors"
        >
          {showDetails ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
          Full JWK Details
        </button>

        {showDetails && (
          <div className="mt-4 bg-surface-secondary rounded-xl p-4 overflow-auto">
            <pre className="text-xs font-mono text-text-secondary">
              {JSON.stringify(jwk, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </Card>
  );
}
