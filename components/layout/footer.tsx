import { Github, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-surface-secondary border-t border-surface-border/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo and description */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
              U
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">
                UCP Discovery Portal
              </p>
              <p className="text-xs text-text-muted">
                Explore UCP-enabled merchants
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://ucp.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-primary transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Documentation
            </a>
            <a
              href="https://github.com/anthropics/ucp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-text-muted">
            Open source under MIT License
          </p>
        </div>
      </div>
    </footer>
  );
}
