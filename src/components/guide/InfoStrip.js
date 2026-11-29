import { Info } from "lucide-react";
import { EDUCATIONAL_DISCLAIMER, WOOD_FRAME_NOTE } from "@/lib/disclaimer";

export default function InfoStrip() {
  return (
    <p className="mb-6 flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-6 text-cream-dim">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
      <span>
        {WOOD_FRAME_NOTE} {EDUCATIONAL_DISCLAIMER}
      </span>
    </p>
  );
}
