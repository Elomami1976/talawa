"use client";

import { useState } from "react";
import { Check, Copy, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  /** Text to copy directly. Omit when `fetchUrl` is given. */
  value?: string;
  /**
   * Fetch the text to copy instead of shipping it in the page bundle. The
   * Skill is ~245 KB, so it is served as a static file and only pulled in
   * when someone actually presses copy.
   */
  fetchUrl?: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  variant?: "solid" | "subtle";
};

export function CopyButton({
  value,
  fetchUrl,
  label = "Copy",
  copiedLabel = "Copied",
  className,
  variant = "subtle",
}: Props) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function onClick() {
    setState("busy");
    try {
      let text = value ?? "";
      if (fetchUrl) {
        const response = await fetch(fetchUrl);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        text = await response.text();
      }
      await navigator.clipboard.writeText(text);
      setState("done");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("error");
      setTimeout(() => setState("idle"), 3000);
    }
  }

  const Icon =
    state === "busy" ? Loader2 : state === "done" ? Check : Copy;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state === "busy"}
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-70",
        variant === "solid"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "bg-primary/10 text-primary hover:bg-primary/20",
        className
      )}
    >
      <Icon className={cn("h-3.5 w-3.5", state === "busy" && "animate-spin")} />
      {state === "done"
        ? copiedLabel
        : state === "error"
          ? "Copy failed"
          : label}
    </button>
  );
}
