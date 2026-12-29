"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy Email");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied!");
    } catch {
      setLabel(email); // Clipboard blocked: show the address instead.
      return;
    }
    setTimeout(() => setLabel("Copy Email"), 2000);
  }

  return (
    <button type="button" className="button copy" onClick={copy}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
