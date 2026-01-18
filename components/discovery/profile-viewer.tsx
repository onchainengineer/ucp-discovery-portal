"use client";

import { Tabs } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { CapabilityList } from "./capability-list";
import { ServicePanel } from "./service-panel";
import { PaymentHandlers } from "./payment-handlers";
import { SigningKeys } from "./signing-keys";
import { JsonViewer } from "./json-viewer";
import {
  LayoutGrid,
  Puzzle,
  Server,
  CreditCard,
  Key,
  Code,
} from "lucide-react";
import type { UCPProfile } from "@/lib/types/ucp";

interface ProfileViewerProps {
  profile: UCPProfile;
  merchantDomain: string;
}

export function ProfileViewer({ profile, merchantDomain }: ProfileViewerProps) {
  const tabs = [
    { id: "overview", label: "Overview", icon: <LayoutGrid className="w-4 h-4" /> },
    { id: "capabilities", label: "Capabilities", icon: <Puzzle className="w-4 h-4" /> },
    { id: "services", label: "Services", icon: <Server className="w-4 h-4" /> },
    { id: "payments", label: "Payments", icon: <CreditCard className="w-4 h-4" /> },
    { id: "keys", label: "Keys", icon: <Key className="w-4 h-4" /> },
    { id: "json", label: "JSON", icon: <Code className="w-4 h-4" /> },
  ];

  const capabilityCount = profile.ucp.capabilities?.length || 0;
  const serviceCount = Object.keys(profile.ucp.services || {}).length;
  const handlerCount = profile.payment?.handlers?.length || 0;
  const keyCount = profile.signing_keys?.length || 0;

  return (
    <div className="bg-surface rounded-2xl border border-surface-border/50 shadow-card overflow-hidden">
      {/* Header */}
      <div className="bg-surface-secondary px-6 py-8 border-b border-surface-border/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
              {merchantDomain.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-primary">
                {merchantDomain}
              </h2>
              <p className="text-text-secondary">UCP Discovery Profile</p>
            </div>
          </div>
          <Badge variant="primary" size="md">
            v{profile.ucp.version}
          </Badge>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {[
            { label: "Capabilities", value: capabilityCount, icon: Puzzle },
            { label: "Services", value: serviceCount, icon: Server },
            { label: "Payment Handlers", value: handlerCount, icon: CreditCard },
            { label: "Signing Keys", value: keyCount, icon: Key },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-surface rounded-xl p-4 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold text-text-primary">
                  {stat.value}
                </p>
                <p className="text-xs text-text-muted">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6">
        <Tabs tabs={tabs} defaultTab="overview">
          {(activeTab) => (
            <>
              {activeTab === "overview" && (
                <OverviewTab profile={profile} merchantDomain={merchantDomain} />
              )}
              {activeTab === "capabilities" && (
                <CapabilityList capabilities={profile.ucp.capabilities} />
              )}
              {activeTab === "services" && (
                <ServicePanel services={profile.ucp.services} />
              )}
              {activeTab === "payments" && (
                <PaymentHandlers handlers={profile.payment?.handlers} />
              )}
              {activeTab === "keys" && (
                <SigningKeys keys={profile.signing_keys} />
              )}
              {activeTab === "json" && <JsonViewer data={profile} />}
            </>
          )}
        </Tabs>
      </div>
    </div>
  );
}

function OverviewTab({
  profile,
  merchantDomain,
}: {
  profile: UCPProfile;
  merchantDomain: string;
}) {
  const coreCapabilities = profile.ucp.capabilities.filter((c) => !c.extends);
  const extensions = profile.ucp.capabilities.filter((c) => c.extends);
  const services = Object.entries(profile.ucp.services || {});

  return (
    <div className="space-y-8">
      {/* Protocol info */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Protocol Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-surface-secondary rounded-xl p-4">
            <p className="text-sm text-text-muted mb-1">UCP Version</p>
            <p className="font-medium text-text-primary">
              {profile.ucp.version}
            </p>
          </div>
          <div className="bg-surface-secondary rounded-xl p-4">
            <p className="text-sm text-text-muted mb-1">Discovery Endpoint</p>
            <p className="font-medium text-text-primary text-sm break-all">
              https://{merchantDomain}/.well-known/ucp
            </p>
          </div>
        </div>
      </div>

      {/* Capabilities summary */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Capabilities Summary
        </h3>
        <div className="space-y-3">
          {coreCapabilities.map((cap) => {
            const capExtensions = extensions.filter((e) => e.extends === cap.name);
            return (
              <div
                key={cap.name}
                className="bg-surface-secondary rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Puzzle className="w-5 h-5 text-primary" />
                    <span className="font-medium text-text-primary">
                      {cap.name.split(".").pop()}
                    </span>
                  </div>
                  <Badge variant="gray" size="sm">
                    Core
                  </Badge>
                </div>
                <p className="text-xs text-text-muted mb-2">{cap.name}</p>
                {capExtensions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-surface-border/50">
                    <span className="text-xs text-text-muted">Extensions:</span>
                    {capExtensions.map((ext) => (
                      <Badge key={ext.name} variant="primary" size="sm">
                        {ext.name.split(".").pop()}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Services summary */}
      {services.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Available Services
          </h3>
          <div className="space-y-3">
            {services.map(([name, service]) => {
              const transports = [];
              if (service.rest) transports.push("REST");
              if (service.mcp) transports.push("MCP");
              if (service.a2a) transports.push("A2A");
              if (service.embedded) transports.push("Embedded");

              return (
                <div
                  key={name}
                  className="bg-surface-secondary rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Server className="w-5 h-5 text-primary" />
                      <span className="font-medium text-text-primary">
                        {name}
                      </span>
                    </div>
                    <Badge variant="gray" size="sm">
                      v{service.version}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {transports.map((t) => (
                      <Badge key={t} variant="success" size="sm">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
