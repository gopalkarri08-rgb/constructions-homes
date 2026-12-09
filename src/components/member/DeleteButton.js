"use client";

import { askConfirm } from "@/lib/confirm-dialog";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export default function DeleteButton({ url, confirmText, label = "Delete" }) {
  const router = useRouter();
  async function run() {
    if (!(await askConfirm(confirmText))) return;
    await fetch(url, { method: "DELETE" }).catch(() => null);
    router.refresh();
  }
  return (
    <button type="button" onClick={run} className="no-print inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-cream-dim hover:bg-panel hover:text-[#b91c1c]">
      <Trash2 className="h-3.5 w-3.5" aria-hidden /> {label}
    </button>
  );
}
