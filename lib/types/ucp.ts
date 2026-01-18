// UCP Discovery Profile Types
// Based on the Universal Commerce Protocol specification

export interface UCPProfile {
  ucp: UCPMetadata;
  payment?: PaymentConfig;
  signing_keys?: JWK[];
}

export interface UCPMetadata {
  version: string;
  services?: Record<string, UCPService>;
  capabilities: UCPCapability[];
}

export interface UCPService {
  version: string;
  spec: string;
  rest?: TransportBinding;
  mcp?: TransportBinding;
  a2a?: { endpoint: string };
  embedded?: { schema: string };
}

export interface TransportBinding {
  schema: string;
  endpoint: string;
}

export interface UCPCapability {
  name: string;
  version: string;
  spec: string;
  schema: string;
  extends?: string;
  config?: Record<string, unknown>;
}

export interface PaymentConfig {
  handlers: PaymentHandler[];
}

export interface PaymentHandler {
  id: string;
  name: string;
  version: string;
  spec: string;
  config_schema: string;
  instrument_schemas: string[];
  config?: PaymentHandlerConfig;
}

export interface PaymentHandlerConfig {
  type?: string;
  tokenization_specification?: {
    type: string;
    parameters?: Record<string, string>;
  };
  [key: string]: unknown;
}

export interface JWK {
  kid: string;
  kty: string;
  crv?: string;
  x?: string;
  y?: string;
  n?: string;
  e?: string;
  use?: string;
  alg?: string;
}

// Merchant directory types
export interface Merchant {
  id: string;
  name: string;
  domain: string;
  logo?: string;
  category: MerchantCategory;
  description?: string;
  mockProfile?: UCPProfile;
  status: "live" | "demo" | "coming_soon";
}

export type MerchantCategory =
  | "retail"
  | "payments"
  | "platforms"
  | "marketplace";

// Discovery response type
export interface DiscoveryResponse {
  success: boolean;
  profile?: UCPProfile;
  error?: string;
  fetchedAt?: string;
  source: "live" | "mock";
}

// Capability tree node for visualization
export interface CapabilityNode extends UCPCapability {
  children: CapabilityNode[];
  depth: number;
}
