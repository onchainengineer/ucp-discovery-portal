"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ExternalLink, GitBranch, FileJson } from "lucide-react";
import type { UCPCapability } from "@/lib/types/ucp";

interface CapabilityListProps {
  capabilities: UCPCapability[];
}

export function CapabilityList({ capabilities }: CapabilityListProps) {
  if (!capabilities || capabilities.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">No capabilities defined</p>
      </div>
    );
  }

  // Group capabilities by their parent (core vs extensions)
  const coreCapabilities = capabilities.filter((c) => !c.extends);
  const extensionMap = new Map<string, UCPCapability[]>();

  capabilities
    .filter((c) => c.extends)
    .forEach((c) => {
      const parent = c.extends!;
      if (!extensionMap.has(parent)) {
        extensionMap.set(parent, []);
      }
      extensionMap.get(parent)!.push(c);
    });

  return (
    <div className="space-y-6">
      {coreCapabilities.map((capability) => {
        const extensions = extensionMap.get(capability.name) || [];
        return (
          <CapabilityCard
            key={capability.name}
            capability={capability}
            extensions={extensions}
          />
        );
      })}

      {/* Show orphan extensions (extensions without parent in the list) */}
      {Array.from(extensionMap.entries())
        .filter(([parent]) => !coreCapabilities.find((c) => c.name === parent))
        .flatMap(([, exts]) => exts)
        .map((capability) => (
          <CapabilityCard key={capability.name} capability={capability} />
        ))}
    </div>
  );
}

function CapabilityCard({
  capability,
  extensions = [],
}: {
  capability: UCPCapability;
  extensions?: UCPCapability[];
}) {
  const shortName = capability.name.split(".").pop() || capability.name;
  const namespace = capability.name.split(".").slice(0, -1).join(".");

  return (
    <Card hover={false}>
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-text-primary capitalize">
              {shortName.replace(/_/g, " ")}
            </h3>
            {capability.extends ? (
              <Badge variant="primary" size="sm">
                Extension
              </Badge>
            ) : (
              <Badge variant="success" size="sm">
                Core
              </Badge>
            )}
          </div>

          <p className="text-sm text-text-muted font-mono mb-4">
            {capability.name}
          </p>

          {capability.extends && (
            <div className="flex items-center gap-2 text-sm text-text-secondary mb-4">
              <GitBranch className="w-4 h-4" />
              <span>
                Extends:{" "}
                <span className="font-mono text-primary">
                  {capability.extends}
                </span>
              </span>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <a
              href={capability.spec}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
            >
              <ExternalLink className="w-4 h-4" />
              View Specification
            </a>
            <a
              href={capability.schema}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
            >
              <FileJson className="w-4 h-4" />
              View Schema
            </a>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs text-text-muted">Version</p>
          <p className="text-sm font-medium text-text-primary">
            {capability.version}
          </p>
        </div>
      </div>

      {/* Extensions tree */}
      {extensions.length > 0 && (
        <div className="mt-6 pt-6 border-t border-surface-border/50">
          <p className="text-sm font-medium text-text-primary mb-3">
            Extensions ({extensions.length})
          </p>
          <div className="space-y-2">
            {extensions.map((ext) => {
              const extShortName = ext.name.split(".").pop() || ext.name;
              return (
                <div
                  key={ext.name}
                  className="flex items-center justify-between bg-surface-secondary rounded-lg p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-8 bg-primary rounded-full" />
                    <div>
                      <p className="font-medium text-text-primary capitalize">
                        {extShortName.replace(/_/g, " ")}
                      </p>
                      <p className="text-xs text-text-muted font-mono">
                        {ext.name}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={ext.spec}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-surface-border/50 rounded-lg transition-colors"
                      title="View Specification"
                    >
                      <ExternalLink className="w-4 h-4 text-text-muted" />
                    </a>
                    <a
                      href={ext.schema}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-surface-border/50 rounded-lg transition-colors"
                      title="View Schema"
                    >
                      <FileJson className="w-4 h-4 text-text-muted" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
}
