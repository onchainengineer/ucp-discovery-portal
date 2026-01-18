import { MerchantGrid } from "@/components/directory/merchant-grid";
import { knownMerchants } from "@/lib/data/known-merchants";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-primary-light text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          Universal Commerce Protocol
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
          Discover UCP-Enabled Merchants
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
          Explore businesses that support the Universal Commerce Protocol.
          Enable AI agents to shop autonomously with standardized commerce APIs.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/explore" className="btn-primary">
            Explore Custom URL
          </Link>
          <a
            href="https://ucp.dev/documentation/core-concepts"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { label: "Merchants", value: knownMerchants.length.toString() },
          { label: "Capabilities", value: "5+" },
          { label: "Transports", value: "4" },
          { label: "Payment Handlers", value: "10+" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-surface-secondary rounded-xl p-4 text-center"
          >
            <p className="text-2xl font-bold text-primary">{stat.value}</p>
            <p className="text-sm text-text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Merchant directory */}
      <MerchantGrid merchants={knownMerchants} />
    </div>
  );
}
