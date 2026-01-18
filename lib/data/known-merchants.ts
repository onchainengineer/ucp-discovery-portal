import type { Merchant, UCPProfile } from "@/lib/types/ucp";

// Generate a realistic mock profile for demo purposes
function generateMockProfile(
  merchantDomain: string,
  tier: "full" | "basic" = "full"
): UCPProfile {
  const baseCapabilities = [
    {
      name: "dev.ucp.shopping.checkout",
      version: "2026-01-11",
      spec: "https://ucp.dev/specification/checkout",
      schema: "https://ucp.dev/schemas/shopping/checkout.json",
    },
  ];

  const extendedCapabilities =
    tier === "full"
      ? [
          {
            name: "dev.ucp.shopping.fulfillment",
            version: "2026-01-11",
            spec: "https://ucp.dev/specification/fulfillment",
            schema: "https://ucp.dev/schemas/shopping/fulfillment.json",
            extends: "dev.ucp.shopping.checkout",
          },
          {
            name: "dev.ucp.shopping.discount",
            version: "2026-01-11",
            spec: "https://ucp.dev/specification/discount",
            schema: "https://ucp.dev/schemas/shopping/discount.json",
            extends: "dev.ucp.shopping.checkout",
          },
          {
            name: "dev.ucp.shopping.buyer_consent",
            version: "2026-01-11",
            spec: "https://ucp.dev/specification/buyer-consent",
            schema: "https://ucp.dev/schemas/shopping/buyer_consent.json",
            extends: "dev.ucp.shopping.checkout",
          },
        ]
      : [];

  return {
    ucp: {
      version: "2026-01-11",
      services: {
        "dev.ucp.shopping": {
          version: "2026-01-11",
          spec: "https://ucp.dev/specification/overview",
          rest: {
            schema: "https://ucp.dev/services/shopping/rest.openapi.json",
            endpoint: `https://${merchantDomain}/ucp/v1`,
          },
          mcp: {
            schema: "https://ucp.dev/services/shopping/mcp.openrpc.json",
            endpoint: `https://${merchantDomain}/ucp/mcp`,
          },
          a2a: {
            endpoint: `https://${merchantDomain}/.well-known/agent-card.json`,
          },
          embedded: {
            schema: "https://ucp.dev/services/shopping/embedded.openrpc.json",
          },
        },
      },
      capabilities: [...baseCapabilities, ...extendedCapabilities],
    },
    payment: {
      handlers: [
        {
          id: "card_tokenizer",
          name: "com.stripe.card_tokenizer",
          version: "2026-01-11",
          spec: "https://stripe.com/docs/ucp/tokenizer",
          config_schema:
            "https://stripe.com/schemas/ucp/card_tokenizer_config.json",
          instrument_schemas: [
            "https://ucp.dev/schemas/shopping/types/card_payment_instrument.json",
          ],
          config: {
            type: "CARD",
            supported_networks: ["visa", "mastercard", "amex", "discover"],
            tokenization_specification: {
              type: "PUSH",
              parameters: {
                token_retrieval_url: `https://api.stripe.com/v1/tokens`,
              },
            },
          },
        },
      ],
    },
    signing_keys: [
      {
        kid: `${merchantDomain.split(".")[0]}_2026`,
        kty: "EC",
        crv: "P-256",
        x: "WbbXwVYGdJoP4Xm3qCkGvBRcRvKtEfXDbWvPzpPS8LA",
        y: "sP4jHHxYqC89HBo8TjrtVOAGHfJDflYxw7MFMxuFMPY",
        use: "sig",
        alg: "ES256",
      },
    ],
  };
}

export const knownMerchants: Merchant[] = [
  // Retail
  {
    id: "target",
    name: "Target",
    domain: "target.com",
    logo: "/logos/target.svg",
    category: "retail",
    description:
      "Expect more. Pay less. America's favorite department store chain.",
    status: "demo",
    mockProfile: generateMockProfile("target.com", "full"),
  },
  {
    id: "walmart",
    name: "Walmart",
    domain: "walmart.com",
    logo: "/logos/walmart.svg",
    category: "retail",
    description: "Save money. Live better. The world's largest retailer.",
    status: "demo",
    mockProfile: generateMockProfile("walmart.com", "full"),
  },
  {
    id: "wayfair",
    name: "Wayfair",
    domain: "wayfair.com",
    logo: "/logos/wayfair.svg",
    category: "retail",
    description: "A zillion things home. Furniture, decor, and more.",
    status: "demo",
    mockProfile: generateMockProfile("wayfair.com", "full"),
  },
  {
    id: "etsy",
    name: "Etsy",
    domain: "etsy.com",
    logo: "/logos/etsy.svg",
    category: "marketplace",
    description:
      "Keep commerce human. Unique handmade and vintage items from creative entrepreneurs.",
    status: "demo",
    mockProfile: generateMockProfile("etsy.com", "full"),
  },
  {
    id: "bestbuy",
    name: "Best Buy",
    domain: "bestbuy.com",
    logo: "/logos/bestbuy.svg",
    category: "retail",
    description: "Expert service. Unbeatable prices. Consumer electronics retailer.",
    status: "demo",
    mockProfile: generateMockProfile("bestbuy.com", "basic"),
  },
  // Platforms
  {
    id: "shopify",
    name: "Shopify",
    domain: "shopify.com",
    logo: "/logos/shopify.svg",
    category: "platforms",
    description:
      "Making commerce better for everyone. E-commerce platform for online stores.",
    status: "demo",
    mockProfile: generateMockProfile("shopify.com", "full"),
  },
  {
    id: "google",
    name: "Google Shopping",
    domain: "shopping.google.com",
    logo: "/logos/google.svg",
    category: "platforms",
    description:
      "Find the best prices. Google's product search and comparison shopping.",
    status: "demo",
    mockProfile: generateMockProfile("shopping.google.com", "full"),
  },
  // Payments
  {
    id: "stripe",
    name: "Stripe",
    domain: "stripe.com",
    logo: "/logos/stripe.svg",
    category: "payments",
    description:
      "Payments infrastructure for the internet. APIs for online commerce.",
    status: "demo",
    mockProfile: generateMockProfile("stripe.com", "basic"),
  },
  {
    id: "adyen",
    name: "Adyen",
    domain: "adyen.com",
    logo: "/logos/adyen.svg",
    category: "payments",
    description:
      "The financial technology platform of choice. Global payment solutions.",
    status: "demo",
    mockProfile: generateMockProfile("adyen.com", "basic"),
  },
  {
    id: "paypal",
    name: "PayPal",
    domain: "paypal.com",
    logo: "/logos/paypal.svg",
    category: "payments",
    description:
      "The safer, easier way to pay. Online payment processing worldwide.",
    status: "coming_soon",
  },
];

export function getMerchantById(id: string): Merchant | undefined {
  return knownMerchants.find((m) => m.id === id);
}

export function getMerchantByDomain(domain: string): Merchant | undefined {
  return knownMerchants.find(
    (m) => m.domain === domain || m.domain.includes(domain)
  );
}

export function getMerchantsByCategory(
  category: Merchant["category"]
): Merchant[] {
  return knownMerchants.filter((m) => m.category === category);
}
