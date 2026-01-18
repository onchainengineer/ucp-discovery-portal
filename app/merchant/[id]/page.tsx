import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getMerchantById, knownMerchants } from "@/lib/data/known-merchants";
import { ProfileViewer } from "@/components/discovery/profile-viewer";
import { Badge } from "@/components/ui/badge";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return knownMerchants
    .filter((m) => m.status !== "coming_soon")
    .map((merchant) => ({
      id: merchant.id,
    }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const merchant = getMerchantById(id);

  if (!merchant) {
    return { title: "Merchant Not Found" };
  }

  return {
    title: `${merchant.name} - UCP Discovery Portal`,
    description: `View UCP discovery profile for ${merchant.name} (${merchant.domain}). Explore capabilities, services, and payment handlers.`,
  };
}

export default async function MerchantPage({ params }: PageProps) {
  const { id } = await params;
  const merchant = getMerchantById(id);

  if (!merchant || !merchant.mockProfile) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Directory
      </Link>

      {/* Merchant header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary-light rounded-2xl flex items-center justify-center">
            <span className="text-3xl font-bold text-primary">
              {merchant.name.charAt(0)}
            </span>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-text-primary">
              {merchant.name}
            </h1>
            <p className="text-text-secondary">{merchant.domain}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {merchant.status === "demo" && (
            <Badge variant="primary" size="md">
              Demo Data
            </Badge>
          )}
          {merchant.status === "live" && (
            <Badge variant="success" size="md">
              Live
            </Badge>
          )}
        </div>
      </div>

      {/* Description */}
      {merchant.description && (
        <p className="text-text-secondary mb-8 max-w-2xl">
          {merchant.description}
        </p>
      )}

      {/* Profile viewer */}
      <ProfileViewer
        profile={merchant.mockProfile}
        merchantDomain={merchant.domain}
      />
    </div>
  );
}
