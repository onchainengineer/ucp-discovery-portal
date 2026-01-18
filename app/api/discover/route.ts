import { NextRequest, NextResponse } from "next/server";
import { getMerchantByDomain } from "@/lib/data/known-merchants";
import type { DiscoveryResponse } from "@/lib/types/ucp";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, useMock = false } = body;

    if (!url) {
      return NextResponse.json<DiscoveryResponse>(
        { success: false, error: "URL is required", source: "live" },
        { status: 400 }
      );
    }

    // Parse and validate URL
    let merchantUrl: URL;
    try {
      // Handle URLs without protocol
      const urlWithProtocol = url.startsWith("http") ? url : `https://${url}`;
      merchantUrl = new URL(urlWithProtocol);
    } catch {
      return NextResponse.json<DiscoveryResponse>(
        { success: false, error: "Invalid URL format", source: "live" },
        { status: 400 }
      );
    }

    const domain = merchantUrl.hostname;

    // Check if we have mock data for this merchant
    const knownMerchant = getMerchantByDomain(domain);

    if (useMock && knownMerchant?.mockProfile) {
      return NextResponse.json<DiscoveryResponse>({
        success: true,
        profile: knownMerchant.mockProfile,
        fetchedAt: new Date().toISOString(),
        source: "mock",
      });
    }

    // Try to fetch live discovery profile
    const discoveryUrl = `${merchantUrl.origin}/.well-known/ucp`;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

      const response = await fetch(discoveryUrl, {
        headers: {
          Accept: "application/json",
          "User-Agent": "UCP-Discovery-Portal/1.0",
        },
        signal: controller.signal,
        cache: "no-store",
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        // If live fetch fails but we have mock data, use it
        if (knownMerchant?.mockProfile) {
          return NextResponse.json<DiscoveryResponse>({
            success: true,
            profile: knownMerchant.mockProfile,
            fetchedAt: new Date().toISOString(),
            source: "mock",
          });
        }

        return NextResponse.json<DiscoveryResponse>(
          {
            success: false,
            error: `Discovery endpoint returned ${response.status}`,
            source: "live",
          },
          { status: response.status }
        );
      }

      const profile = await response.json();

      return NextResponse.json<DiscoveryResponse>({
        success: true,
        profile,
        fetchedAt: new Date().toISOString(),
        source: "live",
      });
    } catch (fetchError) {
      // If fetch fails but we have mock data, use it
      if (knownMerchant?.mockProfile) {
        return NextResponse.json<DiscoveryResponse>({
          success: true,
          profile: knownMerchant.mockProfile,
          fetchedAt: new Date().toISOString(),
          source: "mock",
        });
      }

      const errorMessage =
        fetchError instanceof Error ? fetchError.message : "Unknown error";

      return NextResponse.json<DiscoveryResponse>(
        {
          success: false,
          error: `Failed to fetch discovery profile: ${errorMessage}`,
          source: "live",
        },
        { status: 502 }
      );
    }
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";

    return NextResponse.json<DiscoveryResponse>(
      {
        success: false,
        error: `Server error: ${errorMessage}`,
        source: "live",
      },
      { status: 500 }
    );
  }
}
