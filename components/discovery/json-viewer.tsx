"use client";

import { useState } from "react";
import { Copy, Check, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JsonViewerProps {
  data: object;
}

export function JsonViewer({ data }: JsonViewerProps) {
  const [copied, setCopied] = useState(false);
  const jsonString = JSON.stringify(data, null, 2);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadJson = () => {
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ucp-profile.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* Actions */}
      <div className="flex items-center gap-3 mb-4">
        <Button
          variant="secondary"
          size="sm"
          onClick={copyToClipboard}
          icon={copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        >
          {copied ? "Copied!" : "Copy JSON"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={downloadJson}
          icon={<Download className="w-4 h-4" />}
        >
          Download
        </Button>
      </div>

      {/* JSON display */}
      <div className="bg-surface-secondary rounded-xl p-6 overflow-auto max-h-[600px]">
        <pre className="text-sm font-mono">
          <JsonSyntaxHighlight json={jsonString} />
        </pre>
      </div>
    </div>
  );
}

function JsonSyntaxHighlight({ json }: { json: string }) {
  // Simple syntax highlighting
  const highlighted = json
    .replace(
      /"([^"]+)":/g,
      '<span class="json-key">"$1"</span>:'
    )
    .replace(
      /: "([^"]+)"/g,
      ': <span class="json-string">"$1"</span>'
    )
    .replace(
      /: (\d+)/g,
      ': <span class="json-number">$1</span>'
    )
    .replace(
      /: (true|false|null)/g,
      ': <span class="json-boolean">$1</span>'
    );

  return <code dangerouslySetInnerHTML={{ __html: highlighted }} />;
}
