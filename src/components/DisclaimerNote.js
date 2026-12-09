import Link from "next/link";
import { Info } from "lucide-react";

/** A small, consistent "information only" note with a link to the full Disclaimer. */
export default function DisclaimerNote({ text, className = "" }) {
  return (
    <p className={`flex items-start gap-2 text-xs leading-5 text-cream-dim ${className}`}>
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
      <span>
        {text}{" "}
        <Link href="/disclaimer" className="underline underline-offset-2 hover:text-cream">Read the full disclaimer</Link>.
      </span>
    </p>
  );
}
