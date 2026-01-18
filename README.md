# UCP Discovery Portal

A web application for discovering and exploring UCP (Universal Commerce Protocol) enabled merchants.

![UCP Discovery Portal](https://ucp.dev/assets/images/ucp-logo.png)

## Features

- **Merchant Directory** - Browse pre-populated UCP-enabled merchants
- **Custom URL Discovery** - Enter any merchant URL to fetch their UCP profile
- **Profile Viewer** - Visualize capabilities, services, payment handlers, and signing keys
- **Beautiful UI** - Clean, professional design for demos and presentations

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Beautiful icons

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── api/discover/     # Discovery API route
│   ├── explore/          # Custom URL exploration
│   ├── merchant/[id]/    # Dynamic merchant pages
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page (directory)
├── components/
│   ├── discovery/        # Profile viewer components
│   ├── directory/        # Merchant grid & cards
│   ├── layout/           # Header & footer
│   └── ui/               # Reusable UI components
├── lib/
│   ├── data/             # Mock merchant data
│   ├── types/            # TypeScript types
│   └── utils/            # Utility functions
```

## UCP Profile Structure

The portal displays UCP discovery profiles with:

- **Capabilities** - Core features and extensions (checkout, fulfillment, discounts)
- **Services** - Transport bindings (REST, MCP, A2A, Embedded)
- **Payment Handlers** - Supported payment methods and tokenization
- **Signing Keys** - JWK keys for signature verification

## Learn More

- [UCP Documentation](https://ucp.dev)
- [UCP Specification](https://ucp.dev/specification/overview)
- [UCP GitHub](https://github.com/anthropics/ucp)

## License

MIT
