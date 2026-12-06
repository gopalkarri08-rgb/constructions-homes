"use client";

import { Download } from "lucide-react";

export default function PrintButton({ className = "", label = "Download PDF" }) {
  return (
    <button type="button" onClick={() => window.print()} className={`no-print ${className}`}>
      <Download className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );
}
