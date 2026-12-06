import Link from "next/link";

export default function Logo({ href = "/" }) {
  return (
    <Link href={href} className="inline-flex min-w-0 items-center gap-2.5 whitespace-nowrap text-cream">
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 shrink-0">
        <rect width="32" height="32" rx="7" fill="#0f2233" />
        <path d="M7 23.5V14.2L16 8l9 6.2V23.5" fill="none" stroke="#fb923c" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12.6 17.4l2.4 2.4 4.6-4.8" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-[1.15rem] font-bold tracking-[-0.02em] sm:text-[1.25rem]">
        Constructions<span className="text-gold">.homes</span>
      </span>
    </Link>
  );
}
