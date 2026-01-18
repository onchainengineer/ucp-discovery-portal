"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, CreditCard, ChevronDown, ChevronUp } from "lucide-react";
import type { PaymentHandler } from "@/lib/types/ucp";

interface PaymentHandlersProps {
  handlers?: PaymentHandler[];
}

export function PaymentHandlers({ handlers }: PaymentHandlersProps) {
  if (!handlers || handlers.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">No payment handlers defined</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {handlers.map((handler) => (
        <PaymentHandlerCard key={handler.id} handler={handler} />
      ))}
    </div>
  );
}

function PaymentHandlerCard({ handler }: { handler: PaymentHandler }) {
  const [showConfig, setShowConfig] = useState(false);

  const shortName = handler.name.split(".").pop() || handler.name;
  const provider = handler.name.split(".").slice(0, 2).join(".");

  return (
    <Card hover={false}>
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold text-text-primary capitalize">
                {shortName.replace(/_/g, " ")}
              </h3>
              <Badge variant="gray" size="sm">
                v{handler.version}
              </Badge>
            </div>
            <p className="text-sm text-text-muted font-mono">{handler.name}</p>
            <p className="text-xs text-text-secondary mt-1">
              Provider: {provider}
            </p>
          </div>
        </div>

        <a
          href={handler.spec}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
        >
          <ExternalLink className="w-4 h-4" />
          Documentation
        </a>
      </div>

      {/* Handler type and info */}
      {handler.config?.type && (
        <div className="mb-4">
          <Badge variant="success" size="md">
            {handler.config.type as string}
          </Badge>
        </div>
      )}

      {/* Instrument schemas */}
      {handler.instrument_schemas && handler.instrument_schemas.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-text-primary mb-2">
            Supported Instruments
          </p>
          <div className="flex flex-wrap gap-2">
            {handler.instrument_schemas.map((schema, index) => {
              const instrumentName = schema.split("/").pop()?.replace(".json", "") || schema;
              return (
                <a
                  key={index}
                  href={schema}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-surface-secondary px-3 py-1.5 rounded-lg text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  {instrumentName.replace(/_/g, " ")}
                  <ExternalLink className="w-3 h-3" />
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* Config schema link */}
      {handler.config_schema && (
        <div className="mb-4">
          <a
            href={handler.config_schema}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
          >
            <ExternalLink className="w-4 h-4" />
            View Config Schema
          </a>
        </div>
      )}

      {/* Expandable config */}
      {handler.config && Object.keys(handler.config).length > 0 && (
        <div className="border-t border-surface-border/50 pt-4 mt-4">
          <button
            onClick={() => setShowConfig(!showConfig)}
            className="flex items-center gap-2 text-sm font-medium text-text-primary hover:text-primary transition-colors"
          >
            {showConfig ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
            Handler Configuration
          </button>

          {showConfig && (
            <div className="mt-4 bg-surface-secondary rounded-xl p-4 overflow-auto">
              <pre className="text-xs font-mono text-text-secondary">
                {JSON.stringify(handler.config, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
