import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyCodeButton({
  code,
  variant = "ghost",
  size = "md",
}: {
  code: string;
  variant?: "ghost" | "gradient";
  size?: "md" | "lg";
}) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!code) return null;

  const cls =
    variant === "gradient"
      ? `btn-gradient ${size === "lg" ? "text-base py-3 px-6" : "text-xs py-2 px-3.5"}`
      : `btn-ghost ${size === "lg" ? "text-base py-3 px-6" : "text-xs py-2 px-3.5"}`;

  return (
    <Button variant="ghost"
      onClick={copy}
      className={`${cls} transition-all ${copied ? "!bg-positive !text-background !border-transparent !shadow-none" : ""}`}
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {copied ? "Copied!" : "Copy Code"}
    </Button>
  );
}