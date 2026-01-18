"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Globe, Plug, Bot, Code } from "lucide-react";
import type { UCPService } from "@/lib/types/ucp";

interface ServicePanelProps {
  services?: Record<string, UCPService>;
}

const transportConfig = {
  rest: {
    label: "REST API",
    icon: Globe,
    description: "HTTP/REST transport with OpenAPI specification",
    color: "bg-blue-100 text-blue-800",
  },
  mcp: {
    label: "MCP",
    icon: Plug,
    description: "Model Context Protocol for AI agent integration",
    color: "bg-purple-100 text-purple-800",
  },
  a2a: {
    label: "A2A",
    icon: Bot,
    description: "Agent-to-Agent communication via Agent Cards",
    color: "bg-green-100 text-green-800",
  },
  embedded: {
    label: "Embedded",
    icon: Code,
    description: "Embedded protocol for checkout widgets",
    color: "bg-orange-100 text-orange-800",
  },
};

export function ServicePanel({ services }: ServicePanelProps) {
  if (!services || Object.keys(services).length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">No services defined</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {Object.entries(services).map(([name, service]) => (
        <ServiceCard key={name} name={name} service={service} />
      ))}
    </div>
  );
}

function ServiceCard({ name, service }: { name: string; service: UCPService }) {
  const shortName = name.split(".").pop() || name;
  const availableTransports = [];

  if (service.rest) availableTransports.push({ type: "rest", data: service.rest });
  if (service.mcp) availableTransports.push({ type: "mcp", data: service.mcp });
  if (service.a2a) availableTransports.push({ type: "a2a", data: service.a2a });
  if (service.embedded) availableTransports.push({ type: "embedded", data: service.embedded });

  return (
    <Card hover={false}>
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-text-primary capitalize">
              {shortName}
            </h3>
            <Badge variant="gray" size="sm">
              v{service.version}
            </Badge>
          </div>
          <p className="text-sm text-text-muted font-mono">{name}</p>
        </div>

        <a
          href={service.spec}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
        >
          <ExternalLink className="w-4 h-4" />
          Documentation
        </a>
      </div>

      {/* Transport bindings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {availableTransports.map(({ type, data }) => {
          const config = transportConfig[type as keyof typeof transportConfig];
          const Icon = config.icon;

          return (
            <div
              key={type}
              className="bg-surface-secondary rounded-xl p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-text-primary">{config.label}</p>
                  <p className="text-xs text-text-muted">{config.description}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                {"endpoint" in data && data.endpoint && (
                  <div>
                    <p className="text-text-muted text-xs mb-1">Endpoint</p>
                    <p className="font-mono text-text-primary text-xs break-all bg-surface rounded-lg px-3 py-2">
                      {data.endpoint}
                    </p>
                  </div>
                )}
                {"schema" in data && data.schema && (
                  <div>
                    <p className="text-text-muted text-xs mb-1">Schema</p>
                    <a
                      href={data.schema}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline text-xs"
                    >
                      <ExternalLink className="w-3 h-3" />
                      View Schema
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {availableTransports.length === 0 && (
        <p className="text-sm text-text-muted">
          No transport bindings configured
        </p>
      )}
    </Card>
  );
}
