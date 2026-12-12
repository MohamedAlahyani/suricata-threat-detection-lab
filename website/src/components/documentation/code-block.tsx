"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";

const tokens = /("(?:[^"\\]|\\.)*"|\$[A-Z_]+|\b(?:alert|drop|http|msg|flow|http\.uri|content|sid|rev|sudo|suricata|sysctl|systemctl)\b|\b\d+\b)/g;

export function CodeBlock({ code, label }: { code: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }
  return <div className="code-block">
    <div><span>{label}</span><button type="button" onClick={copy} className="icon-btn" aria-label="Copy code">{status === "copied" ? <Check size={16} /> : <Copy size={16} />}</button></div>
    <pre tabIndex={0}><code>{code.split(tokens).map((part, i) => i % 2 ? <span key={i} className="syntax">{part}</span> : part)}</code></pre>
    {status !== "idle" && <p role="status">{status === "copied" ? "Copied." : "Clipboard unavailable. Select the code to copy it."}</p>}
  </div>;
}
