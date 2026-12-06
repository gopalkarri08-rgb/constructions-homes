import Link from "next/link";
import { Lock } from "lucide-react";
import { btnPrimary, card } from "@/components/ui";

export default function Upsell({ title, text }) {
  return (
    <div className={`${card} mx-auto max-w-xl p-8 text-center`}>
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
        <Lock className="h-5 w-5" aria-hidden />
      </span>
      <h2 className="mt-4 font-display text-2xl font-bold text-cream">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-cream-dim">{text}</p>
      <Link href="/pricing" className={`${btnPrimary} mt-6`}>See plans</Link>
    </div>
  );
}
