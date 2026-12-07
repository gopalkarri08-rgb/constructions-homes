/** Shown while the next page is prepared on the server. */
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 py-20" role="status" aria-live="polite">
      <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-line border-t-gold" aria-hidden />
      <span className="text-sm text-cream-dim">Loading…</span>
    </div>
  );
}
